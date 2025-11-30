import { useEventStorage } from "@/context/EventStorageContext";
import { EventDetails } from "@/utils/event";
import {
  Feather,
  FontAwesome,
  FontAwesome5,
  Ionicons,
} from "@expo/vector-icons";
import { formatInTimeZone } from "date-fns-tz";
import { useEffect, useState } from "react";
import {
  Alert,
  Image,
  Linking,
  Pressable,
  Share,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from "react-native";

function formatEventTime(startDateUTC: string, endDateUTC: string): string {
  const { timezone } = usePreferences();
  const dateFmt = "EEE, MMM d";
  const timeFmt = "h:mm a";
  const dateStr = formatInTimeZone(startDateUTC, timezone, dateFmt);
  const startTime = formatInTimeZone(startDateUTC, timezone, timeFmt);
  const endTime = formatInTimeZone(endDateUTC, timezone, timeFmt);

  return `${dateStr} · ${startTime} - ${endTime}`;
}

import MapCompDetail from "@/component/MapCompDetail";
import { usePreferences } from "@/context/PreferencesContext";

interface Props {
  event: EventDetails;
  onSave?: (ev: EventDetails, pressed: boolean) => void;
  onAddToCalendar?: (ev: EventDetails) => void;
  onRegister?: (event: EventDetails, url?: string | null) => void;
  style?: ViewStyle;
  titleFirst?: boolean;
}

export default function EventDetailCard({
  event,
  onSave,
  onAddToCalendar,
  onRegister,
  style,
  titleFirst = false,
}: Props) {
  const {
    imageLink,
    name,
    organizer,
    eventStartDate,
    eventEndDate,
    venue: { name: venueName, addressLine, longitude, latitude, city, state },
    eventInfo,
    url,
    id,
  } = event;
  const {
    addEventTo,
    removeEventFrom,
    SavedEvents,
    RegisteredEvents,
    PastEvents,
  } = useEventStorage();
  const [saved, setSaved] = useState(SavedEvents.some((e) => e.id === id));
  const [registered, setRegistered] = useState(
    RegisteredEvents.some((e) => e.id === id) ||
    PastEvents.some((e) => e.id === id)
  );
  const address = `${addressLine}, ${city}, ${state}`;
  const datetimeText = formatEventTime(eventStartDate, eventEndDate);
  const message = `${name}\n${datetimeText ?? ""}\n${venueName ?? ""}\n${url ?? ""
    }`;
  useEffect(() => {
    onSave?.(event, saved);
  }, [saved]);

  const [aspectRatio, setAspectRatio] = useState<number>(1);
  function showEventPoster(imageLink?: string) {
    // console.log("imageLink:", imageLink);
    return (
      <View style={[styles.posterWrap, { aspectRatio: aspectRatio }]}>
        {imageLink ? (
          <Image
            source={{ uri: imageLink }}
            onLoad={(e) => {
              const { width, height } = e.nativeEvent.source;
              if (width > 0 && height > 0) {
                setAspectRatio(width / height);
              }
            }}
            style={{
              width: '100%',
              aspectRatio: aspectRatio,
              borderRadius: 20,
            }}
            resizeMode="contain"
          />
        ) : (
          <View style={[styles.posterPlaceholder]}>
            <Text style={styles.posterPlaceholderText}>No image</Text>
          </View>
        )}
      </View>
    );
  }

  async function handleShare() {
    if (!url) {
      Alert.alert("This event does not have a URL.");
      return;
    }
    try {
      await Share.share({ message, url });
    } catch (err) {
      console.warn("Share failed", err);
    }
  }

  function openMap() {
    if (latitude != null && longitude != null) {
      const url = `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;
      Linking.canOpenURL(url).then((ok) => ok && Linking.openURL(url));
    } else if (address) {
      const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        address
      )}`;
      Linking.canOpenURL(url).then((ok) => ok && Linking.openURL(url));
    }
  }

  return (
    <View style={[styles.container, style]}>
      {!titleFirst && showEventPoster(imageLink)}

      {/* Organizer */}
      {organizer ? (
        <Text style={styles.organizer}>Events by {organizer}</Text>
      ) : null}

      {/* name */}
      <Text style={styles.title}>{name}</Text>

      {/* Date/time */}
      {datetimeText ? (
        <Text style={styles.datetime}>{datetimeText}</Text>
      ) : null}

      {/* CTA row */}
      <View style={styles.ctaRow}>
        <Pressable
          style={[styles.ctaButton, !url && styles.ctaButton_disabled]}
          onPress={() => {
            onRegister?.(event, url);
            setRegistered((r) => true);
          }}
        >
          <FontAwesome5
            name="ticket-alt"
            size={18}
            color={registered ? "#ff6600" : "#111"}
          />
          <Text style={styles.ctaText}>Register</Text>
        </Pressable>

        <Pressable
          style={styles.ctaButton}
          onPress={() => onAddToCalendar?.(event)}
        >
          <Feather name="calendar" size={20} color="#111" />
          <Text style={styles.ctaText}>Add to calendar</Text>
        </Pressable>

        <Pressable
          onPress={() => setSaved((s) => !s)}
          style={({ pressed }) => [
            styles.ctaButton,
            pressed && { opacity: 0.6 },
          ]}
        >
          <FontAwesome
            name={saved ? "bookmark" : "bookmark-o"} // solid vs outline
            size={20}
            color={saved ? "#ff6600" : "#111"}
          />
          <Text style={styles.ctaText}>{saved ? "Saved" : "Save"}</Text>
        </Pressable>

        <Pressable
          style={[styles.ctaButton, !url && styles.ctaButton_disabled]}
          onPress={handleShare}
        >
          <Ionicons name="share-outline" size={20} color="#111" />
          <Text style={styles.ctaText}>Share</Text>
        </Pressable>
      </View>

      {titleFirst && showEventPoster(imageLink)}

      {/* Location + map */}
      <View style={styles.locationWrap}>
        <Text style={styles.locationLabel}>{venueName ?? "Location"}</Text>
        <Text style={styles.locationAddress}>{address}</Text>

        <Pressable
          onPress={openMap}
          style={styles.mapThumbWrap}
          accessibilityRole="button"
        >
          {latitude && longitude && !titleFirst ? (
            <View style={{ marginTop: 10, marginBottom: 20 }}>
              <MapCompDetail
                latitude={latitude}
                longitude={longitude}
                title={venueName ?? "Event location"}
              />
            </View>
          ) : null}
        </Pressable>
      </View>

      {/* About / description */}
      <View style={styles.aboutWrap}>
        <Text style={styles.sectionTitle}>About Event</Text>
        <Text style={styles.description}>
          {eventInfo ?? "No description available."}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingTop: 4,
  },
  posterWrap: {
    width: '100%',
    borderRadius: 20,
    // overflow: 'hidden',
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  posterPlaceholder: {
    backgroundColor: "#f0f0f0",
  },
  posterPlaceholderText: {
    color: "#999",
    padding: 24,
  },

  organizer: {
    fontSize: 12,
    color: "#666",
    marginBottom: 6,
  },

  title: {
    fontSize: 20,
    fontWeight: "800",
    marginBottom: 6,
    color: "#111",
  },

  datetime: {
    fontSize: 13,
    color: "#444",
    marginBottom: 12,
  },

  ctaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 8,
    marginBottom: 12,
  },

  ctaButton: {
    flex: 1,
    minWidth: 80,
    maxWidth: 90,
    paddingVertical: 12,
    marginHorizontal: 2,
    borderRadius: 12,
    backgroundColor: "#f7f5f5",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "column",
    gap: 6,
    minHeight: 80,
  },

  ctaButton_disabled: {
    opacity: 0.6,
  },

  ctaText: {
    fontSize: 13,
    fontWeight: "500",
    color: "#111",
    textAlign: "center",
    lineHeight: 16,
  },

  locationWrap: {
    marginTop: 6,
    marginBottom: 12,
  },
  locationLabel: {
    fontSize: 13,
    fontWeight: "700",
    color: "#222",
    marginBottom: 4,
  },
  locationAddress: { fontSize: 12, color: "#666", marginBottom: 8 },

  mapThumbWrap: {
    borderRadius: 8,
    overflow: "hidden",
  },
  mapThumb: {
    width: "100%",
    height: 140,
    backgroundColor: "#e8f5ff",
  },
  mapPlaceholder: {
    backgroundColor: "#eef6ff",
    alignItems: "center",
    justifyContent: "center",
  },
  mapPlaceholderText: { color: "#007aff" },

  aboutWrap: {
    marginTop: 8,
    paddingBottom: 24,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 8,
  },
  description: {
    fontSize: 13,
    color: "#333",
    lineHeight: 20,
  },
});
