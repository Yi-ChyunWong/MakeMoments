import EventCardList from "@/component/EventCardList";
import EventDetailElement from "@/component/EventDetailElement";
import LogoRow from "@/component/LogoRow";
import FilterButton from "@/component/filter/FilterButton";
import EventMap from "@/component/map/EventMap";
import LocateButton from "@/component/map/LocateButton";
import MapBottomSheet, {
  MapBottomSheetRef,
} from "@/component/map/MapBottomSheet";
import { TimeSlot, useCalendars } from "@/context/CalendarContext";
import { useFilters } from "@/context/FilterContext";
import { LocationContext } from "@/context/LocationContext";
import { usePreferences } from "@/context/PreferencesContext";
import { DukeEventsSegment, createDukeEvent } from "@/utils/dukeevents";
import { Category, EventDetails } from "@/utils/event";
import {
  TicketmasterSegment,
  createTicketmasterEvent,
} from "@/utils/ticketmaster";
import { Ionicons } from "@expo/vector-icons";
import Feather from "@expo/vector-icons/Feather";
import dayjs from "dayjs";
import { Link } from "expo-router";
import Geohash from "latlon-geohash";
import { useCallback, useContext, useEffect, useRef, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import MapView from "react-native-maps";
import { SafeAreaView } from "react-native-safe-area-context";

const ticketmasterKey = process.env.EXPO_PUBLIC_TICKETMASTER_API_KEY;
const ticketmasterURL = process.env.EXPO_PUBLIC_TICKETMASTER_ROOT_URL;

async function request(url: string): Promise<Promise<any>> {
  // console.log(url);
  const response = await fetch(url);
  const json = await response.json();
  if (json.error) {
    return {};
  }
  return json;
}

function filterHelp(data: any, filter: string[]): boolean {
  const hasDate = !data.dates.start.dateTBA;
  const filtered =
    filter.length === 0 ||
    filter.includes(data?.classifications?.[0]?.segment?.name ?? "");
  return hasDate && filtered;
}

function dukeInRange(
  lat: number | null,
  lon: number | null,
  milesThreshold: number
): boolean {
  // Duke Chapel coordinates
  const DUKE_LAT = 36.001434;
  const DUKE_LON = -78.939812;

  const toRadians = (degrees: number): number => (degrees * Math.PI) / 180;
  const R = 3958.8; // Earth radius in miles

  const dLat = toRadians(DUKE_LAT - (lat ?? 0));
  const dLon = toRadians(DUKE_LON - (lon ?? 0));

  const radLat1 = toRadians(lat ?? 0);
  const radLat2 = toRadians(DUKE_LAT);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(radLat1) * Math.cos(radLat2) * Math.sin(dLon / 2) ** 2;

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;

  return distance <= milesThreshold;
}

function freeSlotFilter(event: EventDetails, freeSlots: TimeSlot[]): boolean {
  for (const slot of freeSlots) {
    if (
      dayjs(event.eventStartDate).isAfter(dayjs(slot.start)) &&
      dayjs(event.eventEndDate).isBefore(dayjs(slot.end))
    ) {
      return true;
    }
  }

  return false;
}

export default function index() {
  const [isMapView, setIsMapView] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadedEvents, setLoadedEvents] = useState<EventDetails[]>([]);
  const [input, setInput] = useState<string>("");
  const [freeSlots, setFreeSlots] = useState<TimeSlot[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [refreshFlag, setRefreshFlag] = useState(0);

  const {
    filterStartDate,
    filterEndDate,
    setFilterStartDate,
    setFilterEndDate,
    filterDistance,
    setFilterDistance,
    filterCategories,
    setFilterCategories,
    filterEventSource,
    filterAvailability,
  } = useFilters();
  const [oldFilterDistance, setOldFilterDistance] = useState(filterDistance);
  const [oldFilterStart, setOldFilterStart] = useState(new Date());
  const [oldFilterEnd, setOldFilterEnd] = useState(new Date());
  const { useCurrentLocation, selectedCalendars, differentLocation } =
    usePreferences();
  const { calendars, getFreeSlots } = useCalendars();
  const { currLat, currLon } = useContext(LocationContext);
  const numEvents = 40;

  const [selectedEvent, setSelectedEvent] = useState<EventDetails | null>(null);
  const [bottomSheetIndex, setBottomSheetIndex] = useState(0);
  const bottomSheetRef = useRef<MapBottomSheetRef>(null);

  const [isEmpty, setIsEmpty] = useState<boolean>(loadedEvents.length === 0);

  const mapRef = useRef<MapView>(null!);
  const detailScrollRef = useRef<ScrollView>(null);

  const onRefresh = useCallback(() => {
    setRefreshFlag((f) => f + 1); // changing this reruns the effect
  }, []);

  useEffect(() => {
    if (bottomSheetIndex == 0) {
      detailScrollRef.current?.scrollTo({ y: 0, animated: true });
    }
  }, [bottomSheetIndex]);

  useEffect(() => {
    setIsEmpty(loadedEvents.length === 0);
  }, [loadedEvents]);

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

  // load events
  useEffect(() => {
    console.log("---------------------------------");
    const updateFreeSlots = async () => {
      console.log("updateFreeSlots");
      if (filterAvailability === "Fit to my calendars") {
        const calendarIds = calendars
          .filter((cal) => selectedCalendars.includes(cal.title))
          .map((cal) => cal.id);
        const slots = await getFreeSlots(
          filterStartDate,
          filterEndDate,
          calendarIds
        );
        setFreeSlots(slots);
        return slots;
      } else {
        // all events
        const slots = [{ start: filterStartDate, end: filterEndDate }];
        setFreeSlots(slots);
        return slots;
      }
    };
    const loadEvents = async (slots: TimeSlot[]) => {
      setIsLoading(true);
      setRefreshing(true);
      const newEvents: EventDetails[] = [];
      const usedLat = useCurrentLocation ? currLat : differentLocation.lat;
      const usedLon = useCurrentLocation ? currLon : differentLocation.lon;
      console.log(
        "Using [" +
          (useCurrentLocation ? "current" : "different") +
          "] location: (" +
          usedLat +
          ", " +
          usedLon +
          ")"
      );
      // Ticketmaster -------------------------------------
      if (filterEventSource.includes("TicketMaster")) {
        // should add startDate ("localStartDateTime") in API call
        let tkFilter: string[] = [];
        for (const filter of filterCategories) {
          tkFilter = tkFilter.concat(TicketmasterSegment[filter]);
        }

        const geoHash = Geohash.encode(usedLat, usedLon, 9);
        // console.log(filterStartDate, filterEndDate);
        const s = "YYYY-MM-DDTHH:mm:ss[Z]";
        const range = `${dayjs(filterStartDate).utc().format(s)},${dayjs(
          filterEndDate
        )
          .utc()
          .format(s)}`;
        const url = `${ticketmasterURL}events.json?size=${numEvents}&apikey=${ticketmasterKey}&geoPoint=${geoHash}&radius=${filterDistance}&startEndDateTime=${range}`;
        // console.log(`ticketmaster: ${url}`);
        const json = await request(url);
        for (const data of json._embedded?.events ?? []) {
          if (filterHelp(data, tkFilter)) {
            newEvents.push(createTicketmasterEvent(data));
          }
        }
      }

      // Duke Events ------------------------------------------
      if (
        filterEventSource.includes("Duke") &&
        dukeInRange(usedLat, usedLon, filterDistance)
      ) {
        let filterString: string = "";
        for (const filter of filterCategories) {
          for (const category of DukeEventsSegment[filter]) {
            filterString += "&cfu[]=" + category;
          }
        }
        const now = new Date();
        // console.log("test");
        // console.log(filterEndDate, now);
        // console.log(dayjs(filterEndDate), dayjs(now));
        const future = dayjs(filterEndDate).diff(dayjs(now), "day");
        const json = await request(
          `https://calendar.duke.edu/events/index.json?${filterString}&future_days=${future}&feed_type=simple`
        );
        for (const data of json.events ?? []) {
          const a = dayjs(data["start_timestamp"]);
          const b = dayjs(data["end_timestamp"]);
          if (a >= dayjs(filterStartDate) && b <= dayjs(filterEndDate)) {
            newEvents.push(createDukeEvent(data));
          }
        }
      }

      newEvents.sort((a, b) =>
        dayjs(a.eventStartDate).isBefore(dayjs(b.eventStartDate)) ? -1 : 1
      );
      // console.log(`New Events: ${newEvents.length}`);
      // console.log("free slots:")
      // if (freeSlots.length > 0) {
      const temp = newEvents
        .filter((a) => freeSlotFilter(a, slots))
        .filter((event) =>
          event.name.toLowerCase().includes(input.toLowerCase())
        );
      console.log("freeslots: " + slots.length);
      setLoadedEvents(temp);
      console.log("# of Events Displayed: " + temp.length);
      setIsLoading(false);
      setRefreshing(false);
    };
    const run = async () => {
      const slots = await updateFreeSlots();
      await loadEvents(slots);
    };
    run();
  }, [
    filterCategories,
    filterDistance,
    filterEventSource,
    input,
    useCurrentLocation,
    differentLocation,
    refreshFlag,
    filterAvailability,
    selectedCalendars,
    filterStartDate,
    filterEndDate,
  ]);

  const toggleFilterTodayEvents = () => {
    if (isFilterTodayEventsSelected()) {
      setFilterStartDate(oldFilterStart);
      setFilterEndDate(oldFilterEnd);
    } else {
      setOldFilterStart(filterStartDate);
      setOldFilterEnd(filterEndDate);
      const now = new Date();
      setFilterStartDate(now);
      const endOfDay = new Date();
      endOfDay.setHours(23, 59, 0, 0);
      setFilterEndDate(endOfDay);
    }
  };

  const isFilterTodayEventsSelected = (): boolean => {
    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 0, 0);
    return endOfDay.getTime() === filterEndDate.getTime();
  };

  const toggleFilterNearMeEvents = () => {
    if (isFilterNearMeEventsSelected()) {
      console.log("Setting filter distance to 30 miles");
      setFilterDistance(oldFilterDistance);
    } else {
      if (isMapView) {
        handleRecenterMap();
      }
      setOldFilterDistance(filterDistance);
      setFilterDistance(15);
    }
  };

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

  const isFilterNearMeEventsSelected = (): boolean => {
    return filterDistance === 15;
  };

  const toggleFilterCategory = (category: Category) => {
    if (isFilterCategorySelected(category)) {
      setFilterCategories(filterCategories.filter((item) => item !== category));
    } else {
      if (filterCategories.includes("All")) {
        const newFilterCategories = filterCategories.filter(
          (item) => item !== "All"
        );
        setFilterCategories([...newFilterCategories, category]);
      } else {
        setFilterCategories([...filterCategories, category]);
      }
    }
  };

  const isFilterCategorySelected = (category: Category): boolean => {
    return filterCategories.includes(category);
  };

  function logoFilterRow() {
    return (
      <>
        <LogoRow
          isMapView={isMapView}
          setIsMapView={setIsMapView}
          input={input}
          setInput={setInput}
        />

        <View style={styles.filterRowContainer}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filterRow}
          >
            <Link href="/explore-filter" asChild>
              <Pressable>
                <Feather name="filter" size={24} color="black" />
              </Pressable>
            </Link>

            <FilterButton
              name="Today"
              onPress={toggleFilterTodayEvents}
              isSelected={isFilterTodayEventsSelected()}
            />
            <FilterButton
              name="Near Me"
              onPress={toggleFilterNearMeEvents}
              isSelected={isFilterNearMeEventsSelected()}
            />
            <FilterButton
              name="Sports"
              onPress={() => toggleFilterCategory("Sports")}
              isSelected={isFilterCategorySelected("Sports")}
            />
            <FilterButton
              name="Food"
              onPress={() => toggleFilterCategory("Food")}
              isSelected={isFilterCategorySelected("Food")}
            />
          </ScrollView>
        </View>
      </>
    );
  }

  return (
    <GestureHandlerRootView style={styles.overlayContainer}>
      {!isMapView && (
        <SafeAreaView style={styles.container}>
          {logoFilterRow()}
          <EventCardList
            events={loadedEvents}
            isLoading={isLoading}
            directToNewPage={true}
            tabName="explore"
            refreshing={refreshing}
            onRefresh={onRefresh}
          />
        </SafeAreaView>
      )}
      {isMapView && (
        <>
          <EventMap
            storedEvents={loadedEvents}
            onMarkerPress={handleMarkerPress}
            mapRef={mapRef}
            selectedEvent={selectedEvent}
          >
            {logoFilterRow()}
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
                  loadedEvents.length
                )}
                <Text style={styles.bottomSheetTitle}>
                  Explore Events Near You
                </Text>
                {loadedEvents.length === 0 && (
                  <Text style={{ fontSize: 16, marginBottom: 20 }}>
                    There are currently no events in your area.
                  </Text>
                )}
                {loadedEvents.length > 0 && (
                  <ScrollView
                    scrollEnabled={bottomSheetIndex > 0}
                    style={{ gap: 20, maxHeight: 450 }}
                  >
                    <EventCardList
                      events={loadedEvents}
                      isLoading={isLoading}
                      tabName="explore"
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
        </>
      )}
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    flex: 1,
    justifyContent: "flex-start",
    paddingHorizontal: 12,
    backgroundColor: "white",
  },
  filterRowContainer: {
    width: "100%",
    height: 36,
  },
  filterRow: {
    paddingLeft: 4,
    alignItems: "center",
    flexDirection: "row",
    columnGap: 10,
    marginBottom: 10,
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
    top: 156, // <-- distance under the logoFilterRow
    right: 5, // <-- anchored to the right side
    zIndex: 999, // <-- keep it above the map
  },
  overlayContainer: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "transparent",
    pointerEvents: "box-none",
  },
});
