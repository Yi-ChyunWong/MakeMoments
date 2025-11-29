import { ALL_CATEGORIES, Category } from "@/utils/event";
import { Pressable, StyleSheet, Text } from "react-native";

interface CategoryChipProps {
  categoryName: Category,
  categories: Category[],
  setCategories: (categories: Category[]) => void,
};

export default function CategoryChip({ categoryName, categories, setCategories }: CategoryChipProps) {

  const selected = categories.includes(categoryName) || categories.includes("All");

  const toggleCategory = (category: Category) => {
    if (category === 'All') {
      categories.includes("All") ? setCategories([]) : setCategories([...ALL_CATEGORIES]);
    } else {
      if (categories.includes(category)) {
        setCategories(categories.filter(item => item !== category && item !== 'All'));
      } else {
        if (categories.length === ALL_CATEGORIES.length - 2) {
          setCategories([...ALL_CATEGORIES])
        } else {
          setCategories([...categories, category]);
        }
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
      ]}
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
  text: {
    fontSize: 13,
    fontWeight: 600,
    color: "#333",
  },
  textSelected: {
    color: "#fff",
  },
});
