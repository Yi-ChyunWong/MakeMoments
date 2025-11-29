import aiIcon from "@/assets/filter_icons/ai.png";
import artIcon from "@/assets/filter_icons/art.png";
import concertIcon from "@/assets/filter_icons/concert.png";
import movieIcon from "@/assets/filter_icons/movie.png";
import techIcon from "@/assets/filter_icons/tech.png";
import wellnessIcon from "@/assets/filter_icons/wellness.png";
import { Image, ImageSourcePropType, Pressable, StyleSheet, Text, View } from 'react-native';

type categoryType = "tech" | "concert" | "ai" | "movie" | 'art' | "wellness";
interface CategoryButtonProps {
  name: categoryType
  eventNumber: number,
};

const iconMap: Record<categoryType, ImageSourcePropType> = {
  "concert": concertIcon,
  "tech": techIcon,
  "ai": aiIcon,
  "movie": movieIcon,
  "art": artIcon,
  "wellness": wellnessIcon,
}

function formatFloat(n: number, decimal: number) {
  return Number.isInteger(n) ? n.toString() : n.toFixed(decimal);
}

export default function CategoryButton({ name, eventNumber }: CategoryButtonProps) {

  return (
    <Pressable style={styles.container}>
      <View style={styles.row}>
        <Image
          source={(iconMap[name])}
          style={styles.icon}
        />
        <View>
          <Text style={styles.categoryName}>{name}</Text>
          <Text style={styles.categoryEventNumber}>{formatFloat(eventNumber / 1000, 1)}k events</Text>
        </View>
      </View>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  container: {
    borderWidth: 0.5,
    borderColor: "grey",
    borderRadius: 4,
    justifyContent: 'center',
    padding: 4,
    width: 150,
  },
  row: {
    flexDirection: "row",
    columnGap: 6,
  },
  icon: {
    width: 30,
    height: 30,
  },
  categoryName: {
    fontFamily: "Inter",
    fontSize: 16,
    fontWeight: 600,
  },
  categoryEventNumber: {
    fontFamily: "Inter",
    fontSize: 14,
  }
})