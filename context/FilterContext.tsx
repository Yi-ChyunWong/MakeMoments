import { Availability, Category, EventSource } from "@/utils/event";
import { createContext, useContext, useEffect, useState } from "react";
import { usePreferences } from "./PreferencesContext";

export interface Filters {
  filterStartDate: Date;
  setFilterStartDate: (date: Date) => void;

  filterEndDate: Date;
  setFilterEndDate: (date: Date) => void;

  filterDistance: number;
  setFilterDistance: (distance: number) => void;

  filterEventSource: EventSource[];
  setFilterEventSource: (eventSource: EventSource[]) => void;

  filterCategories: Category[];
  setFilterCategories: (categories: Category[]) => void;

  filterAvailability: Availability;
  setFilterAvailability: (availability: Availability) => void;
}

export const FilterContext = createContext<Filters | undefined>(undefined);

export default function FilterContextProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const now = new Date();
  const [filterStartDate, setFilterStartDate] = useState<Date>(now);

  const end = new Date(now);
  end.setDate(end.getDate() + 7);
  const [filterEndDate, setFilterEndDate] = useState<Date>(end);

  // init eventSource with all
  const [filterEventSource, setFilterEventSource] = useState<EventSource[]>([
    "Duke",
    "TicketMaster",
  ]);

  // init categories with preference settings
  const { categories: pref_categories, distance } = usePreferences();
  const [filterCategories, setFilterCategories] =
    useState<Category[]>(pref_categories);
  // set filterCategories to follow changes in preference categories
  useEffect(() => {
    setFilterCategories(pref_categories);
  }, [pref_categories]);

  const [filterAvailability, setFilterAvailability] = useState<Availability>(
    "Fit to my calendars"
  );

  const [filterDistance, setFilterDistance] = useState<number>(distance);
  const filters = {
    filterStartDate,
    setFilterStartDate,

    filterEndDate,
    setFilterEndDate,

    filterDistance,
    setFilterDistance,

    filterEventSource,
    setFilterEventSource,

    filterCategories,
    setFilterCategories,

    filterAvailability,
    setFilterAvailability,
  };

  return <FilterContext value={filters}>{children}</FilterContext>;
}

export function useFilters() {
  const filters = useContext(FilterContext);
  if (filters === undefined) {
    throw new Error("filters are undefined");
  }
  return filters;
}
