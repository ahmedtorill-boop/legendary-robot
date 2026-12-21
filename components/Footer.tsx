import { SHOP } from '@/lib/format';
export default function Footer() {
  return (
    <footer className="mt-12 bg-brand-dark text-white">
      <div className="mx-auto max-w-6xl space-y-1 px-4 py-6 text-sm">
        <p className="text-base font-black">{SHOP.name}</p>
        <p>العنوان: {SHOP.address}</p>
        <p>الهاتف: <a href={`tel:${SHOP.phone}`} className="underline">{SHOP.phone}</a></p>
        <p><a href={SHOP.whatsapp} className="underline">تواصل عبر واتساب</a></p>
      </div>
    </footer>
  );
}
