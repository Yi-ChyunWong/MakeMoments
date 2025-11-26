import { Stack } from "expo-router";
import { StyleSheet } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function _layout() {
  return (
    <SafeAreaProvider>
      <Stack screenOptions={{ headerShown: true }}>
        <Stack.Screen name="index" options={{ headerShown: false, headerTitle: "" }} />
        <Stack.Screen
          name="explore-filter"
          options={{
            presentation: "modal",
            headerTitle: "Filters",
            headerShown: true,
          }}
        />
        <Stack.Screen name="explore-search" />
        <Stack.Screen name="event-detail" options={{ headerTitle: "Event Details" }} />
      </Stack>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({});
