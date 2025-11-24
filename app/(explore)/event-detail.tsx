import EventDetailCard from "@/component/EventDetailCard";
import { CalendarContext } from "@/context/CalendarContext";
import { useLocalSearchParams } from "expo-router";
import { useContext, useEffect, useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { EventDetails } from "@/utils/event";

export default function EventDetailPage() {
  const { event: json } = useLocalSearchParams();
  const [event, setEvent] = useState<EventDetails | null>(null);
  const { calendars, createEvent } = useContext(CalendarContext);
  // console.log("calendars: ", calendars);
  console.log("calendar[0]id: ", calendars[0]['id']);
  const calendarId = calendars[0]['id'];

  useEffect(() => {
    if (typeof json === "string") setEvent(JSON.parse(json));
  }, [json]);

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
          onSave={(ev) => console.log("Saved:", ev.name)}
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
