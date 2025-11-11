import React from "react";
import { StyleSheet, View } from "react-native";
import MapView, { Marker, PROVIDER_GOOGLE, Region } from "react-native-maps";

interface MapCompDetailProps {
  latitude: number;
  longitude: number;
  title?: string;
  height?: number;
}

export default function MapCompDetail({
  latitude,
  longitude,
  title = "Event location",
  height = 180,
}: MapCompDetailProps) {
  const region: Region = {
    latitude,
    longitude,
    latitudeDelta: 0.01,
    longitudeDelta: 0.01,
  };

  return (
    <View style={[styles.container, { height }]}>
      <MapView
        provider={PROVIDER_GOOGLE}
        style={styles.map}
        initialRegion={region}
        scrollEnabled={true}
        zoomEnabled={true}
        showsUserLocation={false}
      >
        <Marker coordinate={{ latitude, longitude }} title={title} />
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "#eaeaea",
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
});
