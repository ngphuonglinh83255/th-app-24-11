import React, { useState } from "react";
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function LoginScreen() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const onLogin = () => {
    if (!username.trim() || !password.trim()) {
      setError("Username và Password không được để trống");
      return;
    }
    setError("");
    Alert.alert("Thông báo", "Đăng nhập thành công");
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Đăng nhập</Text>

        <TextInput
          placeholder="Username"
          value={username}
          onChangeText={setUsername}
          style={styles.input}
          autoCapitalize="none"
          placeholderTextColor="#999"
        />

        <TextInput
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          style={styles.input}
          placeholderTextColor="#999"
        />

        {error ? <Text style={styles.err}>{error}</Text> : null}

        <TouchableOpacity style={styles.button} onPress={onLogin}>
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#e8edf2",
  },

  card: {
    backgroundColor: "#fff",
    padding: 24,
    borderRadius: 18,

    // Shadow đẹp iOS
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },

    // shadow Android
    elevation: 6,
  },

  title: {
    fontSize: 26,
    fontWeight: "800",
    textAlign: "center",
    marginBottom: 24,
    color: "#2c3e50",
  },

  input: {
    padding: 14,
    marginBottom: 14,
    borderRadius: 12,
    backgroundColor: "#f7f9fc",
    borderWidth: 1,
    borderColor: "#d2d8e2",
    fontSize: 16,
  },

  err: {
    color: "#e74c3c",
    marginBottom: 12,
    textAlign: "center",
    fontSize: 14,
  },

  button: {
    backgroundColor: "#4b7bec",
    paddingVertical: 14,
    borderRadius: 12,

    // Shadow button
    shadowColor: "#4b7bec",
    shadowOpacity: 0.4,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },

    elevation: 4,
  },

  buttonText: {
    textAlign: "center",
    color: "white",
    fontSize: 18,
    fontWeight: "700",
  },
});
