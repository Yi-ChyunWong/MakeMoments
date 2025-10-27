import FilterButton from '@/component/explore/FilterButton';
import MapComp from '@/component/map/MapComp';
import FontAwesome from '@expo/vector-icons/build/FontAwesome';
import { StyleSheet, Text, View, Image } from 'react-native'
import { Link } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context'
import Feather from '@expo/vector-icons/Feather';
import EventCard from '@/component/EventCard';

export default function YouIndexPage() {
  return (
    <View style={styles.container}>
      <MapComp latitude={35.994034} longitude={-78.898621}>
          <View style={styles.logoRowContainer}>
            <View style={styles.logoRowLeft}>
              <Image
                source={require("@/assets/images/icon-inside.png")}
                style={styles.logo}
              />
            </View>

            <View style={styles.logoRowRight}>
              <FontAwesome name="map" size={22} color="black" />
              <FontAwesome name="search" size={22} color="black" />
            </View>
          </View>

          <View style={styles.filterRow}>
            {/* <FontAwesome name="filter" size={24} color="black" /> */}
            <Link href="/explore-filter">
              <Feather name="filter" size={24} color="black" />
            </Link>

            <FilterButton name="Today"/>
            <FilterButton name="Category" />
            <FilterButton name="Distance" />
          </View>
        </MapComp>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: '100%',
    backgroundColor: 'white',
  },
  logoRowContainer: {
    width: '100%',
    flexDirection: "row",
    justifyContent: 'space-between',
    alignItems: 'center',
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
    width: '100%',
    flexDirection: "row",
    alignSelf: 'stretch',
    paddingLeft: 4,
    alignItems: 'center',
    columnGap: 10,
    marginBottom: 10,
  },
})