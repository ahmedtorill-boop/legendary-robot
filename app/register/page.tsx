'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase/client';
import { isEgyptPhone, normalizePhone, phoneToEmail } from '@/lib/phone';

export default function Register() {
  const router = useRouter();
  const [name, setName] = useState(''); const [phone, setPhone] = useState(''); const [pw, setPw] = useState('');
  const [msg, setMsg] = useState(''); const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setMsg('');
    const ph = normalizePhone(phone);
    if (name.trim().length < 3) return setMsg('اكتب الاسم الكامل');
    if (!isEgyptPhone(ph)) return setMsg('رقم الهاتف غير صحيح (مثال: 01111007459)');
    if (pw.length < 8) return setMsg('كلمة المرور 8 أحرف على الأقل');
    setBusy(true);
    const { data, error } = await supabase.auth.signUp({ email: phoneToEmail(ph), password: pw });
    if (error || !data.user) { setBusy(false); return setMsg(error?.message.includes('registered') ? 'هذا الرقم مسجل بالفعل' : 'تعذر إنشاء الحساب: ' + (error?.message ?? '')); }
    if (!data.session) { setBusy(false); return setMsg('إعدادات الدخول في Supabase تحتاج ضبطاً (راجع README)'); }
    const { error: pe } = await supabase.from('profiles').insert({ id: data.user.id, full_name: name.trim(), phone: ph });
    setBusy(false);
    if (pe) return setMsg('تعذر حفظ البيانات: ' + pe.message);
    router.push('/account');
  }
  return (
    <form onSubmit={submit} className="mx-auto max-w-sm space-y-3">
      <h1 className="text-xl font-black">إنشاء حساب</h1>
      <input value={name} onChange={e => setName(e.target.value)} placeholder="الاسم الكامل" className="w-full rounded-lg border px-3 py-2" />
      <input value={phone} onChange={e => setPhone(e.target.value)} inputMode="tel" placeholder="رقم الهاتف" className="w-full rounded-lg border px-3 py-2" />
      <input value={pw} onChange={e => setPw(e.target.value)} type="password" placeholder="كلمة المرور" className="w-full rounded-lg border px-3 py-2" />
      {msg && <p className="text-sm text-brand">{msg}</p>}
      <button disabled={busy} className="w-full rounded-lg bg-brand py-2 font-black text-white disabled:opacity-60">{busy ? '...' : 'تسجيل'}</button>
      <p className="text-sm">لديك حساب؟ <Link href="/login" className="text-brand underline">تسجيل الدخول</Link></p>
    </form>
  );
}---
