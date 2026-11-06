import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, subject, message } = body;

    // Validation
    if (!name || typeof name !== "string" || name.trim().length === 0) {
      return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
    }

    if (!email || typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Please provide a valid email address." }, { status: 400 });
    }

    if (!subject || typeof subject !== "string" || subject.trim().length === 0) {
      return NextResponse.json({ error: "Please enter a subject." }, { status: 400 });
    }

    if (!message || typeof message !== "string" || message.trim().length < 10) {
      return NextResponse.json({ error: "Message must be at least 10 characters long." }, { status: 400 });
    }

    // Security check: Honeypot field (if bots fill it)
    if (body.hp_website) {
      return NextResponse.json({ success: true, message: "Message received." });
    }

    // In production, you can forward this to Resend, Sendgrid, or a Webhook URL:
    // e.g., if (process.env.RESEND_API_KEY) { await resend.emails.send(...) }
    // Or if (process.env.CONTACT_WEBHOOK_URL) { await fetch(process.env.CONTACT_WEBHOOK_URL, ...) }
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
    if (webhookUrl) {
      try {
        await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            content: `New Portfolio Inquiry from **${name}** (${email}):\n**Subject**: ${subject}\n**Message**:\n${message}`,
          }),
        });
      } catch (err) {
        console.warn("Optional webhook forwarding failed:", err);
      }
    }

    console.log(`[Contact Form Received] From: ${name} <${email}> | Subject: ${subject}`);

    return NextResponse.json(
      {
        success: true,
        message: "Thank you, your message has been sent successfully! Shourya will get back to you shortly.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error handling contact message:", error);
    return NextResponse.json(
      { error: "Internal server error. Please reach out directly via email." },
      { status: 500 }
    );
  }
}

