import Colors from "@/constants/Colors";
import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

// 1. Define the Post data structure for TypeScript
export interface Post {
  id: string;
  artistName: string;
  username: string;
  content: string;
  likes: number;
  timestamp: string;
  userLevel: "Beginner" | "Expert" | "Professional";
}

export default function PostCard({ post }: { post: Post }) {
  // Force light palette for design
  const themeColors = Colors.light;

  // Logic for conditional styling (Honor System)
  const isProfessional = post.userLevel === "Professional";

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: themeColors.card,
          borderColor: "#E5E7EB",
          borderWidth: 1,
        },
      ]}
    >
      {/* Header Section: Avatar and User Info */}
      <View style={styles.header}>
        <View style={[styles.avatar, { backgroundColor: "#E1E1E1" }]} />
        <View style={styles.headerText}>
          <Text style={[styles.username, { color: themeColors.text }]}>
            {post.username}
          </Text>
          {/* Use 'tint' color (Blue) for functional labels */}
          <Text style={[styles.badge, { color: themeColors.tint }]}>
            {post.userLevel} Fan {isProfessional ? "🏆" : ""}
          </Text>
        </View>
      </View>

      {/* Content Section: Artist Tag and Post Text */}
      <Text style={[styles.artistTag, { color: themeColors.tint }]}>
        @{post.artistName}
      </Text>
      <Text style={[styles.content, { color: themeColors.text }]}>
        {post.content}
      </Text>

      {/* Footer Section: Interactions and Metadata */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.action} activeOpacity={0.7}>
          <Ionicons name="heart-outline" size={20} color={themeColors.text} />
          <Text style={[styles.actionText, { color: themeColors.text }]}>
            {post.likes}
          </Text>
        </TouchableOpacity>

        {/* Reduce opacity for secondary information like timestamps */}
        <Text style={[styles.time, { color: themeColors.text, opacity: 0.5 }]}>
          {post.timestamp}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 15,
    marginVertical: 8,
    padding: 15,
    borderRadius: 12,
    // Shadow styling for Light Mode depth
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  headerText: {
    flex: 1,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },
  username: {
    fontWeight: "700",
    fontSize: 16,
    letterSpacing: -0.3,
  },
  badge: {
    fontSize: 11,
    fontWeight: "600",
    marginTop: 2,
  },
  artistTag: {
    fontWeight: "600",
    marginBottom: 6,
    fontSize: 15,
  },
  content: {
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 10,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
    paddingTop: 10,
    // Hairline divider for a clean mobile feel
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "rgba(128, 128, 128, 0.2)",
  },
  action: {
    flexDirection: "row",
    alignItems: "center",
  },
  actionText: {
    marginLeft: 6,
    fontSize: 13,
    fontWeight: "500",
  },
  time: {
    fontSize: 12,
    fontWeight: "400",
  },
});
