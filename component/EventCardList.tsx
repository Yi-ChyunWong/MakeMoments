import EventCard from "@/component/EventCard";
import EventCardListWrapper from "@/component/EventCardListWrapper";
import { EventDetails } from "@/utils/event";

interface EventCardListProps {
  events: EventDetails[];
  isLoading: boolean;
}

export default function EventCardList({ events, isLoading }: EventCardListProps) {
  return (
    <EventCardListWrapper events={events} isLoading={isLoading}>
      {(event) => <EventCard {...event} />}
    </EventCardListWrapper>
  );
}
