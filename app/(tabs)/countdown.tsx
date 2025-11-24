import React, { useEffect, useState } from "react";
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, Vibration, View } from "react-native";

export default function CountdownScreen() {
  const [input, setInput] = useState("");
  const [time, setTime] = useState<number>(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    if (time <= 0) {
      setRunning(false);
      Vibration.vibrate(1000);
      Alert.alert("Time's up");
      return;
    }
    const t = setTimeout(() => setTime((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [time, running]);

  const onStart = () => {
    const s = parseInt(input || "0", 10);
    if (isNaN(s) || s <= 0) {
      Alert.alert("Vui lòng nhập số giây hợp lệ (>0)");
      return;
    }
    setTime(s);
    setRunning(true);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Đếm ngược thời gian</Text>

      <TextInput
        placeholder="Nhập số giây"
        value={input}
        onChangeText={setInput}
        keyboardType="numeric"
        style={styles.input}
        placeholderTextColor="#999"
      />

      <TouchableOpacity style={styles.button} onPress={onStart} disabled={running}>
        <Text style={styles.buttonText}>{running ? "Đang chạy..." : "Bắt đầu"}</Text>
      </TouchableOpacity>

      <Text style={styles.timer}>{time}s</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f0f4f8",
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    marginBottom: 30,
    color: "#34495e",
  },
  input: {
    width: "60%",
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#d1dbe6",
    backgroundColor: "#fff",
    textAlign: "center",
    fontSize: 18,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  button: {
    backgroundColor: "#4b7bec",
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 12,
    marginBottom: 30,
    shadowColor: "#4b7bec",
    shadowOpacity: 0.4,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
  timer: {
    fontSize: 64,
    fontWeight: "800",
    color: "#2c3e50",
  },
});
