import Colors from "@/constants/Colors";
import { Ionicons } from "@expo/vector-icons";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Image,
  Linking,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { getEventDetails } from "../services/ticketmasterService";

// Helper to format the date string
const formatDate = (dateString: string) => {
  const options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  return new Date(dateString).toLocaleDateString("en-US", options);
};

/**
 * Calculates countdown
 * @param eventDate - "YYYY-MM-DD"
 * @param eventTime - "HH:mm"
 */
// Revised getCountdown for local date
const getCountdown = (eventDate: string, eventTime: string) => {
  if (!eventDate) return null;

  // Combine date and time, default to midnight if time is missing
  const target = new Date(`${eventDate}T${eventTime || "00:00:00"}`);
  const now = new Date();
  const diff = target.getTime() - now.getTime();

  if (diff <= 0) return null;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);

  return { days, hours };
};

export default function EventDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const themeColors = Colors.light;
  const [event, setEvent] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchEventDetails = async () => {
      // Fetch event details from your backend service
      // if we have the event ID
      if (id) {
        const data = await getEventDetails(id as string);
        setEvent(data);
        setLoading(false);
      }
    };
    fetchEventDetails();
  }, [id]);

  // compute countdown if event date and time are available
  const countdown =
    event?.date && event?.time ? getCountdown(event.date, event.time) : null;

  if (loading) return <Text>Loading...</Text>;
  // Return simple error view if event data is missing
  if (!event) {
    return (
      <View style={styles.center}>
        <Text>Event details not found.</Text>
      </View>
    );
  }

  /**
   * Function to trigger external map applications (Apple Maps or Google Maps)
   * Uses a fallback to web-based Google Maps if the app request fails
   */
  const openMap = () => {
    const destination = encodeURIComponent(`${event.venue} ${event.city}`);
    const url = Platform.select({
      ios: `maps:0,0?q=${destination}`,
      android: `geo:0,0?q=${destination}`,
    });

    if (url) {
      Linking.openURL(url).catch(() => {
        // Fallback to browser if the native app cannot be opened
        Linking.openURL(
          `https://www.google.com/maps/search/?api=1&query=${destination}`
        );
      });
    }
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: themeColors.background }]}
    >
      <Stack.Screen
        options={{
          title: "Event Guide",
          headerShadowVisible: false,
          headerBackTitle: "Back",
        }}
      />

      {/* Hero Poster Image */}
      <Image source={{ uri: event.image }} style={styles.heroImage} />

      <View style={styles.contentCard}>
        <Text style={styles.title}>{event.title}</Text>

        {/* Compound Info Row: Date on left, Countdown on right */}
        <View style={styles.infoHighlightRow}>
          {/* Date Box - It will naturally stay on the left */}
          <View style={styles.dateBadge}>
            <Ionicons name="calendar" size={14} color="#1877F2" />
            <Text style={styles.dateBadgeText}>{formatDate(event.date)}</Text>
          </View>

          {/* Countdown Bubble - space-between will push this to the right */}
          {countdown && (
            <View style={styles.countdownBubble}>
              <Text style={styles.countdownBubbleText}>
                {countdown.days > 0
                  ? `${countdown.days}d ${countdown.hours}h`
                  : `${countdown.hours}h`}{" "}
                left
              </Text>
            </View>
          )}
        </View>

        <View style={styles.divider} />

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="location" size={20} color={themeColors.text} />
            <Text style={styles.sectionTitle}>Venue Information</Text>
          </View>
          <View style={styles.addressBox}>
            <Text style={styles.venueName}>{event.venue}</Text>
            <Text style={styles.regionInfo}>{event.city}</Text>
          </View>

          <TouchableOpacity style={styles.mapButton} onPress={openMap}>
            <Ionicons name="map" size={18} color="#fff" />
            <Text style={styles.mapButtonText}>Get Directions</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>ABOUT THIS EVENT</Text>
          <Text style={styles.infoText}>{event.info}</Text>
        </View>

        {/* Only render or allow press if event.url exists to prevent 'undefined' error */}
        <TouchableOpacity
          style={[styles.buyButton, !event?.url && { backgroundColor: "#ccc" }]}
          onPress={() => {
            if (event?.url) {
              Linking.openURL(event.url);
            } else {
              alert("Ticket link not available yet.");
            }
          }}
          disabled={!event?.url}
        >
          <Text style={styles.buyButtonText}>
            {event?.url ? "Buy Official Tickets" : "Tickets Unavailable"}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  heroImage: { width: "100%", height: 240 },
  contentCard: {
    marginTop: -30,
    backgroundColor: "#fff",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 24,
    paddingBottom: 50,
  },
  title: {
    fontSize: 24,
    fontWeight: "900",
    color: "#1C1E21",
    marginBottom: 15,
  },
  divider: { height: 1, backgroundColor: "#F0F2F5", marginVertical: 20 },
  infoHighlightRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  dateBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F0F7FF",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  dateBadgeText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#1877F2",
    marginLeft: 6,
  },
  countdownBubble: {
    backgroundColor: "#FF3B30",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  countdownBubbleText: { fontSize: 12, fontWeight: "800", color: "#FFF" },
  section: { marginBottom: 25 },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  sectionTitle: { fontSize: 18, fontWeight: "800", marginLeft: 8 },
  sectionLabel: {
    fontSize: 11,
    fontWeight: "800",
    color: "#8A8D91",
    marginBottom: 8,
    letterSpacing: 1,
  },
  addressBox: {
    backgroundColor: "#FDFDFD",
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#F0F2F5",
    marginBottom: 15,
  },
  venueName: { fontSize: 17, fontWeight: "700", color: "#1C1E21" },
  regionInfo: {
    fontSize: 14,
    fontWeight: "600",
    color: "#4B4C4F",
    marginTop: 4,
  },
  infoText: { fontSize: 15, color: "#4B4C4F", lineHeight: 22 },
  mapButton: {
    flexDirection: "row",
    backgroundColor: "#1877F2",
    height: 48,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  mapButtonText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "700",
    marginLeft: 8,
  },
  buyButton: {
    backgroundColor: "#000",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },
  buyButtonText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
});
