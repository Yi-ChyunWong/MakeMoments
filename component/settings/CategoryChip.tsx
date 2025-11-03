import { Pressable, StyleSheet, Text } from "react-native";
import { Category, usePreferences } from "../../context/PreferencesContext"; // adjust path if needed

export default function CategoryChip({ cat }: { cat: Category }) {
  const { categories, toggleCategory } = usePreferences();
  const selected = categories.includes(cat);

  return (
    <Pressable
      onPress={() => toggleCategory(cat)}
      style={({ pressed }) => [
        styles.chip,
        selected ? styles.chipSelected : styles.chipDefault,
        pressed && styles.chipPressed,
      ]}
      accessibilityRole="button"
      accessibilityState={{ selected }}
    >
      <Text style={[styles.text, selected && styles.textSelected]}>{cat}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    marginRight: 8,
    marginBottom: 8,
    borderWidth: 1,
  },
  chipDefault: {
    backgroundColor: "#f6f6f6",
    borderColor: "#e6e6e6",
  },
  chipSelected: {
    backgroundColor: "#111",
    borderColor: "#111",
  },
  chipPressed: {
    opacity: 0.8,
  },
  text: {
    fontSize: 13,
    color: "#333",
  },
  textSelected: {
    color: "#fff",
    fontWeight: "600",
  },
});
