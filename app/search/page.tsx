import { getProducts } from '@/lib/data';
import ProductGrid from '@/components/ProductGrid';
export const dynamic = 'force-dynamic';
export default async function Search({ searchParams }: { searchParams: { q?: string; offers?: string } }) {
  const q = (searchParams.q ?? '').trim();
  const offers = searchParams.offers === '1';
  const products = q || offers ? await getProducts({ q: q || undefined, onSale: offers }) : [];
  return (
    <>
      <h1 className="mb-3 text-lg font-black">{offers ? 'العروض الحالية' : q ? `نتائج البحث عن: ${q}` : 'ابحث عن منتج'}</h1>
      <ProductGrid products={products} empty="لا توجد نتائج مطابقة." />
    </>
  );
}
