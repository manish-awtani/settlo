export interface UserProfile {
  id: string;
  email?: string;
  name?: string;
  phone?: string;
  city?: string;
  role?: "user" | "owner" | "admin";
}
