import YouMap from "@/component/map/you-map";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { Link } from "expo-router";
import { useState } from "react";
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

function TopRow( { isMapView, setIsMapView } : { isMapView: boolean; setIsMapView: (val: boolean) => void } ) {
  const [isSelected, setIsSelected] = useState(2);
  return (
  <>
    <View style={styles.logoRowContainer}>
      <View style={styles.logoRowLeft}>
        <Image
          source={require("@/assets/images/icon-inside.png")}
          style={styles.logo}
        />
      </View>

      <View style={styles.logoRowRight}>
        {!isMapView && (
          <Pressable onPress={() => {
            setIsMapView(true);
            console.log("Map View Pressed");  
          }}>
            <FontAwesome name="map" size={22} color="black" />
          </Pressable>
        )}
        {isMapView && (
          <Pressable onPress={() => {
            setIsMapView(false);
            console.log("List View Pressed");
          }}>
            <FontAwesome name="list" size={22} color="black" />
          </Pressable>
        )}
        <Link href="/you-search">
          <FontAwesome name="search" size={22} color="black" />
        </Link>
      </View>
    </View>
    <View
      style={{
        height: 40,
        flexDirection: "row",
        justifyContent: "center",
        paddingTop: 10,
      }}
    >
      <Pressable
        onPress={() => setIsSelected(1)}
        style={{ flex: 1, alignItems: "center" }}
      >
        <Text
          style={[
            {
              fontWeight: "bold",
              fontSize: 16,
            },
            isSelected === 1 && {
              borderBottomWidth: 3,
              borderColor: "black",
            },
          ]}
        >
          Upcoming
        </Text>
      </Pressable>
      <Pressable
        onPress={() => setIsSelected(2)}
        style={{ flex: 1, alignItems: "center" }}
      >
        <Text
          style={[
            {
              fontWeight: "bold",
              fontSize: 16,
            },
            isSelected === 2 && {
              borderBottomWidth: 3,
              borderColor: "black",
            },
          ]}
        >
          Saved
        </Text>
      </Pressable>
      <Pressable
        onPress={() => setIsSelected(3)}
        style={{ flex: 1, alignItems: "center" }}
      >
        <Text
          style={[
            {
              fontWeight: "bold",
              fontSize: 16,
            },
            isSelected === 3 && {
              borderBottomWidth: 3,
              borderColor: "black",
            },
          ]}
        >
          Past
        </Text>
      </Pressable>
    </View>
  </>
  );
}

export default function Index() {
  const [isMapView, setIsMapView] = useState(false);
  return (
    <>
      {isMapView && 
        <YouMap>
          <TopRow isMapView={isMapView} setIsMapView={setIsMapView} />
        </YouMap>
      }
      {!isMapView && 
        <SafeAreaView style={styles.container}>
          <TopRow isMapView={isMapView} setIsMapView={setIsMapView} />
        </SafeAreaView>
      }
    </>
  )

}  

      

// <ScrollView style={{ gap: 50, marginTop: 10 }}>
//       <EventCard
//         title="End-to-End Agentic Coding: Automating Code Gen + Code Reviews"
//         time="12:00 PM"
//         location="Dongping's house"
//       />
//       <EventCard
//         title="End-to-End Agentic Coding: Automating Code Gen + Code Reviews"
//         time="12:00 PM"
//         location="Dongping's house"
//       />
//       <EventCard
//         title="End-to-End Agentic Coding: Automating Code Gen + Code Reviews"
//         time="12:00 PM"
//         location="Dongping's house"
//       />
//   </ScrollView>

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
