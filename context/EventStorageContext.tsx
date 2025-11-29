import {
  addEvent,
  getEvent,
  getEventAll,
  removeStorage,
} from "@/storage/YouEventAsyncStore";
import { Status } from "@/utils/EventStorage";
import { EventDetails } from "@/utils/event";
import dayjs from "dayjs";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

interface EventStorageContextType {
  SavedEvents: EventDetails[];
  RegisteredEvents: EventDetails[];
  PastEvents: EventDetails[];
  isLoading: boolean;

  reloadAll: (input?: string) => Promise<void>;

  addEventTo: (event: EventDetails, status: Status) => Promise<void>;
  removeEventFrom: (eventId: string, status: Status) => Promise<void>;

  getEvent: (eventId: string, status: Status) => Promise<EventDetails | null>;
}

const EventStorageContext = createContext<EventStorageContextType | undefined>(
  undefined
);

export const EventStorageProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [SavedEvents, setSavedEvents] = useState<EventDetails[]>([]);
  const [RegisteredEvents, setRegisteredEvents] = useState<EventDetails[]>([]);
  const [PastEvents, setPastEvents] = useState<EventDetails[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    reloadAll();
  }, []);

  const reloadAll = useCallback(async (input?: string) => {
    setIsLoading(true);
    try {
      const saved = await getEventAll("saved");
      const registered = await getEventAll("registered");
      const past = await getEventAll("past");

      const pastEvents = registered.filter((e) =>
        dayjs(e.eventEndDate).isBefore(dayjs(new Date()))
      );
      const newRegistered = registered.filter(
        (e) => !dayjs(e.eventEndDate).isBefore(dayjs(new Date()))
      );
      const newPast = [...past, ...pastEvents];
      for (const event of pastEvents) {
        await removeStorage(event.id, "registered");
        await addEvent(event, "past");
      }

      if (!input) {
        setSavedEvents(saved);
        setRegisteredEvents(newRegistered);
        setPastEvents(newPast);
      } else {
        setRegisteredEvents(
          newRegistered.filter((e) =>
            e.name.toLowerCase().includes(input.toLowerCase())
          )
        );
        setSavedEvents(
          saved.filter((e) =>
            e.name.toLowerCase().includes(input.toLowerCase())
          )
        );
        setPastEvents(
          newPast.filter((e) =>
            e.name.toLowerCase().includes(input.toLowerCase())
          )
        );
      }

      // return [saved, newRegistered, newPast];
    } catch (e) {
      console.error("Error reloading events:", e);
    }
    setIsLoading(false);
  }, []);

  const addEventTo = useCallback(
    async (event: EventDetails, status: Status) => {
      setIsLoading(true);
      try {
        await addEvent(event, status);
        await reloadAll();
      } catch (e) {
        console.error("Error adding event:", e);
      }
      setIsLoading(false);
    },
    [reloadAll]
  );

  const removeEventFrom = useCallback(
    async (eventId: string, status: Status) => {
      setIsLoading(true);
      try {
        await removeStorage(eventId, status);
        await reloadAll();
      } catch (e) {
        console.error("Error removing event:", e);
      }
      setIsLoading(false);
    },
    [reloadAll]
  );

  const getEventCb = useCallback(async (eventId: string, status: Status) => {
    return await getEvent(eventId, status);
  }, []);

  return (
    <EventStorageContext.Provider
      value={{
        SavedEvents,
        RegisteredEvents,
        PastEvents,
        isLoading,
        reloadAll,
        addEventTo,
        removeEventFrom,
        getEvent: getEventCb,
      }}
    >
      {children}
    </EventStorageContext.Provider>
  );
};

export const useEventStorage = () => {
  const context = useContext(EventStorageContext);
  if (!context) {
    throw new Error("useEventStorage must be used inside EventStorageProvider");
  }
  return context;
};
