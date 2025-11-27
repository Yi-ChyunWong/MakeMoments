<<<<<<< HEAD
import { Category } from "@/context/PreferencesContext";
import dayjs from "dayjs";
import timezone from "dayjs/plugin/timezone";
import utc from "dayjs/plugin/utc";
import { EventDetails, EventLocation, SegmentName } from "./event";
=======
import dayjs from "dayjs";
import timezone from "dayjs/plugin/timezone";
import utc from "dayjs/plugin/utc";
import { EventDetails, EventLocation, SegmentName, Category } from "./event";
>>>>>>> 714e449f2916a5505ee2e2570b30bef5b2223344

dayjs.extend(utc);
dayjs.extend(timezone);

export const TicketmasterSegment: Record<Category, string[]> = {
  All: [],
  Academics: ["fill"],
  Arts: ["Arts & Theater", "Arts & Theatre", "Film"],
  Social: ["Family"],
  Music: ["Music"],
  Sports: ["Sports"],
  Global: ["Miscellaneous"],
  Professional: ["fill"],
  Science: ["fill"],
  Outreach: ["fill"],
  Food: ["fill"],
};

/* duration estimate
Sports: 3h
Music: 2.5h
Arts & Theater: 2.5h
Film: 2h
Unknown: 2h
*/
const DurationEstimate: Record<SegmentName, number> = {
  Sports: 180,
  Music: 150,
  "Arts & Theater": 150,
  "Arts & Theatre": 150,
  Film: 120,
  Family: 120,
  Miscellaneous: 120,
  Unknown: 120,
};

interface EventImage {
  ratio: string;
  url: string;
  width: number;
  height: number;
}

function createStartTime(dateStr: string, timeZone: string): string {
  // Interpret the given date (no time) as midnight in the given time zone
  const localDate = dayjs.tz(dateStr, timeZone);
  // Convert to UTC
  const utcDate = localDate.utc();
  // Return ISO 8601 format in UTC (e.g. "2025-11-20T05:00:00Z")
  return utcDate.toISOString();
}

function createEndTime(
  eventStartDate: string, // ISO 8601 date string
  segmentName: keyof typeof DurationEstimate // key into DurationEstimate
): string {
  return dayjs
    .utc(eventStartDate)
    .add(DurationEstimate[segmentName], "minute")
    .toISOString();
}

interface Images {
  ratio: string;
  url: string;
}

export function createTicketmasterEvent(data: any): EventDetails {
  const temp: Images[] = data.images;
  const image = temp.find((i) => i.ratio === "4_3");
  const imageLink =
    image?.url?.trim() ===
    "https://s1.ticketm.net/dam/c/8cf/a6653880-7899-4f67-8067-1f95f4d158cf_124761_CUSTOM.jpg"
      ? "https://business.ticketmaster.be/nl/wp-content/uploads/sites/2/2025/05/logo.png"
      : image?.url;

  const imageList: EventImage[] = data["images"];
  const tempLink = imageList.find(
    (i) => i.ratio === "16_9" && i.width === 2048
  )?.url;
  const imageLinkLarge =
    tempLink ===
    "https://s1.ticketm.net/dam/c/8cf/a6653880-7899-4f67-8067-1f95f4d158cf_124761_TABLET_LANDSCAPE_LARGE_16_9.jpg"
      ? "https://www.livenation.com/ticketmaster/img/ticketmaster-banner2500w.png"
      : tempLink;

  const location = data["_embedded"]["venues"][0];

  const segmentName: SegmentName =
    (data?.classifications?.[0]?.segment?.name as SegmentName) ?? "Unknown";
  const eventStartDate =
    data["dates"]["start"]["dateTime"] ??
    createStartTime(
      data["dates"]["start"]["localDate"],
      data["dates"]["timezone"]
    ); // UTC TIME
  const eventEndDate =
    data["dates"]?.end?.dateTime ?? createEndTime(eventStartDate, segmentName);
  console.log(data.name);
  const venue: EventLocation = {
    name: location?.name ?? "Unknown",
    postalCode: location?.postalCode ?? "Unknown",
    city: location?.city?.name ?? "Unknown",
    state: location?.state?.name ?? "Unknown",
    addressLine: location?.address?.line1 ?? "Unknown",
    longitude: Number(location?.location?.longitude ?? 0),
    latitude: Number(location?.location?.latitude ?? 0),
  };
  //   console.log("before push");
  //   console.log(data.name);
  //   console.log(data.id);
  //   console.log(data.name);
  return {
    name: data["name"],
    url: data["url"],
    imageLink: imageLink,
    imageLinkLarge: imageLinkLarge,
    organizer: "TicketMaster",
    segmentName,
    eventStartDate,
    eventEndDate,
    eventInfo: data["info"],
    eventNote: data["pleaseNote"],
    venue,
    api: "ticketmaster",
    id: data.id,
  };
}
