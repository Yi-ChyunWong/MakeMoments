import { Stack } from 'expo-router'
import { StyleSheet } from 'react-native'

export default function _layout() {
  return (
    <Stack screenOptions = {{ headerShown: false }} >
      <Stack.Screen
        name="index"
        options={{ title: "Settings", headerShown: false }}
      />
      <Stack.Screen
        name="profile"
        options={{ 
          headerBackTitle: "",
          headerShown: true,
         }}
      />
    </Stack>
  )
}

const styles = StyleSheet.create({})