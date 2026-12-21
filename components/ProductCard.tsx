import Link from 'next/link';
import type { Product } from '@/lib/types';
import { firstImage, imgUrl, money } from '@/lib/format';
export default function ProductCard({ p }: { p: Product }) {
  const img = firstImage(p);
  const sale = p.sale_price != null;
  return (
    <Link href={`/product/${p.id}`} className="block overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      <div className="relative aspect-square bg-gray-100">
        {img ? <img src={imgUrl(img)} alt={p.name} loading="lazy" className="h-full w-full object-cover" /> : null}
        {!p.is_available && <span className="absolute start-2 top-2 rounded bg-gray-800 px-2 py-0.5 text-xs text-white">غير متاح</span>}
        {sale && p.is_available && <span className="absolute start-2 top-2 rounded bg-brand px-2 py-0.5 text-xs text-white">عرض</span>}
      </div>
      <div className="space-y-1 p-3">
        <h3 className="line-clamp-2 text-sm font-bold">{p.name}</h3>
        <div className="flex items-baseline gap-2">
          <span className="font-black text-brand">{money(sale ? p.sale_price! : p.price)}</span>
          {sale && <span className="text-xs text-gray-400 line-through">{money(p.price)}</span>}
        </div>
      </div>
    </Link>
  );
}
