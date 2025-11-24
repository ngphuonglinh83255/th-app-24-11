import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect, useState } from "react";
import {
    Alert,
    FlatList,
    Modal,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from "react-native";

type TodoItem = { id: number; name: string; done: boolean };

export default function TodoScreen() {
  const [text, setText] = useState("");
  const [todos, setTodos] = useState<TodoItem[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editText, setEditText] = useState("");
  const [modalVisible, setModalVisible] = useState(false);

  const KEY = "MY_TODOS_V1";

  // Load data
  useEffect(() => {
    (async () => {
      const raw = await AsyncStorage.getItem(KEY);
      if (raw) setTodos(JSON.parse(raw));
    })();
  }, []);

  const persist = async (list: TodoItem[]) => {
    setTodos(list);
    await AsyncStorage.setItem(KEY, JSON.stringify(list));
  };

  const addTask = () => {
    if (!text.trim()) return Alert.alert("Lỗi", "Tên công việc không được để trống");

    const newItem: TodoItem = { id: Date.now(), name: text.trim(), done: false };
    persist([...todos, newItem]);
    setText("");
  };

  const toggle = (id: number) =>
    persist(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));

  const remove = (id: number) => persist(todos.filter((t) => t.id !== id));

  // --------- EDIT MODAL ----------
  const startEdit = (item: TodoItem) => {
    setEditingId(item.id);
    setEditText(item.name);
    setModalVisible(true);
  };

  const saveEdit = () => {
    if (!editText.trim()) return;

    const newList = todos.map((t) =>
      t.id === editingId ? { ...t, name: editText } : t
    );
    persist(newList);

    setModalVisible(false);
    setEditingId(null);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📝 To-Do App</Text>

      {/* Input thêm */}
      <View style={styles.addRow}>
        <TextInput
          placeholder="Nhập công việc..."
          value={text}
          onChangeText={setText}
          style={styles.input}
        />

        <TouchableOpacity style={styles.addButton} onPress={addTask}>
          <Text style={{ color: "white", fontWeight: "700" }}>+</Text>
        </TouchableOpacity>
      </View>

      {/* List */}
      <FlatList
        data={todos}
        keyExtractor={(i) => i.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.todoCard}>
            <TouchableOpacity style={{ flex: 1 }} onPress={() => toggle(item.id)}>
              <Text
                style={[
                  styles.todoText,
                  item.done && { textDecorationLine: "line-through", color: "#999" },
                ]}
              >
                {item.name}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.editBtn} onPress={() => startEdit(item)}>
              <Text style={styles.editBtnText}>Sửa</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.deleteBtn} onPress={() => remove(item.id)}>
              <Text style={styles.deleteBtnText}>Xóa</Text>
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={
          <Text style={{ textAlign: "center", marginTop: 20, color: "#555" }}>
            Chưa có công việc
          </Text>
        }
      />

      {/* MODAL chỉnh sửa */}
      <Modal visible={modalVisible} transparent animationType="fade">
        <View style={styles.modalBg}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>✏️ Chỉnh sửa công việc</Text>

            <TextInput
              style={styles.modalInput}
              value={editText}
              onChangeText={setEditText}
            />

            <View style={{ flexDirection: "row", marginTop: 10 }}>
              <TouchableOpacity style={styles.saveBtn} onPress={saveEdit}>
                <Text style={{ color: "white", fontWeight: "600" }}>Lưu</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.cancelBtn}
                onPress={() => setModalVisible(false)}
              >
                <Text style={{ color: "#000000ff", fontWeight: "600" }}>Hủy</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#f2f4f7" },
  title: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 16,
    textAlign: "center",
  },

  addRow: { flexDirection: "row", marginBottom: 16 },
  input: {
    flex: 1,
    backgroundColor: "white",
    borderRadius: 8,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  addButton: {
    width: 44,
    height: 44,
    marginLeft: 8,
    backgroundColor: "#3b05b1ff",
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
  },

  // Todo card
  todoCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    padding: 12,
    marginBottom: 10,
    borderRadius: 10,
    elevation: 2, // Android shadow
  },
  todoText: { fontSize: 16, fontWeight: "500" },

  editBtn: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: "#7b65a5ff",
    borderRadius: 6,
    marginLeft: 8,
  },
  editBtnText: { color: "white", fontWeight: "600" },

  deleteBtn: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: "#b14556ff",
    borderRadius: 6,
    marginLeft: 6,
  },
  deleteBtnText: { color: "white", fontWeight: "700" },

  // Modal
  modalBg: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalBox: {
    width: "85%",
    backgroundColor: "white",
    borderRadius: 12,
    padding: 20,
    elevation: 5,
  },
  modalTitle: { fontSize: 18, fontWeight: "700", marginBottom: 10 },
  modalInput: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  saveBtn: {
    flex: 1,
    backgroundColor: "#4d406fff",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginRight: 8,
  },
  cancelBtn: {
    flex: 1,
    backgroundColor: "#e69292ff",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },
});
