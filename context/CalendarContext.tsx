import { createContext, useState, useEffect, useContext } from "react";
import * as Calendar from 'expo-calendar';
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';

// Extend dayjs with plugins
dayjs.extend(utc);
dayjs.extend(timezone);

interface CalendarContext {
  status: Calendar.PermissionResponse | null, 
  calendars: Calendar.Calendar[], 
  events: Calendar.Event[], 
  getCalendars: (permission: Calendar.PermissionResponse | null) => Promise<Calendar.Calendar[]>,

  getEventsFromCalendars: (startDate: Date, endDate: Date, calendarIds: string[]) => Promise<void>, 

  createEvent: (calendarId: string, eventStartDate: string, eventEndDate: string, location: string, title: string, notes?: string, timeZone?: string, status?: Calendar.EventStatus) => Promise<string>
};

// async function getDefaultCalendarSource() {
//   const defaultCalendar = await Calendar.getDefaultCalendarAsync();
//   return defaultCalendar.source;
// }

// async function createCalendar() {
//   const defaultCalendarSource =
//     Platform.OS === 'ios'
//       ? await getDefaultCalendarSource()
//       : { isLocalAccount: true, name: 'Expo Calendar' };
//   const newCalendarID = await Calendar.createCalendarAsync({
//     title: 'Expo Calendar',
//     color: 'blue',
//     entityType: Calendar.EntityTypes.EVENT,
//     sourceId: defaultCalendarSource.id,
//     source: defaultCalendarSource,
//     name: 'internalCalendarName',
//     ownerAccount: 'personal',
//     accessLevel: Calendar.CalendarAccessLevel.OWNER,
//   });
//   console.log(`Your new calendar ID is: ${newCalendarID}`);
//   return newCalendarID;
// }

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

  const createEvent = async (calendarId: string, eventStartDate: string, eventEndDate: string, location: string, title: string, notes?: string, timeZone?: string, status?: Calendar.EventStatus) => {
    const startDate = dayjs.utc(eventStartDate).tz(timeZone).toDate();
    const endDate = dayjs.utc(eventEndDate).tz(timeZone).toDate();
    const eventData: Omit<Partial<Calendar.Event>, 'id' | 'organizer'> = {
      calendarId,
      startDate,
      endDate,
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
      status, calendars, events, getCalendars, getEventsFromCalendars, createEvent,
    }}>
      {children}
    </CalendarContext>
  )
}

export const useCalendars = () => {
  const ctx = useContext(CalendarContext);
  if (!ctx) throw new Error("useCalendars must be used within CalendarProvider");
  return ctx;
}