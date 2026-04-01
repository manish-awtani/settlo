import { useEffect, useState } from "react";
import {
  Alert,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import {
  DrawerContentComponentProps,
  DrawerContentScrollView,
  DrawerItem,
} from "@react-navigation/drawer";
import { useRouter } from "expo-router";
import { logoutUser } from "@/src/features/auth/auth.service";
import { supabase } from "@/src/lib/supabase";

type UserProfile = {
  name: string;
  email: string;
  avatarUrl?: string | null;
};

export default function AppDrawerContent(
  props: DrawerContentComponentProps,
) {
  const router = useRouter();
  const [profile, setProfile] = useState<UserProfile>({
    name: "Guest User",
    email: "guest@example.com",
    avatarUrl: null,
  });

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      const user = data.user;
      if (!user) return;
      setProfile({
        name:
          user.user_metadata?.full_name ||
          user.user_metadata?.name ||
          user.email ||
          "User",
        email: user.email || "user@example.com",
        avatarUrl: user.user_metadata?.avatar_url || null,
      });
    });
  }, []);

  const handleLogout = async () => {
    try {
      await logoutUser();
      router.replace("/(auth)/login");
    } catch (error: any) {
      Alert.alert("Logout Failed", error.message || "Something went wrong");
    }
  };

  return (
    <View style={styles.root}>
      <DrawerContentScrollView
        {...props}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.profile}>
          {profile.avatarUrl ? (
            <Image source={{ uri: profile.avatarUrl }} style={styles.avatar} />
          ) : (
            <View style={styles.avatarFallback}>
              <Text style={styles.avatarInitial}>
                {profile.name.charAt(0).toUpperCase()}
              </Text>
            </View>
          )}
          <Text style={styles.name}>{profile.name}</Text>
          <Text style={styles.email}>{profile.email}</Text>
        </View>

        <View style={styles.section}>
          <DrawerItem
            label="Home"
            onPress={() => router.push("/(tabs)")}
          />
          <DrawerItem
            label="Explore"
            onPress={() => router.push("/(tabs)/explore")}
          />
          <DrawerItem label="PGs" onPress={() => router.push("/(tabs)/pgs")} />
          <DrawerItem
            label="Community"
            onPress={() => router.push("/(tabs)/community")}
          />
          <DrawerItem
            label="Profile"
            onPress={() => router.push("/profile")}
          />
          <DrawerItem
            label="Settings"
            onPress={() => router.push("/settings")}
          />
          <DrawerItem
            label="Support"
            onPress={() => router.push("/support")}
          />
        </View>
      </DrawerContentScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 8,
  },
  profile: {
    padding: 20,
    borderBottomWidth: 1,
    borderColor: "#eee",
    alignItems: "center",
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    marginBottom: 10,
  },
  avatarFallback: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: "#111",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  avatarInitial: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "700",
  },
  name: {
    fontSize: 16,
    fontWeight: "700",
  },
  email: {
    marginTop: 4,
    color: "#666",
    fontSize: 12,
  },
  section: {
    paddingTop: 10,
  },
  footer: {
    padding: 16,
    borderTopWidth: 1,
    borderColor: "#eee",
  },
  logoutButton: {
    backgroundColor: "#111",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  logoutText: {
    color: "#fff",
    fontWeight: "600",
  },
});
