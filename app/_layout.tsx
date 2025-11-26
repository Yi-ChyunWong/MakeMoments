import AppGate from "@/component/AppGate";
import CalendarProvider from '@/context/CalendarContext';
import { EventStorageProvider } from "@/context/EventStorageContext";
import FilterContextProvider from '@/context/FilterContext';
import { LocationProvider } from '@/context/LocationContext';
import { PreferencesProvider } from "@/context/PreferencesContext";
import { ProfileProvider } from "@/context/ProfileContext";
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { Tabs } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
SplashScreen.preventAutoHideAsync();

export default function TabLayout() {
  return (
    <BottomSheetModalProvider>
      <ProfileProvider>
        <CalendarProvider>
          <PreferencesProvider>
            <LocationProvider>
              <FilterContextProvider>
                <EventStorageProvider>
                  <AppGate>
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
                  </AppGate>
                </EventStorageProvider>
              </FilterContextProvider>
            </LocationProvider>
          </PreferencesProvider>
        </CalendarProvider>
      </ProfileProvider>
    </BottomSheetModalProvider>
  )
}