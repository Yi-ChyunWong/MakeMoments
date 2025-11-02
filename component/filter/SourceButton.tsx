import dukeIcon from "@/assets/filter_icons/duke_icon.png";
import eventBriteIcon from "@/assets/filter_icons/eventbrite-icon.png";
import ticketMasterIcon from "@/assets/filter_icons/ticketmaster-icon.png";
import { Image, ImageSourcePropType, Pressable, StyleSheet, Text, View } from 'react-native';

type sourceType = "Duke" | "eventbrite" | "ticketmaster";
interface SourceButtonProps {
  name: sourceType
};

const sourceMap: Record<sourceType, ImageSourcePropType> = {
  "Duke": dukeIcon,
  "eventbrite": eventBriteIcon,
  "ticketmaster": ticketMasterIcon,
}

export default function SourceButton({ name }: SourceButtonProps) {
  return (
    <Pressable style={styles.button}>
      <View style={styles.rowContainer}>
        <View>
          <Image source={sourceMap[name]} style={styles.icon} />
        </View>
        <View style={{paddingTop: 2}}>
          <Text style={styles.text}>{name}</Text>
        </View>
      </View>
    </Pressable>
  )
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
    alignContent: 'center',
  },
  icon: {
    width: 26,
    height: 26,
  },
  text: {
    fontSize: 16,
    textAlign: 'center',
    fontWeight: 500,
  }
})