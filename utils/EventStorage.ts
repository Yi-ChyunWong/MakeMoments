import { EventDetails } from "@/utils/event";
export type Status = "saved" | "registered" | "past";

export default interface EventStorage extends EventDetails {
  status: Status;
}
