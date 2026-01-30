import Colors from "@/constants/Colors";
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
  ActivityIndicator,
} from "react-native";

export default function ExploreScreen() {
  const router = useRouter();
  const themeColors = Colors.light;

  // State management for search and results
  const [searchQuery, setSearchQuery] = useState("");
  const [artistResult, setArtistResult] = useState<any>(null);
  const [eventResults, setEventResults] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Manual search function triggered by Enter or Search icon
  const handleSearch = async () => {
    if (searchQuery.trim().length < 2) return;

    setIsLoading(true);
    try {
      // Fetch combined results (Artist + Events) from your backend
      const response = await fetch(
        `http://192.168.1.153:3000/api/search/all/${encodeURIComponent(
          searchQuery
        )}`
      );
      const data = await response.json();

      // Update state with dynamic data from Ticketmaster
      setArtistResult(data.artist);
      setEventResults(data.events);
    } catch (error) {
      console.error("Search API failed:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Component to render each item (Artist Community or Event Ticket)
  const renderItem = ({ item }: { item: any }) => {
    if (item.type === "ARTIST") {
      // Artist Row: Leads to the Community page
      return (
        <TouchableOpacity
          activeOpacity={0.7}
          style={[styles.artistRow, { backgroundColor: themeColors.card }]}
          onPress={() =>
            // Logic identical to HomeFeed
            router.push({
              pathname: "/artist/[id]",
              params: { id: item.id, name: item.name, image: item.imageUrl },
            })
          }
        >
          <Image source={{ uri: item.imageUrl }} style={styles.artistImage} />
          <View style={styles.infoContainer}>
            <Text style={[styles.artistName, { color: themeColors.text }]}>
              {item.name}
            </Text>
            <Text style={styles.communitySubtext}>Official Community</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color="#ccc" />
        </TouchableOpacity>
      );
    } else {
      // Event Row: Leads to the Ticket Details page
      return (
        <TouchableOpacity
          style={[styles.eventRow, { backgroundColor: themeColors.card }]}
          onPress={() => router.push(`/event/${item.id}`)}
        >
          <View style={styles.eventDateBox}>
            <Text style={[styles.eventDateText, { color: themeColors.tint }]}>
              {item.date?.split("-")[1]}/{item.date?.split("-")[2]}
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
              📍 {item.venue}, {item.city}
            </Text>
          </View>
          <View style={styles.ticketTag}>
            <Text style={styles.ticketTagText}>Tickets</Text>
          </View>
        </TouchableOpacity>
      );
    }
  };

  // Combine artist and events into one list for FlatList
  const combinedData = artistResult
    ? [artistResult, ...eventResults]
    : eventResults;

  return (
    <View
      style={[styles.container, { backgroundColor: themeColors.background }]}
    >
      {/* Search Bar Section */}
      <View
        style={[styles.searchContainer, { backgroundColor: themeColors.card }]}
      >
        <TouchableOpacity onPress={handleSearch}>
          <Ionicons
            name="search"
            size={20}
            color="#888"
            style={styles.searchIcon}
          />
        </TouchableOpacity>
        <TextInput
          style={[styles.searchInput, { color: themeColors.text }]}
          placeholder="Search for artists or cities..."
          placeholderTextColor="#999"
          value={searchQuery}
          onChangeText={setSearchQuery}
          clearButtonMode="while-editing"
          returnKeyType="search" // Changes keyboard Enter to "Search"
          onSubmitEditing={handleSearch} // Trigger search on Enter
        />
        {isLoading && (
          <ActivityIndicator size="small" color={themeColors.tint} />
        )}
      </View>

      <FlatList
        data={combinedData}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingHorizontal: 15, paddingBottom: 20 }}
        ListEmptyComponent={
          !isLoading && searchQuery ? (
            <Text style={styles.noResultsText}>
              No artists or events found.
            </Text>
          ) : null
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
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
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
  },
  // Artist UI
  artistRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    borderRadius: 15,
    marginBottom: 15,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  artistImage: {
    width: 60,
    height: 60,
    borderRadius: 30, // Makes it a circle
    marginRight: 15,
  },
  artistName: {
    fontSize: 18,
    fontWeight: "bold",
  },
  communitySubtext: {
    fontSize: 13,
    color: "#1877F2", // Brand Blue color
    marginTop: 4,
    fontWeight: "600",
  },
  // Event UI
  eventRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    borderRadius: 12,
    marginBottom: 10,
    borderLeftWidth: 4,
    borderLeftColor: "#1877F2",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 1,
  },
  eventDateBox: {
    width: 50,
    alignItems: "center",
    marginRight: 15,
  },
  eventDateText: {
    fontSize: 14,
    fontWeight: "bold",
  },
  eventTitle: {
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 2,
  },
  subtext: {
    fontSize: 13,
    color: "#888",
  },
  infoContainer: {
    flex: 1,
  },
  ticketTag: {
    backgroundColor: "#E7F3FF",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  ticketTagText: {
    fontSize: 11,
    color: "#1877F2",
    fontWeight: "bold",
  },
  noResultsText: {
    textAlign: "center",
    color: "#999",
    marginTop: 40,
    fontSize: 15,
  },
});
