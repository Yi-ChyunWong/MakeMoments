import { Availability, Category, EventSource } from "@/utils/event";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getCalendars } from "expo-localization";
import {
  ReactNode,
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import { useCalendars } from "./CalendarContext";

export interface InitialLocationData {
  city: string;
  state?: string;
  country?: string;
  lat: number;
  lon: number;
}

export interface Preferences {
  loading: boolean;

  distance: number;
  setDistance: (d: number) => void;

  categories: Category[];
  setCategories: (categories: Category[]) => void;

  useCurrentLocation: boolean;
  setUseCurrentLocation: (v: boolean) => void;

  differentLocation: InitialLocationData;
  setDifferentLocation: (loc?: InitialLocationData) => void;

  eventSource: EventSource[];
  setEventSource: (eventSource: EventSource[]) => void;

  availability: Availability;
  setAvailability: (availability: Availability) => void;

  timezone: string;
  setTimezone: (timezone: string) => void;

  selectedCalendars: string[];
  setSelectedCalendars: (calendars: string[]) => void;
}

const STORAGE_KEY = "makeMoments:preferences";

const DEFAULT_PREFERENCES = {
  distance: 50,
  categories: [],
  useCurrentLocation: true,
  differentLocation: {
    city: "Durham",
    state: "North Carolina",
    country: "USA",
    lat: 35.994034,
    lon: -78.898621,
  },
  eventSource: ["Duke", "TicketMaster"] as EventSource[],
  availability: "Fit to my calendars" as Availability,
  timezone: getCalendars()[0].timeZone ?? "America/New_York",
  selectedCalendars: [],
};

const PreferencesContext = createContext<Preferences | undefined>(undefined);

export const PreferencesProvider = ({ children }: { children: ReactNode }) => {
  const [distance, setDistance] = useState<number>(
    DEFAULT_PREFERENCES.distance
  );
  const [categories, setCategories] = useState<Category[]>(
    DEFAULT_PREFERENCES.categories
  );
  const [useCurrentLocation, setUseCurrentLocation] = useState<boolean>(
    DEFAULT_PREFERENCES.useCurrentLocation
  );
  const [differentLocationState, setDifferentLocationState] =
    useState<InitialLocationData>(DEFAULT_PREFERENCES.differentLocation);
  const [eventSource, setEventSource] = useState<EventSource[]>(
    DEFAULT_PREFERENCES.eventSource
  );
  const [availability, setAvailability] = useState<Availability>(
    DEFAULT_PREFERENCES.availability
  );
  const [timezone, setTimezone] = useState<string>(
    DEFAULT_PREFERENCES.timezone
  );
  const [loading, setLoading] = useState(true);
  const [selectedCalendars, setSelectedCalendars] = useState<string[]>([]);

  const { calendars } = useCalendars();

  //Loads saved preferences
  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const saved = await AsyncStorage.getItem(STORAGE_KEY);
        if (saved) {
          const data = JSON.parse(saved);
          setDistance(data.distance ?? DEFAULT_PREFERENCES.distance);
          setCategories(data.categories ?? DEFAULT_PREFERENCES.categories);
          setUseCurrentLocation(
            data.useCurrentLocation ?? DEFAULT_PREFERENCES.useCurrentLocation
          );
          setDifferentLocationState(
            data.differentLocation ?? DEFAULT_PREFERENCES.differentLocation
          );
          setEventSource(data.eventSource ?? DEFAULT_PREFERENCES.eventSource);
          setAvailability(
            data.availability ?? DEFAULT_PREFERENCES.availability
          );
          setTimezone(data.timezone ?? DEFAULT_PREFERENCES.timezone);

          const savedSelectedCalendars =
            calendars.length === 0
              ? data.selectedCalendars ?? DEFAULT_PREFERENCES.selectedCalendars
              : calendars
                  .filter((cal) => data.selectedCalendars.includes(cal.title))
                  .map((cal) => cal.title);
          setSelectedCalendars(savedSelectedCalendars);
        }
      } catch (e) {
        console.warn("Failed to load preferences", e);
      } finally {
        setLoading(false);
      }
    })();
  }, [calendars]);

  // Saves on change
  useEffect(() => {
    const savePreferences = async () => {
      if (!loading) {
        const data = {
          distance,
          categories,
          useCurrentLocation,
          differentLocation: differentLocationState,
          eventSource,
          availability,
          timezone,
          selectedCalendars,
        };
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data)).catch(
          (e) => console.warn("Failed to save preferences", e)
        );
      }
    };
    savePreferences();
  }, [
    distance,
    categories,
    useCurrentLocation,
    differentLocationState,
    eventSource,
    availability,
    timezone,
    selectedCalendars,
  ]);

  //Wrappers
  function setDifferentLocation(loc?: InitialLocationData) {
    setDifferentLocationState(loc ?? DEFAULT_PREFERENCES.differentLocation);
  }

  const value: Preferences = {
    loading,
    distance,
    setDistance,
    categories,
    setCategories,
    useCurrentLocation,
    setUseCurrentLocation,
    differentLocation: differentLocationState,
    setDifferentLocation,
    eventSource,
    setEventSource,
    availability,
    setAvailability,
    timezone,
    setTimezone,
    selectedCalendars,
    setSelectedCalendars,
  };

  if (loading) return null; // we can add a spinner later
  return (
    <PreferencesContext.Provider value={value}>
      {children}
    </PreferencesContext.Provider>
  );
};

export const usePreferences = (): Preferences => {
  const ctx = useContext(PreferencesContext);
  if (!ctx)
    throw new Error("usePreferences must be used within PreferencesProvider");
  return ctx;
};
