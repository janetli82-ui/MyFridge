import Header from '@/components/Header';
import ItemsCard from '@/components/ItemsCard';
import { View, StyleSheet } from 'react-native';

export default function FridgeScreen() {
  return (
    <View style={styles.container}>
      <Header title="Freezer" subtitle="Stocked up" userName=''/>
      <ItemsCard storageLocation='freezer'/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  text: {
    color: '#888',
  },
});