import { EventDetails } from '@/utils/event';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import { SafeAreaView } from 'react-native-safe-area-context';

interface MapCompProps {
  latitude: number;
  longitude: number;
  onMarkerPress?: (event: EventDetails) => void;
  events?: EventDetails[];
  mapRef?: React.RefObject<MapView>;
  children?: React.ReactNode;
  selectedEvent?: EventDetails | null;
}

export default function MapComp({ latitude, longitude, onMarkerPress, events, children, mapRef, selectedEvent }: MapCompProps) {
  console.log("MapComp rendering with latitude:", latitude, "longitude:", longitude);
  const lowZIndex = 0;
  const popZIndex = 999;
  return (
    <View style={styles.container}>
      <MapView
        provider={PROVIDER_GOOGLE}
        ref={mapRef}
        style={styles.map}
        region={{
          latitude,
          longitude,
          latitudeDelta: 0.015,
          longitudeDelta: 0.015,
        }}
        showsUserLocation={true}
      >
        {events?.map((event) => (
          <Marker
            key={event.id}
            coordinate={{
              latitude: event.venue.latitude,
              longitude: event.venue.longitude,
            }}
            onPress={() => onMarkerPress?.(event)}
            pinColor={event.id === selectedEvent?.id ? 'red' : 'blue'}
            zIndex={event.id === selectedEvent?.id ? popZIndex : lowZIndex}
          />
        ))}
      </MapView>
      <View style={styles.overlay} pointerEvents='box-none'>
        <SafeAreaView style={styles.children} pointerEvents='box-none'>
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
    position: 'absolute',
    top: 0,
    width: '100%',
    alignItems: 'center',
    pointerEvents: 'box-none',
  },
});
