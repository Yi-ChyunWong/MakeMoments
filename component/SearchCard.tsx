import { FontAwesome } from "@expo/vector-icons";
import Feather from "@expo/vector-icons/Feather";
import { StyleSheet, Text, View } from "react-native";

export default function SearchCard() {
  return (
    <View
      style={{
        flexDirection: "row",
        borderBottomColor: "#CCCCCC",
        borderBottomWidth: 1,
        paddingHorizontal: 20,
        alignItems: "center",
      }}
    >
      <FontAwesome style={{ paddingRight: 15 }} name="keyboard-o" size={20} />
      <View style={{ width: "75%", margin: 10 }}>
        <Text style={{ fontWeight: "bold", fontSize: 10 }}>
          End-to-End Agentic Coding: Automating Code Gen + Code Reviews
        </Text>
        <Text style={{ fontSize: 10 }}>October 21 11:00 AM - 12:00 PM</Text>
      </View>
      <Feather
        name="arrow-up-left" // The specific icon name
        size={24} // Set the size (e.g., 24, 32, etc.)
        color="black" // Set the color
        style={{ padding: 10 }}
      />
    </View>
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
