import { supabase } from "../../lib/supabase";
import { PG } from "./pg.types";

// READ
export const fetchPGs = async (city: string) => {
  const { data, error } = await supabase
    .from("pgs")
    .select("*")
    .eq("city", city)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data as PG[];
};

// CREATE
export const createPG = async (pg: Partial<PG>) => {
  const { data, error } = await supabase
    .from("pgs")
    .insert(pg)
    .select("*")
    .single();
  if (error) throw error;
  return data as PG;
};

// UPDATE
export const updatePG = async (id: string, updates: Partial<PG>) => {
  const { error } = await supabase.from("pgs").update(updates).eq("id", id);

  if (error) throw error;
};

// DELETE
export const deletePG = async (id: string) => {
  const { error } = await supabase.from("pgs").delete().eq("id", id);

  if (error) throw error;
};

export const fetchOwnerPGs = async (ownerId: string) => {
  const { data, error } = await supabase
    .from("pgs")
    .select("*")
    .eq("owner_id", ownerId)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data;
};

export const fetchPGImagesForPGs = async (pgIds: string[]) => {
  if (pgIds.length === 0) return [];

  const { data, error } = await supabase
    .from("pg_images")
    .select("pg_id, image_url")
    .in("pg_id", pgIds);

  if (error) throw error;
  return data as { pg_id: string; image_url: string }[];
};

export const uploadPGImage = async (file: any, pgId: string) => {
  const fileName = `${pgId}-${Date.now()}.jpg`;

  const { error } = await supabase.storage
    .from("pg-images")
    .upload(fileName, file);

  if (error) {
    console.log(error, "errorerror");

    throw error;
  }

  const { data } = supabase.storage.from("pg-images").getPublicUrl(fileName);
  const getUser = await supabase.auth.getUser();
  const user = getUser.data.user;
  if (!user) throw new Error("Not authenticated");

  await supabase.from("pg_images").insert({
    pg_id: pgId,
    image_url: data.publicUrl,
    owner_id: user.id,
  });

  return data.publicUrl;
};

export const addReview = async (
  pgId: string,
  rating: number,
  comment: string,
) => {
  const user = (await supabase.auth.getUser()).data.user;
  if (!user) throw new Error("Not authenticated");

  const { error } = await supabase.from("reviews").insert({
    pg_id: pgId,
    user_id: user.id,
    rating,
    comment,
  });

  if (error) throw error;
};
