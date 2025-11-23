import {
    addEvent,
    getEvent,
    getEventAll,
    removeStorage
} from "@/storage/YouEventAsyncStore";
import EventStorage, { Status } from "@/utils/EventStorage";
import React, { createContext, useCallback, useContext, useEffect, useState } from "react";

interface EventStorageContextType {
  SavedEvents: EventStorage[];
  RegisteredEvents: EventStorage[];
  PastEvents: EventStorage[];

  reloadAll: () => Promise<void>;

  addEventTo: (event: EventStorage, status: Status) => Promise<void>;
  removeEventFrom: (eventId: string, status: Status) => Promise<void>;

  getEvent: (eventId: string, status: Status) => Promise<EventStorage | null>;
}

const EventStorageContext = createContext<EventStorageContextType | undefined>(undefined);

export const EventStorageProvider = ({ children }: { children: React.ReactNode }) => {

  const [SavedEvents, setSavedEvents] = useState<EventStorage[]>([]);
  const [RegisteredEvents, setRegisteredEvents] = useState<EventStorage[]>([]);
  const [PastEvents, setPastEvents] = useState<EventStorage[]>([]);

  useEffect(() => {
    reloadAll();
  }, []);

  const reloadAll = useCallback(async () => {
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
  }, []);

  const addEventTo = useCallback(
    async (event: EventStorage, status: Status) => {
      try {
        await addEvent(event, status);
        await reloadAll();
      } catch (e) {
        console.error("Error adding event:", e);
      }
    },
    [reloadAll]
  );

  const removeEventFrom = useCallback(
    async (eventId: string, status: Status) => {
      try {
        await removeStorage(eventId, status);
        await reloadAll();
      } catch (e) {
        console.error("Error removing event:", e);
      }
    },
    [reloadAll]
  );

  const getEventCb = useCallback(
    async (eventId: string, status: Status) => {
      return await getEvent(eventId, status);
    },
    []
  );

  return (
    <EventStorageContext.Provider
      value={{
        SavedEvents,
        RegisteredEvents,
        PastEvents,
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
