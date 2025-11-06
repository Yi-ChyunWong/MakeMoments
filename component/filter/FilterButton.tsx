import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

interface FilterButtonProps {
  name: string,
  onPress: () => void,
  checkSelected: boolean,
};

export default function FilterButton({ name, onPress, checkSelected }: FilterButtonProps) {
  const [isSelected, setIsSelected] = useState<boolean>(false);

  useEffect(() => {
    setIsSelected(checkSelected);
  }, [checkSelected])

  const handlePress = () => {
    setIsSelected(!isSelected);
    onPress();
  }
  return (
    <Pressable style={[styles.button, isSelected && styles.buttonSelected]} onPress={handlePress}>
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