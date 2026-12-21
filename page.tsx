import Link from 'next/link';
import { getProducts, getTopCategories } from '@/lib/data';
import ProductGrid from '@/components/ProductGrid';

export const dynamic = 'force-dynamic';

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="mt-8"><h2 className="mb-3 text-lg font-black">{title}</h2>{children}</section>
);

export default async function Home() {
  const [cats, offers, featured, latest] = await Promise.all([
    getTopCategories(),
    getProducts({ onSale: true, limit: 8 }),
    getProducts({ featured: true, limit: 8 }),
    getProducts({ limit: 8 }),
  ]);
  return (
    <>
      {offers.length > 0 && (
        <Link href="/search?offers=1" className="block rounded-2xl bg-gradient-to-l from-brand to-brand-dark p-5 text-white">
          <p className="text-xl font-black">عروض الصعيدي</p>
          <p className="text-sm opacity-90">تصفح أحدث العروض الحالية</p>
        </Link>
      )}
      <Section title="الأقسام">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {cats.map(c => (
            <Link key={c.id} href={`/category/${c.slug}`} className="rounded-xl border border-red-100 bg-brand-light p-5 text-center font-black text-brand">{c.name}</Link>
          ))}
        </div>
      </Section>
      {featured.length > 0 && <Section title="منتجات مميزة"><ProductGrid products={featured} /></Section>}
      <Section title="أحدث المنتجات"><ProductGrid products={latest} empty="سيتم عرض المنتجات هنا فور إضافتها من لوحة الإدارة." /></Section>
      {offers.length > 0 && <Section title="العروض الحالية"><ProductGrid products={offers} /></Section>}
    </>
  );
}
