// component/settings/profileCard.tsx
import { useProfile } from "@/context/ProfileContext";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

export interface ProfileCardProps {
  userName?: string;          // optional now
  memberSince?: string;
  imageUri?: string;
  onPress?: () => void;       // optional navigation handler
}

export default function ProfileCard({
  userName: userNameProp,
  memberSince,
  imageUri: imageUriProp,
  onPress,
}: ProfileCardProps) {
  // prefer context if available
  let ctxProfile;
  try {
    ctxProfile = useProfile();
  } catch (e) {
    ctxProfile = undefined;
  }

  const userName = userNameProp ?? ctxProfile?.name ?? "Unnamed";
  const about = ctxProfile?.about ?? undefined;
  const imageUri = imageUriProp ?? ctxProfile?.imageUri;

  const eventImage = imageUri ? { uri: imageUri } : require("@/assets/images/default-profile.png");
  const memberSince2 = memberSince || "Date unknown";

  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.container, pressed && styles.pressed]}>
      <Image source={eventImage} style={styles.imagestyle} resizeMode="cover" />

      <View style={styles.cardContent}>
        <Text style={styles.userName} numberOfLines={2} ellipsizeMode="tail">
          {userName}
        </Text>

        <View style={styles.memberSinceRow}>
          <View style={styles.detailsIcon}>
            <Text style={styles.detailsTextDate}>{memberSince2}</Text>
          </View>
        </View>

        {about ? <Text style={styles.aboutText} numberOfLines={2}>{about}</Text> : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: "#F5F1F1",
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 6,
    alignItems: "flex-start",
    columnGap: 12,
  },
  imagestyle: { width: 88, height: 88, borderRadius: 100, backgroundColor: "#e8e8e8" },
  cardContent: { flex: 1, flexDirection: "column", color: "#222" },
  userName: { fontSize: 16, fontWeight: "800", color: "#111", marginBottom: 8, marginTop: 20 },
  aboutText: { fontSize: 13, color: "#333", marginTop: 6 },
  memberSinceRow: { flexDirection: "column", alignItems: "flex-start" },
  detailsTextDate: { marginLeft: 2, fontSize: 12, color: "#222" },
  detailsIcon: { flexDirection: "row", alignItems: "center", marginBottom: 6 },
  pressed: { opacity: 0.9 },
});

