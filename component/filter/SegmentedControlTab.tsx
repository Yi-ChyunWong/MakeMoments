import { StyleSheet, Text, View, ViewStyle, TextStyle, Pressable } from 'react-native'

interface SegmentedControlTabProps<T> {
  options: T[],
  selectedOption: T,
  onTabPress: (option: T) => void,
  viewStyle?: ViewStyle,
  textStyle?: TextStyle,
};

export default function SegmentedControlTab<T>({ options, selectedOption, onTabPress, viewStyle, textStyle}: SegmentedControlTabProps<T>) {
  return (
    <View style={[styles.container, viewStyle]}>
      {
        options.map((option, index) => (
          <Pressable 
            key={index}
            style={[styles.button, (selectedOption === option) && styles.buttonPressed]} 
            onPress={() => onTabPress(option)}
          >
            <Text style={[styles.text, textStyle]}>
              {String(option)}
            </Text>
          </Pressable>
        ))
      }
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    borderColor: 'gray',
    borderWidth: 1,
    borderRadius: 10,
    height: 40,
    width: '100%',
    flexDirection: 'row',
  },
  button: {
    backgroundColor: 'white',
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
  },
  buttonPressed: {
    backgroundColor: '#bde4e8',
  },
  text: {
    fontSize: 16,
    color: "black",
  }
})