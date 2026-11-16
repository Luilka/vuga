import { Text, View } from "react-native";

export function BadList({ items }: { items: string[] }) {
  return <View>{items.map((item) => <Text key={item}>{item}</Text>)}</View>;
}
