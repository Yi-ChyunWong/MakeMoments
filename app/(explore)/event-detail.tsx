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
      setEvent(data);
    }
    loadEventDetails();
  }, [id]);

  // const sampleEvent = {
  //   imageUrl: "https://picsum.photos/800/400",
  //   title: "Massive Scale Training & Inference Panel + Networking",
  //   organizer: "TensorWave",
  //   datetimeText: "Tue, Oct 21 · 6:00 PM - 9:00 PM",
  //   venueName: "101 Townsend St",
  //   address: "San Francisco, CA 94107",
  //   lat: 37.7786,
  //   lon: -122.4193,
  //   description:
  //     "Join us for an engaging afternoon bringing together thought leaders to discuss massive-scale model training, followed by a networking session with drinks and snacks.",
  //   registerUrl: "https://www.ticketmaster.com/event/example",
  // };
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
