import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function News() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Tin tức mới nhất</Text>
      <View style={styles.card}>
        <Text style={styles.title}>Tin 1</Text>
        <Text style={styles.desc}>Nội dung tóm tắt tin 1...</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.title}>Tin 2</Text>
        <Text style={styles.desc}>Nội dung tóm tắt tin 2...</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#f0f8fa" },
  header: { fontSize: 22, fontWeight: "700", marginBottom: 16, color: "#4f6d7a", textAlign: "center" },
  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 10,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  title: { fontSize: 16, fontWeight: "600", color: "#333" },
  desc: { fontSize: 14, color: "#555", marginTop: 4 },
});
