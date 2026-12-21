import { notFound } from 'next/navigation';
import { getProduct } from '@/lib/data';
import { SHOP, imgUrl, money } from '@/lib/format';
export const dynamic = 'force-dynamic';

export default async function ProductPage({ params }: { params: { id: string } }) {
  if (!/^[0-9a-f-]{36}$/i.test(params.id)) notFound();
  const p = await getProduct(params.id);
  if (!p) notFound();
  const images = [...(p.product_images ?? [])].sort((a: any, b: any) => a.sort_order - b.sort_order);
  const specs = [...(p.product_specs ?? [])].sort((a: any, b: any) => a.sort_order - b.sort_order);
  const sale = p.sale_price != null;
  const wa = `${SHOP.whatsapp}?text=${encodeURIComponent(`استفسار عن المنتج: ${p.name} (كود ${p.code})`)}`;
  return (
    <article className="grid gap-6 md:grid-cols-2">
      <div className="space-y-2">
        {images.length ? images.map((im: any) => (
          <img key={im.path} src={imgUrl(im.path)} alt={p.name} className="w-full rounded-xl border border-gray-200" />
        )) : <div className="aspect-square rounded-xl bg-gray-100" />}
      </div>
      <div className="space-y-4">
        <p className="text-xs text-gray-500">{p.categories?.name} · كود: {p.code}</p>
        <h1 className="text-2xl font-black">{p.name}</h1>
        <div className="flex items-baseline gap-3">
          <span className="text-2xl font-black text-brand">{money(sale ? p.sale_price : p.price)}</span>
          {sale && <span className="text-gray-400 line-through">{money(p.price)}</span>}
        </div>
        <p className={p.is_available ? 'font-bold text-green-700' : 'font-bold text-gray-600'}>
          {p.is_available ? 'متاح' : 'غير متاح حالياً'}
        </p>
        {p.warranty && <p className="text-sm">الضمان: {p.warranty}</p>}
        {p.description && <p className="whitespace-pre-line text-sm leading-7">{p.description}</p>}
        {specs.length > 0 && (
          <table className="w-full text-sm"><tbody>
            {specs.map((s: any) => (
              <tr key={s.spec_key} className="border-b"><td className="py-2 font-bold">{s.spec_key}</td><td className="py-2">{s.spec_value}</td></tr>
            ))}
          </tbody></table>
        )}
        <a href={wa} className="inline-block rounded-xl bg-brand px-5 py-3 font-black text-white">استفسر عبر واتساب</a>
      </div>
    </article>
  );
}
