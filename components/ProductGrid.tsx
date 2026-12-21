import type { Product } from '@/lib/types';
import ProductCard from './ProductCard';
export default function ProductGrid({ products, empty = 'لا توجد منتجات حالياً.' }: { products: Product[]; empty?: string }) {
  if (!products.length) return <p className="rounded-lg bg-gray-50 p-4 text-sm text-gray-500">{empty}</p>;
  return <div className="grid grid-cols-2 gap-3 md:grid-cols-4">{products.map(p => <ProductCard key={p.id} p={p} />)}</div>;
}
