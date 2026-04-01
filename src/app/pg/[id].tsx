import { addReview } from "@/src/features/pg/pg.service";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { FlatList, Text, View } from "react-native";
import { supabase } from "../../lib/supabase";

export default function PGDetail() {
  const { id } = useLocalSearchParams();
  const [pg, setPg] = useState<any>(null);
  const [reviews, setReviews] = useState<any[]>([]);

  useEffect(() => {
    const load = async () => {
      const { data } = await supabase
        .from("pgs")
        .select("*")
        .eq("id", id)
        .single();

      setPg(data);

      const { data: reviewData } = await supabase
        .from("reviews")
        .select("*")
        .eq("pg_id", id);

      setReviews(reviewData || []);
    };

    load();
  }, [id]);

  if (!pg) return null;

  const handleReview = async () => {
    await addReview(id as string, 5, "Great PG");
  };

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: "700" }}>{pg.name}</Text>
      <Text>₹{pg.rent}</Text>
      <Text>Area: {pg.area}</Text>

      <Text style={{ marginTop: 20, fontWeight: "600" }}>Reviews</Text>

      <FlatList
        data={reviews}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={{ marginTop: 8 }}>
            <Text>⭐ {item.rating}</Text>
            <Text>{item.comment}</Text>
          </View>
        )}
      />
    </View>
  );
}
