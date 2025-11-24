import React, { useEffect, useRef, useState } from "react";
import {
    Dimensions,
    FlatList,
    Image,
    Modal,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

const images = Array.from({ length: 15 }, (_, i) => `https://picsum.photos/800/800?random=${i + 1}`);
const { width, height } = Dimensions.get("window");

export default function GalleryScreen() {
  const [visible, setVisible] = useState(false);
  const [index, setIndex] = useState(0);
  const sliderRef = useRef<FlatList<string>>(null);

  useEffect(() => {
    if (visible && sliderRef.current) {
      setTimeout(() => {
        sliderRef.current?.scrollToIndex({ index, animated: false });
      }, 50);
    }
  }, [visible]);

  return (
    <View style={styles.container}>
      {/* GRID 3 CỘT */}
      <FlatList
        data={images}
        keyExtractor={(_, i) => i.toString()}
        numColumns={3}
        renderItem={({ item, index: idx }) => (
          <TouchableOpacity
            onPress={() => {
              setIndex(idx);
              setVisible(true);
            }}
            activeOpacity={0.8}
          >
            <Image source={{ uri: item }} style={styles.thumb} />
          </TouchableOpacity>
        )}
      />

      {/* MODAL */}
      <Modal visible={visible} onRequestClose={() => setVisible(false)} transparent={true}>
        <View style={styles.modalBg}>
          <FlatList
            ref={sliderRef}
            data={images}
            horizontal
            pagingEnabled
            keyExtractor={(_, i) => i.toString()}
            showsHorizontalScrollIndicator={false}
            getItemLayout={(_, idx) => ({
              length: width,
              offset: width * idx,
              index: idx,
            })}
            renderItem={({ item }) => (
              <View style={{ width, height, justifyContent: "center", alignItems: "center" }}>
                <Image
                  source={{ uri: item }}
                  style={{ width, height, resizeMode: "contain" }}
                />
              </View>
            )}
            onMomentumScrollEnd={(e) => {
              const newIdx = Math.round(e.nativeEvent.contentOffset.x / width);
              setIndex(newIdx);
            }}
          />

          <Text style={styles.indexText}>
            {index + 1}/{images.length}
          </Text>

          <TouchableOpacity style={styles.closeBtn} onPress={() => setVisible(false)}>
            <Text style={styles.closeText}>Đóng</Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 6, backgroundColor: "#f0f4f8" },
  thumb: {
    width: (width - 24) / 3,
    height: (width - 24) / 3,
    margin: 4,
    borderRadius: 12,
    backgroundColor: "#ddd",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  modalBg: { flex: 1, backgroundColor: "#000", justifyContent: "center" },
  closeBtn: {
    position: "absolute",
    top: 50,
    right: 20,
    paddingVertical: 8,
    paddingHorizontal: 14,
    backgroundColor: "#333",
    borderRadius: 8,
    elevation: 5,
  },
  closeText: { color: "#fff", fontWeight: "700" },
  indexText: {
    position: "absolute",
    top: 50,
    left: 20,
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
    backgroundColor: "rgba(0,0,0,0.3)",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
});
