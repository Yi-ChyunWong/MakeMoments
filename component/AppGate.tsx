import { useProfile } from "@/context/ProfileContext";
import { useRouter } from "expo-router";
import { useEffect } from "react";

//It redirects to profile -> preferences if missing, in that order.
export default function AppGate({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { name, loading: profileLoaded } = useProfile();
  const hasProfile = !!(name && name !== "User");

  useEffect(() => {
    if (!profileLoaded) {
      return; // wait for data to load
    }

    if (hasProfile) {
      router.replace('/');
      return;
    }

  }, [name, profileLoaded]);

  return <>{children}</>;
}
