import React from 'react';
import { StyleSheet, View } from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import { SafeAreaView } from 'react-native-safe-area-context';

interface MapCompProps {
  latitude: number;
  longitude: number;
  onMarkerPress?: (eventid: string) => void;
  eventLocations?: { eventid: string; latitude: number; longitude: number }[];
  children?: React.ReactNode;
}

export default function MapComp({ latitude, longitude, onMarkerPress, eventLocations, children }: MapCompProps) {
  console.log("MapComp rendering with latitude:", latitude, "longitude:", longitude);
  return (
    <View style={styles.container}>
      <MapView
        provider={PROVIDER_GOOGLE}
        style={styles.map}
        region={{
          latitude,
          longitude,
          latitudeDelta: 0.015,
          longitudeDelta: 0.015,
        }}
        showsUserLocation={true}
      >
        {eventLocations?.map((location, index) => (
          <Marker
            key={index}
            coordinate={location}
            onPress={() => onMarkerPress?.(location.eventid)}
          />
        ))}
      </MapView>
      <View style={styles.overlay}>
        <SafeAreaView style={styles.children}>
          {children}
        </SafeAreaView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,  
    justifyContent: 'flex-start',    
    alignItems: 'center',
    pointerEvents: 'box-none',
  },
  children: {
    backgroundColor: 'white',
    paddingHorizontal: 12,
  },
});
