import dukeIcon from "@/assets/filter_icons/duke_icon.png";
import eventBriteIcon from "@/assets/filter_icons/eventbrite-icon.png";
import ticketMasterIcon from "@/assets/filter_icons/ticketmaster-icon.png";
import { type EventSource } from "@/context/FilterContext";
import {
  Image,
  ImageSourcePropType,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

interface SourceButtonProps {
  name: EventSource;
  eventSource: EventSource[];
  setEventSource: (source: EventSource[]) => void;
}

const sourceMap: Record<EventSource, ImageSourcePropType> = {
  Duke: dukeIcon,
  Eventbrite: eventBriteIcon,
  TicketMaster: ticketMasterIcon,
};

export default function SourceButton({
  name,
  eventSource,
  setEventSource,
}: SourceButtonProps) {
  const handlePress = () => {
    if (eventSource.includes(name)) {
      setEventSource(eventSource.filter((source) => source !== name));
    } else {
      setEventSource([...eventSource, name]);
    }
  };
  const isSelected = eventSource.includes(name);

  return (
    <Pressable
      style={[styles.button, isSelected && styles.containerSelected]}
      onPress={handlePress}
    >
      <View
        style={[styles.rowContainer, isSelected && styles.containerSelected]}
      >
        <View>
          <Image source={sourceMap[name]} style={styles.icon} />
        </View>
        <View style={{ paddingTop: 2 }}>
          <Text style={[styles.text]}>{name}</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    borderWidth: 0.5,
    borderColor: "gray",
    borderRadius: 10,
    padding: 6,
  },
  rowContainer: {
    flexDirection: "row",
    columnGap: 4,
    alignContent: "center",
    backgroundColor: "white",
  },
  containerSelected: {
    backgroundColor: "#d1f8fe",
    // backgroundColor: '#dee2e4',
  },
  icon: {
    width: 26,
    height: 26,
  },
  text: {
    fontSize: 16,
    textAlign: "center",
    fontWeight: 500,
    color: "black",
  },
});
