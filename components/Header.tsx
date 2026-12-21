import Link from 'next/link';
import Logo from './Logo';
export default function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-red-100 bg-white">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
        <Link href="/" aria-label="الرئيسية"><Logo /></Link>
        <form action="/search" className="flex flex-1">
          <input name="q" placeholder="ابحث عن منتج..." className="w-full rounded-s-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-brand" />
          <button className="rounded-e-lg bg-brand px-4 text-sm font-bold text-white">بحث</button>
        </form>
        <Link href="/account" className="whitespace-nowrap rounded-lg border border-brand px-3 py-2 text-sm font-bold text-brand">حسابي</Link>
      </div>
    </header>
  );
}
