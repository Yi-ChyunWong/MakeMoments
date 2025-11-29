import { usePreferences } from "@/context/PreferencesContext";
import { EventDetails } from "@/utils/event";
import { FontAwesome, MaterialIcons } from "@expo/vector-icons";
import { formatInTimeZone } from "date-fns-tz";
import { useRouter } from "expo-router";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { useEffect, useState } from "react";
import EventDetailElement from "./EventDetailElement";

function formatEventTime(startDateUTC: string, endDateUTC: string): string {
  const { timezone } = usePreferences();
  // const tz = "America/New_York";
  // const dateFmt = "EEE, MMM d";
  const timeFmt = "h:mm a";

  // const dateStr = formatInTimeZone(startDateUTC, timezone, dateFmt);
  const startTime = formatInTimeZone(startDateUTC, timezone, timeFmt);
  const endTime = formatInTimeZone(endDateUTC, timezone, timeFmt);

  return `${startTime} - ${endTime}`;
}

interface EventCardProps {
  event: EventDetails;
  tabName: "explore" | "you";
  directToNewPage: boolean;
  handlePress?: (event: EventDetails) => void;
}

export default function EventCard({ event, tabName, directToNewPage, handlePress }: EventCardProps) {
  const { name, eventStartDate, eventEndDate, venue, imageLink, id, api } =
    event;
  const [showDetails, setShowDetails] = useState<boolean>(false);
  //Set Default images
  const eventImage = imageLink
    ? { uri: imageLink }
    : require("@/assets/images/default-event-image.png");
  const router = useRouter();

  useEffect(() => {
    setShowDetails(false);
  }, [event]);

  if (showDetails && !directToNewPage) {
    console.log("show details is true");
    return (
      <EventDetailElement event={event} />
    )
  }

  return (
    <Pressable
      style={({ pressed }) => [
        styles.container,
        pressed && styles.pressed,
      ]}
      onPress={() => {
        handlePress && handlePress(event);
        if (directToNewPage) {
          router.push({
            pathname: `/(${tabName})/event-detail`,
            params: { event: JSON.stringify(event) }
          })
        } else {
          setShowDetails(true);
        }
      }}
    >
      <Image
        source={eventImage}
        style={styles.imagestyle}
        resizeMode="cover"
      />

      <View style={styles.cardContent}>
        {/* Title */}
        <Text style={styles.title} numberOfLines={2} ellipsizeMode="tail">
          {name}
        </Text>

        {/* Time and location */}
        <View style={styles.detailsRow}>
          <View style={styles.detailsIconTime}>
            <MaterialIcons name="schedule" size={14} />
            <Text style={styles.detailsTextTime}>
              {formatEventTime(eventStartDate, eventEndDate)}
            </Text>
          </View>

          {venue.name ? (
            <View style={styles.detailsIconLocation}>
              <FontAwesome name="map-marker" size={14} />
              <Text
                style={styles.detailsTextLocation}
                numberOfLines={1}
                ellipsizeMode="tail"
              >
                {venue.name}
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
    width: "100%",
    flexDirection: "column",
    alignItems: "flex-start",
  },

  detailsIconTime: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
  },

  detailsIconLocation: {
    width: "100%",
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
