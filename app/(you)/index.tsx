import EventCard from "@/component/EventCard";
import LogoRow from "@/component/LogoRow";
import YouMap from "@/component/map/you-map";
import YouTop from "@/component/you/YouTop";
import { useState } from "react";
import { ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  const [isMapView, setIsMapView] = useState(false);
  const [isSelected, setIsSelected] = useState(2);
  const [input, setInput] = useState<string>("");

  return (
    <>
      {isMapView && (
        <YouMap>
          <LogoRow
            isMapView={isMapView}
            setIsMapView={setIsMapView}
            input={input}
            setInput={setInput}
          />
          <YouTop isSelected={isSelected} setIsSelected={setIsSelected} />
        </YouMap>
      )}
      {!isMapView && (
        <SafeAreaView style={styles.container}>
          <LogoRow
            isMapView={isMapView}
            setIsMapView={setIsMapView}
            input={input}
            setInput={setInput}
          />
          <YouTop isSelected={isSelected} setIsSelected={setIsSelected} />
          <ScrollView style={{ gap: 50, marginTop: 10 }}>
            <EventCard
              title="End-to-End Agentic Coding: Automating Code Gen + Code Reviews"
              time="12:00 PM"
              location="Dongping's house"
              date={new Date("2025-10-12")}
            />
            <EventCard
              title="End-to-End Agentic Coding: Automating Code Gen + Code Reviews"
              time="12:00 PM"
              location="Dongping's house"
              date={new Date("2025-10-12")}
            />
            <EventCard
              title="End-to-End Agentic Coding: Automating Code Gen + Code Reviews"
              time="12:00 PM"
              location="Dongping's house"
              date={new Date("2025-10-12")}
            />
          </ScrollView>
        </SafeAreaView>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: "100%",
    paddingHorizontal: 12,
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
