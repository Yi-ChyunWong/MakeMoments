import { Image, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

//Import components
import ProfileCard from '@/component/settings/profileCard';
import ProfileSlider from '@/component/settings/profileSlider';

export default function SettingIndexPage() {
  return (
    <SafeAreaView style={[styles.container]}>

      <View style={styles.logoRowContainer}>
        <View style={styles.logoRowLeft}>
          <Image
            source={require("@/assets/images/icon-inside.png")}
            style={styles.logo}
          />
        </View>
      </View>

      <Text style={[styles.title]}>Profile</Text>
      <ProfileCard userName='Don Boulia'></ProfileCard>

      <Text style={[styles.title]}>Preferences</Text>
      <ProfileSlider></ProfileSlider>

      <Text style={[styles.subtitle]}>Distance</Text>


      <Text style={[styles.subtitle]}>Location</Text>
      <View>
        <Text style={[styles.label]}>Current location</Text>
    
      </View>


      <Text style={[styles.subtitle]}>Event preferences</Text>

      <Text style={[styles.title]}>Account settings</Text>




    </SafeAreaView>
  )
}

const styles = StyleSheet.create({

  container: {
    width: '100%',
    height: '100%',
    paddingHorizontal: 12,
    backgroundColor: 'white',
  },

  logoRowContainer: {
    width: '100%',
    flexDirection: "row",
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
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

  title: {
    fontSize: 16,
    fontWeight: "800",
    marginTop: 20,
    marginBottom: 10
  },

  subtitle: {
    fontSize: 12,
    fontWeight: "300"
  },

  card: {
    fontSize: 16,
    fontWeight: "800",
    marginTop: 20
  },

  label: {
    fontSize: 16,
    fontWeight: "800",
    marginTop: 20
  },

})
