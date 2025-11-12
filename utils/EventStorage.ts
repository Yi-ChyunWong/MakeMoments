import { EventCardProps } from '@/component/EventCard';
export type Status = "saved" | "registered";

export default interface EventStorage extends EventCardProps {
    source: string,
    status: Status,
};