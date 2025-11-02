import DateTimeElement from '@/component/DateTimeElement';
import ProfileSlider from '@/component/DistanceSlider';
import CategoryButton from '@/component/filter/CategoryButton';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, Image} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import SourceButton from '@/component/filter/SourceButton';
import { useRouter } from 'expo-router';

export default function ExploreFilterPage() {
  const [startDate, setStartDate] = useState<Date>(new Date());
  const [endDate, setEndDate] = useState<Date>(new Date());
  const router = useRouter();

  return (
    <SafeAreaView style={[styles.container]}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.titleRow}>
          <FontAwesome5 name="clock" size={18} color="black" />
          <Text style={styles.titleText}>Time</Text>
        </View>
        <View style={styles.timePickersRow}>
          <Text style={styles.timeRangeText}>Start Time</Text>
          <DateTimeElement date={startDate} setDate={setStartDate} />
          <Text style={styles.timeRangeText}>End Time</Text>
          <DateTimeElement date={endDate} setDate={setEndDate} />
        </View>

        {/* slider */}
        <ProfileSlider />

        {/* Source options */}
        <View style={[styles.titleRow, { marginTop: 10, marginBottom: 20 }]}>
          <Image source={require("@/assets/filter_icons/source.png")} style={{width: 20, height: 20,}}/>
          <Text style={styles.titleText}>Sources</Text>
        </View>

        {/* List of event source */}
        <View style={styles.sourceContainer}>
          <SourceButton name="Duke"/>
          <SourceButton name="eventbrite"/>
          <SourceButton name="ticketmaster"/>
        </View>

        {/* category*/}
        <View style={[styles.titleRow, {marginTop: 10, marginBottom: 20}]}>
          <MaterialIcons name="category" size={20} color="black" />
          <Text style={styles.titleText}>Category</Text>
        </View>

        {/* list of categories */}
        <View style={styles.categoryRow}>
          <CategoryButton name="tech" eventNumber={1000} />
          <CategoryButton name="ai" eventNumber={2100} />
          <CategoryButton name="art" eventNumber={300} />
          <CategoryButton name="wellness" eventNumber={5000} />
          <CategoryButton name="movie" eventNumber={12100} />
          <CategoryButton name="concert" eventNumber={100} />
        </View>
      </ScrollView>

      <View style={[styles.buttonRow]}>
        <Pressable style={styles.button} onPress={() => router.back()}>
          <Text style={styles.buttonText}>Cancel</Text>
        </Pressable>

        <Pressable style={styles.button} onPress={() => router.back()}>
          <Text style={[styles.buttonText, { color: "blue" }]}>Apply</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: 16,
    paddingHorizontal: 20,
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
    paddingHorizontal: 30,
    paddingVertical: 10,
    marginBottom: 10,
  },
  timeRangeText: {
    fontSize: 16,
    fontWeight: 600,
  },
  sourceContainer: {
    flexDirection: "row",
    flexWrap: 'wrap',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    marginBottom: 10,
  },
  categoryRow: {
    flexDirection: "row",
    flexWrap: 'wrap',
    rowGap: 10,
    justifyContent: "space-evenly",
  },
  buttonRow: {
    left: 0,
    right: 0,
    width: "100%",
    flexDirection: "row",
  },
  button: {
    flex: 1,
    height: 40,
    borderWidth: 0.5,
    borderColor: 'grey',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    textAlign: 'center',
    fontSize: 16,
    fontWeight: 600,
  },
});