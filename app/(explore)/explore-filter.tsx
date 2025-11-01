import { StyleSheet, Text, View, Button } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context';
import DateTimeElement from '@/component/DateTimeElement';
import { useState } from 'react';

export default function ExploreFilterPage() {
  const [startDate, setStartDate] = useState<Date>(new Date());
  const [endDate, setEndDate] = useState<Date>(new Date());

  return (
    <SafeAreaView style={styles.container}>
      <DateTimeElement date={startDate} setDate={setStartDate}/>
      <DateTimeElement date={endDate} setDate={setEndDate}/>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: 'white',
  },
});