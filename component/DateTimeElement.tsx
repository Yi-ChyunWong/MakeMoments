import DateTimePicker, {
  DateTimePickerAndroid,
  DateTimePickerEvent,
} from '@react-native-community/datetimepicker';
import dayjs from 'dayjs';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

interface DateTimeElementProps {
  date: Date,
  setDate: (newDate: Date) => void,
  minimumDate: Date,
}

type Mode = "date" | "time";

export default function DateTimeElement({ date, setDate, minimumDate }: DateTimeElementProps) {
  // handle date change (on Android)
  const onChange = (event: DateTimePickerEvent, selectedDate?: Date) => {
    if (event.type === 'dismissed') return;
    if (selectedDate) {
      setDate(selectedDate);
    }
  };

  const showMode = (currentMode: Mode) => {
    if (Platform.OS === 'android') {
      // Use Android's modal picker
      DateTimePickerAndroid.open({
        value: date,
        onChange,
        mode: currentMode,
        is24Hour: true,
        display: currentMode === "date" ? "calendar" : "spinner",
        minimumDate: minimumDate,
      });
    }
  };

  return (
    <View style={styles.container}>
      {Platform.OS === 'android' && (
        <View style={styles.androidPickerRow}>
          <Pressable style={styles.pickerButton} onPress={() => showMode('date')}>
            <Text style={styles.text}>
              {dayjs(date).format("MMM D, YYYY")}
            </Text>
          </Pressable>

          <Pressable style={styles.pickerButton} onPress={() => showMode('time')}>
            <Text style={styles.text}>
              {dayjs(date).format("h:mm A")}
            </Text>
          </Pressable>
        </View>
      )}

      {/* Only show inline picker for iOS */}
      {Platform.OS === 'ios' && (
        <View style={styles.iosPickerRow}>
          <DateTimePicker
            testID="dateTimePicker"
            value={date}
            mode='date'
            display="default"
            minimumDate={minimumDate}
            onChange={(event, selectedDate) => {
              if (event.type !== 'dismissed') {
                setDate(selectedDate || date);
              }
            }}
            themeVariant='light'
            accentColor='light'
          />
          <DateTimePicker
            testID="dateTimePicker"
            value={date}
            mode='time'
            display="default"
            onChange={(event, selectedDate) => {
              if (event.type !== 'dismissed') {
                setDate(selectedDate || date);
              }
            }}
            themeVariant='light'
            accentColor='light'
          />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 4,
    borderRadius: 10,
  },
  text: {
    marginVertical: 10,
    fontSize: 16,
  },
  iosPickerRow: {
    flexDirection: "row",
    alignItems: 'center',
  },
  androidPickerRow: {
    flexDirection: "row",
    alignItems: 'center',
    columnGap: 10,
  },
  pickerButton: {
  },
});