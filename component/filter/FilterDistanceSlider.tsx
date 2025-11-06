import { useFilters } from "@/context/FilterContext";
import { usePreferences } from "@/context/PreferencesContext";
import Slider from "@react-native-community/slider";
import { StyleSheet, View, ViewStyle } from "react-native";

interface FilterDistanceSliderProps {
  distance: number,
  setDistance: (distance: number) => void,
  style?: ViewStyle,
}

export default function FilterDistanceSlider({ distance, setDistance, style }: FilterDistanceSliderProps) {

  return (
    <View style={[styles.wrap, style]}>
      <Slider
        style={styles.slider}
        minimumValue={0}
        maximumValue={100}
        step={1}
        value={distance}
        onValueChange={(v) => setDistance(Math.round(v))}
        minimumTrackTintColor="#333"
        maximumTrackTintColor="#e6e6e6"
        thumbTintColor="#222"
        accessibilityLabel="Distance slider"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {width: '100%'},
  slider: { height: 40 },
});
