import { Pressable, StyleSheet, Text } from 'react-native'

interface FilterButtonProps {
  name: string,
};

export default function FilterButton({ name }: FilterButtonProps) {
  return (
   <Pressable style={styles.button}>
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
    backgroundColor: "#ded2d2ff",
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 8,
  },
  text: {
    fontSize: 14,
    fontWeight: 600,
  }
})