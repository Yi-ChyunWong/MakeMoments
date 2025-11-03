import { createContext, ReactNode, useContext, useState } from "react";

export interface Profile {
  name: string;
  about?: string | null;
  imageUri?: string | null;

  setName: (name: string) => void;
  setAbout: (about?: string | null) => void;
  setImageUri: (uri?: string | null) => void;
  clearProfile: () => void;
}

const DEFAULT_PROFILE = {
  name: "Unnamed",
  about: null,
  imageUri: null,
};

const ProfileContext = createContext<Profile | undefined>(undefined);

export const ProfileProvider = ({ children }: { children: ReactNode }) => {
  const [name, setNameState] = useState<string>(DEFAULT_PROFILE.name);
  const [about, setAboutState] = useState<string | null>(DEFAULT_PROFILE.about);
  const [imageUri, setImageUriState] = useState<string | null>(DEFAULT_PROFILE.imageUri);

  function setAbout(about?: string | null) {
    setAboutState(about ?? null);
  }

  function setImageUri(uri?: string | null) {
    setImageUriState(uri ?? null);
  }

  function setName(name: string) {
    setNameState(name);
  }

  function clearProfile() {
    setNameState(DEFAULT_PROFILE.name);
    setAboutState(DEFAULT_PROFILE.about);
    setImageUriState(DEFAULT_PROFILE.imageUri);
  }

  const value: Profile = {
    name,
    about,
    imageUri,
    setName,
    setAbout,
    setImageUri,
    clearProfile,
  };

  return <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>;
};

export const useProfile = (): Profile => {
  const ctx = useContext(ProfileContext);
  if (!ctx) throw new Error("useProfile must be used within ProfileProvider");
  return ctx;
};
