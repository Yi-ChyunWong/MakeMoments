import { Stack } from "expo-router";
import { StyleSheet } from "react-native";

export default function _layout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="explore-map" />
      <Stack.Screen
        name="explore-filter"
        options={{
          presentation: "modal",
          headerTitle: "Filters",
          headerShown: true,
        }}
      />
      <Stack.Screen name="explore-search" />
    </Stack>
  );
}

const styles = StyleSheet.create({});
