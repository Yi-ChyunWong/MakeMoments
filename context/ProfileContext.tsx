import AsyncStorage from "@react-native-async-storage/async-storage";
import dayjs from 'dayjs';
import { createContext, ReactNode, useContext, useEffect, useState } from "react";

const STORAGE_KEY = "makeMoments:profile";

export const DEFAULT_PROFILE = {
  name: "",
  about: "",
  imageUri: null,
  memberSince: null,
};

export interface Profile {
  name: string;
  about?: string | null;
  imageUri?: string | null;
  memberSince?: string | null;
  loading: boolean;
  setName: (name: string) => void;
  setAbout: (about?: string | null) => void;
  setImageUri: (uri?: string | null) => void;
  setMemberSince: (memberSince: string | null) => void;
  clearProfile: () => void;
}

const ProfileContext = createContext<Profile | undefined>(undefined);

export const ProfileProvider = ({ children }: { children: ReactNode }) => {
  const [name, setNameState] = useState<string>(DEFAULT_PROFILE.name);
  const [about, setAboutState] = useState<string | null>(DEFAULT_PROFILE.about);
  const [imageUri, setImageUriState] = useState<string | null>(DEFAULT_PROFILE.imageUri);
  const [memberSince, setMemberSince] = useState<string | null>(DEFAULT_PROFILE.memberSince);
  const [loading, setLoading] = useState(true);

  // Loads saved profile on mount
  useEffect(() => {
    (async () => {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);
        if (saved) {
          const data = JSON.parse(saved);
          setNameState(data.name ?? DEFAULT_PROFILE.name);
          setAboutState(data.about ?? DEFAULT_PROFILE.about);
          setImageUriState(data.imageUri ?? DEFAULT_PROFILE.imageUri);
          setMemberSince(data.memberSince ?? DEFAULT_PROFILE.memberSince ?? dayjs().format('MMM DD, YYYY'));
        }
      } catch (e) {
        console.warn("Failed to load profile", e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  // Saves profile on any change (after loading)
  useEffect(() => {
    if (!loading) {
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({ name, about, imageUri, memberSince }))
        .catch((e) => console.warn("Failed to save profile", e));
    }
  }, [name, about, imageUri, loading, memberSince]);

  function setName(name: string) {
    setNameState(name);
  }

  function setAbout(about?: string | null) {
    setAboutState(about ?? DEFAULT_PROFILE.about);
  }

  function setImageUri(uri?: string | null) {
    setImageUriState(uri ?? DEFAULT_PROFILE.imageUri);
  }

  function clearProfile() {
    setNameState(DEFAULT_PROFILE.name);
    setAboutState(DEFAULT_PROFILE.about);
    setImageUriState(DEFAULT_PROFILE.imageUri);
    AsyncStorage.removeItem(STORAGE_KEY).catch(() => { });
  }

  const value: Profile = { name, about, imageUri, setName, setAbout, setImageUri, clearProfile, loading, memberSince, setMemberSince };

  if (loading) return null; // optional splash

  return <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>;
};

export const useProfile = (): Profile => {
  const ctx = useContext(ProfileContext);
  if (!ctx) throw new Error("useProfile must be used within ProfileProvider");
  return ctx;
};
