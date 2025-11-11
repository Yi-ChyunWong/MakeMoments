
import { createContext, ReactNode, useContext, useState} from "react";
import { getCalendars } from 'expo-localization';


export interface CategoryMap {
  All: string,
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

export interface Preferences {
  distance: number;
  setDistance: (d: number) => void;

  categories: Category[];
  setCategories: (categories: Category[]) => void;

  useCurrentLocation: boolean;
  setUseCurrentLocation: (v: boolean) => void;

  darkMode: boolean;
  setDarkMode: (v: boolean) => void;

  calendarLink?: string | null;
  setCalendarLink: (link?: string | null) => void;

  // NEW fields for different location
  differentLocation?: string | null;
  setDifferentLocation: (loc?: string | null) => void;

  eventSource: EventSource[];
  setEventSource: (eventSource: EventSource[]) => void;

  availability: Availability;
  setAvailability: (availability: Availability) => void;

  timezone: string;
  setTimezone: (timezone: string) => void;
}

const Default_Distance = 50;

export type EventSource = "Duke" | "Eventbrite" | "TicketMaster";

export type Availability = "All events" | "Fit to my calendars"

const PreferencesContext = createContext<Preferences | undefined>(undefined);

export const PreferencesProvider = ({ children }: { children: ReactNode }) => {
  const [distance, setDistance] = useState<number>(Default_Distance);
  const [categories, setCategories] = useState<Category[]>([]);
  const [useCurrentLocation, setUseCurrentLocation] = useState<boolean>(true);
  const [darkMode, setDarkMode] = useState<boolean>(false);

  const [calendarLinkState, setCalendarLinkState] = useState<string | null>(null);
  const [differentLocationState, setDifferentLocationState] = useState<string | null>(null);

  // init eventSource with all
  const [eventSource, setEventSource] = useState<EventSource[]>(["Duke", "Eventbrite", "TicketMaster"]);

  const [availability, setAvailability] = useState<Availability>("Fit to my calendars");

  function setCalendarLink(link?: string | null) {
    setCalendarLinkState(link ?? null);
  }

  // wrapper for different location
  function setDifferentLocation(loc?: string | null) {
    setDifferentLocationState(loc ?? null);
  }

  const userTimeZone = getCalendars()[0].timeZone ?? "America/New_York";
  console.log('User timezone:', userTimeZone);
  const [timezone, setTimezone] = useState<string>(userTimeZone);
  

  const value: Preferences = {
    distance,
    setDistance,

    categories,
    setCategories,

    useCurrentLocation,
    setUseCurrentLocation,

    darkMode,
    setDarkMode,

    calendarLink: calendarLinkState,
    setCalendarLink,

    differentLocation: differentLocationState,
    setDifferentLocation,

    eventSource,
    setEventSource,

    availability,
    setAvailability,

    timezone,
    setTimezone,
  };

  return (
    <PreferencesContext.Provider value={value}>
      {children}
    </PreferencesContext.Provider>
  );
};

export const usePreferences = (): Preferences => {
  const ctx = useContext(PreferencesContext);
  if (!ctx) {
    throw new Error("usePreferences must be used within PreferencesProvider");
  }
  return ctx;
};
