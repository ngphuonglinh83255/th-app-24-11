import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function Profile() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Thông tin người dùng</Text>
      <View style={styles.card}>
        <Text style={styles.label}>Họ tên: Nguyễn Văn A</Text>
        <Text style={styles.label}>Email: example@gmail.com</Text>
        <Text style={styles.label}>Số điện thoại: 0123456789</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#f0f8fa" },
  header: { fontSize: 22, fontWeight: "700", color: "#4f6d7a", textAlign: "center", marginBottom: 16 },
  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  label: { fontSize: 16, marginBottom: 6, color: "#333" },
});
