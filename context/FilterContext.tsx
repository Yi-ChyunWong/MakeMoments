import { createContext, useContext } from 'react'
import { Category, usePreferences } from './PreferencesContext';

type EventSource = "Duke" | "Eventbrite" | "TicketMaster";

export interface Filters {
  startDate: Date,
  endDate: Date,
  distance: number,
  eventSource: EventSource[],
  categories: Category[],
};

export const FilterContext = createContext<Filters | undefined>(undefined);

export default function FilterContextProvider({children}: {children: React.ReactNode}) {
  const {categories} = usePreferences()
  const startDate = new Date();
  const endDate = new Date(startDate.getDate() + 7);
  const distance = 30;
  const eventSource: EventSource[] = [];
  const filters = {
    startDate,
    endDate,
    distance,
    eventSource,
    categories
  }

  return (
    <FilterContext value={filters}>
      {children}
    </FilterContext>
  )
}

export function useFilters() {
  const filters = useContext(FilterContext);
  return filters;
}