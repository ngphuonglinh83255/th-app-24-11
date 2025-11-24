import React, { useState } from "react";
import {
    ActivityIndicator,
    Alert,
    Button,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

export default function WeatherScreen() {
  const [city, setCity] = useState("");
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<any>(null);
  const API_KEY = "b23631c8788d754ca739ac72ec55aa9c";

  const fetchWeather = async () => {
    if (!city.trim()) {
      Alert.alert("Vui lòng nhập tên thành phố");
      return;
    }

    setLoading(true);
    setData(null);

    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
        city
      )}&appid=${API_KEY}&units=metric&lang=vi`;

      const res = await fetch(url);
      const json = await res.json();

      if (res.status !== 200) {
        Alert.alert("Lỗi", json.message || "Không tìm thấy thành phố");
      } else {
        setData(json);
      }
    } catch (err) {
      Alert.alert("Lỗi mạng", "Không thể kết nối API");
    }

    setLoading(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tra cứu thời tiết</Text>

      <TextInput
        placeholder="Nhập tên thành phố"
        value={city}
        onChangeText={setCity}
        style={styles.input}
      />

      <Button title="Tra cứu" onPress={fetchWeather} color="#0077cc" />

      {loading && <ActivityIndicator style={{ marginTop: 20 }} size="large" color="#0077cc" />}

      {data && (
        <View style={styles.card}>
          <Text style={styles.city}>{data.name}</Text>
          <Text style={styles.temp}>{Math.round(data.main.temp)}°C</Text>
          <Text style={styles.desc}>{data.weather[0].description}</Text>
          <Text style={styles.detail}>Độ ẩm: {data.main.humidity}%</Text>
          <Text style={styles.detail}>Gió: {data.wind.speed} m/s</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f0f4f8" },
  title: { fontSize: 24, fontWeight: "700", marginBottom: 20, textAlign: "center" },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    borderRadius: 12,
    marginBottom: 16,
    backgroundColor: "#fff",
    fontSize: 16,
  },
  card: {
    marginTop: 20,
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
    alignItems: "center",
  },
  city: { fontSize: 22, fontWeight: "700", marginBottom: 8 },
  temp: { fontSize: 48, fontWeight: "700", color: "#ff8c00" },
  desc: { fontSize: 18, marginBottom: 8, textTransform: "capitalize" },
  detail: { fontSize: 16, color: "#555" },
});
