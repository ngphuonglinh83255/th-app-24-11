import React from "react";
import { Alert, FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";

type Student = { id: number; name: string; age: number; className: string };

export default function StudentListScreen() {
  const students: Student[] = Array.from({ length: 20 }, (_, i) => ({
    id: i + 1,
    name: `Sinh viên ${i + 1}`,
    age: 18 + (i % 5),
    className: `D24CQ${(i % 3) + 1}`,
  }));

  const renderItem = ({ item }: { item: Student }) => (
    <TouchableOpacity
      style={styles.item}
      onPress={() => Alert.alert("Thông tin sinh viên", item.name)}
    >
      <Text style={styles.name}>{item.name}</Text>
      <Text>Tuổi: {item.age}</Text>
      <Text>Lớp: {item.className}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Danh sách sinh viên</Text>
      <FlatList
        data={students}
        keyExtractor={(s) => s.id.toString()}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#eef2f5",
  },

  title: {
    fontSize: 24,
    fontWeight: "800",
    marginBottom: 16,
    textAlign: "center",
    color: "#2c3e50",
    letterSpacing: 0.5,
  },

  item: {
    backgroundColor: "#ffffff",
    padding: 18,
    borderRadius: 14,
    marginBottom: 14,

    // Shadow iOS
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,

    // Shadow Android
    elevation: 4,

    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.06)",

    // hiệu ứng nhấn
    transform: [{ scale: 1 }],
  },

  name: {
    fontSize: 17,
    fontWeight: "700",
    marginBottom: 6,
    color: "#34495e",
  },

  text: {
    fontSize: 15,
    color: "#555",
  },
});
