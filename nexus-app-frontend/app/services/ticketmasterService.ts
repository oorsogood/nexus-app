// nexus-mobile/services/ticketmasterService.ts

// 1. Define your backend URL (Use your computer's IP if testing on a real phone)
const BACKEND_URL = "http://localhost:3000/api/events";

export const getArtistEvents = async (artistName: string) => {
  try {
    // 2. Call your OWN backend instead of Ticketmaster directly
    const response = await fetch(
      `${BACKEND_URL}/${encodeURIComponent(artistName)}`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch from backend");
    }

    const data = await response.json();
    return data; // This data is now coming from: Redis OR Ticketmaster via your Server
  } catch (error) {
    console.error("Error in getArtistEvents integration:", error);
    return [];
  }
};

export const getEventDetails = async (eventId: string) => {
  try {
    // 3. Call your OWN backend for event details
    const response = await fetch(`${BACKEND_URL}/details/${eventId}`);
    return await response.json();
  } catch (error) {
    console.error("Error in getEventDetails integration:", error);
    return null;
  }
};
