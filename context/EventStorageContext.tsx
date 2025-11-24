import {
  addEvent,
  getEvent,
  getEventAll,
  removeStorage,
} from "@/storage/YouEventAsyncStore";
import { Status } from "@/utils/EventStorage";
import { EventDetails } from "@/utils/event";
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

  reloadAll: () => Promise<void>;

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

  const reloadAll = useCallback(async () => {
    setIsLoading(true);
    try {
      const saved = await getEventAll("saved");
      const registered = await getEventAll("registered");
      const past = await getEventAll("past");

      setSavedEvents(saved);
      setRegisteredEvents(registered);
      setPastEvents(past);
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
