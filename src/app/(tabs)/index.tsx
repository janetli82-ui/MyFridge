import { View, StyleSheet } from "react-native";
import Header from "@/components/Header";
import { Image } from 'react-native';
import Reminder from "@/components/Reminder";
import useAuth from "../../../lib/useContext";



export default function App() {
  const { user } = useAuth()
  return (
    <View style={styles.container}>
      <Header title="My Fridge" subtitle="Welcome back," userName={user!.name}/>
      <Reminder />
      <View style={styles.banner}>
        <Image
          source={require('../../../assets/images/icon.png')}
          style={styles.bannerImage}
          resizeMode="contain"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#F8F9FA",
    flex: 1,
    marginTop:-5,
    paddingHorizontal: 10,
  },
  banner: {           
    flex:1,
    marginBottom: 20,
    width:'100%',
  },
  bannerImage: {
    height: '100%',
    width: '100%',
  },
});
