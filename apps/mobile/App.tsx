import "./global.css";
import { StatusBar } from "expo-status-bar";
import { View } from "react-native";
import { StatusBadge } from "./src/shared/ui/status-badge/status-badge";

export default function App() {
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <StatusBadge label="Disponible" tone="positive" />
      <StatusBar style="auto" />
    </View>
  );
}
