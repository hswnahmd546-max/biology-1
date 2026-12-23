const json = (body, status = 200) =>
  Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store" }
  });

export default async (request) => {
  if (request.method !== "POST") {
    return json({ ok: false, message: "طريقة الطلب غير مدعومة." }, 405);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, message: "تعذر قراءة البيانات المرسلة." }, 400);
  }

  if (!body || typeof body.text !== "string" || body.text.trim().length < 8) {
    return json({ ok: false, message: "أدخل نصاً علمياً أطول قبل الإرسال." }, 400);
  }

  if (body.text.length > 12000) {
    return json({ ok: false, message: "النص أطول من الحد المسموح." }, 413);
  }

  if (!process.env.OPENAI_API_KEY) {
    return json({
      ok: false,
      code: "AI_PROVIDER_NOT_CONFIGURED",
      message: "الخادم يعمل، لكن مزوّد الذكاء الاصطناعي لم يُضبط بعد. أضف مفتاح الخدمة في متغيرات Netlify."
    }, 503);
  }

  return json({
    ok: false,
    code: "AI_INTEGRATION_PENDING",
    message: "تم إعداد نقطة الاتصال الآمنة. يلزم إكمال تكامل مزوّد الذكاء الاصطناعي قبل تفعيل إنشاء التصاميم."
  }, 501);
};
