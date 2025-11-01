import { StyleSheet, Text, View, Pressable, Platform } from 'react-native'
import DateTimePicker, {
  DateTimePickerAndroid,
  DateTimePickerEvent,
} from '@react-native-community/datetimepicker';
import { useState } from 'react';
import dayjs from 'dayjs';

interface DateTimeElementProps {
  date: Date,
  setDate: (newDate: Date) => void,
}
export default function DateTimeElement({date, setDate}: DateTimeElementProps) {
  const [mode, setMode] = useState<'date' | 'time'>('date');
  const [showIOS, setShowIOS] = useState<boolean>(false);

  // handle date change (on Android)
  const onChange = (event: DateTimePickerEvent, selectedDate?: Date) => {
    if (event.type === 'dismissed') return;
    if (selectedDate) {
      setDate(selectedDate);
    }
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
        display: currentMode == 'date' ? "calendar" : "spinner",
      });
    } else {
      // Show inline on iOS
      setShowIOS(!showIOS);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.pickerRow}>
        <Pressable style={styles.pickerButton} onPress={() => showMode('date')}>
          <Text style={styles.text}>
            {dayjs(date).format("dddd, MMM DD")}
          </Text>
        </Pressable>

        <Pressable style={styles.pickerButton} onPress={() => showMode('time')}>
          <Text style={styles.text}>
            {dayjs(date).format("hA")}
          </Text>
        </Pressable>
      </View>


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
    backgroundColor: "lightblue",
  },
  text: {
    marginVertical: 10,
    fontSize: 16,
  },
  pickerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    columnGap: 10,
  },
  pickerButton: {
  },
  picker: {
    marginTop: 10,
  },
});