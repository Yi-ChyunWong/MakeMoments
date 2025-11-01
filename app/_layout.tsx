import { LocationContext } from '@/context/LocationContext';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Tabs } from 'expo-router';
import React from 'react';

export default function TabLayout() {
  const { currLat, currLon } = React.useContext(LocationContext);

  const safeLat = currLat ?? 35.994034;   
  const safeLon = currLon ?? -78.898621;
  return (
    <LocationContext.Provider value={{ currLat: safeLat, currLon: safeLon }}>
      <Tabs screenOptions={{ 
          tabBarActiveTintColor: 'blue', 
          headerShown: false,
          tabBarStyle: {
            // Example shadow styles:
            shadowColor: '#000',           // color of the shadow (iOS)
            shadowOffset: { width: 0, height: -3 },  // offset (iOS)
            shadowOpacity: 0.1,            // opacity (iOS)
            shadowRadius: 3,               // blur radius (iOS)
            elevation: 5,                  // elevation (Android)
            backgroundColor: 'white',
          },
        }}>
          <Tabs.Screen
            name="(explore)"
            options={{
              title: 'Explore',
              tabBarIcon: ({ color }) => <FontAwesome size={28} name="map-marker" color={color} />,
            }}
          />
          <Tabs.Screen
            name="(you)"
            options={{
              title: 'You',
              tabBarIcon: ({ color }) => <FontAwesome size={28} name="bookmark-o" color={color} />,
            }}
          />
          <Tabs.Screen
            name="(settings)"
            options={{
              title: 'Settings',
              tabBarIcon: ({ color }) => <FontAwesome size={28} name="cog" color={color} />,
            }}
          />
        </Tabs>
      </LocationContext.Provider>
    )
}