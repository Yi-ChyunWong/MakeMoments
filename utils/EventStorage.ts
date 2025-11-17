import { EventCardProps } from '@/component/EventCard';
export type Status = "saved" | "registered" | "past";

export default interface EventStorage extends EventCardProps {
    source: string,
    status: Status,
};