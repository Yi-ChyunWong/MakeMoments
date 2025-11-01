import React from 'react';
import { StyleSheet } from 'react-native';
import MapView, { PROVIDER_GOOGLE } from 'react-native-maps';
import { SafeAreaView } from 'react-native-safe-area-context';

interface MapCompProps {
  latitude: number;
  longitude: number;
  children?: React.ReactNode;
}

export default function MapComp({ latitude, longitude, children }: MapCompProps) {
  return (
    <SafeAreaView style={styles.container}>
      <MapView
        provider={PROVIDER_GOOGLE}
        style={styles.map}
        region={{
          latitude,
          longitude,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        }}
      />
      <SafeAreaView style={styles.overlay}>
        {children}
      </SafeAreaView>
    </SafeAreaView>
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
    paddingHorizontal: 12,
    pointerEvents: 'box-none',
    backgroundColor: 'transparent',
  },
});
