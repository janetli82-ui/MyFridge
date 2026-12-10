import {
  Text,
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
} from "react-native";
import { useState } from "react";
import { supabase } from "../../../lib/supabase";
import useAuth from "../../../lib/useContext";
import * as ImagePicker from "expo-image-picker";
import { uploadAvatar } from "../../../lib/query";

const Settings = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { user, setUser } = useAuth();

  const handleSignUp = async () => {
    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    if (password.length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) {
      alert(error.message);
      return;
    }

    alert("Registration successful!");
  };

  const handleLogin = async () => {
    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      alert(error.message);
      return;
    }

    alert("Login successful!");
  };

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      alert(error.message);
      return;
    }

    alert("Logged out!");
  };

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      const imageUri = result.assets[0];

      const { data, error } = await uploadAvatar(user!.id, imageUri);

      if (error) {
        console.log(error.message);
        return;
      }

      if (data && user) {
        setUser({ ...user, images: data.images });
      }
    }
  };

  return (
    <View style={styles.container}>
      {user ? (
        <>
          <View style={styles.content}>
            <TouchableOpacity onPress={pickImage}>
              {user.images ? (
                <Image source={{ uri: user.images }} style={styles.avatar} />
              ) : (
                <View style={styles.avatar}>
                  <Image
                    source={require("../../../assets/images/avatar.png")}
                    style={styles.avatar}
                  />
                </View>
              )}
            </TouchableOpacity>
            <Text style={styles.welcomeText}>Welcome, {user.name}!</Text>
            <TouchableOpacity onPress={handleLogout} style={styles.button}>
              <Text style={styles.buttonText}>Log Out</Text>
            </TouchableOpacity>
          </View>
        </>
      ) : (
        <>
          <View style={styles.form}>
            <Text style={styles.title}>MyFridge</Text>
            <Text style={styles.subtitle}>Welcome back!</Text>
            <TextInput
              style={styles.input}
              placeholder="Email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
            <TextInput
              style={styles.input}
              placeholder="Password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />
            <TouchableOpacity onPress={handleSignUp}>
              <Text style={styles.signupText}>
                Don't have an account? Sign Up
              </Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={handleLogin} style={styles.button}>
              <Text style={styles.buttonText}>Login</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    backgroundColor: "#f7f8f5",
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  title: {
    color: "#287a59",
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 10,
  },
  subtitle: {
    color: "#666",
    fontSize: 16,
    marginBottom: 30,
  },
  form: {
    alignSelf: "center",
    maxWidth: 400,
    width: "100%",
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
    maxWidth: 400,
    paddingHorizontal: 24,
    width: "100%",
  },
  avatar: {
    alignSelf: "center",
    borderColor: '#FFF',
    borderRadius: 50,
    borderWidth: 3,
    elevation: 4, 
    height: 100,
    marginBottom: 24,
    shadowColor: '#2E6B46',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    width: 100,
  },
  welcomeText: {
    color: '#2E6B46',
    fontSize: 28,
    fontWeight: 'bold',
    letterSpacing: 0.5,         
    marginBottom: 32,    
  },
  input: {
    backgroundColor: "#fff",
    borderColor: "#ddd",
    borderRadius: 10,
    borderWidth: 1,
    height: 52,
    marginBottom: 16,
    paddingHorizontal: 15,
    width: "100%",
  },
  button: {
    alignItems: "center",
    backgroundColor: "#287a59",
    borderRadius: 10,
    height: 52,
    justifyContent: "center",
    marginTop: 8,
    marginBottom: 20,
    width: "100%",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  signupText: {
    color: "#287a59",
    fontSize: 14,
    marginTop: 10,
  },
});

export default Settings;
