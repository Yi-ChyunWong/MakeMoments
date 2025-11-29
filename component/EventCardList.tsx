import { EventDetails } from "@/utils/event";
import dayjs from "dayjs";
import {
  ActivityIndicator,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import EventCard from "./EventCard";

interface EventCardListProps {
  events: EventDetails[];
  isLoading: boolean;
  tabName: "explore" | "you";
  directToNewPage: boolean;
  handlePress?: (event: EventDetails) => void;
  refreshing: boolean;
  onRefresh: () => void;
}

export default function EventCardList({
  events,
  isLoading,
  tabName,
  directToNewPage,
  handlePress,
  refreshing,
  onRefresh,
}: EventCardListProps) {
  let display = true;
  const now = new Date().toISOString();
  let lastDate = dayjs().subtract(1, "day").toISOString();
  const ongoingText = "Ongoing";

  return (
    <>
      {isLoading && (
        <View style={{ flex: 1, justifyContent: "center" }}>
          <ActivityIndicator />
        </View>
      )}

      {!isLoading && (
        <View style={styles.eventCardsContainer}>
          <ScrollView
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
          >
            <View style={styles.scroll}>
              {events.map((event, index) => {
                display = false;
                if (
                  lastDate !== ongoingText &&
                  dayjs(event.eventStartDate).isBefore(dayjs(now), "day")
                ) {
                  display = true;
                  lastDate = ongoingText;
                } else if (
                  lastDate === ongoingText &&
                  !dayjs(event.eventStartDate).isBefore(dayjs(now), "day")
                ) {
                  display = true;
                  lastDate = event.eventStartDate;
                } else if (
                  lastDate !== ongoingText &&
                  !dayjs(lastDate).isSame(dayjs(event.eventStartDate), "day")
                ) {
                  display = true;
                  lastDate = event.eventStartDate;
                }
                return (
                  <View key={index}>
                    {display && (
                      <Text style={styles.text}>
                        {lastDate !== ongoingText
                          ? dayjs(lastDate).format("MMM DD / dddd")
                          : lastDate}
                      </Text>
                    )}
                    <EventCard
                      event={event}
                      tabName={tabName}
                      directToNewPage={directToNewPage}
                      handlePress={handlePress}
                    />
                  </View>
                );
              })}
            </View>
            <View style={{ height: 100 }}></View>
          </ScrollView>
        </View>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    flex: 1,
    justifyContent: "flex-start",
    paddingHorizontal: 12,
    backgroundColor: "white",
  },
  logoRowLeft: {
    flexDirection: "row",
  },
  logoRowRight: {
    flexDirection: "row",
    columnGap: 20,
  },
  logo: {
    width: 32,
    height: 32,
  },
  filterRowContainer: {
    width: "100%",
    height: 36,
  },
  filterRow: {
    paddingLeft: 4,
    alignItems: "center",
    flexDirection: "row",
    columnGap: 10,
    marginBottom: 10,
  },
  eventCardsContainer: {
    flex: 1,
    width: "100%",
  },
  scroll: {
    height: "100%",
    rowGap: 10,
    marginBottom: 10,
  },
  text: {
    fontWeight: "bold",
    margin: 5,
  },
});
