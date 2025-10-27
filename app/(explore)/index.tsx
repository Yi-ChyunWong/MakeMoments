import EventCard from "@/component/EventCard";
import FilterButton from "@/component/explore/FilterButton";
import Feather from "@expo/vector-icons/Feather";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { Link } from "expo-router";
import { Image, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function index() {
  return (
    <SafeAreaView style={[styles.container]}>
      <View style={styles.logoRowContainer}>
        <View style={styles.logoRowLeft}>
          <Image
            source={require("@/assets/images/icon-inside.png")}
            style={styles.logo}
          />
        </View>

        <View style={styles.logoRowRight}>
          <FontAwesome name="map" size={22} color="black" />
          <Link href="/explore-search">
            <FontAwesome name="search" size={22} color="black" />
          </Link>
        </View>
      </View>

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
