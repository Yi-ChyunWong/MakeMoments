import EventCardList from "@/component/EventCardList";
import EventDetailElement from "@/component/EventDetailElement";
import LogoRow from "@/component/LogoRow";
import EventMap from "@/component/map/EventMap";
import LocateButton from "@/component/map/LocateButton";
import MapBottomSheet, {
  MapBottomSheetRef,
} from "@/component/map/MapBottomSheet";
import YouTop from "@/component/you/YouTop";
import { useEventStorage } from "@/context/EventStorageContext";
import { LocationContext } from "@/context/LocationContext";
import { usePreferences } from "@/context/PreferencesContext";
import { EventDetails } from "@/utils/event";
import { Ionicons } from "@expo/vector-icons";
import { useCallback, useContext, useEffect, useRef, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import MapView from "react-native-maps";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  const { useCurrentLocation, differentLocation } = usePreferences();
  const { currLat, currLon } = useContext(LocationContext);

  const [isMapView, setIsMapView] = useState(false);
  const [youStatus, setYouStatus] = useState(2);
  const [input, setInput] = useState<string>("");

  const [selectedEvent, setSelectedEvent] = useState<EventDetails | null>(null);
  const [bottomSheetIndex, setBottomSheetIndex] = useState(0);
  const bottomSheetRef = useRef<MapBottomSheetRef>(null);

  const { SavedEvents, RegisteredEvents, PastEvents, isLoading, reloadAll } =
    useEventStorage();

  const [displayedEvents, setDisplayedEvents] =
    useState<EventDetails[]>(SavedEvents);

  const [bottomSheetTitle, setBottomSheetTitle] =
    useState<string>("Your Saved Events");
  const [isEmpty, setIsEmpty] = useState<boolean>(displayedEvents.length === 0);

  const mapRef = useRef<MapView>(null!);
  const detailScrollRef = useRef<ScrollView>(null);

  const [refreshing, setRefreshing] = useState(false);
  const [refreshFlag, setRefreshFlag] = useState(0);
  const onRefresh = useCallback(() => {
    setRefreshFlag((f) => f + 1); // changing this reruns the effect
  }, []);

  useEffect(() => {
    if (bottomSheetIndex == 0) {
      detailScrollRef.current?.scrollTo({ y: 0, animated: true });
    }
  }, [bottomSheetIndex]);

  useEffect(() => {
    setIsEmpty(displayedEvents.length === 0);
  }, [displayedEvents]);

  useEffect(() => {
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
  }, [youStatus, SavedEvents, RegisteredEvents, PastEvents]);



  const handleMarkerPress = (event: EventDetails) => {
    console.log("Marker pressed with eventid:", event.id);
    setSelectedEvent(event);

    mapRef.current?.animateToRegion(
      {
        latitude: event.venue.latitude - 0.005,
        longitude: event.venue.longitude,
        latitudeDelta: 0.02,
        longitudeDelta: 0.02,
      },
      500
    );

    bottomSheetRef.current?.snapToIndex(1);
  };

  const handleSnapChange = (index: number) => {
    console.log("<<<<!!!!!!!!>>>>Bottom sheet snapped to index:", index);
    setBottomSheetIndex(index);
  };

  const handleCloseDetails = () => {
    setSelectedEvent(null);
    bottomSheetRef.current?.snapToIndex(0);
  };

  useEffect(() => {
    setRefreshing(true);
    reloadAll(input);
    setRefreshing(false);
  }, [input, refreshFlag]);

  const handleRecenterMap = () => {
    console.log("Recentering map");
    mapRef.current?.animateToRegion(
      {
        latitude: useCurrentLocation ? currLat : differentLocation.lat,
        longitude: useCurrentLocation ? currLon : differentLocation.lon,
        latitudeDelta: 0.02,
        longitudeDelta: 0.02,
      },
      500
    );
    handleCloseDetails();
  };

  return (
    <GestureHandlerRootView style={styles.overlayContainer}>
      {isMapView && (
        <>
          {/*under isMapView*/}
          <EventMap
            storedEvents={displayedEvents}
            onMarkerPress={handleMarkerPress}
            mapRef={mapRef}
            selectedEvent={selectedEvent}
          >
            <LogoRow
              isMapView={isMapView}
              setIsMapView={setIsMapView}
              input={input}
              setInput={setInput}
            />
            <YouTop youStatus={youStatus} setYouStatus={setYouStatus} />
            <LocateButton
              style={styles.locateButton}
              onPress={handleRecenterMap}
            />
          </EventMap>
          <MapBottomSheet
            onSnapChange={handleSnapChange}
            ref={bottomSheetRef}
            isEmpty={isEmpty}
            showDetails={selectedEvent !== null}
          >
            {selectedEvent === null && (
              <>
                {console.log(
                  "Number of displayed events:",
                  displayedEvents.length
                )}
                <Text style={styles.bottomSheetTitle}>{bottomSheetTitle}</Text>
                {displayedEvents.length === 0 && (
                  <Text style={{ fontSize: 16, marginBottom: 20 }}>
                    You currently have no events in{" "}
                    {bottomSheetTitle.toLowerCase()}.
                  </Text>
                )}
                {displayedEvents.length > 0 && (
                  <ScrollView
                    scrollEnabled={bottomSheetIndex > 0}
                    style={{ gap: 20, maxHeight: 450 }}
                  >
                    <EventCardList
                      events={displayedEvents}
                      isLoading={isLoading}
                      tabName="you"
                      directToNewPage={false}
                      handlePress={(event) => {
                        console.log(
                          "Event card pressed with eventid:",
                          event.id
                        );
                        handleMarkerPress(event);
                      }}
                      refreshing={refreshing}
                      onRefresh={onRefresh}
                    />
                  </ScrollView>
                )}
              </>
            )}
            {selectedEvent !== null && (
              <>
                <View
                  style={{
                    alignItems: "flex-end",
                    paddingHorizontal: 10,
                    zIndex: 50,
                  }}
                >
                  <Pressable onPress={handleCloseDetails}>
                    <Ionicons name="close-circle" size={24} color="black" />
                  </Pressable>
                </View>
                <ScrollView
                  style={{ marginTop: -40, maxHeight: 450 }}
                  ref={detailScrollRef}
                  scrollEnabled={bottomSheetIndex !== 0}
                >
                  <EventDetailElement event={selectedEvent} titleFirst={true} />
                </ScrollView>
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
          {youStatus === 1 && (
            <EventCardList
              events={RegisteredEvents}
              isLoading={isLoading}
              directToNewPage={true}
              tabName="you"
              refreshing={refreshing}
              onRefresh={onRefresh}
            />
          )}
          {youStatus === 2 && (
            <EventCardList
              events={SavedEvents}
              isLoading={isLoading}
              directToNewPage={true}
              tabName="you"
              refreshing={refreshing}
              onRefresh={onRefresh}
            />
          )}
          {youStatus === 3 && (
            <EventCardList
              events={PastEvents}
              isLoading={isLoading}
              directToNewPage={true}
              tabName="you"
              refreshing={refreshing}
              onRefresh={onRefresh}
            />
          )}
        </SafeAreaView>
      )}
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: "100%",
    paddingHorizontal: 12,
    backgroundColor: "white",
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
  locateButton: {
    position: "absolute",
    top: 160, // <-- distance under the logoFilterRow
    right: 5, // <-- anchored to the right side
    zIndex: 999, // <-- keep it above the map
  },
  overlayContainer: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "transparent",
    pointerEvents: "box-none",
  },
});
