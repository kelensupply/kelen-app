export interface Profile {
  id: string;
  role: "admin" | "customer";
  business_name: string | null;
  phone: string | null;
  google_plus_code: string | null;
  delivery_location: string | null;
  created_at: string;
}

export interface Product {
  id: string;
  name: string;
  description: string | null;
  category: string;
  unit: string;
  price: number;
  in_stock: boolean;
  image_url: string | null;
  created_at: string;
  updated_at: string;
}

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "processing"
  | "out_for_delivery"
  | "delivered"
  | "cancelled";

export interface Order {
  id: string;
  user_id: string;
  status: OrderStatus;
  total_amount: number;
  delivery_location: string | null;
  google_plus_code: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
  profiles?: Profile;
  order_items?: OrderItem[];
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string;
  quantity: number;
  unit_price: number;
  total_price: number;
  created_at: string;
  products?: Product;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
