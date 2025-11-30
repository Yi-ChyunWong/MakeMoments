import FontAwesome from "@expo/vector-icons/FontAwesome";
import { useRef, useState } from "react";
import { Image, Pressable, StyleSheet, Text, TextInput, View, ViewStyle } from "react-native";

interface Props {
  isMapView: boolean;
  setIsMapView: (item: boolean) => void;
  input: string;
  setInput: (s: string) => void;
  style?: ViewStyle,
}
const logoImage = require("@/assets/images/icon-inside.png");

export default function LogoRow({
  isMapView,
  setIsMapView,
  input,
  setInput,
  style,
}: Props) {
  const [isFocused, setIsFocused] = useState<boolean>(false);
  const textInputRef = useRef<TextInput>(null);

  return (
    <View style={[styles.logoRowContainer, style]}>
      <View style={styles.logoRowLeft}>
        <Pressable style={styles.logoButton} onPress={() => {
          setInput("");
          setIsFocused(false);
          textInputRef.current?.blur();
        }}>
          {isFocused &&
            <FontAwesome name={"angle-left"} size={32} />
          }
          {!isFocused &&
            <Image
              source={logoImage}
              style={styles.logo}
            />
          }
        </Pressable>
        <TextInput
          style={styles.input}
          autoFocus={false}
          placeholder="Search Events..."
          placeholderTextColor="#AAAAAA"
          value={input}
          onChangeText={setInput}
          keyboardType="default"
          maxLength={40}
          onFocus={() => setIsFocused(true)}
          ref={textInputRef}
        />
        {
          input.length > 0 && (
            <Pressable style={styles.clearTextButton} onPress={() => setInput("")}>
              <Text style={{ fontSize: 28 }}>×</Text>
            </Pressable>
          )
        }
      </View>

      <View style={styles.logoRowRight}>
        {!isMapView && (
          <Pressable
            onPress={() => {
              setIsMapView(true);
              console.log("Map View Pressed");
            }}
          >
            <FontAwesome name="map" size={22} color="black" />
          </Pressable>
        )}
        {isMapView && (
          <Pressable
            onPress={() => {
              setIsMapView(false);
              console.log("List View Pressed");
            }}
          >
            <FontAwesome name="list" size={22} color="black" />
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  logoRowContainer: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    columnGap: 10,
    alignItems: "center",
    marginBottom: 8,
    height: 44,
    zIndex: 88,
  },
  logoRowLeft: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EEEEEE",
    height: "100%",
    borderColor: "#EEEEEE",
    borderRadius: 20,
    flex: 1,
    paddingLeft: 2,
  },
  logoButton: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 32,
    height: 32,
  },
  input: {
    fontSize: 18,
    flex: 1,
    paddingLeft: 8,
    paddingRight: 30,
  },
  logoRowRight: {
    flexDirection: "row",
    columnGap: 20,
  },
  logo: {
    width: 32,
    height: 32,
  },
  clearTextButton: {
    position: "absolute",
    right: 10,
    height: "100%",
  }
});
