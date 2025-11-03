import EventCard from "@/component/EventCard";
import FilterButton from "@/component/filter/FilterButton";
import LogoRow from "@/component/LogoRow";
import Feather from "@expo/vector-icons/Feather";
import { Link } from "expo-router";
import { useContext, useState } from "react";
import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CalendarContext } from "@/context/CalendarContext";

export default function index() {
  const [isMapView, setIsMapView] = useState(false);
  const {status, calendars, events, getCalendars, getEventsFromCalendars, createEvent} = useContext(CalendarContext);
  console.log("status: ", status);
  console.log("calendar: ", calendars);

  return (
    <SafeAreaView style={[styles.container]}>
      <LogoRow
        isMapView={isMapView}
        setIsMapView={setIsMapView}
        searchLink="/explore-search"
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

      <EventCard
        title="End-to-End Agentic Coding: Automating Code Gen + Code Reviews"
        time="12:00 PM"
        location="Dongping's house"
      />
    </SafeAreaView>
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
});
