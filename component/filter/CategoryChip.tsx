import { Pressable, StyleSheet, Text } from "react-native";
import { Category, usePreferences } from "../../context/PreferencesContext"; // adjust path if needed
import { useFilters } from "@/context/FilterContext";

type ContextType = "preferences" | "filters";

export default function CategoryChip({ cat, contextType }: { cat: Category, contextType: ContextType }) {
  const { categories, toggleCategory } = contextType === "preferences" 
    ? usePreferences()
    : {
      categories: useFilters().filterCategories,
      toggleCategory: useFilters().toggleFilterCategory,
    }
  
  const selected = categories.includes(cat);
  const isDisabled = categories.includes("All") && cat !== "All";

  return (
    <Pressable
      onPress={() => toggleCategory(cat)}
      style={({ pressed }) => [
        styles.chip,
        selected ? styles.chipSelected : styles.chipDefault,
        pressed && styles.chipPressed,
        isDisabled && styles.chipDisabled,
      ]}
      disabled={isDisabled}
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
  chipDisabled: {
    opacity: 0.6,
  },
  text: {
    fontSize: 13,
    fontWeight: 600,
    color: "#333",
  },
  textSelected: {
    color: "#fff",
  },
});
