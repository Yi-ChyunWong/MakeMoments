import { createContext, useState, useEffect } from "react";
import * as Calendar from 'expo-calendar';

interface CalendarContext {
  status: Calendar.PermissionResponse | null, 
  calendars: Calendar.Calendar[], 
  events: Calendar.Event[], 
  getCalendars: (permission: Calendar.PermissionResponse | null) => Promise<Calendar.Calendar[]>,
  getEventsFromCalendars: (startDate: Date, endDate: Date, calendarIds: string[]) => Promise<void>, 
  createEvent: (calendarId: string, startDate: Date, endDate: Date, allDay: boolean, location: string, notes: string, title: string, timeZone?: string, status?: Calendar.EventStatus) => Promise<string>
};

export const CalendarContext = createContext<CalendarContext>({
  status: null,
  calendars: [],
  events: [],
  getCalendars: async () => [],
  getEventsFromCalendars: async () => {},
  createEvent: async () => "",
});

export default function CalendarProvider ({children}: { children: React.ReactNode }) {
const [status, requestPermission] = Calendar.useCalendarPermissions();
  const [calendars, setCalendars] = useState<Calendar.Calendar[]>([]);
  const [events, setEvents] = useState<Calendar.Event[]>([]);

  useEffect(() => {
    requestPermission()
      .then((permission) => {
        getCalendars(permission);
      })
  }, []);


  const getCalendars = async (permission: Calendar.PermissionResponse | null) => {
    if (permission?.granted) {
      const allCalendars = await Calendar.getCalendarsAsync(Calendar.EntityTypes.EVENT);
      const userCalendars = allCalendars.filter(cal => cal.allowsModifications === true);
      setCalendars(userCalendars);
      return userCalendars;
    } else {
      return [];
    }
  }

  const getEventsFromCalendars = async (startDate: Date, endDate: Date, calendarIds: string[]) => {
    if (status?.granted) {
      const newEvents = await Calendar.getEventsAsync(calendarIds, startDate, endDate);
      setEvents(newEvents);
    }
  }

  const createEvent = async (calendarId: string, startDate: Date, endDate: Date, allDay: boolean, location: string, notes: string, title: string, timeZone?: string, status?: Calendar.EventStatus) => {
    const eventData: Omit<Partial<Calendar.Event>, 'id' | 'organizer'> = {
      calendarId,
      startDate,
      endDate,
      allDay,
      location,
      notes,
      title,
      timeZone,
      status
    }
    const newEventId = await Calendar.createEventAsync(calendarId, eventData);
    return newEventId;
  }

  return (
    <CalendarContext value={{
      status, calendars, events, getCalendars, getEventsFromCalendars, createEvent
    }}>
      {children}
    </CalendarContext>
  )
}