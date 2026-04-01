import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { Alert, FlatList, Text, TouchableOpacity, View } from "react-native";
import PGCard from "../../components/pg/pg-card";
import {
  deletePG,
  fetchOwnerPGs,
  fetchPGImagesForPGs,
} from "../../features/pg/pg.service";
import { PG } from "../../features/pg/pg.types";
import { updateUserRole } from "../../features/user/user.service";
import { supabase } from "../../lib/supabase";

export default function OwnerScreen() {
  const [role, setRole] = useState<string | null>(null);
  const [pgs, setPgs] = useState<PG[]>([]);
  const [pgImages, setPgImages] = useState<Record<string, string[]>>({});
  const router = useRouter();

  useEffect(() => {
    const fetchRole = async () => {
      const user = (await supabase.auth.getUser()).data.user;

      const { data } = await supabase
        .from("users")
        .select("role")
        .eq("id", user?.id)
        .single();
      console.log(data?.role, "datadaad");

      setRole(data?.role);
    };

    fetchRole();
  }, []);

  const loadOwnerPGs = useCallback(async () => {
    const user = (await supabase.auth.getUser()).data.user;
    if (!user) return;

    const data = await fetchOwnerPGs(user.id);
    const ownerPGs = (data || []) as PG[];
    setPgs(ownerPGs);

    const images = await fetchPGImagesForPGs(ownerPGs.map((pg) => pg.id));
    const imagesByPG = images.reduce<Record<string, string[]>>((acc, img) => {
      if (!acc[img.pg_id]) acc[img.pg_id] = [];
      acc[img.pg_id].push(img.image_url);
      return acc;
    }, {});
    setPgImages(imagesByPG);
  }, []);

  useFocusEffect(
    useCallback(() => {
      if (role === "owner") {
        loadOwnerPGs();
      }
    }, [role, loadOwnerPGs]),
  );

  const becomeOwner = async () => {
    const user = (await supabase.auth.getUser()).data.user;
    if (!user) return;

    await updateUserRole(user.id, "owner");
    setRole("owner");
  };

  const handleEdit = (pg: PG) => {
    router.push({ pathname: "/pg/add", params: { pgId: pg.id } });
  };

  const handleDelete = (pg: PG) => {
    Alert.alert(
      "Delete PG",
      "Are you sure you want to delete this PG?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            await deletePG(pg.id);
            loadOwnerPGs();
          },
        },
      ],
      { cancelable: true },
    );
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text>Your Role: {role}</Text>

      {role !== "owner" && (
        <TouchableOpacity
          style={{
            marginTop: 20,
            backgroundColor: "black",
            padding: 14,
          }}
          onPress={becomeOwner}
        >
          <Text style={{ color: "white" }}>Become PG Owner</Text>
        </TouchableOpacity>
      )}

      {role === "owner" && (
        <>
          <TouchableOpacity
            style={{
              marginTop: 20,
              backgroundColor: "green",
              padding: 14,
            }}
            onPress={() => router.push("/pg/add")}
          >
            <Text style={{ color: "white" }}>Add PG</Text>
          </TouchableOpacity>

          <View style={{ marginTop: 20, flex: 1 }}>
            {pgs.length === 0 ? (
              <Text style={{ opacity: 0.6 }}>No PGs added yet.</Text>
            ) : (
              <FlatList
                data={pgs}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                  <PGCard
                    pg={item}
                    images={pgImages[item.id]}
                    showOwnerActions
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                  />
                )}
                showsVerticalScrollIndicator={false}
              />
            )}
          </View>
        </>
      )}
    </View>
  );
}
