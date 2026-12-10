import { useCallback, useState } from "react";
import { View, Text, StyleSheet, Pressable, ScrollView } from "react-native";
import { getExpiringFoods, getExpiryLabel } from "../../lib/query";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router, useFocusEffect } from "expo-router";
import SearchRecipes from "@/components/SearchRecipes";
import { ExpiringFoodProps } from "@/types/type";

const ExpiringPage = () => {
  const [foods, setFoods] = useState<ExpiringFoodProps[]>([]);
  useFocusEffect(
    useCallback(() => {
      const Foods = async () => {
        const { data, error } = await getExpiringFoods();

        if (error) {
          console.log(error.message);
          return;
        }

        setFoods(data!);
      };
      Foods();
    }, []),
  );

  return (
    <View style={styles.container}>
      <Pressable
        style={styles.backBtn}
        onPress={() => router.replace("/(tabs)")}
      >
        <Ionicons name="arrow-back" size={24} color="#333" />
        <Text style={styles.backText}>Home</Text>
      </Pressable>
      <View style={styles.headerTitle}>
        <Ionicons name="alarm-outline" size={24} color="#D97736" />
        <Text style={styles.title}>Use It Before It Expires</Text>
      </View>
      <View style={styles.foodContainer}>
        <ScrollView
          style={{ maxHeight: 150 }}  
          contentContainerStyle={{
            alignItems: "center",
            justifyContent: "center",
          }}
        >
        {foods.map((food) => (
          <View key={food.id} style={styles.food}>
            <Text style={styles.location}>
              {food.storage_location === "fridge" ? "Fridge" : "Freezer"}
            </Text>
            <Text style={styles.foodName}>{food.name}</Text>
            <Text style={styles.pcs}>{food.quantity} {food.unit} </Text>
            <Text style={styles.foodDate}>
              {getExpiryLabel(food.expiry_date)}
            </Text>
          </View>
        ))}
        </ScrollView>
      </View>
      <View style={styles.headerTitle}>
        <Ionicons name="restaurant-outline" size={24} color="#4E9270" />
        <Text style={styles.cook}>What Can You Cook Today?</Text>
      </View>
      <SearchRecipes />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    flex: 1,
    padding: 20,
  },
  backBtn: {
    alignItems: "center",
    alignSelf: "flex-start",
    backgroundColor: "#F0F0F0",
    borderRadius: 20,
    flexDirection: "row",
    gap: 6,
    marginBottom: 20,
    marginTop: 50,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  backText: {
    color: "#333",
    fontSize: 16,
    fontWeight: "500",
  },
  headerTitle: {
    flexDirection: "row",
    gap: 10,
    marginTop: 10,
  },
  title: {
    color: "#D97736",
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  cook: {
    color: "#4E9270",
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  foodContainer: {
    gap: 12,
    paddingVertical: 10,
    width: "100%",
  },
  food: {
    alignItems: "center",
    backgroundColor: "#FFF",
    borderRadius: 12,
    elevation: 1,
    flexDirection: "row",
    marginBottom: 12,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    width: "100%",
  },
  location: {
    color: "#4A90D9",
    fontSize: 13,
    fontWeight: "500",
    width:65,          
  },
  foodName: {
    color: "#333",
    flex:1,
    fontSize: 16,
    fontWeight: "600",
    width:0,
  },
  pcs:{
    color: "#333",
    fontSize: 15,
    width: 65,
  },
  foodDate: {
    color: "#888",
    flexShrink:0,
    fontSize: 14,
    textAlign:"right",
    width:90,
  },
});

export default ExpiringPage;
