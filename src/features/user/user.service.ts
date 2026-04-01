import { supabase } from "../../lib/supabase";
import { UserProfile } from "./user.types";

export const createUserProfile = async (profile: UserProfile) => {
  const { error } = await supabase.from("users").insert(profile);

  if (error) throw error;
};

export const getUserProfile = async (id: string) => {
  const { data, error } = await supabase
    .from("users")
    .select("*")
    .eq("id", id)
    .single();

  if (error) throw error;
  return data;
};

export const updateUserRole = async (
  id: string,
  role: "user" | "owner" | "admin",
) => {
  const { error } = await supabase.from("users").update({ role }).eq("id", id);

  if (error) throw error;
};
