import { NextResponse } from "next/server";
import { saveSubmission } from "@/lib/submissions-store";

interface RequestCallPayload {
  name?: string;
  phone?: string;
  restaurantName?: string;
  location?: string;
  preferredTime?: string;
  notes?: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  let body: RequestCallPayload;
  try {
    body = (await request.json()) as RequestCallPayload;
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const name = body.name?.trim() ?? "";
  const phone = body.phone?.trim() ?? "";
  const restaurantName = body.restaurantName?.trim() ?? "";
  const location = body.location?.trim() ?? "";
  const preferredTime = body.preferredTime?.trim() ?? "";
  const notes = body.notes?.trim() ?? "";

  if (!name || !phone || !restaurantName || !location || !preferredTime) {
    return NextResponse.json(
      { error: "Please fill in all required fields." },
      { status: 400 },
    );
  }

  try {
    await saveSubmission({
      name,
      phone,
      restaurantName,
      location,
      preferredTime,
      notes,
    });
  } catch (err) {
    console.error("Failed to save submission:", err);
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ ok: true, emailSent: false });
  }

  const toEmail = process.env.CONTACT_TO_EMAIL || "connect@ajaxdigitech.com";
  const fromEmail =
    process.env.RESEND_FROM_EMAIL || "Ajax Digitech <onboarding@resend.dev>";

  const textLines = [
    `New Restaurant Call Request`,
    ``,
    `Restaurant: ${restaurantName}`,
    `Contact Name: ${name}`,
    `Phone: ${phone}`,
    `Location: ${location}`,
    `Preferred Call Time: ${preferredTime}`,
    notes ? `Notes:\n${notes}` : "",
    ``,
    `Submitted from: https://restaurants.ajaxdigitech.com/`,
  ]
    .filter(Boolean)
    .join("\n");

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background: #050505; color: #ededed; padding: 32px; border: 1px solid #222;">
      <p style="font-family: monospace; font-size: 11px; letter-spacing: 0.25em; text-transform: uppercase; color: #c0c0c0; margin: 0 0 12px;">
        /// Restaurant Call Request
      </p>
      <h2 style="margin: 0 0 24px; color: #ffffff; font-size: 22px;">
        ${escapeHtml(restaurantName)} — ${escapeHtml(location)}
      </h2>
      <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
        <tr><td style="padding: 8px 0; color: #9ca3af; width: 160px;">Contact Name</td><td style="padding: 8px 0; color: #ffffff;">${escapeHtml(name)}</td></tr>
        <tr><td style="padding: 8px 0; color: #9ca3af; border-top: 1px solid #222;">Phone</td><td style="padding: 8px 0; color: #ffffff; border-top: 1px solid #222;">${escapeHtml(phone)}</td></tr>
        <tr><td style="padding: 8px 0; color: #9ca3af; border-top: 1px solid #222;">Restaurant</td><td style="padding: 8px 0; color: #ffffff; border-top: 1px solid #222;">${escapeHtml(restaurantName)}</td></tr>
        <tr><td style="padding: 8px 0; color: #9ca3af; border-top: 1px solid #222;">Location / City</td><td style="padding: 8px 0; color: #ffffff; border-top: 1px solid #222;">${escapeHtml(location)}</td></tr>
        <tr><td style="padding: 8px 0; color: #9ca3af; border-top: 1px solid #222;">Preferred Time</td><td style="padding: 8px 0; color: #ffffff; border-top: 1px solid #222;">${escapeHtml(preferredTime)}</td></tr>
        ${
          notes
            ? `<tr><td style="padding: 8px 0; color: #9ca3af; border-top: 1px solid #222; vertical-align: top;">Notes</td><td style="padding: 8px 0; color: #ededed; border-top: 1px solid #222; white-space: pre-wrap;">${escapeHtml(notes)}</td></tr>`
            : ""
        }
      </table>
      <p style="margin: 24px 0 0; font-size: 11px; color: #9ca3af; letter-spacing: 0.08em; text-transform: uppercase;">
        Sent from restaurants.ajaxdigitech.com
      </p>
    </div>
  `;

  try {
    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        subject: `Call Request: ${restaurantName} (${location})`,
        text: textLines,
        html,
      }),
    });

    if (!resendRes.ok) {
      const errorBody = await resendRes.text();
      console.error("Resend API error:", resendRes.status, errorBody);
      return NextResponse.json({ ok: true, emailSent: false });
    }

    return NextResponse.json({ ok: true, emailSent: true });
  } catch (err) {
    console.error("Resend fetch error:", err);
    return NextResponse.json({ ok: true, emailSent: false });
  }
}
