import { StyleSheet, Text, View, Button } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context';
import DateTimeElement from '@/component/DateTimeElement';

export default function ExploreFilterPage() {
  

  return (
    <SafeAreaView style={styles.container}>
      <DateTimeElement />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: 'white',
  },
});