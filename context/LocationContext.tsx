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
  const [isReady, setIsReady] = useState(false);
  const [currLat, setCurrLat] = useState<number>(differentLocation.lat);
  const [currLon, setCurrLon] = useState<number>(differentLocation.lon);

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      console.log("location status:", status);
      if (status !== "granted") {
        console.log("Location permission not granted.");
        setCurrLat(35.994034);
        setCurrLon(-78.898621);
        setIsReady(true);
        return;
      }
      try {
        const loc = await Location.getCurrentPositionAsync({});
        setCurrLat(loc.coords.latitude);
        setCurrLon(loc.coords.longitude);
        setIsReady(true);
      } catch (e) {
        console.log("Error getting position async:", e);
        setCurrLat(35.994034);
        setCurrLon(-78.898621);
        setIsReady(true);
      }

    })();
  }, []);

  if (isReady) {
    SplashScreen.hideAsync();
  } else {
    return null;
  }

  return (
    <LocationContext.Provider value={{ currLat, currLon }}>
      {children}
    </LocationContext.Provider>
  );
}
