import EventDetailCard from "@/component/EventDetailCard";
import { EventDetails } from "@/utils/event";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";

export default function EventDetailPage() {
  const { event: json } = useLocalSearchParams();

  useEffect(() => {
    if (typeof json === "string") setEvent(JSON.parse(json));
  }, [json]);
  const [event, setEvent] = useState<EventDetails | null>(null);

  if (!event) {
    return <View style={styles.container}></View>;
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
    backgroundColor: "#fff",
  },
  scrollContent: {
    paddingBottom: 60,
    paddingTop: 8,
  },
});
