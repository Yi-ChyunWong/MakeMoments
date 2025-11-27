import { EventDetails } from "@/utils/event";
import { Link } from "expo-router";
import { StyleSheet } from "react-native";
import EventCardUI from "./EventCardUI";

export default function EventCard(event: EventDetails) {
  return (
    <Link
      href={{
        pathname: "/(explore)/event-detail",
        params: { event: JSON.stringify(event) },
      }}
      asChild
    >
      <EventCardUI {...event} />
    </Link>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: "#F5F1F1", // pale background like your design
    // backgroundColor: "white",
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 6,
    // alignItems: "center",
    alignItems: "flex-start",
    columnGap: 12,
  },

  imagestyle: {
    width: 96,
    height: 72,
    borderRadius: 10,
    backgroundColor: "#e8e8e8",
    // objectFit: "contain",
  },

  pressed: {
    opacity: 0.9,
  },

  title: {
    fontSize: 16,
    fontWeight: "800",
    color: "#111",
    marginBottom: 8,
  },

  detailsRow: {
    width: "100%",
    flexDirection: "column",
    alignItems: "flex-start",
  },

  detailsIconTime: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
  },

  detailsIconLocation: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
    paddingLeft: 3,
    paddingRight: 20,
    columnGap: 12,
  },

  detailsTextTime: {
    marginLeft: 8,
    fontSize: 14,
    color: "#222",
  },

  detailsTextLocation: {
    fontSize: 14,
    color: "#222",
  },

  cardContent: {
    flex: 1,
    color: "#222",
  },
});
