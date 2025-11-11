import { useLocalSearchParams } from 'expo-router'
import { StyleSheet, Text, View } from 'react-native'
import {useState, useEffect} from 'react'
import { getEventDetails, EventDetails } from '@/utils/ticketmaster';

export default function DetailPage() {
  const {id} = useLocalSearchParams<{id: string}>();
  const [event, setEvent] = useState<EventDetails | null>(null);

  useEffect(() => {
    (async () => {
      const data = await getEventDetails(id);
      setEvent(data);
      console.log("event: ", data);
    })();
  }, [id]);

  return (
    <View>
      {event && (
        <Text>{event.name}</Text>
      )}
    </View>
  )
}

const styles = StyleSheet.create({})