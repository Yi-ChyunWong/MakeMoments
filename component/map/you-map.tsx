import { LocationContext } from '@/context/LocationContext';
import { useContext } from 'react';
import { StyleSheet, View } from 'react-native';
import MapComp from './MapComp';

interface YouMapProps {
  onMarkerPress?: (eventid: string) => void;
  children?: React.ReactNode;
}

export default function YouMap( { onMarkerPress, children }: YouMapProps ) {
  const { currLat, currLon } = useContext(LocationContext);

  const safeLat = currLat ?? 35.994034;   
  const safeLon = currLon ?? -78.898621;

  const eventLocations = [
    {
      eventid: '1',
      latitude: safeLat + 0.001,      // ~100m north
      longitude: safeLon,
    },
    {
      eventid: '2',
      latitude: safeLat - 0.001,      // ~100m south
      longitude: safeLon + 0.001,     // ~100m east
    },
    {
      eventid: '3',
      latitude: safeLat,
      longitude: safeLon - 0.001,     // ~100m west
    },
  ];

  return (
    <View style={styles.container}>
      <MapComp latitude={safeLat} longitude={safeLon} onMarkerPress={onMarkerPress} eventLocations={eventLocations} children={children}>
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
})