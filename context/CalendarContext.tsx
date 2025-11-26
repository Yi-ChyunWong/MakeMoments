import dayjs from 'dayjs';
import timezone from 'dayjs/plugin/timezone';
import utc from 'dayjs/plugin/utc';
import * as Calendar from 'expo-calendar';
import { createContext, useContext, useEffect, useState } from "react";

// Extend dayjs with plugins
dayjs.extend(utc);
dayjs.extend(timezone);

interface CalendarContext {
  status: Calendar.PermissionResponse | null,
  calendars: Calendar.Calendar[],
  events: Calendar.Event[],
  getCalendars: (permission: Calendar.PermissionResponse | null) => Promise<Calendar.Calendar[]>,

  getEventsFromCalendars: (startDate: Date, endDate: Date, calendarIds: string[]) => Promise<Calendar.Event[]>,

  createEvent: (calendarId: string, eventStartDate: string, eventEndDate: string, location: string, title: string, notes?: string, timeZone?: string, status?: Calendar.EventStatus) => Promise<string>,

  getFreeSlots: (startDate: Date, endDate: Date, calendarIds: string[]) => Promise<TimeSlot[]>,
};

export interface TimeSlot {
  start: Date;
  end: Date;
}

const MIN_SLOT_DURATION_MS = 30 * 60 * 1000; // 30 minutes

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
  getEventsFromCalendars: async () => [],
  createEvent: async () => "",
  getFreeSlots: async () => [],
});

export default function CalendarProvider({ children }: { children: React.ReactNode }) {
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
      return newEvents;
    }
    return [];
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

  const getFreeSlots = async (startDate: Date, endDate: Date, calendarIds: string[]) => {
    const events = await getEventsFromCalendars(startDate, endDate, calendarIds);
    const freeSlots = calculateFreeSlots(events, startDate, endDate, true);
    // const freeSlots = calculateFreeSlots(events, startDate, endDate, false); // turn off debug
    return freeSlots;
  }
  const calculateFreeSlots = (
    events: Calendar.Event[],
    startDate: Date,
    endDate: Date,
    debug?: boolean,
  ): TimeSlot[] => {

    // Filter out all-day events, convert to TimeSlot, and clamp to range
    const busySlots: TimeSlot[] = events
      .filter((event) => !event.allDay)
      .map((event) => ({
        start: new Date(event.startDate),
        end: new Date(event.endDate),
      }))
      .filter((slot) => slot.end > startDate && slot.start < endDate)
      .map((slot) => ({
        start: slot.start < startDate ? startDate : slot.start,
        end: slot.end > endDate ? endDate : slot.end,
      }))
      .sort((a, b) => a.start.getTime() - b.start.getTime());

    // Merge overlapping/back-to-back events
    const mergedBusy: TimeSlot[] = [];
    for (const slot of busySlots) {
      const last = mergedBusy[mergedBusy.length - 1];
      if (last && slot.start <= last.end) {
        last.end = new Date(Math.max(last.end.getTime(), slot.end.getTime()));
      } else {
        mergedBusy.push({ start: slot.start, end: slot.end });
      }
    }

    // Calculate free slots between busy periods
    const freeSlots: TimeSlot[] = [];
    let cursor = startDate;

    for (const busy of mergedBusy) {
      if (busy.start.getTime() - cursor.getTime() >= MIN_SLOT_DURATION_MS) {
        freeSlots.push({ start: cursor, end: busy.start });
      }
      cursor = busy.end;
    }

    // Free time after last event
    if (endDate.getTime() - cursor.getTime() >= MIN_SLOT_DURATION_MS) {
      freeSlots.push({ start: cursor, end: endDate });
    }

    if (debug === true) {
      console.log('=== Free Slots Debug ===');
      console.log(`Range: ${startDate.toISOString()} → ${endDate.toISOString()}`);
      console.log(`Total free slots: ${freeSlots.length}\n`);

      freeSlots.forEach((slot, index) => {
        const durationMs = slot.end.getTime() - slot.start.getTime();
        const durationMins = Math.round(durationMs / 60000);
        const hours = Math.floor(durationMins / 60);
        const mins = durationMins % 60;

        console.log(`Slot ${index + 1}:`);
        console.log(`  Start: ${slot.start.toISOString()}`);
        console.log(`  End:   ${slot.end.toISOString()}`);
        console.log(`  Duration: ${hours}h ${mins}m`);
        console.log('');
      });
    }
    return freeSlots;
  }

  return (
    <CalendarContext value={{
      status, calendars, events, getCalendars, getEventsFromCalendars, createEvent,
      getFreeSlots,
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