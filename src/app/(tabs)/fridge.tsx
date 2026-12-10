import Header from '@/components/Header';
import ItemsCard from '@/components/ItemsCard';
import { Text, View, StyleSheet } from 'react-native';

export default function FridgeScreen() {
  return (
    <View style={styles.container}>
      <Header title="Fridge" subtitle="Keep it cool" userName=''/>
      <ItemsCard storageLocation='fridge'/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  text: {
    color: '#fff',
  },
});
