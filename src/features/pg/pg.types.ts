export interface PG {
  id: string;
  name: string;
  city: string;
  area?: string;
  rent?: number;
  deposit?: number;
  gender?: "male" | "female" | "any";
  food_included?: boolean;
  verified?: boolean;
  owner_id?: string;
  created_at?: string;
}
