import { Text, View } from "react-native";

export type StatusBadgeTone = "positive" | "warning" | "neutral";

type StatusBadgeProps = {
  label: string;
  tone: StatusBadgeTone;
};

const CONTAINER_CLASS: Record<StatusBadgeTone, string> = {
  positive: "bg-green-100",
  warning: "bg-amber-100",
  neutral: "bg-gray-200",
};

export function StatusBadge({ label, tone }: StatusBadgeProps) {
  return (
    <View
      accessible
      accessibilityLabel={label}
      className={`self-start rounded-full px-3 py-1 ${CONTAINER_CLASS[tone]}`}
    >
      <Text className="text-sm font-semibold text-gray-900">{label}</Text>
    </View>
  );
}
