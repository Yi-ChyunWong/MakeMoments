import EventCard, { EventCardProps } from "@/component/EventCard";
import LogoRow from "@/component/LogoRow";
import FilterButton from "@/component/filter/FilterButton";
import { CalendarContext } from "@/context/CalendarContext";
import Feather from "@expo/vector-icons/Feather";
import { Link } from "expo-router";
import { useContext, useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const ticketmasterKey = process.env.EXPO_PUBLIC_TICKETMASTER_API_KEY;
const ticketmasterURL = process.env.EXPO_PUBLIC_TICKETMASTER_ROOT_URL;

interface Images {
  ratio: string;
  url: string;
}

export default function index() {
  const [isMapView, setIsMapView] = useState(false);
  const [loadedEvents, setLoadedEvents] = useState<EventCardProps[]>([]);
  const [input, setInput] = useState<string>("");
  const numEvents = 20;
  // const {
  //   status,
  //   calendars,
  //   events,
  //   getCalendars,
  //   getEventsFromCalendars,
  //   createEvent,
  // } = useContext(CalendarContext);
  // console.log("status: ", status);
  // console.log("calendar: ", calendars);

  let lastDate: Date = new Date("2000-01-01");
  let display = true;

  useEffect(() => {
    const loadEvents = async () => {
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
          const time = data.dates.start.timeTBA
            ? "TBA"
            : data.dates.start.localTime.substring(0, 5); // 19:00
          const temp: Images[] = data.images;
          const image = temp.find((i) => i.ratio === "4_3");

          newEvents.push({
            title: data.name,
            time: time,
            date: new Date(data.dates.start.localDate),
            location: data._embedded.venues[0].name,
            ...(image?.url && { imageUri: image.url }),
          });
        }
      }
      setLoadedEvents(newEvents);
    };
    loadEvents();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      {/* <LogoRow
        isMapView={isMapView}
        setIsMapView={setIsMapView}
        searchLink="/explore-search"
      /> */}
      <LogoRow 
        isMapView={isMapView}
        setIsMapView={setIsMapView}
        input={input}
        setInput={setInput}
      />

      <View style={styles.filterRow}>
        {/* <FontAwesome name="filter" size={24} color="black" /> */}
        <Link href="/explore-filter">
          <Feather name="filter" size={24} color="black" />
        </Link>

        <FilterButton name="Today" />
        <FilterButton name="Category" />
        <FilterButton name="Distance" />
      </View>
      <ScrollView>
        <View style={styles.scroll}>
          <Text>Oct 12 / Sunday</Text>
          <EventCard
            title="End-to-End Agentic Coding: Automating Code Gen + Code Reviews"
            time="12:00 PM"
            location="Dongping's house"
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
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
  scroll: {
    rowGap: 10,
  },
});
