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
            console.log("location status:", status);
            if (status !== "granted") {
                console.log("Location permission not granted.");
                setCurrLat(35.994034);
                setCurrLon(-78.898621);
                setIsReady(true);
                return;
            }

            const loc = await Location.getCurrentPositionAsync({});
            setCurrLat(loc.coords.latitude);
            setCurrLon(loc.coords.longitude);
            setIsReady(true);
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