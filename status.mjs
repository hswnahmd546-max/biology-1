export default async () => {
  return Response.json({
    ok: true,
    service: "Biology AI",
    platform: "Netlify Functions",
    aiConfigured: Boolean(process.env.OPENAI_API_KEY)
  });
};
