import { Text, TextInput, View } from "react-native";

type MinimalInputProps = {
  label: string;
  value: string;
  placeholder?: string;
  keyboardType?: "default" | "numeric" | "email-address" | "phone-pad";
  required?: boolean;
  onChangeText: (text: string) => void;
};

export default function MinimalInput({
  label,
  value,
  placeholder,
  keyboardType = "default",
  required = false,
  onChangeText,
}: MinimalInputProps) {
  return (
    <View style={{ gap: 6 }}>
      <Text style={{ fontSize: 12, opacity: 0.7 }}>
        {label}
        {required && <Text style={{ color: "#ef4444" }}> *</Text>}
      </Text>
      <TextInput
        value={value}
        placeholder={placeholder}
        keyboardType={keyboardType}
        onChangeText={onChangeText}
        placeholderTextColor="#9aa0a6"
        style={{
          borderWidth: 1,
          borderColor: "#e5e7eb",
          backgroundColor: "#f8fafc",
          borderRadius: 10,
          paddingHorizontal: 14,
          paddingVertical: 12,
          fontSize: 16,
        }}
      />
    </View>
  );
}
