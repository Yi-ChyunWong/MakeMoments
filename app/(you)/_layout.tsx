import { StyleSheet, Text, View } from 'react-native'
import { Stack } from 'expo-router'

export default function _layout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name='index'/>
      <Stack.Screen name='you-map'/>
    </Stack>
  )
}

const styles = StyleSheet.create({})