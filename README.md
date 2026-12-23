# Biology AI

واجهة عربية أولية لاستوديو تصميم الملازم والمخططات التعليمية، مجهزة للنشر عبر Netlify.

## المتطلبات
- Node.js 24
- GitHub repository
- Netlify site متصل بالمستودع

## النشر
1. ارفع كل محتويات هذا المجلد إلى جذر مستودع `biology-ai`.
2. في Netlify اختر Add new project ثم Import an existing project.
3. اربط GitHub واختر `biology-ai`.
4. إعدادات البناء موجودة في `netlify.toml`: الأمر `npm run build`، ومجلد النشر `.`.
5. بعد النشر، Netlify ينشر الدوال من `netlify/functions`.

## نقاط API
- `GET /api/status` — فحص حالة الخادم.
- `POST /api/generate` — نقطة تجهيز طلب التصميم؛ التوليد الفعلي غير مفعل بعد.

## مفاتيح الخدمات
لا تضع أي مفتاح API في HTML أو JavaScript أو GitHub. أضف `OPENAI_API_KEY` من:
Netlify → Project configuration → Environment variables

## ملاحظة مهمة
هذا الإصدار يحسّن توافق المشروع مع Netlify ويضيف نقطة اتصال خلفية آمنة. لا يدّعي أن توليد الصور أو PDF أصبح جاهزاً؛ يلزم إكمال تكامل مزود الذكاء الاصطناعي ومحرر التصدير كمرحلة لاحقة.
