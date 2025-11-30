import EventDetailCard from "@/component/EventDetailCard";
import { CalendarContext } from "@/context/CalendarContext";
import { useEventStorage } from "@/context/EventStorageContext";
import { EventDetails } from "@/utils/event";

import * as WebBrowser from "expo-web-browser";
import { useContext } from "react";
import { Alert, Linking, ScrollView, StyleSheet, View } from "react-native";

interface EventDetailElementProps {
  event: EventDetails;
  titleFirst?: boolean;
  bottomSheetScroll?: boolean;
}

export default function EventDetailElement({
  event,
  titleFirst = false,
  bottomSheetScroll = false,
}: EventDetailElementProps) {
  const { addEventTo, removeEventFrom } = useEventStorage();
  const { createEvent } = useContext(CalendarContext);

  const onSavePress = async (event: EventDetails, pressed: boolean) => {
    if (pressed) {
      await addEventTo(event, "saved");
      console.log("Saved:", event.name);
    } else {
      await removeEventFrom(event.id, "saved");
      console.log("Unsaved:", event.name);
    }
  };

  if (!event) {
    return <View style={styles.container}></View>;
  }

  const onAddToCalendar = async (event: EventDetails) => {
    console.log("adding to calendar");
    const location: string = `${event.venue.addressLine}, ${event.venue.city}, ${event.venue.state}`;
    await createEvent(
      event.eventStartDate,
      event.eventEndDate,
      location,
      event.name,
      event.eventNote,
      event.url
    );
  };

  const onRegister = async (
    event: EventDetails,
    url: string | undefined | null
  ) => {
    await addEventTo(event, "registered");
    console.log("Registered:", event.name);
    if (!url) {
      Alert.alert("This event does not have a URL.");
      return;
    }
    try {
      await WebBrowser.openBrowserAsync(url, {
        showTitle: true,
      });
    } catch (error) {
      console.log("Error opening browser:", error);
      // Fallback to Linking if WebBrowser fails
      try {
        await Linking.openURL(url);
      } catch (fallbackError) {
        console.log("Error", "Could not open the URL in a browser");
      }
    }
  };

  return (
    <>
      {!bottomSheetScroll && (
        <View style={styles.container}>
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            <EventDetailCard
              event={event}
              onSave={onSavePress}
              onAddToCalendar={onAddToCalendar}
              onRegister={onRegister}
              titleFirst={titleFirst}
            />
          </ScrollView>
        </View>
      )}
      {bottomSheetScroll && (
        <View style={styles.container}>
          <EventDetailCard
            event={event}
            onSave={onSavePress}
            onAddToCalendar={onAddToCalendar}
            onRegister={onRegister}
            titleFirst={titleFirst}
          />
        </View>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  scrollContent: {
    paddingBottom: 60,
    paddingTop: 8,
  },
});
