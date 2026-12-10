import { UserContext } from "@/context/UserContext";
import { useContext } from "react";

const useAuth = () => {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error("useAuth must be used within UserProvider");
  }
  return context
}

export default useAuth