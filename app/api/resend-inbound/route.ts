import { NextResponse } from "next/server";
import { Resend } from "resend";

// Resend receiving webhook (email.received): forwards a copy of every email
// arriving at the domain (e.g. exports@indotropicalagriculture.com) to the
// notification address in FORWARD_TO_EMAIL. Webhook payloads carry only
// metadata — the forward helper fetches the full content server-side.
const FORWARD_TO = process.env.FORWARD_TO_EMAIL;
const FORWARD_FROM =
  process.env.RESEND_FROM_EMAIL ??
  "Indo Tropical Agriculture <exports@indotropicalagriculture.com>";

export async function POST(request: Request) {
  if (
    !process.env.RESEND_API_KEY ||
    !process.env.RESEND_WEBHOOK_SECRET ||
    !FORWARD_TO
  ) {
    console.error("resend-inbound: missing configuration", {
      hasApiKey: Boolean(process.env.RESEND_API_KEY),
      hasWebhookSecret: Boolean(process.env.RESEND_WEBHOOK_SECRET),
      hasForwardTo: Boolean(FORWARD_TO),
    });
    return NextResponse.json(
      { error: "Email forwarding not configured" },
      { status: 500 }
    );
  }

  // The svix signature is computed over the raw body — verify before parsing.
  const payload = await request.text();
  const svixId = request.headers.get("svix-id");
  const svixTimestamp = request.headers.get("svix-timestamp");
  const svixSignature = request.headers.get("svix-signature");
  if (!svixId || !svixTimestamp || !svixSignature) {
    return NextResponse.json({ error: "Missing webhook headers" }, { status: 400 });
  }
  const resend = new Resend(process.env.RESEND_API_KEY);

  let event: { type: string; data?: { email_id?: string } };
  try {
    event = resend.webhooks.verify({
      payload,
      headers: { id: svixId, timestamp: svixTimestamp, signature: svixSignature },
      webhookSecret: process.env.RESEND_WEBHOOK_SECRET,
    }) as { type: string; data?: { email_id?: string } };
  } catch (error) {
    console.error("resend-inbound: invalid webhook signature", error);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  if (event.type !== "email.received") {
    return NextResponse.json({ ignored: event.type });
  }

  const emailId = event.data?.email_id;
  if (!emailId) {
    console.error("resend-inbound: email.received without email_id", event);
    return NextResponse.json({ error: "Missing email_id" }, { status: 400 });
  }

  const { error } = await resend.emails.receiving.forward({
    emailId,
    to: FORWARD_TO,
    from: FORWARD_FROM,
  });

  if (error) {
    console.error("resend-inbound: forward failed", error);
    // Non-2xx makes Resend retry this delivery.
    return NextResponse.json({ error: "Forward failed" }, { status: 500 });
  }

  return NextResponse.json({ forwarded: true });
}
