import EventCard, { EventCardProps } from "@/component/EventCard";
import LogoRow from "@/component/LogoRow";
import FilterButton from "@/component/filter/FilterButton";
import { useFilters } from "@/context/FilterContext";
import { type Category } from "@/context/PreferencesContext";
import Feather from "@expo/vector-icons/Feather";
import { Link, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const ticketmasterKey = process.env.EXPO_PUBLIC_TICKETMASTER_API_KEY;
const ticketmasterURL = process.env.EXPO_PUBLIC_TICKETMASTER_ROOT_URL;

interface Images {
  ratio: string;
  url: string;
}

export default function index() {
  const [isMapView, setIsMapView] = useState(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadedEvents, setLoadedEvents] = useState<EventCardProps[]>([]);
  const [input, setInput] = useState<string>("");
  const { filterEndDate, setFilterEndDate, filterDistance, setFilterDistance, filterCategories, setFilterCategories } = useFilters();
  const router = useRouter();
  const numEvents = 30;

  let lastDate: Date = new Date("2000-01-01");
  let display = true;

  useEffect(() => {
    const loadEvents = async () => {
      setIsLoading(true);
      try {
        // should add startDate ("localStartDateTime") in API call
        const response = await fetch(
          `${ticketmasterURL}events.json?apikey=${ticketmasterKey}&size=${numEvents}&city=Durham&radius=1000`
        );
        const json = await response.json();
        if (json.error) {
          return;
        }
        const eventList = json._embedded.events;
        const newEvents: EventCardProps[] = [];
        for (const data of eventList) {
          if (!data.dates.start.dateTBA) {
            const localTime = data?.dates?.start?.localTime;
            const time = data?.dates?.start?.timeTBA ? "TBA" : (localTime ? localTime.substring(0, 5) : "TBA"); 
            const temp: Images[] = data.images;
            const image = temp.find((i) => i.ratio === "4_3");

            newEvents.push({
              title: data.name,
              id: data.id,
              time: time,
              date: new Date(data.dates.start.localDate),
              location: data._embedded.venues[0].name,
              ...(image?.url && { imageUri: image.url }),
            });
          }
        }
        setLoadedEvents(newEvents);
      } catch (e) {
        console.error("Failed to fetch from API");
      }

      setIsLoading(false);
    };
    loadEvents();
  }, []);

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
  }

  const isFilterTodayEventsSelected = (): boolean => {
    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 0, 0);
    return endOfDay.getTime() === filterEndDate.getTime();
  }

  const toggleFilterNearMeEvents = () => {
    if (isFilterNearMeEventsSelected()) {
      setFilterDistance(30);
    } else {
      setFilterDistance(15);
    }
  }

  const isFilterNearMeEventsSelected = (): boolean => {
    return filterDistance === 15;
  }

  const toggleFilterCategory = (category: Category) => {
    if (isFilterCategorySelected(category)) {
      setFilterCategories(filterCategories.filter(item => item !== category));
    } else {
      if (filterCategories.includes("All")) {
        const newFilterCategories = filterCategories.filter(item => item !== 'All');
        setFilterCategories([...newFilterCategories, category])
      } else {
        setFilterCategories([...filterCategories, category]);
      }
    }
  }

  const isFilterCategorySelected = (category: Category): boolean => {
    return filterCategories.includes(category);
  }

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

          <FilterButton name="Today" onPress={toggleFilterTodayEvents} isSelected={isFilterTodayEventsSelected()} />
          <FilterButton name="Near Me" onPress={toggleFilterNearMeEvents} isSelected={isFilterNearMeEventsSelected()} />
          <FilterButton name="Sports" onPress={() => toggleFilterCategory("Sports")} isSelected={isFilterCategorySelected("Sports")} />
          <FilterButton name="Food" onPress={() => toggleFilterCategory("Food")} isSelected={isFilterCategorySelected("Food")} />
        </ScrollView>
      </View>


      {isLoading && (
        <View style={{ flex: 1, justifyContent: 'center' }}>
          <ActivityIndicator />
        </View>
      )}

      {!isLoading && (
        <View style={styles.eventCardsContainer}>
          <ScrollView>
            <View style={styles.scroll}>
              <Text>Oct 12 / Sunday</Text>
              <EventCard
                title="End-to-End Agentic Coding: Automating Code Gen + Code Reviews"
                id="abcd"
                time="12:00 PM"
                location="somewhere on earth, definitely not on Mars"
                date={new Date("2025-10-12")}
              />
              {loadedEvents.map((event, index) => {
                display = false;
                if (lastDate.getTime() !== event.date.getTime()) {
                  display = true;
                  lastDate = event.date;
                }
                return (
                  <View key={index}>
                    {display && (
                      <Text>
                        {lastDate.toLocaleString("en-US", { month: "short" })}{" "}
                        {lastDate.getDate()}
                        {" / "}
                        {lastDate.toLocaleString("en-US", { weekday: "long" })}
                      </Text>
                    )}
                    <EventCard
                      title={event.title}
                      id={event.id}
                      time={event.time}
                      location={event.location}
                      date={event.date}
                      imageUri={event.imageUri}
                    />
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
    width: '100%',
    flex: 1,
    justifyContent: 'flex-start',
    paddingHorizontal: 12,
    backgroundColor: 'white',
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
    width: '100%',
  },
  scroll: {
    height: '100%',
    rowGap: 10,
    marginBottom: 10,
  },
});
