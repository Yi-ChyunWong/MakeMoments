import EventCard from "@/component/EventCard";
import LogoRow from "@/component/LogoRow";
import MapBottomSheet, { MapBottomSheetRef } from "@/component/map/MapBottomSheet";
import YouMap from "@/component/map/you-map";
import YouTop from "@/component/you/YouTop";
import { useEventStorage } from "@/context/EventStorageContext";
import { Ionicons } from "@expo/vector-icons";
import { useRef, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  const [isMapView, setIsMapView] = useState(false);
  const [youStatus, setYouStatus] = useState(2);
  const [input, setInput] = useState<string>("");
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const [bottomSheetIndex, setBottomSheetIndex] = useState(0);
  const bottomSheetRef = useRef<MapBottomSheetRef>(null);
  const { SavedEvents, RegisteredEvents, PastEvents } = useEventStorage();


  const handleMarkerPress = (eventid: string) => {
    console.log("Marker pressed with eventid:", eventid);
    setSelectedEventId(eventid);
    bottomSheetRef.current?.snapToPosition(300);
  }

  const handleSnapChange = (index: number) => {
    console.log("Bottom sheet snapped to index:", index);
    setBottomSheetIndex(index);
  }

  const handleCloseDetails = () => {
    setSelectedEventId(null);
    bottomSheetRef.current?.snapToIndex(0);
  }

  /* 
  Todo: 
  Fetch events from storage
  Handle Marker Press to render Event Card
  Handle Bottom Sheet to render Event Details
  Handle Map to Zoom to event location
  */

  return (
    <>
      {isMapView && (
        <>
          <YouMap onMarkerPress={handleMarkerPress}>
            <LogoRow
              isMapView={isMapView}
              setIsMapView={setIsMapView}
              input={input}
              setInput={setInput}
            />
            <YouTop youStatus={youStatus} setYouStatus={setYouStatus} />
          </YouMap>
          <MapBottomSheet onSnapChange={handleSnapChange} ref={bottomSheetRef}>
            {selectedEventId === null && (
            <>
              <Text style={{ marginBottom: 10 }}>Pull up for events!</Text>
              <ScrollView scrollEnabled={bottomSheetIndex === 2} style={{ gap: 20, maxHeight: 450 }}>
                <EventCard
                    title="End-to-End Agentic Coding: Automating Code Gen + Code Reviews"
                    time="12:00 PM"
                    location="Dongping's house"
                    date={new Date("2025-10-12")}
                />
                <EventCard
                    title="End-to-End Agentic Coding: Automating Code Gen + Code Reviews"
                    time="12:00 PM"
                    location="Dongping's house"
                    date={new Date("2025-10-12")}
                />
                <EventCard
                    title="End-to-End Agentic Coding: Automating Code Gen + Code Reviews"
                    time="12:00 PM"
                    location="Dongping's house"
                    date={new Date("2025-10-12")}
                />
                <EventCard
                    title="End-to-End Agentic Coding: Automating Code Gen + Code Reviews"
                    time="12:00 PM"
                    location="Dongping's house"
                    date={new Date("2025-10-12")}
                />
                <EventCard
                    title="End-to-End Agentic Coding: Automating Code Gen + Code Reviews"
                    time="12:00 PM"
                    location="Dongping's house"
                    date={new Date("2025-10-12")}
                />
              </ScrollView>
            </>
            )}
            {selectedEventId !== null && (
              <>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                  <Text>Details for event ID: {selectedEventId}</Text>
                  <Pressable onPress={handleCloseDetails}>
                    <Ionicons name="close-circle" size={24} color="black" />
                  </Pressable>
                </View>
                <EventCard
                      title="End-to-End Agentic Coding: Automating Code Gen + Code Reviews"
                      time="12:00 PM"
                      location="Dongping's house"
                      date={new Date("2025-10-12")}
                />
                <Text>Some details about this event.</Text>
                <Text>Some more details about this event.</Text>
                <Text>Even more details about this event.</Text>
              </>
            )}
          </MapBottomSheet>
        </>
      )}
      {!isMapView && (
        <SafeAreaView style={styles.container}>
          <LogoRow
            isMapView={isMapView}
            setIsMapView={setIsMapView}
            input={input}
            setInput={setInput}
          />
          <YouTop youStatus={youStatus} setYouStatus={setYouStatus} />
          <ScrollView style={{ gap: 50, marginTop: 10 }}>
            <EventCard
              title="End-to-End Agentic Coding: Automating Code Gen + Code Reviews"
              time="12:00 PM"
              location="Dongping's house"
              date={new Date("2025-10-12")}
            />
            <EventCard
              title="End-to-End Agentic Coding: Automating Code Gen + Code Reviews"
              time="12:00 PM"
              location="Dongping's house"
              date={new Date("2025-10-12")}
            />
            <EventCard
              title="End-to-End Agentic Coding: Automating Code Gen + Code Reviews"
              time="12:00 PM"
              location="Dongping's house"
              date={new Date("2025-10-12")}
            />
          </ScrollView>
        </SafeAreaView>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: "100%",
    paddingHorizontal: 12,
  },
  logoRowContainer: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },
  logoRowLeft: {
    flexDirection: "row",
  },
  logoRowRight: {
    flexDirection: "row",
    columnGap: 20,
  },
  logo: {
    width: 32,
    height: 32,
  },
  filterRow: {
    width: "100%",
    flexDirection: "row",
    paddingLeft: 4,
    alignItems: "center",
    columnGap: 10,
    marginBottom: 10,
  },
});
