import { Pressable, Text, View } from "react-native";

interface Props {
  youStatus: number;
  setYouStatus: (item: number) => void;
}

export default function YouTop({ youStatus, setYouStatus }: Props) {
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
          onPress={() => setYouStatus(1)}
          style={{ flex: 1, alignItems: "center" }}
        >
          <Text
            style={[
              {
                fontWeight: "bold",
                fontSize: 16,
              },
              youStatus === 1 && {
                borderBottomWidth: 3,
                borderColor: "black",
              },
            ]}
          >
            Upcoming
          </Text>
        </Pressable>
        <Pressable
          onPress={() => setYouStatus(2)}
          style={{ flex: 1, alignItems: "center" }}
        >
          <Text
            style={[
              {
                fontWeight: "bold",
                fontSize: 16,
              },
              youStatus === 2 && {
                borderBottomWidth: 3,
                borderColor: "black",
              },
            ]}
          >
            Saved
          </Text>
        </Pressable>
        <Pressable
          onPress={() => setYouStatus(3)}
          style={{ flex: 1, alignItems: "center" }}
        >
          <Text
            style={[
              {
                fontWeight: "bold",
                fontSize: 16,
              },
              youStatus === 3 && {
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
