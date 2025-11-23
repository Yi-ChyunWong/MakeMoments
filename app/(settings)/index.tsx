// Imports from React / RN
import { useRouter } from "expo-router";
import { useContext, useEffect, useState } from "react";
import { Image, Pressable, ScrollView, StyleSheet, Switch, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// Import components
import ProfileSlider from "@/component/DistanceSlider";
import CategoryChip from "@/component/filter/CategoryChip";
import ProfileCard from "@/component/settings/ProfileCard";
import { LocationContext } from "../../context/LocationContext";
import { ALL_CATEGORIES, usePreferences } from "../../context/PreferencesContext";

export default function SettingIndexPage() {
  const router = useRouter();
  const {
    useCurrentLocation,
    setUseCurrentLocation,
    differentLocation,
    setDifferentLocation,
    calendarLink,
    setCalendarLink,
    categories,
    setCategories,
    darkMode,
    setDarkMode,
  } = usePreferences();

  const { currLat, currLon } = useContext(LocationContext);
  const [editingLocation, setEditingLocation] = useState<string>(differentLocation ?? "");

  useEffect(() => {
    setEditingLocation(differentLocation ?? "");
  }, [differentLocation]);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.logoRowContainer}>
        <View style={styles.logoRowLeft}>
          <Image
          source={require("@/assets/images/icon-inside.png")}
          style={styles.logo}
          />
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >

        <View style={styles.section}>
          <Text style={styles.title}>Profile</Text>
          <ProfileCard onPress={() => router.push("/(settings)/profile")} />
        </View>

        <View style={styles.section}>
          <Text style={styles.title}>Preferences</Text>
          <ProfileSlider />
        </View>

        <View style={[styles.locationSection, styles.section]}>
          <Text style={styles.locationTitle}>Location</Text>

          <View style={styles.locationRow}>
            <View style={styles.locationLeft}>
              <Text style={styles.locationLabel}>Current location</Text>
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
              <Text style={styles.differentLabel}>Different location</Text>

              <View style={styles.differentInputRow}>
                <TextInput
                  style={styles.differentInput}
                  value={editingLocation}
                  onChangeText={setEditingLocation}
                  placeholder="Enter a city or address"
                  placeholderTextColor="#999"
                />

                <Pressable
                  onPress={() => setDifferentLocation(editingLocation || null)}
                  style={({ pressed }) => [styles.saveButton, pressed && styles.savePressed]}
                  accessibilityRole="button"
                >
                  <Text style={styles.saveText}>✓</Text>
                </Pressable>

                <Pressable
                  onPress={() => {
                    setDifferentLocation(null);
                    setEditingLocation("");
                  }}
                  style={styles.clearSmall}
                >
                  <Text style={styles.clearText}>Clear</Text>
                </Pressable>
              </View>

              {differentLocation ? (
                <Text style={styles.savedNote}>Saved: {differentLocation}</Text>
              ) : null}
            </View>
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Current location</Text>
        </View>

        <View style={[styles.chipsSection, styles.section]}>
          <View style={styles.chipsHeader}>
            <Text style={styles.chipsTitle}>Event Preferences</Text>

            <Pressable onPress={() => setCategories([])} style={styles.clearButton}>
              <Text style={styles.clearButtonText}>Clear All</Text>
            </Pressable>
          </View>

          <View style={styles.chipsRow}>
            {ALL_CATEGORIES.map((categoryName) => (
              <CategoryChip key={categoryName}
                categoryName={categoryName}
                categories={categories}
                setCategories={setCategories}
              />
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.title}>Calendars</Text>

          <View style={styles.calendarSection}>
            <Text style={styles.calendarLabel}>Calendar</Text>
            <Text style={styles.paragraph}>Placeholder for phone calendars</Text>

            <Pressable onPress={() => setCalendarLink(null)} style={styles.clearButtonInline}>
              <Text style={styles.clearButtonText}>Clear</Text>
            </Pressable>
          </View>
        </View>

        <View style={[styles.darkRow, styles.section]}>
          <View style={styles.darkLeft}>
            <Text style={styles.title}>Dark Mode</Text>
            <Text style={styles.subtitle}>{darkMode ? "On" : "Off"}</Text>
          </View>

          <Switch
            value={darkMode}
            onValueChange={(v) => setDarkMode(v)}
            trackColor={{ false: "#ccc", true: "#333" }}
            thumbColor={darkMode ? "#fff" : "#fff"}
          />
        </View>

        <View style={{ height: 30 }} />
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
    paddingTop: 12,
    paddingBottom: 12,
  },

  section: {
    marginTop: 10,
    marginBottom: 8,
  },

  logoRowContainer: {
    width: "100%",
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  logoRowLeft: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
  },
  logoRowRight: {
    flexDirection: "row",
    columnGap: 20,
  },
  logo: {
    width: 32,
    height: 32,
  },

  title: {
    fontSize: 20,
    fontWeight: "800",
    marginBottom: 12,
    marginTop: 2,
  },

  subtitle: {
    fontSize: 16,
    fontWeight: "400",
    marginTop: 4,
    color: "#444",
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
    marginBottom: 8,
  },

  chipsTitle: {
    fontSize: 14,
    fontWeight: "600",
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
    marginTop: 12,
  },
  calendarLabel: {
    fontSize: 14,
    color: "#111",
    marginBottom: 6,
  },
  calendarInput: {
    borderWidth: 1,
    borderColor: "#eee",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: "#111",
  },

  darkRow: {
    marginTop: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    color: "#111",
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

  locationLabel: {
    fontSize: 14,
    fontWeight: "600",
  },

  locationHint: {
    fontSize: 12,
    color: "#777",
    marginTop: 2,
  },

  coords: {
    fontSize: 14,
    color: "#555",
    marginBottom: 10,
  },

  differentRow: {
    marginTop: 6,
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

});