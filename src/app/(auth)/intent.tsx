import { useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { updateUserRole } from "../../features/user/user.service";
import { supabase } from "../../lib/supabase";

export default function Intent() {
  const router = useRouter();

  const setRole = async (role: "user" | "owner") => {
    const user = (await supabase.auth.getUser()).data.user;
    if (!user) return;

    await updateUserRole(user.id, role);
    router.replace("/(tabs)");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>What brings you here?</Text>

      <TouchableOpacity style={styles.card} onPress={() => setRole("user")}>
        <Text style={styles.cardTitle}>Looking for a PG / Flat</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.card} onPress={() => setRole("owner")}>
        <Text style={styles.cardTitle}>I own a PG / Property</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: "center",
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    marginBottom: 40,
  },
  card: {
    padding: 20,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ddd",
    marginBottom: 20,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "600",
  },
});
