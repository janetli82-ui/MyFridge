import { Tabs } from "expo-router";
import Ionicons from "@expo/vector-icons/Ionicons";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "#0b0b0b",
        headerShown: false,   
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? "home-sharp" : "home-outline"}
              color={String(color ?? "#000000")}
              size={24}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="fridge"
        options={{
          title: "Fridge",
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? "water" : "water-outline"}
              color={String(color ?? "#000000")}
              size={24}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="freezer"
        options={{
          title: "Freezer",
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? "snow" : "snow-outline"}
              color={String(color ?? "#000000")}
              size={24}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: "Settings",
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? "settings" : "settings-outline"}
              color={String(color ?? "#000000")}
              size={24}
            />
          ),
        }}
      />
    </Tabs>
  );
}
