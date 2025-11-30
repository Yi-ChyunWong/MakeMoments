import { usePreferences } from "@/context/PreferencesContext";
import * as Location from "expo-location";
import * as SplashScreen from "expo-splash-screen";
import React, { createContext, useEffect, useState } from "react";

interface LocationContextType {
  currLat: number;
  currLon: number;
}

export const LocationContext = createContext<LocationContextType>({
  currLat: 0,
  currLon: 0,
});

export function LocationProvider({ children }: { children: React.ReactNode }) {
  const { differentLocation } = usePreferences();
  const [isReady, setIsReady] = useState<boolean>(false);
  const [currLat, setCurrLat] = useState<number>(differentLocation.lat);
  const [currLon, setCurrLon] = useState<number>(differentLocation.lon);

  useEffect(() => {
    let isFetchingLocation = true;
    const getLocation = async () => {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        // console.log("location status:", status);
        if (status !== "granted") {
          console.log("Location permission not granted.");
          return;
        }
        const loc = await Location.getCurrentPositionAsync({});
        // console.log("location: ", loc);
        setCurrLat(loc.coords.latitude);
        setCurrLon(loc.coords.longitude);
      } catch (e) {
        console.log("Error getting position async (using prev location):", e);
      } finally {
        setIsReady(true);
        if (isFetchingLocation) { // fetch location every 30 seconds
          setTimeout(getLocation, 30 * 1000);
        }
      }
    }
    getLocation();

    return () => { // clean up function, stop scheduling
      isFetchingLocation = false;
    }
  }, []);

  if (isReady) {
    SplashScreen.hideAsync();
  } else {
    return null;
  }

  return (
    <LocationContext value={{ currLat, currLon }}>
      {children}
    </LocationContext>
  );
}
