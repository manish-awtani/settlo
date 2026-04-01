import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { fetchPGs } from "../../features/pg/pg.service";
import { PG } from "../../features/pg/pg.types";

export default function HomeScreen() {
  const router = useRouter();
  const [pgs, setPgs] = useState<PG[]>([]);

  useEffect(() => {
    fetchPGs("Hyderabad").then(setPgs).catch(console.error);
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <View>
        {/* Header */}
        <Text style={styles.title}>Settle in Hyderabad</Text>
        <Text style={styles.subtitle}>
          Find verified PGs & connect with your community
        </Text>

        {/* Actions */}
        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.primaryBtn}
            onPress={() => router.push("/(tabs)/pgs")}
          >
            <Text style={styles.primaryBtnText}>Find PGs</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryBtn}
            onPress={() => router.push("/(tabs)/community")}
          >
            <Text style={styles.secondaryBtnText}>Join Community</Text>
          </TouchableOpacity>
        </View>

        {/* Preview PGs */}
        <Text style={styles.sectionTitle}>Recently Added PGs</Text>

        <FlatList
          data={pgs.slice(0, 3)}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.pgCard}>
              <Text style={styles.pgName}>{item.name}</Text>
              <Text style={styles.pgMeta}>
                {item.area} • ₹{item.rent}
              </Text>
              {item.verified && <Text style={styles.verified}>✔ Verified</Text>}
            </View>
          )}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
  },
  subtitle: {
    marginTop: 6,
    color: "#555",
  },
  actions: {
    marginTop: 20,
    gap: 12,
  },
  primaryBtn: {
    backgroundColor: "#111",
    padding: 14,
    borderRadius: 8,
  },
  primaryBtnText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "600",
  },
  secondaryBtn: {
    borderWidth: 1,
    borderColor: "#111",
    padding: 14,
    borderRadius: 8,
  },
  secondaryBtnText: {
    textAlign: "center",
    fontWeight: "600",
  },
  sectionTitle: {
    marginTop: 30,
    marginBottom: 10,
    fontSize: 18,
    fontWeight: "600",
  },
  pgCard: {
    padding: 14,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#eee",
    marginBottom: 10,
  },
  pgName: {
    fontSize: 16,
    fontWeight: "600",
  },
  pgMeta: {
    marginTop: 4,
    color: "#555",
  },
  verified: {
    marginTop: 4,
    color: "green",
    fontWeight: "600",
  },
});
