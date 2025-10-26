import { StyleSheet, Text, View } from 'react-native'
import { Stack } from 'expo-router'

export default function _layout() {
  return (
    <Stack screenOptions={{headerShown: false}}>
      <Stack.Screen name='index' />
      <Stack.Screen name='explore-map' />
      <Stack.Screen name='explore-filter' options={{presentation: "modal", headerTitle: "Filters", headerShown: true}}/>
    </Stack>
  )
}

const styles = StyleSheet.create({})