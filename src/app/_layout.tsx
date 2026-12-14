import { Stack } from "expo-router";
import { UserProvider } from "@/context/UserContext";
import useAuth from "../../lib/useContext";


const RootNavigation = () => {
  const { user } = useAuth()
 
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!user}>
        <Stack.Screen name="login" />
      </Stack.Protected>

    <Stack.Protected guard={user !== null}>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="expiring" />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  return(
    <UserProvider>
      <RootNavigation />
    </UserProvider>
  )
}

