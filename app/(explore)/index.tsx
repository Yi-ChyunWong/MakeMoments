import EventCard from "@/component/EventCard";
import LogoRow from "@/component/LogoRow";
import FilterButton from "@/component/filter/FilterButton";
import { useFilters } from "@/context/FilterContext";
import { type Category } from "@/context/PreferencesContext";
import { DukeEventsSegment, createDukeEvent } from "@/utils/dukeevents";
import { EventDetails } from "@/utils/event";
import {
  TicketmasterSegment,
  createTicketmasterEvent,
} from "@/utils/ticketmaster";
import Feather from "@expo/vector-icons/Feather";
import dayjs from "dayjs";
import { Link } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const ticketmasterKey = process.env.EXPO_PUBLIC_TICKETMASTER_API_KEY;
const ticketmasterURL = process.env.EXPO_PUBLIC_TICKETMASTER_ROOT_URL;

async function request(url: string): Promise<Promise<any>> {
  console.log(url);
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

export default function index() {
  const [isMapView, setIsMapView] = useState(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadedEvents, setLoadedEvents] = useState<EventDetails[]>([]);
  const [input, setInput] = useState<string>("");
  const {
    filterEndDate,
    setFilterEndDate,
    filterDistance,
    setFilterDistance,
    filterCategories,
    setFilterCategories,
    filterEventSource,
  } = useFilters();
  const numEvents = 30;

  let lastDate = "2025-11-12T21:55:00Z";
  let display = true;

  // load events
  useEffect(() => {
    const loadEvents = async () => {
      setIsLoading(true);
      const newEvents: EventDetails[] = [];

      // Ticketmaster -------------------------------------
      if (filterEventSource.includes("TicketMaster")) {
        // should add startDate ("localStartDateTime") in API call
        let tkFilter: string[] = [];
        for (const filter of filterCategories) {
          tkFilter = tkFilter.concat(TicketmasterSegment[filter]);
        }
        const json = await request(
          `${ticketmasterURL}events.json?size=${numEvents}&apikey=${ticketmasterKey}&city=Durham&radius=1000`
        );
        for (const data of json._embedded?.events ?? []) {
          if (filterHelp(data, tkFilter)) {
            newEvents.push(createTicketmasterEvent(data));
          }
        }
      }

      // Duke Events ------------------------------------------
      if (filterEventSource.includes("Duke")) {
        let filterString: string = "";
        for (const filter of filterCategories) {
          for (const category of DukeEventsSegment[filter]) {
            filterString += "&cfu[]=" + category;
          }
        }
        const json = await request(
          `https://calendar.duke.edu/events/index.json?${filterString}&future_days=20&feed_type=simple`
        );
        for (const data of json.events ?? []) {
          newEvents.push(createDukeEvent(data));
        }
      }

      newEvents.sort((a, b) =>
        dayjs(a.eventStartDate).isBefore(dayjs(b.eventStartDate)) ? -1 : 1
      );
      setLoadedEvents(newEvents);
      setIsLoading(false);
    };
    loadEvents();
  }, [filterCategories, filterDistance, filterEventSource]);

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

      {isLoading && (
        <View style={{ flex: 1, justifyContent: "center" }}>
          <ActivityIndicator />
        </View>
      )}

      {!isLoading && (
        <View style={styles.eventCardsContainer}>
          <ScrollView>
            <View style={styles.scroll}>
              {loadedEvents.map((event, index) => {
                display = false;
                if (
                  !dayjs(lastDate).isSame(dayjs(event.eventStartDate), "day")
                ) {
                  display = true;
                  lastDate = event.eventStartDate;
                }
                return (
                  <View key={index}>
                    {display && (
                      <Text>{dayjs(lastDate).format("MMM DD / dddd")}</Text>
                    )}
                    <EventCard {...event} />
                  </View>
                );
              })}
            </View>
          </ScrollView>
        </View>
      )}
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
  eventCardsContainer: {
    flex: 1,
    width: "100%",
  },
  scroll: {
    height: "100%",
    rowGap: 10,
    marginBottom: 10,
  },
});
