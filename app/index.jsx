import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Crypto from "expo-crypto";
import { router } from "expo-router";
import { useState } from "react";
import { Alert, Image, Pressable, Text, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import styles from "./styles";

export default function Index() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    if (password !== confirmPassword) {
      Alert.alert("Error", "Passwords do not match");
      return;
    }

    if (!name || !email || !password) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    setLoading(true);
    try {
      // Check if user already exists
      const existingEmail = await AsyncStorage.getItem("userEmail");
      if (existingEmail === email) {
        setLoading(false);
        Alert.alert("Error", "User already exists. Please login.");
        router.replace("/login");
        return;
      }

      // Hash the password before storing
      const hashedPassword = await Crypto.digestStringAsync(
        Crypto.CryptoDigestAlgorithm.SHA256,
        password
      );

      // Store user data in AsyncStorage
      const userToken = Math.random().toString(36).substring(7); // Generate simple token
      await AsyncStorage.setItem("userToken", userToken);
      await AsyncStorage.setItem("userName", name);
      await AsyncStorage.setItem("userEmail", email);
      await AsyncStorage.setItem("userPassword", hashedPassword);

      Alert.alert("Success", "Registration successful!");
      router.replace("/login");
    } catch (error) {
      console.log(error);
      Alert.alert("Error", "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const handleLogin = () => {
    router.push("/login");
  }
  return (
    <SafeAreaView
      style={styles.container}
    >
      <Text style={styles.title}>Welcome to ChatApp</Text>
      <Text style={styles.descriptionText}>How it works - Register, login and start chatting</Text>
      <Image source={require('../assets/images/chat-image.jpg')} style={styles.logo} />
      <Text style={styles.text}>Register</Text>
      <TextInput
        style={styles.textInput}
        placeholder="Enter name"
        value={name}
        autoCapitalize="words"
        onChangeText={(text) => setName(text)}
      />
      <TextInput 
        style={styles.textInput}  
        placeholder="Enter email" 
        value={email}
        keyboardType="email-address"
        onChangeText={(text) => setEmail(text)}
      />
      <TextInput 
        style={styles.textInput} 
        placeholder="Enter password" 
        secureTextEntry  
        value={password}
        onChangeText={(text) => setPassword(text)}
      />
      <TextInput 
        style={styles.textInput} 
        placeholder="Confirm password" 
        secureTextEntry 
        value={confirmPassword}
        onChangeText={(text) => setConfirmPassword(text)}
      />
      
      <Pressable style={styles.button} onPress={handleSignup} disabled={loading}>
        <Text style={styles.buttonText}>{loading ? "Loading..." : "Sign up"}</Text>
      </Pressable>

      <Text style={styles.loginAccountText}>
        Already have an account? 
        <Text style={styles.loginText} onPress={handleLogin}>Login</Text>
      </Text>
    </SafeAreaView>
  );
}
