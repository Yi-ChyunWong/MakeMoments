import EventStorage, { Status } from '@/utils/EventStorage';
import AsyncStorage from "@react-native-async-storage/async-storage";

export const refreshStorage = async (events: EventStorage[], storageKey: Status) => {
    try {
        const jsonValue = JSON.stringify(events);
        await AsyncStorage.setItem(storageKey, jsonValue);
    } catch (e) {
        console.error(`Error refreshing storage for key ${storageKey}:`, e);
    }
};

export const getEventAll = async (storageKey: Status): Promise<EventStorage[]> => {
    try {
        const jsonValue = await AsyncStorage.getItem(storageKey);
        const events = jsonValue != null ? JSON.parse(jsonValue) : [];
        return events;
    } catch (e) {
        console.error(`Error fetching events for key ${storageKey}:`, e);
        return [];
    }
};

export const addEvent = async (event: EventStorage, storageKey: Status) => {
    const events = await getEventAll(storageKey);
    const exists = events.some(e => e.id === event.id);
    if (!exists) {
        const updatedEvents = [...events, event];
        await refreshStorage(updatedEvents, storageKey);
    }
};

export const removeStorage = async (eventId: string, storageKey: Status) => {
    const events = await getEventAll(storageKey);
    const updatedEvents = events.filter(e => e.id !== eventId);
    await refreshStorage(updatedEvents, storageKey);
};

export const getEvent = async (eventId: string, storageKey: Status): Promise<EventStorage | null> => {
    try {
        const events = await getEventAll(storageKey);
        const event = events.find(e => e.id === eventId);
        return event || null;
    } catch (e) {
        console.error(`Error fetching event with ID ${eventId} for key ${storageKey}:`, e);
        return null;
    }
};