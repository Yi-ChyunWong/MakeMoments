import { useProfile } from "@/context/ProfileContext";
import { useEffect } from "react";

//It redirects to profile -> preferences if missing, in that order.
export default function AppGate({ children }: { children: React.ReactNode }) {
  const { loading: profileLoading } = useProfile();

  useEffect(() => {
    if (profileLoading) {
      return; // wait for data to load
    }

  }, [profileLoading]);

  return <>{children}</>;
}
