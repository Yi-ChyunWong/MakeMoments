import { createContext, useContext, useEffect } from 'react'
import { Category, usePreferences } from './PreferencesContext';
import { useState } from 'react';

export type EventSource = "Duke" | "Eventbrite" | "TicketMaster";

export interface Filters {
  startDate: Date,
  setStartDate: (date: Date) => void,

  endDate: Date,
  setEndDate: (date: Date) => void,

  distance: number,
  setDistance: (distance: number) => void,

  eventSource: EventSource[],
  setEventSource: (eventSource: EventSource[]) => void,

  filterCategories: Category[],
  setFilterCategories: (categories: Category[]) => void;
};

export const FilterContext = createContext<Filters | undefined>(undefined);

export default function FilterContextProvider({children}: {children: React.ReactNode}) {
  const now = new Date();
  const [startDate, setStartDate] = useState<Date>(now);
  
  const end = new Date(now);
  end.setDate(end.getDate() + 7);
  const [endDate, setEndDate] = useState<Date>(end);
  
  const [distance, setDistance] = useState<number>(30);

  // init eventSource with all
  const [eventSource, setEventSource] = useState<EventSource[]>(["Duke", "Eventbrite", "TicketMaster"]);


  // init categories with preference settings
  const { categories: pref_categories } = usePreferences();
  const [filterCategories, setFilterCategories] = useState<Category[]>(pref_categories);
  // set filterCategories to follow changes in preference categories
  useEffect(() => {
    setFilterCategories(pref_categories);
  }, [pref_categories]);


  const filters = {
    startDate,
    setStartDate,

    endDate,
    setEndDate,

    distance,
    setDistance,

    eventSource,
    setEventSource,

    filterCategories,
    setFilterCategories,
  }

  return (
    <FilterContext value={filters}>
      {children}
    </FilterContext>
  )
}

export function useFilters() {
  const filters = useContext(FilterContext);
  if (filters === undefined) {
    throw new Error("filters are undefined");
  }
  return filters;
}