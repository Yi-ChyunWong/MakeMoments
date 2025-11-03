import { Stack } from "expo-router";
import { StyleSheet } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function _layout() {
  return (
    <SafeAreaProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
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
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({});
