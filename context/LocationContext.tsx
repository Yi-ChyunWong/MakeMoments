import * as Location from "expo-location";
import * as SplashScreen from "expo-splash-screen";
import React, { createContext, useEffect, useState } from "react";

interface LocationContextType {
  currLat: number | null;
  currLon: number | null;
}

export const LocationContext = createContext<LocationContextType>({
  currLat: null,
  currLon: null,
});

export function LocationProvider({ children }: { children: React.ReactNode }) {
  const [isReady, setIsReady] = useState(false);
  const [currLat, setCurrLat] = useState<number | null>(null);
  const [currLon, setCurrLon] = useState<number | null>(null);

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        console.log("Location permission not granted.");
        setIsReady(true);
        return;
      }
      const services = await Location.hasServicesEnabledAsync();
      if (!services) {
        alert("Please enable Location Services on your device and try again.");
        return;
      }
      console.log("waawefawegawef");
      const loc = await Location.getCurrentPositionAsync({});
      console.log("after the thing");
      setCurrLat(loc.coords.latitude);
      setCurrLon(loc.coords.longitude);
      setIsReady(true);
    })();
  }, []);

  useEffect(() => {
    if (isReady) {
      SplashScreen.hideAsync();
    }
  }, [isReady]);

  return (
    <LocationContext.Provider value={{ currLat, currLon }}>
      {children}
    </LocationContext.Provider>
  );
}
