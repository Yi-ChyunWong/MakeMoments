import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { ScrollView, Pressable, Text, View, StyleSheet } from "react-native";
import EventDetailCard from "@/component/EventDetailCard";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function EventDetailPage() {
  const router = useRouter();

  const sampleEvent = {
    imageUrl: "https://picsum.photos/800/400",
    title: "Massive Scale Training & Inference Panel + Networking",
    organizer: "TensorWave",
    datetimeText: "Tue, Oct 21 · 6:00 PM - 9:00 PM",
    venueName: "101 Townsend St",
    address: "San Francisco, CA 94107",
    lat: 37.7786,
    lon: -122.4193,
    description:
      "Join us for an engaging afternoon bringing together thought leaders to discuss massive-scale model training, followed by a networking session with drinks and snacks.",
    registerUrl: "https://www.ticketmaster.com/event/example",
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Pressable
          hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
          onPress={() => {
            const canGo = typeof router.canGoBack === "function" ? router.canGoBack() : false;
            if (canGo) {
              router.back();
            } else {
              router.push("../index");
            }
          }}
          style={({ pressed }) => [styles.backBtn, pressed && styles.backBtnPressed]}
          accessibilityRole="button"
          accessibilityLabel="Back"
        >
          <Ionicons name="chevron-back" size={20} color="#111" />
        </Pressable>

        <Text style={styles.headerTitle}>Event Details</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <EventDetailCard
          event={sampleEvent}
          onSave={(ev) => console.log("Saved:", ev.title)}
          onAddToCalendar={(ev) => console.log("Add to calendar:", ev.title)}
          onRegister={(url) => console.log("Register link:", url)}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#fff" },
  scrollContent: { paddingBottom: 60, paddingTop: 8 },
  cardWrap: {
    position: "relative",
    marginHorizontal: 14,
    marginTop: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(255,255,255)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
  },
  backBtnPressed: { opacity: 0.85 },
  header: {
    width: "100%",
    height: 56,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    backgroundColor: "transparent",
    zIndex: 10,
    elevation: 10,
  },
  headerTitle: {
    flex: 1,
    textAlign: "center",
    fontSize: 16,
    fontWeight: "700",
    marginRight: 36,
  },
});
