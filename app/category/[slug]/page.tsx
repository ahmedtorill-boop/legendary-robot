import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getCategoryWithTree, getProducts } from '@/lib/data';
import ProductGrid from '@/components/ProductGrid';
export const dynamic = 'force-dynamic';

export default async function CategoryPage({ params, searchParams }: {
  params: { slug: string }; searchParams: { sort?: string; available?: string; q?: string };
}) {
  const tree = await getCategoryWithTree(decodeURIComponent(params.slug));
  if (!tree) notFound();
  const products = await getProducts({
    categoryIds: tree.ids, sort: searchParams.sort, available: searchParams.available === '1',
    q: searchParams.q?.trim() || undefined,
  });
  return (
    <>
      <h1 className="text-xl font-black">{tree.current.name}</h1>
      {tree.children.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {tree.children.map(c => (
            <Link key={c.id} href={`/category/${c.slug}`} className="rounded-full border border-brand px-3 py-1 text-sm text-brand">{c.name}</Link>
          ))}
        </div>
      )}
      <form className="my-4 flex flex-wrap items-center gap-2 text-sm">
        <input name="q" defaultValue={searchParams.q} placeholder="بحث داخل القسم" className="rounded-lg border border-gray-300 px-3 py-2" />
        <select name="sort" defaultValue={searchParams.sort ?? ''} className="rounded-lg border border-gray-300 px-3 py-2">
          <option value="">الأحدث</option><option value="price_asc">الأقل سعراً</option><option value="price_desc">الأعلى سعراً</option>
        </select>
        <label className="flex items-center gap-1"><input type="checkbox" name="available" value="1" defaultChecked={searchParams.available === '1'} />المتاح فقط</label>
        <button className="rounded-lg bg-brand px-4 py-2 font-bold text-white">تطبيق</button>
      </form>
      <ProductGrid products={products} empty="لا توجد منتجات في هذا القسم حالياً." />
    </>
  );
}
