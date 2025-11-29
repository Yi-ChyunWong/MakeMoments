import { Stack } from 'expo-router'
import { StyleSheet } from 'react-native'
import { SafeAreaProvider } from 'react-native-safe-area-context'

export default function _layout() {
  return (
    <SafeAreaProvider>
      <Stack screenOptions={{ headerShown: false }} >
        <Stack.Screen
          name="index"
          options={{title: "Settings", headerShown: false }}
        />
        <Stack.Screen
          name="profile"
          options={{
            headerBackTitle: "",
            headerShown: true,
            title: "Profile",
          }}
        />
      </Stack>
    </SafeAreaProvider>
  )
}

const styles = StyleSheet.create({})