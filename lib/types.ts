export type Category = { id: string; parent_id: string | null; slug: string; name: string; section: string; sort_order: number };
export type Product = {
  id: string; code: string; category_id: string; name: string; description: string | null;
  price: number; sale_price: number | null; is_available: boolean; is_featured: boolean;
  warranty: string | null; created_at: string; updated_at: string;
  product_images?: { path: string; sort_order: number }[];
};
