import Ionicons from '@expo/vector-icons/Ionicons';
import * as Calendar from 'expo-calendar';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

interface Props {
  calendars: Calendar.Calendar[],
  selectedCalendars: string[],
  setSelectedCalendars: (calendars: string[]) => void,
}

export default function CalendarSelector({ calendars, selectedCalendars, setSelectedCalendars }: Props) {

  const renderItem = ({ item }: { item: Calendar.Calendar }) => {
    const isSelected = selectedCalendars.includes(item.title);
    return (
      <Pressable onPress={() => onPress(item.title)}>
        <View style={styles.rowLayout}>
          {
            isSelected
              ? (
                <Ionicons name="checkmark-circle" size={26} color={item.color} />
              )
              : (
                <Ionicons name="checkmark-circle-outline" size={26} color={item.color} />
              )
          }

          <Text style={styles.text}>{item.title}</Text>
        </View>
      </Pressable>
    )
  }

  const separatorElement = () => (
    <View style={{ width: '100%', borderWidth: 0.3, borderColor: 'grey' }}>
    </View>
  )

  const onPress = (item: string) => {
    if (selectedCalendars.includes(item)) {
      setSelectedCalendars(selectedCalendars.filter(calendar => calendar !== item));
    } else {
      setSelectedCalendars([...selectedCalendars, item]);
    }
  }

  return (
    <FlatList
      data={calendars}
      renderItem={renderItem}
      keyExtractor={item => item.id}
      ItemSeparatorComponent={separatorElement}
      style={styles.container}
      scrollEnabled={false}
    />
  )
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    borderRadius: 16,
    backgroundColor: '#f2f2f6',
  },
  rowLayout: {
    flexDirection: 'row',
    columnGap: 20,
    height: 46,
    alignItems: 'center',
    paddingLeft: 30,
  },
  text: {
    fontSize: 18,
    fontWeight: 600,
  }
})