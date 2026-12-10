import { View, Text, Pressable, StyleSheet } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useState, useCallback } from "react";
import { router, useFocusEffect } from "expo-router";
import { getExpiringFoods } from "../../lib/query";


const Reminder = () => {
  const [expiringCount, setExpiringCount] = useState(0);
  useFocusEffect(
    useCallback(() => {
      const ExpiringFoods = async () => {
        const { data, error } = await getExpiringFoods();

        if (error) {
          console.log(error.message);
          return;
        }
        
        if(data?.length && data.length > 0){
          setExpiringCount(data?.length);
        }else{
          setExpiringCount(0)
        }
        
      };

      ExpiringFoods();
    }, []),
  );

  return (
    <Pressable style={styles.reminder} onPress={() => router.push("/expiring")}>
      <View style={styles.reminderHeader}>
        <Ionicons name="alert-circle-outline" size={24} color="#d93535" />
        <Text style={styles.reminderTitle}>
          {expiringCount === 0
            ? "Your food looks good!"
            : `${expiringCount} ${expiringCount === 1 ? "item" : "items"} expiring soon`}
        </Text>
      </View>
      <Text style={styles.reminderSubtitle}>
        {expiringCount === 0
          ? "No food expiring in the next days."
          : "You have food that needs your attention."}
      </Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  reminder: {
    backgroundColor: "#FFF8EC",
    borderRadius: 16,
    marginTop: -38,
    marginBottom: 20,
    padding: 16,
  },
  reminderHeader: {
    alignItems: "center",
    flexDirection: "row",
    gap: 10,
  },
  reminderTitle: {
    color: "#333",
    fontSize: 16,
    fontWeight: "600",
  },
  reminderSubtitle: {
    color: "#777",
    fontSize: 13,
    marginTop: 8,
    marginLeft: 34,
  },
});

export default Reminder;
