import PostCard from "@/components/PostCard";
import Colors from "@/constants/Colors";
import { MOCK_POSTS } from "@/constants/MockData";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  FlatList,
  Image,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { getArtistEvents } from "../services/ticketmasterService";

export default function ArtistPage() {
  const router = useRouter();
  const { id, name, image } = useLocalSearchParams();

  // Force light theme colors for design
  const themeColors = Colors.light;

  // create state to hold fetched events
  const [artistEvents, setArtistEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadRealData = async () => {
      try {
        setLoading(true);
        // call the service using the artist name from params
        const data = await getArtistEvents(name as string);
        setArtistEvents(data);
      } catch (error) {
        console.error("Error fetching artist events:", error);
      } finally {
        setLoading(false); // hide loading indicator
      }
    };

    if (name) loadRealData();
  }, [name]);

  // keep post as mock for now
  const artistPosts = MOCK_POSTS.filter((post) => post.artistName === name);

  return (
    <View
      style={[styles.container, { backgroundColor: themeColors.background }]}
    >
      <Stack.Screen
        options={{
          title: (name as string) || "Artist Hub",
          headerStyle: { backgroundColor: "#fff" },
          headerTintColor: themeColors.text,
          headerShadowVisible: false,
        }}
      />

      <FlatList
        data={artistPosts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <PostCard post={item} />}
        ListHeaderComponent={
          <View>
            {/* 1. New Section: Tour & Events */}
            <View style={styles.sectionHeader}>
              <Text style={[styles.sectionTitle, { color: themeColors.text }]}>
                Tour & Events
              </Text>
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.eventList}
            >
              {artistEvents?.map((event) => (
                <TouchableOpacity
                  key={event.id}
                  style={styles.eventCard}
                  activeOpacity={0.8}
                  onPress={() =>
                    router.push({
                      pathname: "/event/[id]",
                      params: { id: event.id },
                    })
                  }
                >
                  {/* Event Image Banner */}
                  <Image
                    source={{ uri: event.image }}
                    style={styles.eventImage}
                  />

                  <View style={styles.cardContent}>
                    {/* Category Tag using theme tint color */}
                    <Text
                      style={[styles.eventTag, { color: themeColors.tint }]}
                    >
                      {event.type}
                    </Text>
                    <Text style={styles.eventTitle} numberOfLines={1}>
                      {event.title}
                    </Text>

                    {/* Time and Date info */}
                    <Text style={styles.infoText}>
                      📅 {event.date} • {event.time || "TBA"}
                    </Text>

                    {/* Location, City and Country */}
                    <Text style={styles.infoText} numberOfLines={1}>
                      📍 {event.venue}, {event.city}
                    </Text>

                    {/* ticket link if available */}
                    {event.url && (
                      <TouchableOpacity
                        style={styles.ticketButton}
                        onPress={() => Linking.openURL(event.url)} // redirect to ticket link
                      >
                        <Text style={styles.ticketText}>Ticket Link</Text>
                      </TouchableOpacity>
                    )}
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>

            {/* 2. Original Community Section Header */}
            <View style={styles.header}>
              <Text style={[styles.stats, { color: themeColors.text }]}>
                Community
              </Text>
              <Text
                style={[
                  styles.subtext,
                  { color: themeColors.text, opacity: 0.6 },
                ]}
              >
                {artistPosts.length} Recent Posts
              </Text>
            </View>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  sectionHeader: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 10 },
  sectionTitle: { fontSize: 20, fontWeight: "bold" },
  eventList: { paddingLeft: 20, marginBottom: 15 },
  eventCard: {
    width: 280,
    marginRight: 15,
    backgroundColor: "#fff",
    borderRadius: 16,
    overflow: "hidden", // Important: Clip the image corners
    borderWidth: 1,
    borderColor: "#eee",
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
  },
  eventImage: { width: "100%", height: 120 },
  cardContent: { padding: 15 },
  eventTag: {
    fontSize: 10,
    fontWeight: "bold",
    textTransform: "uppercase",
    marginBottom: 5,
  },
  eventTitle: { fontSize: 16, fontWeight: "700", marginBottom: 8 },
  infoText: { fontSize: 13, color: "#666", marginBottom: 4 },
  countryText: { fontSize: 12, color: "#999", marginTop: 4, fontWeight: "500" },
  header: { padding: 20, borderBottomWidth: 1, borderBottomColor: "#eee" },
  stats: { fontSize: 22, fontWeight: "bold" },
  subtext: { marginTop: 5 },
  empty: { textAlign: "center", marginTop: 50 },
  ticketButton: {
    marginTop: 10,
    backgroundColor: "#007AFF",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
  },
  ticketText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 14,
  },
});
