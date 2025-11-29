import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, ViewStyle } from 'react-native';

interface LocateButtonProps {
  onPress: () => void;
  style: ViewStyle;
}
export default function LocateButton({ onPress, style }: LocateButtonProps) {
  return (
    <Pressable style={[styles.button, style]} onPress={onPress}>
      <Ionicons name="navigate-circle-outline" size={30} color="black" />
    </Pressable>
  )
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: "white", // translucent white
    borderRadius: 22,
    padding: 6,
    justifyContent: "center",
    alignItems: "center",

    // Optional shadow for better visibility
    shadowColor: "#000",
    shadowOpacity: 0.4,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  }
})