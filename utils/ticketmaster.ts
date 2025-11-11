import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";

dayjs.extend(utc);
const TICKETMASTER_API_KEY = process.env.EXPO_PUBLIC_TICKETMASTER_API_KEY;
const TICKETMASTER_ROOT_URL = process.env.EXPO_PUBLIC_TICKETMASTER_ROOT_URL;

export type SegmentName = "Sports" | "Music" | "Arts & Theater" | "Arts & Theatre" | "Film" | "Family" | "Miscellaneous" | "Unknown";

/* duration estimate
Sports: 3h
Music: 2.5h
Arts & Theater: 2.5h
Film: 2h
Unknown: 2h
*/
export const DurationEstimate: Record<SegmentName, number> = {
  "Sports": 180,
  "Music": 150,
  "Arts & Theater": 150,
  "Arts & Theatre": 150,
  "Film": 120,
  "Family": 120,
  "Miscellaneous": 120,
  "Unknown": 120,
}

export interface EventImage {
  ratio: string;
  url: string;
  width: number;
  height: number;
}

export interface EventDetails {
  name: string,
  url: string,
  imageLink: string | undefined,
  organizer: string,
  salesStartDate: string, // UTC TIME
  salesEndDate: string, // UTC TIME
  segmentName: SegmentName,
  eventStartDate: string, // UTC TIME
  eventEndDate: string, // UTC TIME
  timezone: string,
  eventInfo: string,
  eventNote: string,
  venue: EventLocation,
};

export interface EventLocation {
  name: string,
  postalCode: string,
  city: string,
  state: string,
  country: string,
  addressLine: string,
  longitude: number,
  latitude: number,
}

export const getEventDetails = async (id: string): Promise<EventDetails | null> => {
  try {
    console.log("event id: ", id);
    const response = await fetch(`${TICKETMASTER_ROOT_URL}events/${id}.json?apikey=${TICKETMASTER_API_KEY}`);
    if (!response.ok) {
      console.error("Failed to fetch event details from ticketmaster:", response.status, response.statusText);
      return null;
    }
    const json = await response.json();
    const location = json['_embedded']['venues'][0];
    const venue: EventLocation = {
      name: location['name'],
      postalCode: location['postalCode'],
      city: location['city']['name'],
      state: location['state']['name'],
      country: location['country']['name'],
      addressLine: location['address']['line1'],
      longitude: Number(location['location']['longitude']),
      latitude: Number(location['location']['latitude']),
    }

    const imageList: EventImage[] = json['images'];
    const imageLink = imageList.find(i => i.ratio === '16_9' && i.width === 2048)?.url;

    const publicSales = json?.sales?.public ?? {};
    const salesStartDate = publicSales.startDateTime ?? "";
    const salesEndDate = publicSales.endDateTime ?? "";
    const segmentName: SegmentName  = json?.classifications?.[0]?.segment?.name as SegmentName ?? "Unknown";
    const eventStartDate = json['dates']['start']['dateTime']; // UTC TIME
    const eventEndDate = json['dates']?.end?.dateTime ?? dayjs.utc(eventStartDate).add(DurationEstimate[segmentName], "minute").toISOString();

    return {
      name: json['name'],
      url: json['url'],
      imageLink: imageLink,
      organizer: "TicketMaster",
      salesStartDate,
      salesEndDate,
      segmentName,
      eventStartDate,
      eventEndDate,
      timezone: json['dates']['timezone'],
      eventInfo: json['info'],
      eventNote: json['pleaseNote'],
      venue,
    };
  } catch (error) {
    console.log("Failed to fetch event details from ticketmaster:", getErrorMessage(error));
    return null;
  }

};


// A local helper function to handle error messages in try-catch
function getErrorMessage(error: unknown): string {
  if (error instanceof Error) return error.message;
  return String(error);
}