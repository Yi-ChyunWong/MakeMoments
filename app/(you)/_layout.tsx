import { Stack } from 'expo-router'
import { StyleSheet } from 'react-native'

export default function _layout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name='index'/>
    </Stack>
  )
}

const styles = StyleSheet.create({})