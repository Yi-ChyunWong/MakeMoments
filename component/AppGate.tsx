import { usePreferences } from "@/context/PreferencesContext";
import { useProfile } from "@/context/ProfileContext";
import { useRouter } from "expo-router";
import React, { useEffect, useRef } from "react";

//It redirects to profile -> preferences if missing, in that order.
export default function AppGate({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { name } = useProfile();
  const { categories } = usePreferences();

  // avoid infinite replace loops: remember last target
  const last = useRef<string | null>(null);

  useEffect(() => {
    const hasProfile = !!(name && name !== "Unnamed");
    const hasPreferences = !!(categories && categories.length > 0);

    if (!hasProfile) {
      if (last.current !== "/(settings)/profile") {
        last.current = "/(settings)/profile";
        router.replace("/(settings)/profile?forced=1");
      }
      return;
    }

    if (!hasPreferences) {
      if (last.current !== "/(settings)") {
        last.current = "/(settings)";
        router.replace("/(settings)?forced=1");
      }
      return;
    }

    // both done, then go to root (only once)
    if (last.current !== "/") {
      last.current = "/";
      router.replace("/");
    }
  }, [name, categories, router]);

  
  return <>{children}</>;
}
