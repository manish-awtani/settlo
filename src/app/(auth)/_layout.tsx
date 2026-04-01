import { Stack } from "expo-router";

export default function AuthLayout() {
  console.log("OK");

  return <Stack screenOptions={{ headerShown: false }} />;
}
