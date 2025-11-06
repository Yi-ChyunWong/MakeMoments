import { Pressable, StyleSheet, Text } from "react-native";
import { Category } from "@/context/PreferencesContext";

interface CategoryChipProps {
  categoryName: Category,
  categories: Category[], 
  setCategories: (categories: Category[]) => void,
};

export default function CategoryChip({ categoryName, categories, setCategories }: CategoryChipProps) {
  
  const selected = categories.includes(categoryName);
  const isDisabled = categories.includes("All") && categoryName !== "All";

  const toggleCategory = (category: Category) => {
    if (category === 'All') {
      categories.includes("All") ? setCategories([]) : setCategories(["All"]);
    } else {
      if (categories.includes(category)) {
        setCategories(categories.filter(item => item !== category));
      } else {
        setCategories([...categories, category]);
      }
    }
  }

  return (
    <Pressable
      onPress={() => toggleCategory(categoryName)}
      style={({ pressed }) => [
        styles.chip,
        selected ? styles.chipSelected : styles.chipDefault,
        pressed && styles.chipPressed,
        isDisabled && styles.chipDisabled,
      ]}
      disabled={isDisabled}
    >
      <Text style={[styles.text, selected && styles.textSelected]}>{categoryName}</Text>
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
