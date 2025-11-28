import EventCardListWrapper from "@/component/EventCardListWrapper";
import EventCardUI from "@/component/EventCardUI";
import { EventDetails } from "@/utils/event";

interface EventCardListPressableProps {
  events: EventDetails[];
  isLoading: boolean;
  onPress?: (event: EventDetails) => void;
}

export default function EventCardListPressable({ events, isLoading, onPress }: EventCardListPressableProps) {
  return (
    <EventCardListWrapper events={events} isLoading={isLoading}>
      {(event) => <EventCardUI {...event} onPress={() => onPress && onPress(event)} />}
    </EventCardListWrapper>
  );
}
