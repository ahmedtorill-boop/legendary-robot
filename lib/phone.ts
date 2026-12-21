// يحوّل رقم الهاتف المصري إلى بريد داخلي لتسجيل الدخول (إلى حين ربط خدمة OTP)
export const normalizePhone = (v: string) => v.replace(/[^0-9٠-٩]/g, '').replace(/[٠-٩]/g, d => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)));
export const isEgyptPhone = (v: string) => /^01[0125][0-9]{8}$/.test(v);
export const phoneToEmail = (phone: string) => `${phone}@phone.alsaidi.app`;
