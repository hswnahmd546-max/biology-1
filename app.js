const form = document.querySelector("#studio-form");
const feedback = document.querySelector("#feedback");
const button = document.querySelector("#create");

async function checkBackend() {
  try {
    const response = await fetch("/api/status", { headers: { accept: "application/json" } });
    return response.ok ? await response.json() : null;
  } catch { return null; }
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const payload = {
    text: document.querySelector("#source").value.trim(),
    type: document.querySelector("#kind").value,
    pageSize: document.querySelector("#size").value,
    style: document.querySelector("#style").value,
    color: document.querySelector("#accent").value,
    notes: document.querySelector("#notes").value.trim()
  };

  button.disabled = true;
  button.textContent = "جارٍ الاتصال بالخادم...";
  feedback.hidden = false;
  feedback.textContent = "نتحقق من اتصال Biology AI بالخادم...";
  try {
    const response = await fetch("/api/generate", {
      method: "POST",
      headers: { "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify(payload)
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "تعذر إكمال الطلب.");
    feedback.textContent = data.message || "وصل الطلب.";
  } catch (error) {
    const status = await checkBackend();
    feedback.textContent = status
      ? "الخادم متصل، لكن ميزة التوليد لم تُربط بمزوّد الذكاء الاصطناعي بعد. الخطوة التالية إعداد مفتاح الخدمة في متغيرات Netlify."
      : "لم نتمكن من الاتصال بالخادم. تأكد من نشر الموقع مع مجلد netlify/functions.";
  } finally {
    button.disabled = false;
    button.innerHTML = "✦ إرسال طلب التصميم　←";
  }
});
