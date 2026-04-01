import { Text, View } from "react-native";

type ToastProps = {
  message: string;
  variant: "success" | "error";
};

export default function Toast({ message, variant }: ToastProps) {
  const background =
    variant === "success" ? "rgba(34,197,94,0.18)" : "rgba(239,68,68,0.18)";
  const borderColor = variant === "success" ? "#22c55e" : "#ef4444";
  const textColor = variant === "success" ? "#166534" : "#7f1d1d";

  return (
    <View
      style={{
        position: "absolute",
        top: 20,
        left: 20,
        right: 20,
        zIndex: 20,
        borderWidth: 1,
        borderColor,
        backgroundColor: background,
        borderRadius: 12,
        paddingVertical: 10,
        paddingHorizontal: 14,
      }}
    >
      <Text style={{ color: textColor, fontWeight: "600" }}>{message}</Text>
    </View>
  );
}
