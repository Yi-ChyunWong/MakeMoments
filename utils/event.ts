import dayjs from "dayjs";
import timezone from "dayjs/plugin/timezone";
import utc from "dayjs/plugin/utc";

dayjs.extend(utc);
dayjs.extend(timezone);

export type SegmentName =
  | "Sports"
  | "Music"
  | "Arts & Theater"
  | "Arts & Theatre"
  | "Film"
  | "Family"
  | "Miscellaneous"
  | "Unknown";

export interface EventDetails {
  name: string;
  url?: string;
  imageLink?: string | undefined;
  imageLinkLarge?: string | undefined;
  organizer?: string;
  segmentName?: SegmentName;
  eventStartDate: string; // UTC TIME
  eventEndDate: string; // UTC TIME
  eventInfo?: string;
  eventNote?: string;
  venue: EventLocation;
  id: string;
  api: string;
}

export interface EventLocation {
  name: string;
  postalCode: string;
  city: string;
  state: string;
  addressLine: string;
  longitude: number;
  latitude: number;
}
