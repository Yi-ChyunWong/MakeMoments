// Imports from React / RN
import { useRouter } from "expo-router";
import { useContext, useRef, useState } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// Import components
import ProfileSlider from "@/component/DistanceSlider";
import CategoryChip from "@/component/filter/CategoryChip";
import CalendarSelector from "@/component/settings/CalendarSelector";
import ProfileCard from "@/component/settings/ProfileCard";
import { useCalendars } from "@/context/CalendarContext";
import { InitialLocationData } from "@/context/PreferencesContext";
import { ALL_CATEGORIES } from "@/utils/event";
import { LocationContext } from "../../context/LocationContext";
import { usePreferences } from "../../context/PreferencesContext";

export default function SettingIndexPage() {
  const GEOAPIFY_API_KEY = process.env.EXPO_PUBLIC_GEOAPIFY_API_KEY;
  const router = useRouter();
  const {
    useCurrentLocation,
    setUseCurrentLocation,
    differentLocation,
    setDifferentLocation,
    categories,
    setCategories,
    selectedCalendars,
    setSelectedCalendars,
  } = usePreferences();
  const { calendars } = useCalendars();

  const [query, setQuery] = useState<string>("");
  const [suggestions, setSuggestions] = useState<InitialLocationData[]>([]);
  const fetchSuggestions = async (input: string) => {
    setQuery(input);

    if (!input || input.trim() === "") {
      setSuggestions([]);
      return;
    }

    try {
      console.log("Fetching suggestions for input:", input);
      const url = `https://api.geoapify.com/v1/geocode/autocomplete?text=${encodeURIComponent(
        input
      )}&limit=5&lang=en&type=city&apiKey=${GEOAPIFY_API_KEY}`;

      const res = await fetch(url);
      const data = await res.json();

      console.log("Geoapify response data:", data);

      const suggestions =
        data.features?.map((feature: any) => ({
          city: feature.properties.city,
          state: feature.properties.state || feature.properties.region,
          country: feature.properties.country,
          lat: feature.properties.lat,
          lon: feature.properties.lon,
        })) || [];

      setSuggestions(suggestions);
      console.log("Suggestions fetched:", suggestions);
    } catch (error) {
      console.error("Error fetching location suggestions:", error);
      setSuggestions([]);
    }
  };

  const defaultLocation: InitialLocationData = {
    city: "Durham",
    state: "North Carolina",
    country: "USA",
    lat: 35.994034,
    lon: -78.898621,
  };

  const { currLat, currLon } = useContext(LocationContext);
  const [editingLocation, setEditingLocation] = useState<InitialLocationData>(
    differentLocation ?? defaultLocation
  );

  // useEffect(() => {
  //   setEditingLocation(differentLocation ?? fallbackLocation);
  // }, [differentLocation]);
  const inputRef = useRef<TextInput>(null);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const pressHelper = () => {
    inputRef.current?.blur();
    console.log("background clicked");
  };

  const onSelectCalendars = () => {
    if (selectedCalendars.length === calendars.length) {
      setSelectedCalendars([]);
    } else {
      setSelectedCalendars(calendars.map((calendar) => calendar.title));
    }
    pressHelper();
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <Pressable onPress={() => pressHelper()}>
          <View>
            <Image
              source={require("@/assets/images/icon-inside.png")}
              style={styles.logo}
            />
          </View>
          <View style={styles.section}>
            <Text style={styles.title}>Profile</Text>
            {/* <Text style={styles.title}>Profile</Text> */}
            <ProfileCard
              onPress={() => {
                router.push("/(settings)/profile");
                pressHelper();
              }}
            />
          </View>

          <View style={styles.section}>
            <Text style={styles.title}>Preferences</Text>
            <ProfileSlider />
          </View>

          <View style={[styles.locationSection, styles.section]}>
            {/* <Text style={styles.subtitle}>Location</Text> */}

            <View style={styles.locationRow}>
              <View style={styles.locationLeft}>
                <Text style={styles.subtitle}>Location</Text>
                <Text style={styles.locationHint}>
                  {useCurrentLocation ? "Using GPS" : "Not using GPS"}
                </Text>
              </View>

              <Switch
                value={!!useCurrentLocation}
                onValueChange={(v) => setUseCurrentLocation(v)}
                trackColor={{ false: "#ccc", true: "#111" }}
                thumbColor={useCurrentLocation ? "#fff" : "#fff"}
              />
            </View>

            {useCurrentLocation ? (
              <Text style={styles.coords}>
                {currLat != null && currLon != null
                  ? `Lat ${currLat.toFixed(4)}, Lon ${currLon.toFixed(4)}`
                  : "Location not available"}
              </Text>
            ) : (
              <View style={styles.differentRow}>
                {/* <Text style={styles.differentLabel}>Different location</Text> */}
                <View style={styles.autocompleteWrapper}>
                  <View style={styles.differentInputRow}>
                    <TextInput
                      ref={inputRef}
                      style={styles.differentInput}
                      value={editingLocation.city}
                      onChangeText={(text) => {
                        setEditingLocation({ ...editingLocation, city: text });
                        fetchSuggestions(text);
                      }}
                      onBlur={() => setShowSuggestions(false)}
                      onFocus={() => {
                        fetchSuggestions(editingLocation.city);
                        setShowSuggestions(true);
                      }}
                      placeholder="Enter a city or address"
                      placeholderTextColor="#999"
                    />

                    {/* Save Button */}
                    {/* <Pressable
                      onPress={() => {
                        setDifferentLocation(editingLocation || null);
                        console.log("Saved location:", editingLocation);
                        console.log(
                          "Different location set to:",
                          differentLocation
                        );
                        pressHelper();
                      }}
                      style={({ pressed }) => [
                        styles.saveButton,
                        pressed && styles.savePressed,
                      ]}
                    >
                      <Text style={styles.saveText}>✓</Text>
                    </Pressable> */}

                    <Pressable
                      onPress={() => {
                        // setDifferentLocation(defaultLocation);
                        setEditingLocation({ ...editingLocation, city: "" });
                        setSuggestions([]);
                        pressHelper();
                      }}
                      style={styles.clearSmall}
                    >
                      <Text style={styles.clearText}>Clear</Text>
                    </Pressable>
                  </View>

                  {/* DROPDOWN SUGGESTIONS */}
                  {showSuggestions && (
                    <View
                      style={styles.suggestionContainer}
                      onStartShouldSetResponder={() => true}
                    >
                      {suggestions.map((item, idx) => (
                        <Pressable
                          key={idx}
                          style={styles.suggestionItem}
                          onPress={() => {
                            setDifferentLocation(item);
                            setEditingLocation(item);
                            setSuggestions([]);
                            pressHelper();
                          }}
                        >
                          <Text style={styles.suggestionText}>
                            {item.city}
                            {item.state ? `, ${item.state}` : ""}
                            {item.country ? ` — ${item.country}` : ""}
                          </Text>
                        </Pressable>
                      ))}
                    </View>
                  )}
                </View>
                {differentLocation ? (
                  <Text style={styles.savedNote}>
                    Saved: {differentLocation.city}
                  </Text>
                ) : null}
              </View>
            )}
          </View>

          <View style={[styles.chipsSection, styles.section]}>
            <View style={styles.chipsHeader}>
              <Text style={styles.subtitle}>Event Preferences</Text>

              <Pressable
                onPress={() => {
                  setCategories([]);
                  pressHelper();
                }}
                style={styles.clearButton}
              >
                <Text style={styles.clearButtonText}>Clear All</Text>
              </Pressable>
            </View>

            <View style={styles.chipsRow}>
              {ALL_CATEGORIES.map((categoryName) => (
                <CategoryChip
                  key={categoryName}
                  categoryName={categoryName}
                  categories={categories}
                  setCategories={setCategories}
                />
              ))}
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.subtitle}>Calendars</Text>

            <View style={styles.calendarSection}>
              <View style={styles.chipsHeader}>
                <Text style={styles.chipsTitle}>
                  Fit to your calendar schedules
                </Text>

                <Pressable
                  onPress={onSelectCalendars}
                  style={styles.clearButton}
                >
                  <Text style={styles.clearButtonText}>
                    {selectedCalendars.length === calendars.length
                      ? "Clear All"
                      : "Select All"}
                  </Text>
                </Pressable>
              </View>
              <CalendarSelector
                calendars={calendars}
                selectedCalendars={selectedCalendars}
                setSelectedCalendars={setSelectedCalendars}
              />
            </View>
          </View>

          <View style={{ height: 30 }} />
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "white",
  },

  container: {
    paddingHorizontal: 16,
  },

  logo: {
    width: 32,
    height: 32,
  },

  section: {
    marginTop: 10,
    marginBottom: 8,
  },

  title: {
    fontSize: 20,
    fontWeight: "800",
    marginBottom: 12,
    marginTop: 2,
  },

  subtitle: {
    fontSize: 18,
    fontWeight: "600",
  },

  paragraph: {
    fontSize: 14,
    color: "#555",
  },

  card: {
    fontSize: 16,
    fontWeight: "800",
    marginTop: 20,
  },

  label: {
    fontSize: 16,
    fontWeight: "700",
    marginTop: 0,
  },

  chipsSection: {
    marginTop: 12,
  },

  chipsHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 2,
  },

  chipsTitle: {
    fontSize: 14,
    fontWeight: "400",
    color: "#555",
  },

  chipsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 6,
  },

  clearButton: {
    paddingVertical: 6,
    paddingHorizontal: 8,
    borderRadius: 6,
    backgroundColor: "transparent",
  },

  clearButtonInline: {
    marginTop: 8,
    paddingVertical: 6,
    paddingHorizontal: 8,
    borderRadius: 6,
    alignSelf: "flex-start",
    backgroundColor: "transparent",
  },

  clearButtonText: {
    color: "#111",
    fontSize: 14,
    fontWeight: "600",
  },

  calendarSection: {
    marginTop: 4,
  },
  darkLeft: {
    justifyContent: "center",
  },

  locationSection: {
    marginTop: 12,
  },

  locationTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 8,
  },

  locationRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },

  locationLeft: {
    flexDirection: "column",
  },

  locationHint: {
    fontSize: 14,
    color: "#555",
    marginTop: 2,
  },

  coords: {
    fontSize: 14,
    color: "#555",
    marginBottom: 10,
  },

  differentRow: {
    marginTop: 6,
    marginBottom: 10,
  },

  differentLabel: {
    fontSize: 14,
    color: "#666",
    marginBottom: 6,
  },

  differentInputRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  differentInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#eee",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: "#111",
  },

  saveButton: {
    marginLeft: 8,
    backgroundColor: "#111",
    width: 40,
    height: 40,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },

  savePressed: {
    opacity: 0.85,
  },

  saveText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },

  clearSmall: {
    marginLeft: 8,
    paddingHorizontal: 8,
    paddingVertical: 6,
  },

  clearText: {
    color: "#111",
    fontSize: 14,
    fontWeight: "600",
  },

  savedNote: {
    marginTop: 8,
    fontSize: 13,
    color: "#333",
  },

  suggestionContainer: {
    position: "absolute",
    top: 40,
    // marginTop: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ddd",
    backgroundColor: "#fff",
    overflow: "hidden",
    elevation: 4, // Android shadow
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  suggestionItem: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  suggestionText: {
    fontSize: 14,
    color: "#111",
  },
  autocompleteWrapper: {
    position: "relative",
    width: "100%",
    zIndex: 500,
    elevation: 10,
  },
});
