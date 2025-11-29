import dayjs from "dayjs";
import timezone from "dayjs/plugin/timezone";
import utc from "dayjs/plugin/utc";
import * as Calendar from "expo-calendar";
import { createContext, useContext, useEffect, useState } from "react";

// Extend dayjs with plugins
dayjs.extend(utc);
dayjs.extend(timezone);

interface CalendarContext {
  status: Calendar.PermissionResponse | null;
  calendars: Calendar.Calendar[];

  getCalendars: (
    permission: Calendar.PermissionResponse | null
  ) => Promise<Calendar.Calendar[]>;

  getEventsFromCalendars: (
    startDate: Date,
    endDate: Date,
  ) => Promise<Calendar.Event[]>;

  createEvent: (
    eventStartDate: string,
    eventEndDate: string,
    location: string,
    title: string,
    notes?: string,
    url?: string
  ) => Promise<void>;

  getFreeSlots: (
    startDate: Date,
    endDate: Date,
    calendarIds: string[]
  ) => Promise<TimeSlot[]>;
}

export interface TimeSlot {
  start: Date;
  end: Date;
}

const MIN_SLOT_DURATION_MS = 30 * 60 * 1000; // 30 minutes

export function debugFreeSlots(
  freeSlots: TimeSlot[],
  startDate: Date,
  endDate: Date
): void {
  console.log("=== Free Slots Debug ===");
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
    console.log("");
  });
}

export const CalendarContext = createContext<CalendarContext>({
  status: null,
  calendars: [],
  getCalendars: async () => [],
  getEventsFromCalendars: async () => [],
  createEvent: async () => {},
  getFreeSlots: async () => [],
});

export default function CalendarProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [status, requestPermission] = Calendar.useCalendarPermissions();
  const [calendars, setCalendars] = useState<Calendar.Calendar[]>([]);

  useEffect(() => {
    requestPermission().then((permission) => {
      getCalendars(permission);
    });
  }, []);

  const getCalendars = async (
    permission: Calendar.PermissionResponse | null
  ) => {
    if (permission?.granted) {
      const allCalendars = await Calendar.getCalendarsAsync(
        Calendar.EntityTypes.EVENT
      );
      const userCalendars = allCalendars.filter(
        (cal) => cal.allowsModifications === true
      );
      setCalendars(userCalendars);
      return userCalendars;
    } else {
      return [];
    }
  };

  const getEventsFromCalendars = async (startDate: Date, endDate: Date) => {
    if (status?.granted) {
      const calendarIds = calendars.map((cal) => cal.id);
      if (calendarIds.length === 0) {
        return [];
      }
      const newEvents = await Calendar.getEventsAsync(
        calendarIds,
        startDate,
        endDate
      );
      return newEvents;
    }
    return [];
  };

  const createEvent = async (
    eventStartDate: string,
    eventEndDate: string,
    location: string,
    title: string,
    notes?: string,
    url?: string
  ) => {
    const startDate = dayjs.utc(eventStartDate).toDate();
    const endDate = dayjs.utc(eventEndDate).toDate();
    const eventData: Omit<Partial<Calendar.Event>, "id" | "organizer"> = {
      startDate,
      endDate,
      location,
      notes,
      title,
      url,
    };
    await Calendar.createEventInCalendarAsync(eventData);
  };

  const getFreeSlots = async (
    startDate: Date,
    endDate: Date,
    calendarIds: string[]
  ) => {
    const events = await getEventsFromCalendars(startDate, endDate);
    const filteredEvents = events.filter((event) =>
      calendarIds.includes(event.calendarId)
    );
    const freeSlots = calculateFreeSlots(filteredEvents, startDate, endDate);
    return freeSlots;
  };

  const calculateFreeSlots = (
    events: Calendar.Event[],
    startDate: Date,
    endDate: Date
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

    return freeSlots;
  };

  return (
    <CalendarContext
      value={{
        status,
        calendars,
        getCalendars,
        getEventsFromCalendars,
        createEvent,
        getFreeSlots,
      }}
    >
      {children}
    </CalendarContext>
  );
}

export const useCalendars = () => {
  const ctx = useContext(CalendarContext);
  if (!ctx)
    throw new Error("useCalendars must be used within CalendarProvider");
  return ctx;
};
