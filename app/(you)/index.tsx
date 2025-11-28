import EventCardList from "@/component/EventCardList";
import EventCardListPressable from "@/component/EventCardListPressable";
import LogoRow from "@/component/LogoRow";
import MapBottomSheet, {
  MapBottomSheetRef,
} from "@/component/map/MapBottomSheet";
import YouMap from "@/component/map/you-map";
import YouTop from "@/component/you/YouTop";
import { useEventStorage } from "@/context/EventStorageContext";
import { EventDetails } from "@/utils/event";
import { Ionicons } from "@expo/vector-icons";
import { useEffect, useRef, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import MapView from "react-native-maps";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  const [isMapView, setIsMapView] = useState(false);
  const [youStatus, setYouStatus] = useState(2);
  const [input, setInput] = useState<string>("");

  const [selectedEvent, setSelectedEvent] = useState<EventDetails | null>(null);
  const [bottomSheetIndex, setBottomSheetIndex] = useState(0);
  const bottomSheetRef = useRef<MapBottomSheetRef>(null);

  const { SavedEvents, RegisteredEvents, PastEvents, isLoading } = useEventStorage();
  const [displayedEvents, setDisplayedEvents] = useState<EventDetails[]>(SavedEvents);

  const [bottomSheetTitle, setBottomSheetTitle] = useState<string>("Your Saved Events");
  const [isEmpty, setIsEmpty] = useState<boolean>(displayedEvents.length === 0);

  const mapRef = useRef<MapView>(null!);

  useEffect(() => {
    setIsEmpty(displayedEvents.length === 0);
  }, [displayedEvents]);

  useEffect (() => {
    if (youStatus === 1) {
      setBottomSheetTitle("Your Upcoming Events");
    } else if (youStatus === 2) {
      setBottomSheetTitle("Your Saved Events");
    } else if (youStatus === 3) {
      setBottomSheetTitle("Your Past Events");
    }
    bottomSheetRef.current?.snapToIndex(0);
  }, [youStatus]);

  useEffect(() => {
    if (youStatus === 1) {
      setDisplayedEvents(RegisteredEvents);
    } else if (youStatus === 2) {
      setDisplayedEvents(SavedEvents);
    } else if (youStatus === 3) {
      setDisplayedEvents(PastEvents);
    }
  }, [youStatus, RegisteredEvents, SavedEvents, PastEvents]);

  const handleMarkerPress = (event: EventDetails) => {
    console.log("Marker pressed with eventid:", event.id);
    setSelectedEvent(event);

    mapRef.current?.animateToRegion({
      latitude: event.venue.latitude,
      longitude: event.venue.longitude,
      latitudeDelta: 0.01,
      longitudeDelta: 0.01,
    }, 500);

    bottomSheetRef.current?.snapToPosition(300);
  };

  const handleSnapChange = (index: number) => {
    console.log("Bottom sheet snapped to index:", index);
    setBottomSheetIndex(index);
  };

  const handleCloseDetails = () => {
    setSelectedEvent(null);
    bottomSheetRef.current?.snapToIndex(0);
  };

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
        {/*under isMapView*/}
          <YouMap storedEvents={displayedEvents} onMarkerPress={handleMarkerPress} mapRef={mapRef}>
            <LogoRow
              isMapView={isMapView}
              setIsMapView={setIsMapView}
              input={input}
              setInput={setInput}
            />
            <YouTop youStatus={youStatus} setYouStatus={setYouStatus} />
          </YouMap>
          <MapBottomSheet onSnapChange={handleSnapChange} ref={bottomSheetRef} isEmpty={isEmpty}>
            {selectedEvent === null && (
              <>
                {console.log("Number of displayed events:", displayedEvents.length)}
                <Text style={styles.bottomSheetTitle}>{bottomSheetTitle}</Text>
                {displayedEvents.length === 0 && (
                  <Text style={{fontSize: 16, marginBottom: 20}}>You currently have no events in {bottomSheetTitle.toLowerCase()}.</Text>
                )}
                {displayedEvents.length > 0 && (
                  <ScrollView
                    scrollEnabled={bottomSheetIndex === 2}
                    style={{ gap: 20, maxHeight: 450 }}
                  >
                    <EventCardListPressable
                      events={displayedEvents}
                      isLoading={isLoading}
                      onPress={(event) => {
                        console.log("Event card pressed with eventid:", event.id);
                        setSelectedEvent(event);
                      }}
                    />
                  </ScrollView>
                )}
              </>
            )}
            {selectedEvent !== null && (
              <>
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 10,
                  }}
                >
                  <Text>Details for event ID: {selectedEvent?.id}</Text>
                  <Pressable onPress={handleCloseDetails}>
                    <Ionicons name="close-circle" size={24} color="black" />
                  </Pressable>
                </View>

                <Text>Some details about this event.</Text>
                <Text>Some more details about this event.</Text>
                <Text>Even more details about this event.</Text>
              </>
            )}
          </MapBottomSheet>
          {/* under isMapView */}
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
          <EventCardList events={SavedEvents} isLoading={isLoading} />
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
  eventCardsContainer: {
    flex: 1,
    width: "100%",
  },
  scroll: {
    height: "100%",
    rowGap: 10,
    marginBottom: 10,
  },
  bottomSheetTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 10,
  },
});
