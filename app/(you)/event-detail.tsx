import EventDetailElement from "@/component/EventDetailElement";
import { EventDetails } from "@/utils/event";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";

export default function EventDetailPage() {
  const { event: json } = useLocalSearchParams();
    const [event, setEvent] = useState<EventDetails | null>(null);
    useEffect(() => {
      if (typeof json === "string") setEvent(JSON.parse(json));
    }, [json]);
    
    if (!event) {
      return null;
    } else {
      return (<EventDetailElement event={event} />);
    }
}