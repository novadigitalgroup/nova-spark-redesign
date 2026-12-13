import { Resend } from "resend";

export type ContactPayload = {
  name: string;
  email: string;
  company?: string | null;
  message: string;
  package?: string | null;
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function sendContactEmail(payload: ContactPayload): Promise<void> {
  const name = payload.name.trim();
  const email = payload.email.trim();
  const company = payload.company?.trim() || "";
  const message = payload.message.trim();
  const selectedPackage = payload.package?.trim() || "";

  if (!name || !email || !message) {
    throw new Error("Name, email and message are required.");
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error("Email service not configured (missing RESEND_API_KEY).");
  }

  const resend = new Resend(apiKey);
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeCompany = escapeHtml(company);
  const safeMessage = escapeHtml(message);
  const safePackage = escapeHtml(selectedPackage);
  const subjectPackage = selectedPackage ? ` [${selectedPackage}]` : "";

  const { error } = await resend.emails.send({
    from: "Codevio Website <noreply@codevio.be>",
    to: ["contact@codevio.be"],
    replyTo: email,
    subject: `Nieuw contactformulier: ${name}${company ? ` (${company})` : ""}${subjectPackage}`,
    html: `
      <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #fafafa; border-radius: 12px; overflow: hidden;">
        <div style="background: #0a0a0a; padding: 32px 24px; text-align: center;">
          <h1 style="color: #d4a853; margin: 0; font-size: 22px; font-weight: 600;">Nieuw Bericht via Codevio.be</h1>
        </div>
        <div style="padding: 32px 24px;">
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 12px 0; border-bottom: 1px solid #eee; color: #888; font-size: 13px; width: 100px;">Naam</td>
              <td style="padding: 12px 0; border-bottom: 1px solid #eee; font-weight: 600; color: #1a1a1a;">${safeName}</td>
            </tr>
            <tr>
              <td style="padding: 12px 0; border-bottom: 1px solid #eee; color: #888; font-size: 13px;">Email</td>
              <td style="padding: 12px 0; border-bottom: 1px solid #eee; font-weight: 600; color: #1a1a1a;">
                <a href="mailto:${safeEmail}" style="color: #d4a853; text-decoration: none;">${safeEmail}</a>
              </td>
            </tr>
            ${
              company
                ? `
            <tr>
              <td style="padding: 12px 0; border-bottom: 1px solid #eee; color: #888; font-size: 13px;">Bedrijf</td>
              <td style="padding: 12px 0; border-bottom: 1px solid #eee; font-weight: 600; color: #1a1a1a;">${safeCompany}</td>
            </tr>
            `
                : ""
            }
            ${
              selectedPackage
                ? `
            <tr>
              <td style="padding: 12px 0; border-bottom: 1px solid #eee; color: #888; font-size: 13px;">Pakket</td>
              <td style="padding: 12px 0; border-bottom: 1px solid #eee; font-weight: 600; color: #1a1a1a;">${safePackage}</td>
            </tr>
            `
                : ""
            }
          </table>
          <div style="margin-top: 24px;">
            <p style="color: #888; font-size: 13px; margin: 0 0 8px;">Bericht</p>
            <div style="background: #fff; border: 1px solid #eee; border-radius: 8px; padding: 16px; color: #1a1a1a; line-height: 1.6; white-space: pre-wrap;">${safeMessage}</div>
          </div>
        </div>
        <div style="background: #f0f0f0; padding: 16px 24px; text-align: center;">
          <p style="margin: 0; color: #999; font-size: 12px;">Dit bericht is verzonden via het contactformulier op codevio.be</p>
        </div>
      </div>
    `,
  });

  if (error) {
    throw new Error(error.message || "Failed to send email");
  }
}
