import EventDetailCard from "@/component/EventDetailCard";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { getEventDetails, EventDetails } from '@/utils/ticketmaster';
import { useState, useEffect } from "react";

export default function EventDetailPage() {
  const {id} = useLocalSearchParams<{id: string}>();
  const [event, setEvent] = useState<EventDetails | null>(null);

  useEffect(() => {
    const loadEventDetails = async () => {
      const data = await getEventDetails(id);
      if (!data) { // used for sample event
        setEvent(sampleEvent);
      } else {
        setEvent(data);
      }
    }
    loadEventDetails();
  }, [id]);

  const sampleEvent: EventDetails = {
    name: "Massive Scale Training & Inference Panel + Networking",
    url: "https://www.ticketmaster.com/event/example",
    imageLink: "https://picsum.photos/800/400",
    organizer: "TensorWave",
    salesStartDate: "", // UTC TIME
    salesEndDate: "", // UTC TIME
    segmentName: "Unknown",
    eventStartDate: "2025-11-12T21:55:00Z", // UTC TIME
    eventEndDate: "2025-11-12T23:55:00Z", // UTC TIME
    timezone: "America/New_York",
    eventInfo: "Join us for an engaging afternoon bringing together thought leaders to discuss massive-scale model training, followed by a networking session with drinks and snacks.",
    eventNote: "",
    venue: {
      name: "Cloudflare Headquarter",
      postalCode: "94402",
      city: "San Francisco",
      state: "CA",
      country: "United States",
      addressLine: "101 Townsend St",
      longitude: -122.4193,
      latitude: 37.7786,
    },
  }
  if (!event) {
    return (
      <View style={styles.container}></View>
    )
  }

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <EventDetailCard
          event={event}
          onSave={(ev) => console.log("Saved:", ev.name)}
          onAddToCalendar={(ev) => console.log("Add to calendar:", ev.name)}
          onRegister={(url) => console.log("Register link:", url)}
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff"
  },
  scrollContent: { 
    paddingBottom: 60, 
    paddingTop: 8 
  },
});
