'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase/client';

export default function Account() {
  const router = useRouter();
  const [profile, setProfile] = useState<{ full_name: string; phone: string } | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    (async () => {
      const { data } = await supabase.auth.getUser();
      if (!data.user) return router.replace('/login');
      const { data: p } = await supabase.from('profiles').select('full_name, phone').eq('id', data.user.id).maybeSingle();
      setProfile(p); setLoading(false);
    })();
  }, [router]);
  if (loading) return <p>جاري التحميل...</p>;
  return (
    <div className="mx-auto max-w-sm space-y-3">
      <h1 className="text-xl font-black">حسابي</h1>
      <div className="rounded-xl border p-4 text-sm">
        <p>الاسم: <b>{profile?.full_name ?? '—'}</b></p>
        <p>الهاتف: <b>{profile?.phone ?? '—'}</b></p>
      </div>
      <button onClick={async () => { await supabase.auth.signOut(); router.push('/'); }} className="rounded-lg border border-brand px-4 py-2 font-bold text-brand">تسجيل الخروج</button>
      <p className="text-xs text-gray-500"><Link href="/" className="underline">العودة للرئيسية</Link></p>
    </div>
  );
}
