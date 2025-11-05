import { useFilters } from "@/context/FilterContext";
import { usePreferences } from "@/context/PreferencesContext";
import Slider from "@react-native-community/slider";
import { StyleSheet, View, ViewStyle } from "react-native";

type ContextType = "preferences" | "filters";

export default function FilterDistanceSlider({ contextType, style }: {contextType: ContextType, style?: ViewStyle}) {
  // use distance and setter from the global context
  const { distance, setDistance } = contextType === "preferences"
    ? usePreferences()
    : useFilters();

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
