import FontAwesome from "@expo/vector-icons/FontAwesome";
import { Href, Link } from "expo-router";
import { Image, Pressable, StyleSheet, View } from "react-native";

interface Props {
  isMapView: boolean;
  setIsMapView: (item: boolean) => void;
  searchLink: string;
}

export default function LogoRow({
  isMapView,
  setIsMapView,
  searchLink,
}: Props) {
  return (
    <View style={styles.logoRowContainer}>
      <View style={styles.logoRowLeft}>
        <Image
          source={require("@/assets/images/icon-inside.png")}
          style={styles.logo}
        />
      </View>

      <View style={styles.logoRowRight}>
        {!isMapView && (
          <Pressable
            onPress={() => {
              setIsMapView(true);
              console.log("Map View Pressed");
            }}
          >
            <FontAwesome name="map" size={22} color="black" />
          </Pressable>
        )}
        {isMapView && (
          <Pressable
            onPress={() => {
              setIsMapView(false);
              console.log("List View Pressed");
            }}
          >
            <FontAwesome name="list" size={22} color="black" />
          </Pressable>
        )}
        <Link href={searchLink as Href}>
          <FontAwesome name="search" size={22} color="black" />
        </Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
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
});
