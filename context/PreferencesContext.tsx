import AsyncStorage from "@react-native-async-storage/async-storage";
import { getCalendars } from "expo-localization";
import { createContext, ReactNode, useContext, useEffect, useState } from "react";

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

export interface InitialLocationData {
    city: string;
    state?: string;
    country?: string;
    lat: number;
    lon: number;
}

export type Category = keyof CategoryMap;
export type EventSource = "Duke" | "Eventbrite" | "TicketMaster";
export type Availability = "All events" | "Fit to my calendars";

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

  differentLocation?: InitialLocationData | null;
  setDifferentLocation: (loc?: InitialLocationData | null) => void;

  eventSource: EventSource[];
  setEventSource: (eventSource: EventSource[]) => void;

  availability: Availability;
  setAvailability: (availability: Availability) => void;

  timezone: string;
  setTimezone: (timezone: string) => void;
}

const STORAGE_KEY = "makeMoments:preferences";

const DEFAULT_PREFERENCES = {
  distance: 50,
  categories: [] as Category[],
  useCurrentLocation: true,
  darkMode: false,
  calendarLink: null,
  differentLocation: {
    city: "Durham",
    state: "North Carolina",
    country: "USA",
    lat: 35.994034,
    lon: -78.898621,
  },
  eventSource: ["Duke", "Eventbrite", "TicketMaster"] as EventSource[],
  availability: "Fit to my calendars" as Availability,
  timezone: getCalendars()[0].timeZone ?? "America/New_York",
};

const PreferencesContext = createContext<Preferences | undefined>(undefined);

export const PreferencesProvider = ({ children }: { children: ReactNode }) => {
  const [distance, setDistance] = useState<number>(DEFAULT_PREFERENCES.distance);
  const [categories, setCategories] = useState<Category[]>(DEFAULT_PREFERENCES.categories);
  const [useCurrentLocation, setUseCurrentLocation] = useState<boolean>(DEFAULT_PREFERENCES.useCurrentLocation);
  const [darkMode, setDarkMode] = useState<boolean>(DEFAULT_PREFERENCES.darkMode);
  const [calendarLinkState, setCalendarLinkState] = useState<string | null>(DEFAULT_PREFERENCES.calendarLink);
  const [differentLocationState, setDifferentLocationState] = useState<InitialLocationData | null>(DEFAULT_PREFERENCES.differentLocation);
  const [eventSource, setEventSource] = useState<EventSource[]>(DEFAULT_PREFERENCES.eventSource);
  const [availability, setAvailability] = useState<Availability>(DEFAULT_PREFERENCES.availability);
  const [timezone, setTimezone] = useState<string>(DEFAULT_PREFERENCES.timezone);
  const [loading, setLoading] = useState(true);

  //Loads saved preferences
  useEffect(() => {
    (async () => {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);
        if (saved) {
          const data = JSON.parse(saved);
          setDistance(data.distance ?? DEFAULT_PREFERENCES.distance);
          setCategories(data.categories ?? DEFAULT_PREFERENCES.categories);
          setUseCurrentLocation(data.useCurrentLocation ?? DEFAULT_PREFERENCES.useCurrentLocation);
          setDarkMode(data.darkMode ?? DEFAULT_PREFERENCES.darkMode);
          setCalendarLinkState(data.calendarLink ?? DEFAULT_PREFERENCES.calendarLink);
          setDifferentLocationState(data.differentLocation ?? DEFAULT_PREFERENCES.differentLocation);
          setEventSource(data.eventSource ?? DEFAULT_PREFERENCES.eventSource);
          setAvailability(data.availability ?? DEFAULT_PREFERENCES.availability);
          setTimezone(data.timezone ?? DEFAULT_PREFERENCES.timezone);
        }
      } catch (e) {
        console.warn("Failed to load preferences", e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  // Saves on change
  useEffect(() => {
    if (!loading) {
      const data = {
        distance,
        categories,
        useCurrentLocation,
        darkMode,
        calendarLink: calendarLinkState,
        differentLocation: differentLocationState,
        eventSource,
        availability,
        timezone,
      };
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data)).catch((e) => console.warn("Failed to save preferences", e));
    }
  }, [distance, categories, useCurrentLocation, darkMode, calendarLinkState, differentLocationState, eventSource, availability, timezone, loading]);

  //Wrappers
  function setCalendarLink(link?: string | null) {
    setCalendarLinkState(link ?? DEFAULT_PREFERENCES.calendarLink);
  }
  function setDifferentLocation(loc?: InitialLocationData | null) {
    setDifferentLocationState(loc ?? DEFAULT_PREFERENCES.differentLocation);
  }

  const value: Preferences = {
    distance, setDistance,
    categories, setCategories,
    useCurrentLocation, setUseCurrentLocation,
    darkMode, setDarkMode,
    calendarLink: calendarLinkState, setCalendarLink,
    differentLocation: differentLocationState, setDifferentLocation,
    eventSource, setEventSource,
    availability, setAvailability,
    timezone, setTimezone,
  };

  if (loading) return null; // we can add a spiner later
  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>;
};

export const usePreferences = (): Preferences => {
  const ctx = useContext(PreferencesContext);
  if (!ctx) throw new Error("usePreferences must be used within PreferencesProvider");
  return ctx;
};
