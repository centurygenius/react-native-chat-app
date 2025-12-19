import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import {
    Alert,
    FlatList,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    Text,
    TextInput,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import styles from "./styles";

const Chat = () => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [currentUser, setCurrentUser] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadUserAndMessages();
  }, []);

  const loadUserAndMessages = async () => {
    try {
      // Get current logged-in user
      const userName = await AsyncStorage.getItem("userName");
      const userEmail = await AsyncStorage.getItem("userEmail");

      if (!userName || !userEmail) {
        Alert.alert("Error", "Please login first");
        router.replace("/login");
        return;
      }

      setCurrentUser(userName);

      // Load existing messages from AsyncStorage
      const storedMessages = await AsyncStorage.getItem("chatMessages");
      if (storedMessages) {
        setMessages(JSON.parse(storedMessages));
      }
    } catch (error) {
      console.log("Error loading data:", error);
      Alert.alert("Error", "Failed to load messages");
    }
  };

  const sendMessage = async () => {
    if (!newMessage.trim()) {
      Alert.alert("Error", "Please enter a message");
      return;
    }

    setLoading(true);
    try {
      const message = {
        id: Date.now().toString(),
        text: newMessage.trim(),
        userName: currentUser,
        timestamp: new Date().toISOString(),
      };

      const updatedMessages = [...messages, message];
      setMessages(updatedMessages);

      // Persist messages to AsyncStorage
      await AsyncStorage.setItem("chatMessages", JSON.stringify(updatedMessages));

      setNewMessage("");
    } catch (error) {
      console.log("Error sending message:", error);
      Alert.alert("Error", "Failed to send message");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await AsyncStorage.removeItem("userToken");
      Alert.alert("Success", "Logged out successfully");
      router.replace("/login");
    } catch (error) {
      console.log("Error logging out:", error);
      Alert.alert("Error", "Failed to logout");
    }
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  const renderMessage = ({ item }) => {
    const isCurrentUser = item.userName === currentUser;

    return (
      <View
        style={[
          styles.messageContainer,
          isCurrentUser ? styles.myMessage : styles.otherMessage,
        ]}
      >
        <Text
          style={[
            styles.messageUser,
            { color: isCurrentUser ? "white" : "#333" },
          ]}
        >
          {item.userName}
        </Text>
        <Text
          style={[
            styles.messageText,
            { color: isCurrentUser ? "white" : "#000" },
          ]}
        >
          {item.text}
        </Text>
        <Text
          style={[
            styles.messageTime,
            { color: isCurrentUser ? "#e0e0e0" : "#666" },
          ]}
        >
          {formatTime(item.timestamp)}
        </Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.chatContainer}>
      <View style={styles.chatHeader}>
        <Text style={styles.chatHeaderText}>Chat Room</Text>
        <Pressable onPress={handleLogout} style={styles.logoutButton}>
          <Text style={styles.logoutButtonText}>Logout</Text>
        </Pressable>
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 20}
        style={styles.chatContent}
      >
        <FlatList
          data={messages}
          renderItem={renderMessage}
          keyExtractor={(item) => item.id}
          style={styles.messagesList}
          contentContainerStyle={styles.messagesListContent}
          inverted={false}
        />

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.chatInput}
            placeholder="Type a message..."
            value={newMessage}
            onChangeText={setNewMessage}
            multiline
            maxLength={500}
          />
          <Pressable
            style={[styles.sendButton, loading && styles.sendButtonDisabled]}
            onPress={sendMessage}
            disabled={loading}
          >
            <Text style={styles.sendButtonText}>
              {loading ? "..." : "Send"}
            </Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default Chat;