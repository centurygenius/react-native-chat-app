import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    padding: 20,
  },
  title:{
    marginTop: 10,
    paddingVertical: 15,
    fontSize: 28,
    fontWeight: "bold",
  },
  descriptionText: {
      textAlign: "center",
      marginTop: 10,
      marginBottom: 20,
      fontSize: 16,
      color: "gray",
      textDecorationStyle: "italic",
  },
  text: {
    marginTop: 10,
    paddingVertical: 15,
    fontSize: 24,
    fontWeight: "bold",
    color: "blue",
  },
  textInput: {
    paddingVertical: 10,
    width: "80%",
    borderWidth: 1,
    marginBottom: 10,
    borderRadius: 10,
    borderColor: "gray",
  },
  button: {
    marginTop: 1,
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: "blue",
    borderRadius: 10,
    width: "80%",
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },
  loginText: {
    color: "blue",
    textDecorationLine: "underline",
  },
  loginAccountText: {
    marginTop: 20,
    fontSize: 16,
    color: "gray",
  },
  // Chat screen styles
  chatContainer: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  chatHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 15,
    backgroundColor: "blue",
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
  },
  chatContent: {
    flex: 1,
  },
  chatHeaderText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "white",
  },
  logoutButton: {
    paddingVertical: 8,
    paddingHorizontal: 15,
    backgroundColor: "white",
    borderRadius: 5,
  },
  logoutButtonText: {
    color: "blue",
    fontWeight: "bold",
  },
  messagesList: {
    flex: 1,
    paddingHorizontal: 10,
  },
  messagesListContent: {
    paddingVertical: 10,
  },
  messageContainer: {
    maxWidth: "75%",
    marginVertical: 5,
    padding: 10,
    borderRadius: 10,
  },
  myMessage: {
    alignSelf: "flex-end",
    backgroundColor: "blue",
  },
  otherMessage: {
    alignSelf: "flex-start",
    backgroundColor: "#e0e0e0",
  },
  messageUser: {
    fontSize: 12,
    fontWeight: "bold",
    marginBottom: 3,
    color: "#333",
  },
  messageText: {
    fontSize: 16,
    color: "#000",
  },
  messageTime: {
    fontSize: 10,
    marginTop: 5,
    color: "#666",
    alignSelf: "flex-end",
  },
  inputContainer: {
    flexDirection: "row",
    padding: 10,
    backgroundColor: "white",
    borderTopWidth: 1,
    borderTopColor: "#ddd",
    alignItems: "flex-end",
  },
  chatInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 10,
    marginRight: 10,
    maxHeight: 100,
    minHeight: 40,
    fontSize: 16,
    backgroundColor: "white",
  },
  sendButton: {
    backgroundColor: "blue",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  sendButtonDisabled: {
    backgroundColor: "#ccc",
  },
  sendButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default styles;
