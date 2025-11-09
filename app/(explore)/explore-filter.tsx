import DateTimeElement from '@/component/DateTimeElement';
import CategoryChip from '@/component/filter/CategoryChip';
import FilterDistanceSlider from '@/component/filter/FilterDistanceSlider';
import SegmentedControlTab from '@/component/filter/SegmentedControlTab';
import SourceButton from '@/component/filter/SourceButton';
import { useFilters} from '@/context/FilterContext';
import { ALL_CATEGORIES, Category, usePreferences, type EventSource, type Availability } from '@/context/PreferencesContext';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import dayjs from 'dayjs';

export default function ExploreFilterPage() {
  const router = useRouter();
  const {
    filterStartDate,
    setFilterStartDate,

    filterEndDate,
    setFilterEndDate,

    filterDistance,
    setFilterDistance,

    filterEventSource,
    setFilterEventSource,

    filterCategories,
    setFilterCategories,

    filterAvailability,
    setFilterAvailability,
  } = useFilters();
  const {categories: preferenceCategories, distance: preferenceDistance,} = usePreferences();
  const [tempStartDate, setTempStartDate] = useState<Date>(filterStartDate);
  const [tempEndDate, setTempEndDate] = useState<Date>(filterEndDate);
  const [tempDistance, setTempDistance] = useState<number>(filterDistance);
  const [tempEventSource, setTempEventSource] = useState<EventSource[]>(filterEventSource);
  const [tempFilterCategories, setTempFilterCategories] = useState<Category[]>(filterCategories);
  const [tempFilterAvailability, setTempFilterAvailability] = useState<Availability>(filterAvailability);

  const applyChanges = () => {
    setFilterStartDate(tempStartDate);
    if (dayjs(tempEndDate).isBefore(tempStartDate)) {
      const endOfDay = dayjs(tempStartDate).hour(23).minute(59).second(0).millisecond(0).toDate();
      setTempEndDate(endOfDay);
      setFilterEndDate(endOfDay);
    } else {
      setFilterEndDate(tempEndDate);
    }
    setFilterDistance(tempDistance);
    setFilterEventSource(tempEventSource);
    setFilterCategories(tempFilterCategories);
    setFilterAvailability(tempFilterAvailability);
    router.back();
  }

  const onResetFilters = () => {
    // set to preference Distance
    setTempDistance(preferenceDistance);
    // set to preference event source (not yet implemented)
    // setTempEventSource()
    // setTempEventSource(eventSource);
    setTempFilterCategories(preferenceCategories);

    // set availability to prefernce
    // setTempFilterAvailability();
  }

  function arraysHaveSameElements<T>(a: T[], b: T[]): boolean {
    if (a.length !== b.length) return false;

    const sortedA = [...a].sort();
    const sortedB = [...b].sort();

    return sortedA.every((val, index) => val === sortedB[index]);
  }

  const isFilterChanged = (): boolean => {

    return (
      tempDistance !== preferenceDistance
      // || !arraysHaveSameElements(tempEventSource, eventSource)
      || !arraysHaveSameElements(tempFilterCategories, preferenceCategories)
    )
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={[styles.container]}>
        <ScrollView style={styles.scrollView}>
          <View style={styles.titleRow}>
            <FontAwesome5 name="clock" size={18} color="black" />
            <Text style={styles.titleText}>Time</Text>
          </View>
          <View style={styles.timePickersRow}>
            <View style={styles.timePickerElementRow}>
              <Text style={styles.timeRangeText}>Start Time</Text>
              <DateTimeElement date={tempStartDate} setDate={setTempStartDate} minimumDate={new Date()} />
            </View>
            <View style={styles.timePickerElementRow}>
              <Text style={styles.timeRangeText}>End Time</Text>
              <DateTimeElement date={tempEndDate} setDate={setTempEndDate} minimumDate={tempStartDate} />
            </View>
          </View>

          {/* distance slider */}
          <View style={styles.distanceSliderRow}>
            <View style={styles.distanceTitle}>
              <MaterialIcons name="location-on" size={20} color="black" />
              <Text style={styles.titleText}>Distance</Text>
            </View>
            <Text style={styles.distanceValueText}>{tempDistance} miles</Text>
          </View>
          <FilterDistanceSlider distance={tempDistance} setDistance={setTempDistance} />

          {/* Source options */}
          <View style={[styles.titleRow, { marginTop: 10, marginBottom: 20 }]}>
            <Image source={require("@/assets/filter_icons/source.png")} style={{ width: 20, height: 20, }} />
            <Text style={styles.titleText}>Sources</Text>
          </View>

          {/* List of event source */}
          <View style={styles.sourceContainer}>
            <SourceButton name="Duke" eventSource={tempEventSource} setEventSource={setTempEventSource} />
            <SourceButton name="Eventbrite" eventSource={tempEventSource} setEventSource={setTempEventSource} />
            <SourceButton name="TicketMaster" eventSource={tempEventSource} setEventSource={setTempEventSource} />
          </View>

          {/* category*/}
          <View style={styles.categoryTitleRow}>
            <View style={styles.titleRow}>
              <MaterialIcons name="category" size={20} color="black" />
              <Text style={styles.titleText}>Category</Text>
            </View>
            <Pressable onPress={() => setTempFilterCategories([])} style={styles.clearButton}>
              <Text style={styles.clearButtonText}>Clear All</Text>
            </Pressable>
          </View>

          {/* list of categories */}
          <View style={styles.categoryRow}>
            {ALL_CATEGORIES.map((categoryName) => (
              <CategoryChip key={categoryName}
                categoryName={categoryName}
                categories={tempFilterCategories}
                setCategories={setTempFilterCategories}
              />
            ))}
          </View>
          
          {/* calendar options */}
          <View style={styles.titleRow}>
            <MaterialIcons name="event-available" size={20} color="black" />
            <Text style={styles.titleText}>Availability</Text>
          </View>
          <SegmentedControlTab<Availability>
            options={["All events", "Fit to my calendars"]}
            selectedOption={tempFilterAvailability}
            onTabPress={setTempFilterAvailability}
            viewStyle={{marginTop: 10,}}
            textStyle={{fontWeight: 500}}
          />

          {/* Reset Button (reset filters to preferences) */}
          {
            isFilterChanged() && (
              <View style={styles.resetRow}>
                <Pressable onPress={onResetFilters}>
                  <Text style={styles.resetText}>
                    Reset to Preferences
                  </Text>
                </Pressable>
              </View>
            )
          }
          
        </ScrollView>

        <View style={[styles.buttonRow]}>
          <Pressable style={styles.button} onPress={() => router.back()}>
            <Text style={styles.buttonText}>Cancel</Text>
          </Pressable>
          <View style={styles.buttonSeparator}></View>
          <Pressable style={styles.button} onPress={applyChanges}>
            <Text style={[styles.buttonText, { color: "blue" }]}>Apply</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: 16,
    paddingHorizontal: 12,
    height: "100%",
    backgroundColor: 'white',
    justifyContent: "space-between",
  },
  scrollView: {
    width: "100%",
    height: "100%",
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    columnGap: 5,
    marginBottom: 10,
  },
  titleText: {
    fontSize: 18,
    fontWeight: 600,
  },
  timePickersRow: {
    width: '100%',
    paddingHorizontal: 4,
    paddingVertical: 10,
    marginBottom: 10,
  },
  timePickerElementRow: {
    width: '100%',
    flexDirection: "row",
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  timeRangeText: {
    fontSize: 16,
    fontWeight: 600,
  },
  distanceSliderRow: {
    flexDirection: "row",
    alignContent: 'flex-start',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
  },
  distanceTitle: {
    flexDirection: "row",
    columnGap: 10,
    alignItems: 'center',
  },
  distanceValueText: {
    fontSize: 16,
    fontWeight: 400,
    color: "gray",
  },
  sourceContainer: {
    flexDirection: "row",
    flexWrap: 'wrap',
    gap: 4,
    alignItems: 'center',
    marginBottom: 10,
  },
  categoryTitleRow: {
    flexDirection: "row",
    justifyContent: 'space-between',
    marginTop: 10,
    marginBottom: 10,
  },
  categoryRow: {
    flexDirection: "row",
    flexWrap: 'wrap',
    marginBottom: 10,
  },
  clearButton: {
    paddingVertical: 6,
    paddingHorizontal: 8,
    borderRadius: 6,
    backgroundColor: "transparent",
  },
  clearButtonText: {
    color: "#111",
    fontSize: 14,
    fontWeight: "600",
  },
  resetRow: {
    marginTop: 26,
    width: '100%',
    alignItems: 'center',
  },
  resetText: {
    fontSize: 16,
    fontWeight: 400,
    color: "#1c86f8",
  },
  buttonRow: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: 60,
    flex: 1,
    borderTopWidth: 0.5,
    borderColor: 'grey',
    flexDirection: "row",
  },
  button: {
    flex: 1,
    height: "100%",
    borderColor: 'grey',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    textAlign: 'center',
    fontSize: 16,
    fontWeight: 600,
  },
  buttonSeparator: {
    height: '100%',
    borderColor: 'grey',
    borderLeftWidth: 0.5,
  }
});