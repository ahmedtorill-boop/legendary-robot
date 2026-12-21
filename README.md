# الصعيدي – المرحلة الأولى

## 1) إعداد Supabase
- Authentication > Sign In / Providers > Email: أوقف خيار "Confirm email" (لأن الدخول بالهاتف حالياً).
- من Project Settings > API انسخ: Project URL ومفتاح anon public.

## 2) رفع الكود على GitHub
ارفع كل محتويات هذا المجلد (ما عدا node_modules) إلى مستودع جديد.

## 3) النشر على Vercel
- Add New > Project > اختر المستودع.
- في Environment Variables أضف:
  - NEXT_PUBLIC_SUPABASE_URL
  - NEXT_PUBLIC_SUPABASE_ANON_KEY
- اضغط Deploy.

## 4) جعل حسابك مديراً
سجّل حساباً من الموقع، ثم في SQL Editor شغّل (بعد وضع رقمك):
insert into staff (user_id, role)
select id, 'owner' from profiles where phone = '01111007459';

## 5) إضافة المنتجات مؤقتاً
حتى تجهز لوحة الإدارة (المرحلة 3): من Supabase > Table Editor أضف منتجاتك في جدول products، وارفع الصور في Storage > product-images وسجّل مساراتها في product_images.

## ملاحظات
- تأكيد الهاتف بكود OTP واستعادة كلمة المرور سيُضافان عند ربط مزوّد رسائل.
- السلة والدفع في المرحلة الثانية.
