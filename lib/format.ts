export const money = (n: number) => new Intl.NumberFormat('ar-EG').format(Number(n)) + ' ج.م';
export const imgUrl = (path: string) =>
  `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/product-images/${path}`;
export const firstImage = (p: { product_images?: { path: string; sort_order: number }[] }) =>
  [...(p.product_images ?? [])].sort((a, b) => a.sort_order - b.sort_order)[0]?.path;
export const SHOP = {
  name: 'سنترال الصعيدي – لخدمات المحمول والكمبيوتر',
  address: 'شبرابابل – خلف مسجد نصر الإسلام',
  phone: '01111007459',
  whatsapp: 'https://wa.me/201111007459',
};
