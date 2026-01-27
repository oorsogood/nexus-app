import PostCard from "@/components/PostCard";
import Colors from "@/constants/Colors";
import { MOCK_POSTS } from "@/constants/MockData";
import { useRouter } from "expo-router"; // 2. Add useRouter
import { FlatList, StyleSheet, TouchableOpacity, View } from "react-native";

export default function HomeFeed() {
  const router = useRouter(); // 3. Initialize the router
  const themeColors = Colors.light;

  return (
    <View style={{ flex: 1, backgroundColor: themeColors.background }}>
      <FlatList
        data={MOCK_POSTS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          /* 4. Wrap the card with navigation logic */
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() =>
              router.push({
                pathname: "/artist/[id]",
                params: { id: item.id, name: item.artistName },
              })
            }
          >
            <PostCard post={item} />
          </TouchableOpacity>
        )}
        contentContainerStyle={{ paddingVertical: 10 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8F8F8" },
});
