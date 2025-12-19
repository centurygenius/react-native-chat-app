import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Crypto from "expo-crypto";
import { router } from "expo-router";
import React, { useState } from 'react';
import { Alert, Image, Pressable, Text, TextInput } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import styles from "./styles";


const login = () => {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    setLoading(true);
    try {
      // Get stored user credentials
      const storedEmail = await AsyncStorage.getItem("userEmail");
      const storedPassword = await AsyncStorage.getItem("userPassword");

      // Check if user exists
      if (!storedEmail) {
        setLoading(false);
        Alert.alert("Error", "No account found. Please sign up first.");
        router.replace("/");
        return;
      }

      // Check if email matches
      if (storedEmail !== email) {
        Alert.alert("Error", "Invalid email or password");
        setLoading(false);
        return;
      }

      // Hash the entered password and compare
      const hashedPassword = await Crypto.digestStringAsync(
        Crypto.CryptoDigestAlgorithm.SHA256,
        password
      );

      if (storedPassword === hashedPassword) {
        Alert.alert("Success", "Login successful!");
        router.replace("/chat");
      } else {
        Alert.alert("Error", "Invalid email or password");
      }
    } catch (error) {
      console.log(error);
      Alert.alert("Error", "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = () => {
    router.replace("/");
  }
  return (
    <SafeAreaView
          style={styles.container}
        >
            <Text style={styles.title}>Welcome to ChatApp</Text>
            <Text style={styles.descriptionText}>How it works - Register, login and start chatting</Text>
            <Image source={require('../assets/images/chat-image.jpg')} style={styles.logo} />
          <Text style={styles.text}>Login</Text>

          <TextInput
            style={styles.textInput}
            placeholder="Enter email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <TextInput
            style={styles.textInput}
            placeholder="Enter password"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />

          <Pressable style={styles.button} onPress={handleLogin} disabled={loading}>
            <Text style={styles.buttonText}>{loading ? "Loading..." : "Sign in"}</Text>
          </Pressable>
    
          <Text style={styles.loginAccountText}>
            Don't have an account? 
            <Text style={styles.loginText} onPress={handleSignup}>Sign up</Text>
          </Text>
        </SafeAreaView>
  )
}

export default login