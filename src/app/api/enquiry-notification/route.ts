import { NextResponse } from "next/server";

export const runtime = "nodejs";

type Enquiry = {
  name?: string;
  phone?: string;
  email?: string | null;
  requirement?: string;
  message?: string | null;
};

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.ENQUIRY_FROM_EMAIL;
  if (!apiKey || !from) {
    return NextResponse.json(
      { sent: false, error: "Email notification is not configured yet." },
      { status: 503 }
    );
  }

  let body: Enquiry;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ sent: false, error: "Invalid request." }, { status: 400 });
  }

  const name = String(body.name ?? "").trim().slice(0, 100);
  const phone = String(body.phone ?? "").trim().slice(0, 18);
  const email = String(body.email ?? "").trim().slice(0, 150);
  const requirement = String(body.requirement ?? "").trim().slice(0, 120);
  const message = String(body.message ?? "").trim().slice(0, 1500);

  if (!name || !phone || !requirement) {
    return NextResponse.json({ sent: false, error: "Missing required enquiry fields." }, { status: 400 });
  }

  const text = [
    "A new enquiry has been submitted through the Laksmiram Traders website.",
    "",
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Email: ${email || "Not provided"}`,
    `Requirement: ${requirement}`,
    `Project location and details: ${message || "Not provided"}`,
  ].join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: ["laksmiramtraders@gmail.com"],
        subject: `New website enquiry — ${requirement}`,
        text,
        reply_to: email || undefined,
      }),
      cache: "no-store",
    });

    if (!response.ok) {
      const detail = await response.text();
      console.error("Laksmiram enquiry email failed:", response.status, detail);
      return NextResponse.json({ sent: false, error: "Email provider rejected the notification." }, { status: 502 });
    }

    return NextResponse.json({ sent: true });
  } catch (error) {
    console.error("Laksmiram enquiry email request failed:", error);
    return NextResponse.json({ sent: false, error: "Email provider is unreachable." }, { status: 502 });
  }
}
