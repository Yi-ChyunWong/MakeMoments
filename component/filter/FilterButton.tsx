import { Pressable, StyleSheet, Text } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

interface FilterButtonProps {
  name: string,
  onPress: () => void,
  isSelected: boolean,
};

export default function FilterButton({ name, onPress, isSelected }: FilterButtonProps) {

  return (
    <Pressable style={[styles.button, isSelected && styles.buttonSelected]} onPress={onPress}>
      {isSelected && (
        <Ionicons name="checkmark" size={16} color="black" />
      )}
      <Text style={styles.text}>
        {name}
      </Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 6,
    height: 26,
    backgroundColor: "#efeff0",
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    columnGap: 4,
    paddingHorizontal: 8,
  },
  buttonSelected: {
    backgroundColor: "#dee2e4",
  },
  text: {
    fontSize: 14,
    fontWeight: 600,
  }
})