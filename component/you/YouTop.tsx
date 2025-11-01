import { Pressable, Text, View } from "react-native";

interface Props {
  isSelected: number;
  setIsSelected: (item: number) => void;
}

export default function YouTop({ isSelected, setIsSelected }: Props) {
  return (
    <>
      <View
        style={{
          height: 40,
          flexDirection: "row",
          justifyContent: "center",
          paddingTop: 10,
        }}
      >
        <Pressable
          onPress={() => setIsSelected(1)}
          style={{ flex: 1, alignItems: "center" }}
        >
          <Text
            style={[
              {
                fontWeight: "bold",
                fontSize: 16,
              },
              isSelected === 1 && {
                borderBottomWidth: 3,
                borderColor: "black",
              },
            ]}
          >
            Upcoming
          </Text>
        </Pressable>
        <Pressable
          onPress={() => setIsSelected(2)}
          style={{ flex: 1, alignItems: "center" }}
        >
          <Text
            style={[
              {
                fontWeight: "bold",
                fontSize: 16,
              },
              isSelected === 2 && {
                borderBottomWidth: 3,
                borderColor: "black",
              },
            ]}
          >
            Saved
          </Text>
        </Pressable>
        <Pressable
          onPress={() => setIsSelected(3)}
          style={{ flex: 1, alignItems: "center" }}
        >
          <Text
            style={[
              {
                fontWeight: "bold",
                fontSize: 16,
              },
              isSelected === 3 && {
                borderBottomWidth: 3,
                borderColor: "black",
              },
            ]}
          >
            Past
          </Text>
        </Pressable>
      </View>
    </>
  );
}
