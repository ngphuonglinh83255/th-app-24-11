import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { Button, StyleSheet, Text, View } from "react-native";

export default function Detail() {
  const params = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Detail Screen</Text>
      <Text style={styles.text}>ID: {params.id}</Text>

      <View style={{ marginTop: 20 }}>
        <Button title="Quay lại Home" color="#4f6d7a" onPress={() => router.back()} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 16, backgroundColor: "#f0f8fa" },
  header: { fontSize: 24, fontWeight: "700", marginBottom: 12, color: "#4f6d7a" },
  text: { fontSize: 18, color: "#333" },
});
