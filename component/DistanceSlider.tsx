import { usePreferences } from "@/context/PreferencesContext";
import Slider from "@react-native-community/slider";
import { StyleSheet, Text, View } from "react-native";

export default function ProfileSlider() {
  // use distance and setter from the global context
  const { distance, setDistance } = usePreferences();

  return (
    <View style={styles.wrap}>
      <View style={styles.header}>
        <Text style={styles.label}>Distance</Text>
        <Text style={styles.valueLabel}>{distance} miles</Text>
      </View>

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
  wrap: {
    paddingVertical: 4,
    width: '100%',
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8
  },
  label: { fontSize: 18, fontWeight: "600" },
  valueLabel: { fontSize: 16, color: "#666" },
  slider: { height: 40 },
});
