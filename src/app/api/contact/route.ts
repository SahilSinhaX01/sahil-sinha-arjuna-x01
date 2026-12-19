import { NextResponse } from "next/server";
import { profile } from "@/data/profile";
import { getSupabaseServerClient } from "@/lib/supabase/server";

type SubmissionType = "message" | "call_request";

interface ContactApiBody {
  type?: SubmissionType;
  name?: string;
  email?: string;
  message?: string;
  preferredDate?: string;
  preferredTimeIST?: string;
  phoneOrWhatsApp?: string;
  topic?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function cleanString(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

async function sendViaResend(params: {
  submissionType: SubmissionType;
  name: string;
  email: string;
  message: string;
  preferredDate: string;
  preferredTimeIST: string;
  phoneOrWhatsApp: string;
  topic: string;
}): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) return false;

  const isCall = params.submissionType === "call_request";
  const subject = isCall
    ? `Call request from ${params.name} (${params.preferredTimeIST || "IST"})`
    : `Portfolio message from ${params.name}`;

  const lines = isCall
    ? [
        `Type: Phone / Call Request`,
        `Name: ${params.name}`,
        `Reply Email: ${params.email}`,
        `Preferred Date: ${params.preferredDate || "Flexible"}`,
        `Preferred Time (IST): ${params.preferredTimeIST || "Flexible"}`,
        `Phone / WhatsApp: ${params.phoneOrWhatsApp || "Not provided"}`,
        `Topic: ${params.topic || "General discussion"}`,
      ]
    : [
        `Type: Direct Message`,
        `Name: ${params.name}`,
        `Reply Email: ${params.email}`,
        ``,
        `Message:`,
        params.message,
      ];

  const fromAddress =
    process.env.CONTACT_FROM_EMAIL?.trim() || "Portfolio <onboarding@resend.dev>";

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: fromAddress,
      to: [profile.socials.email],
      reply_to: params.email,
      subject,
      text: lines.join("\n"),
    }),
    signal: AbortSignal.timeout(4000),
  });

  return res.ok;
}

export async function POST(request: Request) {
  let raw: ContactApiBody;
  try {
    raw = (await request.json()) as ContactApiBody;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const submissionType: SubmissionType =
    raw.type === "call_request" ? "call_request" : "message";
  const name = cleanString(raw.name, 120);
  const email = cleanString(raw.email, 160);
  const message = cleanString(raw.message, 4000);
  const preferredDate = cleanString(raw.preferredDate, 64);
  const preferredTimeIST = cleanString(raw.preferredTimeIST, 32);
  const phoneOrWhatsApp = cleanString(raw.phoneOrWhatsApp, 64);
  const topic = cleanString(raw.topic, 300);

  if (!name || !email || !EMAIL_RE.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid name and email address." },
      { status: 400 }
    );
  }

  if (submissionType === "message" && !message) {
    return NextResponse.json(
      { ok: false, error: "Please enter a message before sending." },
      { status: 400 }
    );
  }

  const supabase = getSupabaseServerClient();
  const supabaseConfigured = Boolean(supabase);

  const insertPromise = (async (): Promise<{ saved: boolean; missing: boolean }> => {
    if (!supabase) return { saved: false, missing: false };
    const { error } = await supabase.from("contact_submissions").insert({
      submission_type: submissionType,
      name,
      email,
      message: submissionType === "message" ? message : null,
      preferred_date: submissionType === "call_request" ? preferredDate || "Flexible" : null,
      preferred_time_ist: submissionType === "call_request" ? preferredTimeIST || null : null,
      phone_or_whatsapp:
        submissionType === "call_request" ? phoneOrWhatsApp || null : null,
      topic: submissionType === "call_request" ? topic || null : null,
    });

    if (!error) {
      return { saved: true, missing: false };
    }
    if (
      error.code === "42P01" ||
      error.code === "PGRST205" ||
      error.message.toLowerCase().includes("contact_submissions")
    ) {
      return { saved: false, missing: true };
    }
    console.error("[/api/contact] Supabase insert error:", error.message);
    return { saved: false, missing: false };
  })();

  const resendPromise = sendViaResend({
    submissionType,
    name,
    email,
    message,
    preferredDate,
    preferredTimeIST,
    phoneOrWhatsApp,
    topic,
  }).catch((err) => {
    console.error("[/api/contact] Resend email error:", err);
    return false;
  });

  const [dbResult, emailDelivered] = await Promise.all([insertPromise, resendPromise]);
  const savedToSupabase = dbResult.saved;
  const tableMissing = dbResult.missing;

  return NextResponse.json({
    ok: savedToSupabase || emailDelivered,
    supabaseConfigured,
    savedToSupabase,
    tableMissing,
    emailDelivered,
  });
}
