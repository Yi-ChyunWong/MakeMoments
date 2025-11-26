import EventDetailCard from "@/component/EventDetailCard";
import { CalendarContext } from "@/context/CalendarContext";
import { useEventStorage } from "@/context/EventStorageContext";
import { EventDetails } from "@/utils/event";
import { useLocalSearchParams } from "expo-router";
import { useContext, useEffect, useState } from "react";
import { ScrollView, StyleSheet, View, Linking } from "react-native";
import * as WebBrowser from 'expo-web-browser';

export default function EventDetailPage() {
  const { event: json } = useLocalSearchParams();
  const [event, setEvent] = useState<EventDetails | null>(null);
  const { addEventTo, removeEventFrom } = useEventStorage();
  const { createEvent } = useContext(CalendarContext);

  useEffect(() => {
    if (typeof json === "string") setEvent(JSON.parse(json));
  }, [json]);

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
    await createEvent(event.eventStartDate, event.eventEndDate, location, event.name, event.eventNote, event.url);
  }

  const onRegister = async (url: string | undefined | null) => {
      if (!url) {
        return;
      }
      try {
        // For iOS, this will show a browser picker (Safari, Chrome, etc.)
        // For Android, this will use the default browser or show app chooser
        await WebBrowser.openBrowserAsync(url, {
          // Optional: show title
          showTitle: true,
        });
      } catch (error) {
        console.log('Error opening browser:', error);
        // Fallback to Linking if WebBrowser fails
        try {
          await Linking.openURL(url);
        } catch (fallbackError) {
          console.log('Error', 'Could not open the URL in a browser');
        }
      }
    };

  return (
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
        />
      </ScrollView>
    </View>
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
