import dayjs from "dayjs";
import timezone from "dayjs/plugin/timezone";
import utc from "dayjs/plugin/utc";

dayjs.extend(utc);
dayjs.extend(timezone);

export interface CategoryMap {
  All: string;
  Academics: string;
  Arts: string;
  Social: string;
  Music: string;
  Sports: string;
  Global: string;
  Professional: string;
  Science: string;
  Outreach: string;
  Food: string;
}

export const ALL_CATEGORIES: Category[] = [
  "All",
  "Academics",
  "Arts",
  "Food",
  "Music",
  "Global",
  "Outreach",
  "Professional",
  "Social",
  "Science",
  "Sports",
];

export type Category = keyof CategoryMap;
export type EventSource = "Duke" | "TicketMaster";
export type Availability = "All events" | "Fit to my calendars";

export type SegmentName =
  | "Sports"
  | "Music"
  | "Arts & Theater"
  | "Arts & Theatre"
  | "Film"
  | "Family"
  | "Miscellaneous"
  | "Unknown";

const segmentNames: SegmentName[] = [
  "Sports",
  "Music",
  "Arts & Theater",
  "Arts & Theatre",
  "Film",
  "Family",
  "Miscellaneous",
  "Unknown",
];

export function isSegmentName(value: any): value is SegmentName {
  return segmentNames.includes(value);
}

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
