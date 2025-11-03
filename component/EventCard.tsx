import { FontAwesome, MaterialIcons } from "@expo/vector-icons";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

//Card properties
export interface EventCardProps {
  title: string;
  host?: string;
  time: string;
  date: Date;
  location: string;
  imageUri?: string;
  hostUri?: string;
}

export default function EventCard({
  title,
  host,
  time,
  location,
  imageUri,
  hostUri,
}: EventCardProps) {
  //Set Default images
  const eventImage = imageUri
    ? { uri: imageUri }
    : require("@/assets/images/default-event-image.png");

  const hostImage = hostUri
    ? { uri: hostUri }
    : require("@/assets/images/icon.png");

  const hostName = host || "Unknown host";

  return (
    <Pressable
      style={({ pressed }) => [styles.container, pressed && styles.pressed]}
    >
      <Image source={eventImage} style={styles.imagestyle} resizeMode="cover" />

      <View style={styles.cardContent}>
        {/* host row: small circle logo + host name */}
        {/* <View style={styles.hostRow}>
          <Image
            source={hostImage}
            style={styles.hostLogo}
            resizeMode="cover"
          />
          <Text style={styles.hostText} numberOfLines={1} ellipsizeMode="tail">
            {hostName}
          </Text>
        </View> */}

        {/* Title */}
        <Text style={styles.title} numberOfLines={2} ellipsizeMode="tail">
          {title}
        </Text>

        {/* Time and location */}
        <View style={styles.detailsRow}>
          {time ? (
            <View style={styles.detailsIconTime}>
              <MaterialIcons name="schedule" size={14} />
              <Text style={styles.detailsTextTime}>{time}</Text>
            </View>
          ) : null}

          {location ? (
            <View style={styles.detailsIconLocation}>
              <FontAwesome name="map-marker" size={14} />
              <Text
                style={styles.detailsTextLocation}
                numberOfLines={1}
                ellipsizeMode="tail"
              >
                {location}
              </Text>
            </View>
          ) : null}
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: "#F5F1F1", // pale background like your design
    // backgroundColor: "white",
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 6,
    // alignItems: "center",
    alignItems: "flex-start",
    columnGap: 12,
  },

  imagestyle: {
    width: 96,
    height: 72,
    borderRadius: 10,
    backgroundColor: "#e8e8e8",
    // objectFit: "contain",
  },

  hostText: {
    fontSize: 14,
    color: "#333",
    fontWeight: "600",
  },

  pressed: {
    opacity: 0.9,
  },

  hostRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
  },

  hostLogo: {
    width: 20,
    height: 20,
    borderRadius: 10,
    marginRight: 8,
    backgroundColor: "#fff",
  },

  title: {
    fontSize: 16,
    fontWeight: "800",
    color: "#111",
    marginBottom: 8,
  },

  detailsRow: {
    flexDirection: "column",
    alignItems: "flex-start",
  },

  detailsIconTime: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
  },

  detailsIconLocation: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
    marginLeft: 3,
  },

  detailsTextTime: {
    marginLeft: 8,
    fontSize: 14,
    color: "#222",
  },

  detailsTextLocation: {
    marginLeft: 8,
    fontSize: 14,
    color: "#222",
    paddingLeft: 4,
  },

  cardContent: {
    flex: 1,
    flexDirection: "column",
    color: "#222",
  },
});
