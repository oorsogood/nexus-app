import Colors from "@/constants/Colors";
import {
  ALL_ARTISTS,
  Artist,
  ArtistEvent,
  MOCK_EVENTS,
} from "@/constants/MockData";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function ExploreScreen() {
  const router = useRouter();
  const themeColors = Colors.light;
  const [searchQuery, setSearchQuery] = useState("");

  // 1. Filter Artists based on Name
  const matchedArtists = ALL_ARTISTS.filter((artist) =>
    artist.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // 2. Filter Events based on City, Country, or Artist Name
  const matchedEvents = MOCK_EVENTS.filter(
    (event) =>
      event.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.artistName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // 3. Define what to render for each item type
  const renderItem = ({ item }: { item: Artist | ArtistEvent }) => {
    // Check if it's an Artist or an Event based on properties
    if ("agency" in item) {
      // Render Artist Row
      return (
        <TouchableOpacity
          style={[styles.artistRow, { backgroundColor: themeColors.card }]}
          onPress={() =>
            router.push({
              pathname: "/artist/[id]",
              params: { id: item.id, name: item.name },
            })
          }
        >
          <Image source={{ uri: item.imageUrl }} style={styles.artistImage} />
          <View style={styles.infoContainer}>
            <Text style={[styles.artistName, { color: themeColors.text }]}>
              {item.name}
            </Text>
            <Text style={styles.subtext}>
              {item.agency} • Official Community
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color="#ccc" />
        </TouchableOpacity>
      );
    } else {
      // Render Event Row
      return (
        <TouchableOpacity
          style={[styles.eventRow, { backgroundColor: themeColors.card }]}
          onPress={() =>
            router.push({
              pathname: "/event/[id]",
              params: { id: item.id },
            })
          }
        >
          <View style={styles.eventDateBox}>
            <Text style={[styles.eventDateText, { color: themeColors.tint }]}>
              {item.date.split("-")[1]}/{item.date.split("-")[2]}
            </Text>
          </View>
          <View style={styles.infoContainer}>
            <Text
              style={[styles.eventTitle, { color: themeColors.text }]}
              numberOfLines={1}
            >
              {item.title}
            </Text>
            <Text style={styles.subtext}>
              📍 {item.location}, {item.city}
            </Text>
          </View>
          <View style={styles.artistTag}>
            <Text style={styles.artistTagText}>{item.artistName}</Text>
          </View>
        </TouchableOpacity>
      );
    }
  };

  return (
    <View
      style={[styles.container, { backgroundColor: themeColors.background }]}
    >
      {/* Search Input Section */}
      <View
        style={[styles.searchContainer, { backgroundColor: themeColors.card }]}
      >
        <Ionicons
          name="search"
          size={20}
          color="#888"
          style={styles.searchIcon}
        />
        <TextInput
          style={[styles.searchInput, { color: themeColors.text }]}
          placeholder="Search artists, cities, or countries..."
          placeholderTextColor="#666"
          value={searchQuery}
          onChangeText={setSearchQuery}
          clearButtonMode="while-editing"
        />
      </View>

      {/* Combined Results List */}
      <FlatList
        data={searchQuery ? [...matchedArtists, ...matchedEvents] : []}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListHeaderComponent={
          searchQuery ? (
            <Text style={styles.resultCount}>
              Found {matchedArtists.length} artists and {matchedEvents.length}{" "}
              events
            </Text>
          ) : (
            <View style={styles.placeholderContainer}>
              <Ionicons name="map-outline" size={60} color="#ccc" />
              <Text style={styles.placeholderText}>
                Search for your favorite artist{"\n"}or a city to find events!
              </Text>
            </View>
          )
        }
        contentContainerStyle={{ paddingHorizontal: 15 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    margin: 15,
    paddingHorizontal: 12,
    borderRadius: 12,
    height: 50,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  searchIcon: { marginRight: 8 },
  searchInput: { flex: 1, fontSize: 16 },
  resultCount: { fontSize: 13, color: "#888", marginBottom: 15, marginLeft: 5 },
  // Artist UI
  artistRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    borderRadius: 12,
    marginBottom: 10,
  },
  artistImage: { width: 45, height: 45, borderRadius: 22.5, marginRight: 12 },
  artistName: { fontSize: 16, fontWeight: "bold" },
  // Event UI
  eventRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    borderRadius: 12,
    marginBottom: 10,
    borderLeftWidth: 4,
    borderLeftColor: "#1877F2", // Visual cue for events
  },
  eventDateBox: { width: 45, alignItems: "center", marginRight: 12 },
  eventDateText: { fontSize: 14, fontWeight: "bold" },
  eventTitle: { fontSize: 15, fontWeight: "600" },
  subtext: { fontSize: 12, color: "#888", marginTop: 2 },
  infoContainer: { flex: 1 },
  artistTag: {
    backgroundColor: "#f0f2f5",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  artistTagText: { fontSize: 10, color: "#65676B", fontWeight: "bold" },
  // Placeholder
  placeholderContainer: { alignItems: "center", marginTop: 100 },
  placeholderText: {
    textAlign: "center",
    color: "#999",
    marginTop: 15,
    lineHeight: 20,
  },
});
