'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase/client';
import { normalizePhone, phoneToEmail } from '@/lib/phone';

export default function Login() {
  const router = useRouter();
  const [phone, setPhone] = useState(''); const [pw, setPw] = useState('');
  const [msg, setMsg] = useState(''); const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setMsg(''); setBusy(true);
    const { error } = await supabase.auth.signInWithPassword({ email: phoneToEmail(normalizePhone(phone)), password: pw });
    setBusy(false);
    if (error) return setMsg('رقم الهاتف أو كلمة المرور غير صحيحة');
    router.push('/account');
  }
  return (
    <form onSubmit={submit} className="mx-auto max-w-sm space-y-3">
      <h1 className="text-xl font-black">تسجيل الدخول</h1>
      <input value={phone} onChange={e => setPhone(e.target.value)} inputMode="tel" placeholder="رقم الهاتف" className="w-full rounded-lg border px-3 py-2" />
      <input value={pw} onChange={e => setPw(e.target.value)} type="password" placeholder="كلمة المرور" className="w-full rounded-lg border px-3 py-2" />
      {msg && <p className="text-sm text-brand">{msg}</p>}
      <button disabled={busy} className="w-full rounded-lg bg-brand py-2 font-black text-white disabled:opacity-60">{busy ? '...' : 'دخول'}</button>
      <p className="text-sm">ليس لديك حساب؟ <Link href="/register" className="text-brand underline">إنشاء حساب</Link></p>
    </form>
  );
}
