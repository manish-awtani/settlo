import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { Button, TextInput, View } from "react-native";
import { verifyOtp } from "../../features/auth/auth.service";
import { createUserProfile } from "../../features/user/user.service";

export default function Otp() {
  const { phone } = useLocalSearchParams();
  const [otp, setOtp] = useState("");
  const router = useRouter();

  const handleVerify = async () => {
    const { user } = await verifyOtp(phone as string, otp);

    if (!user) {
      console.error("Verification failed: no user returned");
      return;
    }

    await createUserProfile({
      id: user.id,
      phone: user.phone!,
      role: "user",
    });

    router.replace("./(tabs)/home");
  };

  return (
    <View>
      <TextInput placeholder="Enter OTP" onChangeText={setOtp} />
      <Button title="Verify" onPress={handleVerify} />
    </View>
  );
}
