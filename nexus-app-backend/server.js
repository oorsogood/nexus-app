// 1. Import packages
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const axios = require("axios");
const redis = require("redis");

// Initialize Environment Variables
dotenv.config();

// Initialize Redis client
const redisClient = redis.createClient({
  url: process.env.REDIS_URL || "redis://localhost:6379",
});

redisClient.on("error", (err) => console.error("Redis Client Error", err));

(async () => {
  await redisClient.connect();
  console.log("Connected to Redis");
})();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// --- API Endpoint: Get Artist Events with Exact Match Filtering ---
app.get("/api/events/:artistName", async (req, res) => {
  const { artistName } = req.params;
  const API_KEY = process.env.TICKETMASTER_KEY;

  try {
    // Step 1: Check Redis Cache (using namespacing)
    const cacheKey = `events:${artistName.toLowerCase()}`;
    const cachedData = await redisClient.get(cacheKey);

    if (cachedData) {
      console.log(`[Redis] Cache hit for artist: ${artistName}`);
      return res.json(JSON.parse(cachedData));
    }

    console.log(`[Redis] Cache miss: Fetching Ticketmaster for: ${artistName}`);

    // Step 2: Fetch from Ticketmaster
    const url = `https://app.ticketmaster.com/discovery/v2/events.json?keyword=${encodeURIComponent(
      artistName
    )}&segmentName=Music&apikey=${API_KEY}`;
    const response = await axios.get(url);
    const allEvents = response.data._embedded?.events || [];

    // Step 3: Precise Filtering Logic
    // We only keep events where the actual artist name matches exactly (case-insensitive)
    const filteredEvents = allEvents
      .filter((event) => {
        const attractions = event._embedded?.attractions || [];
        return attractions.some(
          (attraction) =>
            attraction.name.toLowerCase() === artistName.toLowerCase()
        );
      })
      .map((event) => ({
        id: event.id,
        title: event.name,
        date: event.dates?.start?.localDate,
        time: event.dates?.start?.localTime,
        venue: event._embedded?.venues?.[0]?.name || "TBA",
        city: event._embedded?.venues?.[0]?.city?.name || "Unknown",
        image: event.images?.[0]?.url,
        url: event.url,
      }));

    // Step 4: Store in Redis
    await redisClient.setEx(cacheKey, 3600, JSON.stringify(filteredEvents));

    res.json(filteredEvents);
  } catch (error) {
    console.error("Backend Error (Search):", error.message);
    res.status(500).json({ error: "Failed to fetch events" });
  }
});

// --- API Endpoint: Get Event Details by ID (Fixed Path) ---
app.get("/api/events/details/:eventId", async (req, res) => {
  const { eventId } = req.params;
  const API_KEY = process.env.TICKETMASTER_KEY;

  try {
    // Step 1: Check Redis
    const cacheKey = `detail:${eventId}`;
    const cachedEvent = await redisClient.get(cacheKey);

    if (cachedEvent) {
      console.log(`[Redis] Cache hit for event ID: ${eventId}`);
      return res.json(JSON.parse(cachedEvent));
    }

    console.log(`[Redis] Cache miss: Fetching details for: ${eventId}`);

    // Step 2: Correct Detail URL (Direct ID lookup, no keyword needed)
    const url = `https://app.ticketmaster.com/discovery/v2/events/${eventId}.json?apikey=${API_KEY}`;
    const response = await axios.get(url);
    const eventData = response.data;

    // Step 3: Data Mapping
    const eventDetails = {
      id: eventData.id,
      title: eventData.name,
      date: eventData.dates?.start?.localDate,
      time: eventData.dates?.start?.localTime,
      venue: eventData._embedded?.venues?.[0]?.name || "TBA",
      city: eventData._embedded?.venues?.[0]?.city?.name || "Unknown",
      image: eventData.images?.[0]?.url,
      url: eventData.url, // Essential for 'Buy Ticket' button
      info:
        eventData.info ||
        eventData.pleaseNote ||
        "No additional information available.",
    };

    // Step 4: Cache in Redis
    await redisClient.setEx(cacheKey, 86400, JSON.stringify(eventDetails));

    res.json(eventDetails);
  } catch (error) {
    console.error("Backend Error (Details):", error.message);
    res.status(500).json({ error: "Failed to fetch event details" });
  }
});

// Universal Search: Fetch both artist info and event list in one call
app.get("/api/search/all/:keyword", async (req, res) => {
  const { keyword } = req.params;
  const cacheKey = `search:${keyword.toLowerCase()}`;

  try {
    // 1. Check Redis cache to optimize API quota and response time
    const cachedData = await redisClient.get(cacheKey);
    if (cachedData) {
      console.log(`Cache Hit for search: ${keyword}`);
      return res.json(JSON.parse(cachedData));
    }

    console.log(`Cache Miss. Fetching from Ticketmaster for: ${keyword}`);

    // 2. Parallel Fetch: Search for BOTH Artist and Events
    const [artistRes, eventRes] = await Promise.all([
      // Search for the performer (Attraction)
      axios.get("https://app.ticketmaster.com/discovery/v2/attractions.json", {
        params: { keyword, apikey: process.env.TICKETMASTER_KEY },
      }),
      // Search for the events
      axios.get("https://app.ticketmaster.com/discovery/v2/events.json", {
        params: {
          keyword,
          apikey: process.env.TICKETMASTER_KEY,
          size: 20,
          segmentName: "Music",
        },
      }),
    ]);

    // 3. Extract Artist Info (Always priority)
    let artistInfo = null;
    const attractions = artistRes.data._embedded?.attractions || [];

    // Find exact or closest match using the Regex boundary logic
    const matchedArtist = attractions.find((a) => {
      const regex = new RegExp(`\\b${keyword.toLowerCase()}\\b`, "i");
      return regex.test(a.name.toLowerCase());
    });

    if (matchedArtist) {
      artistInfo = {
        id: matchedArtist.id,
        name: matchedArtist.name,
        imageUrl:
          matchedArtist.images?.find((img) => img.ratio === "16_9")?.url ||
          matchedArtist.images[0]?.url,
        agency: "Official Artist",
        type: "ARTIST",
      };
    }

    // 4. Extract and Filter Events (Could be empty)
    const events = eventRes.data._embedded?.events || [];
    const filteredEvents = events
      .filter((event) => {
        const eventAttractions = event._embedded?.attractions || [];
        return eventAttractions.some((a) => {
          const regex = new RegExp(`\\b${keyword.toLowerCase()}\\b`, "i");
          return regex.test(a.name.toLowerCase());
        });
      })
      .map((event) => ({
        id: event.id,
        title: event.name,
        date: event.dates?.start?.localDate || "TBA",
        venue: event._embedded?.venues?.[0]?.name || "TBA",
        city: event._embedded?.venues?.[0]?.city?.name || "TBA",
        type: "EVENT",
      }));

    const result = { artist: artistInfo, events: filteredEvents };

    // 5. Cache and Return
    await redisClient.setEx(cacheKey, 3600, JSON.stringify(result));
    res.json(result);
  } catch (error) {
    console.error("Search Error:", error.message);
    res.status(500).json({ error: "Search failed" });
  }
});

app.get("/", (req, res) => res.send("Nexus Backend is active with Filtering."));

app.listen(PORT, () => {
  console.log(`Nexus Backend running on http://localhost:${PORT}`);
});
