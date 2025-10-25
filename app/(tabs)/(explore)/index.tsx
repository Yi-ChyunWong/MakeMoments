import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import FontAwesome from '@expo/vector-icons/FontAwesome';
import Feather from '@expo/vector-icons/Feather';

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
          <FontAwesome name="search" size={22} color="black" />
        </View>
      </View>

      <View style={styles.filterRow}>
        {/* <FontAwesome name="filter" size={24} color="black" /> */}
        <Feather name="filter" size={24} color="black" />
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingHorizontal: 12,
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
    paddingLeft: 4,
  },
})