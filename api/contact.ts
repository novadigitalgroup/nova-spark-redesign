import type { VercelRequest, VercelResponse } from "@vercel/node";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { sendContactEmail } = await import("./_lib/contactEmail");
    const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
    await sendContactEmail({
      name: body?.name,
      email: body?.email,
      company: body?.company,
      message: body?.message,
      package: body?.package,
    });
    return res.status(200).json({ success: true });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error);
    console.error("Email send error:", message);

    const status =
      message.includes("required") ? 400 :
      message.includes("RESEND_API_KEY") ? 503 :
      500;

    return res.status(status).json({ error: message });
  }
}
