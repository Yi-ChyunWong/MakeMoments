import { StyleSheet, Text, View, Button } from 'react-native'
import DateTimePicker, {
  DateTimePickerAndroid,
  DateTimePickerEvent,
} from '@react-native-community/datetimepicker';
import { useState } from 'react';
import { Platform } from 'react-native';

export default function DateTimeElement() {
  const [date, setDate] = useState<Date>(new Date());
  const [mode, setMode] = useState<'date' | 'time'>('date');
  const [showIOS, setShowIOS] = useState<boolean>(false);

  // handle date change
  const onChange = (event: DateTimePickerEvent, selectedDate?: Date) => {
    if (event.type === 'dismissed') return;
    if (selectedDate) setDate(selectedDate);
  };

  const showMode = (currentMode: 'date' | 'time') => {
    setMode(currentMode);
    if (Platform.OS === 'android') {
      // Use Android's modal picker
      DateTimePickerAndroid.open({
        value: date,
        onChange,
        mode: currentMode,
        is24Hour: true,
        display: "spinner",
      });
    } else {
      // Show inline on iOS
      setShowIOS(true);
    }
  };

  const showDatepicker = () => showMode('date');
  const showTimepicker = () => showMode('time');

  return (
    <View style={styles.container}>
      <Button title="Select Date" onPress={showDatepicker} />
      <Button title="Select Time" onPress={showTimepicker} />
      <Text style={styles.text}>
        Selected: {date.toLocaleString()}
      </Text>

      {/* Only show inline picker for iOS */}
      {Platform.OS === 'ios' && showIOS && (
        <DateTimePicker
          testID="dateTimePicker"
          value={date}
          mode={mode}
          display="spinner"
          onChange={(event, selectedDate) => {
            if (event.type !== 'dismissed') {
              setDate(selectedDate || date);
            }
          }}
          style={styles.picker}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  text: {
    marginVertical: 10,
    fontSize: 16,
  },
  picker: {
    marginTop: 10,
  },
});