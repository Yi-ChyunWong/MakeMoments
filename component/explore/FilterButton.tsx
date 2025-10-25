import { StyleSheet, Text, Pressable } from 'react-native'
import React from 'react'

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
    height: 28,
    backgroundColor: "#ded2d2ff",
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 8,
  },
  text: {
    fontSize: 10,
    fontWeight: 600,
  }
})