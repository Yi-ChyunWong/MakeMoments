import Slider from "@react-native-community/slider";
import React, { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

export default function ProfileSlider() {
  const [value, setValue] = useState<number>(50);

  return (
    <View style={styles.wrap}>
      <View style={styles.header}>
        <Text style={styles.label}>Distance</Text>
        <Text style={styles.valueLabel}>{value} miles</Text>
      </View>

      <Slider
        style={styles.slider}
        minimumValue={0}
        maximumValue={100}
        step={1}
        value={value}
        onValueChange={v => setValue(Math.round(v))}
        minimumTrackTintColor="#333"
        maximumTrackTintColor="#e6e6e6"
        thumbTintColor="#222"
        accessibilityLabel="Distance slider"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { paddingHorizontal: 16, paddingVertical: 12 },

  header: { flexDirection: "row", justifyContent: "space-between", marginBottom: 8 },

  label: { fontSize: 14, fontWeight: "600" },

  valueLabel: { fontSize: 13, color: "#666" },

  slider: { height: 40 },
});
