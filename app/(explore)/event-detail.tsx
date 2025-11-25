import EventDetailCard from "@/component/EventDetailCard";
import { CalendarContext } from "@/context/CalendarContext";
import { useEventStorage } from "@/context/EventStorageContext";
import { EventDetails } from "@/utils/event";
import { useLocalSearchParams } from "expo-router";
import { useContext, useEffect, useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";

export default function EventDetailPage() {
  const { event: json } = useLocalSearchParams();
  const [event, setEvent] = useState<EventDetails | null>(null);
  const { addEventTo, removeEventFrom } = useEventStorage();
  const { calendars, createEvent } = useContext(CalendarContext);
  // console.log("calendars: ", calendars);
  console.log("calendar[0]id: ", calendars[0]['id']);
  const calendarId = calendars[0]['id'];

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
    const newEventId = await createEvent(calendarId, event.eventStartDate, event.eventEndDate, location, event.name, event.eventNote);
    console.log("new event id:", newEventId);
  }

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
          onRegister={(url) => console.log("Register link:", url)}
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
