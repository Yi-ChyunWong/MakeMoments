import { StyleSheet, Text, View } from 'react-native'
import { Stack } from 'expo-router'
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function _layout() {
  return (
    <SafeAreaProvider>
      <Stack screenOptions={{ headerShown: false }} >
        <Stack.Screen name='index' />
        <Stack.Screen name='profile' />
      </Stack>
    </SafeAreaProvider>
  )
}

const styles = StyleSheet.create({})