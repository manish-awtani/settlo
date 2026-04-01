import { supabase } from "../../lib/supabase";

export const registerUser = async (email: string, password: string) => {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  });

  if (error) throw error;
  return data;
};

export const loginUser = async (email: string, password: string) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) throw error;
  return data;
};

export const logoutUser = async () => {
  await supabase.auth.signOut();
};

// import { supabase } from "../../lib/supabase";

// export const sendOtp = async (phone: string) => {
//   const { error } = await supabase.auth.signInWithOtp({
//     phone,
//   });
//   if (error) throw error;
// };

// export const verifyOtp = async (phone: string, token: string) => {
//   const { data, error } = await supabase.auth.verifyOtp({
//     phone,
//     token,
//     type: "sms",
//   });
//   if (error) throw error;
//   return data;
// };
