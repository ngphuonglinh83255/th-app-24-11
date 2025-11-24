import React, { useEffect, useState } from "react";
import {
    ActivityIndicator,
    FlatList,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

export default function News24h() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");

  const loadNews = async () => {
    try {
      const url =
        "https://api.rss2json.com/v1/api.json?rss_url=https://www.24h.com.vn/upload/rss/trangchu24h.rss";
      const res = await fetch(url);
      const json = await res.json();
      setData(json.items);
    } catch (err) {
      console.log(err);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadNews();
  }, []);

  const filtered = data.filter((i) =>
    i.title.toLowerCase().includes(query.toLowerCase())
  );

  if (loading) {
    return <ActivityIndicator style={{ flex: 1, marginTop: 40 }} size="large" color="#0077cc" />;
  }

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        value={query}
        onChangeText={setQuery}
        placeholder="Tìm kiếm bài viết 24h..."
        placeholderTextColor="#999"
      />

      <FlatList
        data={filtered}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card}>
            <Text style={styles.title}>{item.title}</Text>
            <Text numberOfLines={2} style={styles.description}>{item.description}</Text>
            <Text style={styles.date}>{new Date(item.pubDate).toLocaleString()}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12, backgroundColor: "#f0f4f8" },
  input: {
    padding: 12,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 12,
    marginBottom: 12,
    backgroundColor: "#fff",
    fontSize: 16,
  },
  card: {
    padding: 16,
    backgroundColor: "#fff",
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 3,
  },
  title: {
    fontWeight: "700",
    fontSize: 16,
    marginBottom: 6,
    color: "#333",
  },
  description: {
    fontSize: 14,
    color: "#555",
  },
  date: {
    marginTop: 8,
    fontSize: 12,
    color: "#888",
    textAlign: "right",
  },
});
