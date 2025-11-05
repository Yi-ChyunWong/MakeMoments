
import { createContext, ReactNode, useContext, useState } from "react";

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
  toggleCategory: (category: Category) => void;
  clearCategories: () => void;

  useCurrentLocation: boolean;
  setUseCurrentLocation: (v: boolean) => void;

  darkMode: boolean;
  setDarkMode: (v: boolean) => void;

  calendarLink?: string | null;
  setCalendarLink: (link?: string | null) => void;

  // NEW fields for different location
  differentLocation?: string | null;
  setDifferentLocation: (loc?: string | null) => void;
}

const Default_Distance = 50;

const PreferencesContext = createContext<Preferences | undefined>(undefined);

export const PreferencesProvider = ({ children }: { children: ReactNode }) => {
  const [distance, setDistance] = useState<number>(Default_Distance);
  const [categories, setCategories] = useState<Category[]>([]);
  const [useCurrentLocation, setUseCurrentLocation] = useState<boolean>(true);
  const [darkMode, setDarkMode] = useState<boolean>(false);

  const [calendarLinkState, setCalendarLinkState] = useState<string | null>(null);
  const [differentLocationState, setDifferentLocationState] = useState<string | null>(null);

  function toggleCategory(cat: Category) {
    if (cat === 'All') {
      setCategories(prev => prev.includes("All") ? [] : ["All"]);
    } else {
      setCategories(prev =>
        prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
      );
    }
  }

  function clearCategories() {
    setCategories([]);
  }

  function setCalendarLink(link?: string | null) {
    setCalendarLinkState(link ?? null);
  }

  // wrapper for different location
  function setDifferentLocation(loc?: string | null) {
    setDifferentLocationState(loc ?? null);
  }

  const value: Preferences = {
    distance,
    setDistance,
    categories,
    toggleCategory,
    clearCategories,
    useCurrentLocation,
    setUseCurrentLocation,
    darkMode,
    setDarkMode,
    calendarLink: calendarLinkState,
    setCalendarLink,
    differentLocation: differentLocationState,
    setDifferentLocation,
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
