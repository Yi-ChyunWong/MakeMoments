import EventDetailCard from "@/component/EventDetailCard";
import { useEventStorage } from "@/context/EventStorageContext";
import { EventDetails } from "@/utils/event";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";

export default function EventDetailPage() {
  const { event: json } = useLocalSearchParams();
  const { addEventTo, removeEventFrom } = useEventStorage();

  useEffect(() => {
    if (typeof json === "string") setEvent(JSON.parse(json));
  }, [json]);

  const [event, setEvent] = useState<EventDetails | null>(null);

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

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <EventDetailCard
          event={event}
          onSave={onSavePress}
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
