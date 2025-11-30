import { useProfile } from "@/context/ProfileContext";
import { useRouter } from "expo-router";
import { useEffect } from "react";

//It redirects to profile -> preferences if missing, in that order.
export default function AppGate({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { name, loading: profileLoading } = useProfile();

  useEffect(() => {
    if (profileLoading) {
      return; // wait for data to load
    }
    if (name === "") {
      router.replace("/(settings)/profile");
    }

  }, [name, profileLoading]);

  return <>{children}</>;
}
