import { Tabs } from "expo-router";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarStyle: { display: "none" },   // ẨN TABS
        headerShown: false,                 // ẨN HEADER ALWAYS
      }}
    >
      <Tabs.Screen name="menu" options={{ href: null }} />  {/* THÊM MENU */}
      <Tabs.Screen name="index" options={{ title: "Danh sách SV" }} />
      <Tabs.Screen name="login" options={{ title: "Login" }} />
      <Tabs.Screen name="countdown" options={{ title: "Countdown" }} />
      <Tabs.Screen name="todo" options={{ title: "To-Do" }} />
      <Tabs.Screen name="gallery" options={{ title: "Gallery" }} />
      <Tabs.Screen name="weather" options={{ title: "Weather" }} />
      <Tabs.Screen name="articles" options={{ title: "Bài viết" }} />
      <Tabs.Screen name="navigation/home" options={{ title: "Home" }} />
    </Tabs>
  );
}
