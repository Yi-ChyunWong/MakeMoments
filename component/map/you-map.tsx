import { LocationContext } from '@/context/LocationContext';
import { useContext } from 'react';
import { StyleSheet, View } from 'react-native';
import MapComp from './MapComp';

interface YouMapProps {
  children?: React.ReactNode;
}

export default function YouMap( { children }: YouMapProps ) {
  const { currLat, currLon } = useContext(LocationContext);

  const safeLat = currLat ?? 35.994034;   
  const safeLon = currLon ?? -78.898621;

  return (
    <View style={styles.container}>
      <MapComp latitude={safeLat} longitude={safeLon} children={children}>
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