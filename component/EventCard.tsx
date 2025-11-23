import { FontAwesome, MaterialIcons } from "@expo/vector-icons";
import { Link } from "expo-router";
import { Image, Pressable, StyleSheet, Text, View, } from "react-native";

//Card properties
export interface EventCardProps {
  title: string;
  id: string;
  host?: string;
  time: string;
  date: Date;
  location: string;
  longitude: number;
  latitude: number;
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
  id,
}: EventCardProps) {
  //Set Default images
  const eventImage = imageUri
    ? { uri: imageUri }
    : require("@/assets/images/default-event-image.png");

  return (
    <Link 
      href={{pathname: '/(explore)/event-detail', params: {id}}}
      style={styles.container}
      asChild
    >
      <Pressable
        style={({ pressed }) => [ pressed && styles.pressed]}
      >
        <Image source={eventImage} style={styles.imagestyle} resizeMode="cover" />

        <View style={styles.cardContent}>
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
    </Link>
    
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

  pressed: {
    opacity: 0.9,
  },

  title: {
    fontSize: 16,
    fontWeight: "800",
    color: "#111",
    marginBottom: 8,
  },

  detailsRow: {
    width: '100%',
    flexDirection: "column",
    alignItems: "flex-start",
  },

  detailsIconTime: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
  },

  detailsIconLocation: {
    width: '100%',
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
    paddingLeft: 3,
    paddingRight: 20,
    columnGap: 12,
  },

  detailsTextTime: {
    marginLeft: 8,
    fontSize: 14,
    color: "#222",
  },

  detailsTextLocation: {
    fontSize: 14,
    color: "#222",
  },

  cardContent: {
    flex: 1,
    color: "#222",
  },
});
