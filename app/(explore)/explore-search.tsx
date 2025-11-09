import SearchCard from "@/component/SearchCard";
import FilterButton from "@/component/filter/FilterButton";
import { FontAwesome } from "@expo/vector-icons";
import Feather from "@expo/vector-icons/Feather";
import { Link, useRouter } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ExploreSearchPage() {
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  return (
    <SafeAreaView style={styles.container}>
      <View style={[styles.searchArea, { backgroundColor: "white" }]}>
        <Pressable onPress={() => router.back()}>
          <FontAwesome name={"angle-left"} size={25} />
        </Pressable>
        <View style={styles.searchBar}>
          <FontAwesome name={"search"} size={15} style={styles.searchIcon} />
          <TextInput
            style={styles.input}
            autoFocus={true}
            placeholder="Search Events..."
            placeholderTextColor="#AAAAAA"
            value={input}
            onChangeText={setInput}
          />
        </View>
        {isLoading && <ActivityIndicator />}
      </View>
      <View style={styles.filterRow}>
        {/* <FontAwesome name="filter" size={24} color="black" /> */}
        <Link href="/explore-filter">
          <Feather name="filter" size={24} color="black" />
        </Link>

        {/* <FilterButton name="Today"/>
        <FilterButton name="Category" />
        <FilterButton name="Distance" /> */}
      </View>
      <Text style={{ fontWeight: "bold", fontSize: 15, paddingLeft: 20 }}>
        Suggestions
      </Text>
      <ScrollView>
        <SearchCard />
        <SearchCard />
        <SearchCard />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    gap: 5,
  },
  searchArea: {
    flexDirection: "row",
    alignItems: "center",
    height: 50,
    paddingHorizontal: 20,
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EEEEEE",
    height: "80%",
    width: "90%",
    borderColor: "#EEEEEE",
    borderRadius: 5,
    paddingLeft: 10,
    paddingRight: 20,
    marginLeft: 15,
  },
  searchIcon: {
    color: "#AAAAAA",
    opacity: 0.67,
  },
  input: {
    marginHorizontal: 15,
    padding: 0,
  },
  filterRow: {
    width: "100%",
    flexDirection: "row",
    paddingLeft: 16,
    alignItems: "center",
    columnGap: 10,
    marginBottom: 10,
  },
});
