import { NextResponse } from "next/server";

// Booking API — server-side validation + stub integration point.
// In Phase 2 this is where you'd:
//   - persist to a DB (Prisma / Supabase / Sheets)
//   - send WhatsApp Business API message to the clinic
//   - email the patient a confirmation
// For now it echoes the request and logs it so the form is fully wired
// without blocking on a vendor choice.

export const runtime = "nodejs";

interface BookingPayload {
  name?: string;
  phone?: string;
  whatsappOk?: boolean;
  service?: string;
  preferredDate?: string;
  slot?: "morning" | "afternoon" | "evening" | "";
  notes?: string;
}

function isValid(p: BookingPayload) {
  if (!p.name || p.name.trim().length < 2) return "name";
  if (!p.phone) return "phone";
  const digits = p.phone.replace(/\D/g, "");
  if (digits.length < 8) return "phone";
  if (!p.preferredDate) return "preferredDate";
  if (!p.slot) return "slot";
  return null;
}

export async function POST(req: Request) {
  let body: BookingPayload;
  try {
    body = (await req.json()) as BookingPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "invalid_json" },
      { status: 400 },
    );
  }

  const invalid = isValid(body);
  if (invalid) {
    return NextResponse.json(
      { ok: false, error: "invalid_field", field: invalid },
      { status: 422 },
    );
  }

  // TODO Phase 2 — fan out to real integrations:
  //  await sendWhatsApp(body);
  //  await saveToDb(body);
  //  await sendEmail(body);

  // For now, log server-side so the clinic can see incoming requests in logs.
  // `isValid` already guaranteed `phone` exists — narrow for the compiler.
  const phone = body.phone as string;
  console.log("[booking]", {
    at: new Date().toISOString(),
    ...body,
    // Never log full phone in production — truncate:
    phone: phone.slice(0, -4).replace(/\d/g, "*") + phone.slice(-4),
  });

  return NextResponse.json({ ok: true });
}
