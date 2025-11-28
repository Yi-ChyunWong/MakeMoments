import EventCardList from "@/component/EventCardList";
import LogoRow from "@/component/LogoRow";
import FilterButton from "@/component/filter/FilterButton";
import { TimeSlot, debugFreeSlots, useCalendars } from "@/context/CalendarContext";
import { useFilters } from "@/context/FilterContext";
import { LocationContext } from "@/context/LocationContext";
import { usePreferences } from "@/context/PreferencesContext";
import { DukeEventsSegment, createDukeEvent } from "@/utils/dukeevents";
import { Category, EventDetails } from "@/utils/event";
import {
  TicketmasterSegment,
  createTicketmasterEvent,
} from "@/utils/ticketmaster";
import Feather from "@expo/vector-icons/Feather";
import dayjs from "dayjs";
import { Link } from "expo-router";
import Geohash from "latlon-geohash";
import { useContext, useEffect, useState } from "react";
import { Pressable, ScrollView, StyleSheet, View } from "react-native";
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

export default function index() {
  const [isMapView, setIsMapView] = useState(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadedEvents, setLoadedEvents] = useState<EventDetails[]>([]);
  const [input, setInput] = useState<string>("");
  const [freeSlots, setFreeSlots] = useState<TimeSlot[]>([]);
  const {
    filterStartDate,
    filterEndDate,
    setFilterEndDate,
    filterDistance,
    setFilterDistance,
    filterCategories,
    setFilterCategories,
    filterEventSource,
    filterAvailability
  } = useFilters();
  const { useCurrentLocation, selectedCalendars, differentLocation } = usePreferences();
  const { calendars, getFreeSlots } = useCalendars();
  const { currLat, currLon } = useContext(LocationContext);
  const numEvents = 30;

  const updateFreeSlots = async () => {
    if (filterAvailability === "Fit to my calendars") {
      const calendarIds = calendars
        .filter(cal => selectedCalendars.includes(cal.title))
        .map(cal => cal.id);
      const slots = await getFreeSlots(filterStartDate, filterEndDate, calendarIds);
      setFreeSlots(slots);
    } else { // all events
      const slots = [{ start: filterStartDate, end: filterEndDate }];
      setFreeSlots(slots);
    }
  }

  // get free slots
  useEffect(() => {
    updateFreeSlots();
  }, [filterAvailability, selectedCalendars, filterStartDate, filterEndDate]);
  // print out free slots
  debugFreeSlots(freeSlots, filterStartDate, filterEndDate);

  // load events
  useEffect(() => {
    const loadEvents = async () => {
      setIsLoading(true);
      const newEvents: EventDetails[] = [];
      const usedLat = useCurrentLocation ? currLat : differentLocation.lat;
      const usedLon = useCurrentLocation ? currLon : differentLocation.lon;
      console.log("Loading events at lat:", usedLat, "lon:", usedLon);
      console.log("Using current or different location:", useCurrentLocation ? "current" : "different");
      // Ticketmaster -------------------------------------
      if (filterEventSource.includes("TicketMaster")) {
        // should add startDate ("localStartDateTime") in API call
        let tkFilter: string[] = [];
        for (const filter of filterCategories) {
          tkFilter = tkFilter.concat(TicketmasterSegment[filter]);
        }

        const geoHash = Geohash.encode(
          usedLat ?? 35.787743,
          usedLon ?? -78.644257,
          9
        );
        // console.log(filterStartDate, filterEndDate);
        const s = "YYYY-MM-DDTHH:mm:ss[Z]";
        const range = `${dayjs(filterStartDate).utc().format(s)},${dayjs(
          filterEndDate
        )
          .utc()
          .format(s)}`;
        const json = await request(
          `${ticketmasterURL}events.json?size=${numEvents}&apikey=${ticketmasterKey}&geoPoint=${geoHash}&radius=${filterDistance}&startEndDateTime=${range}`
        );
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
      let temp = newEvents.filter((event) =>
        event.name.toLowerCase().includes(input.toLowerCase())
      );
      setLoadedEvents(temp);
      // console.log(temp.length);
      setIsLoading(false);
    };
    loadEvents();
  }, [
    filterCategories,
    filterDistance,
    filterEventSource,
    filterStartDate,
    filterEndDate,
    input,
    useCurrentLocation,
  ]);

  const toggleFilterTodayEvents = () => {
    if (isFilterTodayEventsSelected()) {
      const endOfWeek = new Date();
      endOfWeek.setDate(endOfWeek.getDate() + 7);
      setFilterEndDate(endOfWeek);
    } else {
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
      setFilterDistance(30);
    } else {
      setFilterDistance(15);
    }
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

  return (
    <SafeAreaView style={styles.container}>
      <LogoRow
        isMapView={isMapView}
        setIsMapView={setIsMapView}
        input={input}
        setInput={setInput}
      />

      {/* Filter Row */}
      <View style={styles.filterRowContainer}>
        <ScrollView
          horizontal={true}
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
      <EventCardList events={loadedEvents} isLoading={isLoading} tabName='explore' />
    </SafeAreaView>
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
});
