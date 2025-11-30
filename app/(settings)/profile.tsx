import { useProfile } from "@/context/ProfileContext";
import type { NavigationProp } from "@react-navigation/native";
import { useNavigation } from "@react-navigation/native";
import dayjs from "dayjs";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  Alert,
  Image,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import {
  KeyboardAwareScrollView,
  KeyboardProvider,
} from "react-native-keyboard-controller";

export default function ProfileScreen() {
  const {
    name,
    about,
    imageUri,
    memberSince,
    setName,
    setAbout,
    setImageUri,
    setMemberSince,
    clearProfile,
  } = useProfile();

  const [localName, setLocalName] = useState(name ?? "");
  const [localAbout, setLocalAbout] = useState(about ?? "");
  const [localImage, setLocalImage] = useState<string | null>(imageUri ?? null);

  const router = useRouter();

  useEffect(() => {
    setLocalName(name);
    setLocalAbout(about ?? "");
    setLocalImage(imageUri ?? null);
  }, [name, about, imageUri]);

  //Hiding tabs bar
  const navigation =
    useNavigation<NavigationProp<Record<string, object | undefined>>>();

  useEffect(() => {
    // hide parent tab bar
    const parent = (navigation as any).getParent?.();
    const previous =
      parent?.getState?.().routes?.[parent.getState().index]?.params; // not required, example if saving state

    parent?.setOptions?.({ tabBarStyle: { display: "none" } });

    return () => {
      // restore it when leaving
      parent?.setOptions?.({ tabBarStyle: undefined });
    };
  }, [navigation]);

  // pick from gallery
  async function pickImage() {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      Alert.alert(
        "Permission needed",
        "Allow access to your photos to pick a profile image."
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: "images",
      quality: 0.8,
      allowsEditing: true,
      aspect: [1, 1],
    });

    if (!result.canceled && result.assets && result.assets.length > 0) {
      const uri = result.assets[0].uri;
      setLocalImage(uri);
    }
  }

  // take photo with camera
  async function takePhoto() {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Permission needed", "Allow camera access to take a photo.");
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled && result.assets && result.assets.length > 0) {
      const uri = result.assets[0].uri;
      setLocalImage(uri);
    }
  }

  function onSave() {
    setName(localName);
    setAbout(localAbout || null);
    setImageUri(localImage ?? null);
    if (!memberSince) {
      setMemberSince(dayjs().format("MMM DD, YYYY"));
    }
    Alert.alert("Saved", "Your profile was updated.");
    router.replace("/(settings)");
  }

  function onClear() {
    clearProfile();
  }

  const viewContent = (
    <View style={styles.container}>
      <View style={styles.center}>
        <Pressable onPress={pickImage} style={styles.avatarWrap}>
          {localImage ? (
            <Image source={{ uri: localImage }} style={styles.avatar} />
          ) : (
            <View style={[styles.avatar, styles.avatarPlaceholder]}>
              <Text style={styles.avatarPlaceholderText}>Add</Text>
            </View>
          )}
        </Pressable>

        <View style={styles.actionRow}>
          <View style={{ alignItems: "flex-end", flex: 1 }}>
            <Pressable style={styles.smallButton} onPress={pickImage}>
              <Text style={styles.smallText}>Choose</Text>
            </Pressable>
          </View>

          <View style={{ alignItems: "flex-start", flex: 1 }}>
            <Pressable style={styles.smallButton} onPress={takePhoto}>
              <Text style={styles.smallText}>Take Photo</Text>
            </Pressable>
          </View>
        </View>
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>Name</Text>
        <TextInput
          value={localName}
          onChangeText={setLocalName}
          style={styles.input}
          placeholder="Your name"
        />
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>About</Text>
        <TextInput
          value={localAbout}
          onChangeText={setLocalAbout}
          style={[styles.input, { height: 140 }]}
          multiline
          placeholder="What do you like to do on your free time?"
        />
      </View>

      <View style={styles.footer}>
        <Pressable style={styles.clearBtn} onPress={onClear}>
          <Text style={styles.clearText}>Clear</Text>
        </Pressable>
        <Pressable style={styles.saveBtn} onPress={onSave}>
          <Text style={styles.saveText}>Apply</Text>
        </Pressable>
      </View>
    </View>
  );
  if (Platform.OS === "android") {
    return viewContent;
  }

  return (
    <KeyboardProvider>
      <KeyboardAwareScrollView bottomOffset={50}>
        {viewContent}
      </KeyboardAwareScrollView>
    </KeyboardProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    flex: 1,
    backgroundColor: "#fff",
    minHeight: "100%",
  },
  header: {
    fontSize: 18,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 20,
  },
  center: { alignItems: "center", marginBottom: 30 },
  avatarWrap: {},
  avatar: {
    width: 200,
    height: 200,
    borderRadius: 200,
    backgroundColor: "#eee",
  },
  avatarPlaceholder: { alignItems: "center", justifyContent: "center" },
  avatarPlaceholderText: { color: "#999" },
  actionRow: { flexDirection: "row", marginTop: 16, gap: 16 },
  smallButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  smallText: { fontSize: 14 },

  field: { marginBottom: 16 },
  label: { fontSize: 16, color: "#333", marginBottom: 6 },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    backgroundColor: "#F5F1F1",
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    textAlignVertical: "top",
  },

  footer: {
    //position: "absolute",
    left: 0,
    right: 0,
    bottom: 15,
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: "#fff",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#eee",
  },

  clearBtn: {
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  clearText: {
    color: "#444",
    fontWeight: "500",
    fontSize: 14,
  },

  saveBtn: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
  },
  saveText: { color: "#1C4CF7", fontWeight: "700", fontSize: 14 },
});
