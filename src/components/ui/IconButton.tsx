import { Ionicons } from "@expo/vector-icons";
import { ComponentProps } from "react";
import { Pressable, StyleSheet } from "react-native";

type IoniconsName = ComponentProps<typeof Ionicons>["name"];

type IconButtonProps = {
  iconName: IoniconsName;
  onPress: () => void;
  size?: number;
  color?: string;
};

export default function IconButton({
  iconName,
  onPress,
  size = 24,
  color,
}: IconButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
    >
      <Ionicons name={iconName} size={size} color={color} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    padding: 8,
    margin: 4,
    justifyContent: "center",
    alignItems: "center",
  },
  pressed: {
    opacity: 0.7,
  },
});
