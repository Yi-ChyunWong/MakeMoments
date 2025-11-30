import { LocationContext } from "@/context/LocationContext";
import { usePreferences } from "@/context/PreferencesContext";
import { EventDetails } from "@/utils/event";
import { useContext } from "react";
import { StyleSheet, View } from "react-native";
import MapView from "react-native-maps";
import MapComp from "./MapComp";

interface EventMapProps {
  storedEvents?: EventDetails[];
  onMarkerPress?: (event: EventDetails) => void;
  mapRef?: React.RefObject<MapView>;
  children?: React.ReactNode;
  selectedEvent?: EventDetails | null;
}

export default function EventMap( { storedEvents, onMarkerPress, children, mapRef, selectedEvent }: EventMapProps ) {
  const { currLat, currLon } = useContext(LocationContext);
  const { differentLocation, useCurrentLocation } = usePreferences();

  const safeLat = useCurrentLocation ? currLat : differentLocation.lat;
  const safeLon = useCurrentLocation ? currLon : differentLocation.lon;
  console.log("Loading events at lat:", safeLat, "lon:", safeLon);
  console.log(
    "Using current or different location:",
    useCurrentLocation ? "current" : "different"
  );

  return (
    <View style={styles.container} pointerEvents='box-none'>
      <MapComp latitude={safeLat} longitude={safeLon} onMarkerPress={onMarkerPress} events={storedEvents} mapRef={mapRef} selectedEvent={selectedEvent} children={children}>
      </MapComp>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: "100%",
    backgroundColor: "white",
  },
});
