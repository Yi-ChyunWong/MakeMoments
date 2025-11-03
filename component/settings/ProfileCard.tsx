import React from "react";
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

//Card properties
export interface ProfileCardProps {
  userName: string;
  memberSince?: string;
  imageUri?: string;
}

export default function ProfileCard({
  userName,
  memberSince,
  imageUri
}: ProfileCardProps) {

  //Set Default images
  const eventImage = imageUri
    ? { uri: imageUri }
    : require("@/assets/images/default-profile.png");


  const memberSince2 = memberSince || "Date unknown";


  return (
    <Pressable style={({ pressed }) => [styles.container, pressed && styles.pressed]}>
      <Image
        source={eventImage}
        style={styles.imagestyle}
        resizeMode="cover"
      />

      <View style={styles.cardContent}>
        {/* hProfile details */}

        {/* User name */}
        <Text style={styles.userName} numberOfLines={2} ellipsizeMode="tail">
          {userName}
        </Text>

        {/* Time and location */}
        <View style={styles.memberSinceRow}>
            <View style={styles.detailsIcon}>
              <Text style={styles.detailsTextDate}>{memberSince2}</Text>
            </View>
        </View>

      </View>

    </Pressable>


  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: "#F5F1F1", // pale background like your design
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 6,
    alignItems: "flex-start",
    columnGap: 12,
  },

  imagestyle: {
    width: 88,
    height: 88,
    borderRadius: 100,
    backgroundColor: "#e8e8e8",
  },

  cardContent: {
    flex: 1,
    flexDirection: "column",
    color: "#222",
  },

  userName: {
    fontSize: 16,
    fontWeight: "800",
    color: "#111",
    marginBottom: 8,
    marginTop: 20,
  },

  memberSinceRow: {
    flexDirection: "column",
    alignItems: "flex-start",
  },

  detailsTextDate: {
    marginLeft: 8,
    fontSize: 12,
    color: "#222",
  },

  detailsIcon: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
  },

  pressed: {
    opacity: 0.9,
  }

})