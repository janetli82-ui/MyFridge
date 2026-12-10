import { useState } from "react";
import {
  Text,
  TextInput,
  TouchableOpacity,
  View,
  StyleSheet,
} from "react-native";
import { supabase } from "../../lib/supabase";
import { createProfile } from "../../lib/query";
import { router } from "expo-router";


const Signup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");

  const handleSignUp = async () => {
    if (!fullName.trim()) {
      alert("Please enter your name");
      return;
    }

    if (!email) {
      alert("Please enter email");
      return;
    }

    if(!password || password.length < 6){
      alert("Please enter password and password must be at least 6 characters")
      return;
    }


    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) {
      console.log(error.message);
      return;
    }

    if (data.user) {
      const { error: profileError } = await createProfile(
        data.user.id,
        fullName,
      );

      if (profileError) {
        console.log("Profile error:", profileError.message);
        return;
      }
    }

    const { error: signOutError } = await supabase.auth.signOut();//清除注册时自动创建的 Session

    if (signOutError) {
      console.log(signOutError.message);
      return;
    }

    alert("Registration successful!");
    router.replace("/login")
  };
  return (
    <View style={styles.container}>
      <View style={styles.form}>
        <Text style={styles.title}>MyFridge</Text>
        <Text style={styles.subtitle}>Welcome!</Text>
        <TextInput
          style={styles.input}
          value={fullName}
          onChangeText={setFullName}
          placeholder="Full name"
        />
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

        <TouchableOpacity onPress={handleSignUp} style={styles.button}>
          <Text style={styles.buttonText}>Sign Up</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f7f8f5",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#287a59",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
    marginBottom: 30,
  },
  form: {
    width: "100%",
    maxWidth: 400,
    alignSelf: "center",
  },
  input: {
    width: "100%",
    height: 52,
    backgroundColor: "#fff",
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  button: {
    width: "100%",
    height: 52,
    backgroundColor: "#287a59",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 8,
    marginBottom: 20,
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

export default Signup;
