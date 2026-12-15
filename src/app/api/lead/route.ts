import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const email = typeof body?.email === "string" ? body.email.trim() : "";
    const company = typeof body?.company === "string" ? body.company.trim() : "";
    const service = typeof body?.service === "string" ? body.service.trim() : "";
    const requirement = typeof body?.requirement === "string" ? body.requirement.trim() : "";
    const source = typeof body?.source === "string" ? body.source.trim() : "website";

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid work email address." },
        { status: 400 }
      );
    }

    if (source !== "newsletter" && (!name || !requirement)) {
      return NextResponse.json(
        { error: "Please provide your name, email, and requirement." },
        { status: 400 }
      );
    }

    const payload = {
      name: name || "Newsletter Subscriber",
      email,
      company,
      service,
      requirement: requirement || "Subscribed to engineering updates",
      source,
      submittedAt: new Date().toISOString(),
    };

    // Optional external webhook / CRM forwarding
    const webhookUrl = process.env.LEAD_WEBHOOK_URL;
    if (webhookUrl) {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }).catch(() => null);
    }

    // Optional Resend email dispatch
    const resendKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_NOTIFICATION_EMAIL || "contact@databuks.org";
    if (resendKey) {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${resendKey}`,
        },
        body: JSON.stringify({
          from: "Databuks Website <onboarding@resend.dev>",
          to: [toEmail],
          subject: `[Databuks Lead - ${source}] ${payload.name}`,
          text: `Name: ${payload.name}\nEmail: ${payload.email}\nCompany: ${payload.company || "N/A"}\nService: ${payload.service || "N/A"}\nSource: ${payload.source}\n\nRequirement:\n${payload.requirement}`,
        }),
      }).catch(() => null);
    }

    return NextResponse.json({
      ok: true,
      message:
        source === "newsletter"
          ? "Thank you for subscribing to DataBuks briefings."
          : "Thank you. Your details have been received and our team will reach out shortly.",
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to submit right now. Please email contact@databuks.org." },
      { status: 500 }
    );
  }
}
