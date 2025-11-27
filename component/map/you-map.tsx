import { LocationContext } from '@/context/LocationContext';
import { EventDetails } from '@/utils/event';
import { useContext } from 'react';
import { StyleSheet, View } from 'react-native';
import MapComp from './MapComp';

interface YouMapProps {
  storedEvents?: EventDetails[];
  onMarkerPress?: (event: EventDetails) => void;
  children?: React.ReactNode;
}

export default function YouMap( { storedEvents, onMarkerPress, children }: YouMapProps ) {
  const { currLat, currLon } = useContext(LocationContext);

  const safeLat = currLat ?? 35.994034;   
  const safeLon = currLon ?? -78.898621;

  // const eventLocations = storedEvents?.map(event => ({
  //   eventid: event.id,
  //   latitude: event.venue.latitude,
  //   longitude: event.venue.longitude,
  // })) ?? [];

  // Use placeholder data until storage is functional
  // const eventLocations = [
  //   { eventid: 'event1', latitude: safeLat + 0.002, longitude: safeLon + 0.002 },
  //   { eventid: 'event2', latitude: safeLat - 0.002, longitude: safeLon - 0.002 },
  // { eventid: 'event3', latitude: safeLat + 0.003, longitude: safeLon - 0.003 },
  // ];

  return (
    <View style={styles.container}>
      <MapComp latitude={safeLat} longitude={safeLon} onMarkerPress={onMarkerPress} events={storedEvents} children={children}>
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