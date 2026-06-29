import { createClient } from "@supabase/supabase-js";

// These are placeholder values for the Supabase connection.
// Replace with your actual Supabase URL and anon key when ready.
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || "https://placeholder.supabase.co";
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || "placeholder-anon-key";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database types
export interface Product {
  id: string;
  sku: string;
  name: string;
  category: string;
  stock_quantity: number;
  status: "In Stock" | "Low Stock" | "Out of Stock";
  image_url: string;
  created_at: string;
}

export interface Activity {
  id: string;
  type: "stock_in" | "stock_out" | "adjustment";
  description: string;
  quantity: number;
  product_name: string;
  location: string;
  created_at: string;
}

export interface KPIData {
  total_products: number;
  total_stock: number;
  low_stock: number;
  out_of_stock: number;
  stock_in_today: number;
  stock_out_today: number;
}
