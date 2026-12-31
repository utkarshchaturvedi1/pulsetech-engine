import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();

    const businessName = String(formData.get("businessName") || "").trim();
    const websiteUrl = String(formData.get("websiteUrl") || "").trim();
    const ownerEmail = String(formData.get("ownerEmail") || "").trim();
    const phoneNumbers = String(formData.get("phoneNumbers") || "").trim();
    const selectedModules = String(formData.get("selectedModules") || "").trim();
    const routingRules = String(formData.get("routingRules") || "").trim();

    if (!businessName || !ownerEmail) {
      return NextResponse.json(
        { error: "Business name and owner email are required." },
        { status: 400 }
      );
    }

    const attachments: { filename: string; content: string }[] = [];
    const uploadedEntries = formData.getAll("attachments");

    for (const entry of uploadedEntries) {
      if (entry instanceof File && entry.size > 0) {
        const bytes = await entry.arrayBuffer();
        const base64Content = Buffer.from(bytes).toString("base64");
        attachments.push({
          filename: entry.name,
          content: base64Content,
        });
      }
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    const recipientEmail = process.env.NOTIFICATION_EMAIL || "contact@pulsetechlabs.com";

    if (!resendApiKey) {
      return NextResponse.json(
        { error: "Server email key is not configured yet." },
        { status: 500 }
      );
    }

    const emailBody = [
      `NEW PULSETECH LABS CLIENT INTAKE`,
      `================================`,
      `Business Name: ${businessName}`,
      `Website URL: ${websiteUrl}`,
      `Owner Email: ${ownerEmail}`,
      `Phone Numbers: ${phoneNumbers}`,
      `Active Modules: ${selectedModules}`,
      `Attached Files: ${attachments.length > 0 ? attachments.map((a) => a.filename).join(", ") : "None"}`,
      ``,
      `ROUTING RULES, SERVICE AREAS & FEES:`,
      `------------------------------------`,
      routingRules,
    ].join("\n");

    const resendResponse = await fetch("https://api." + "resend.com" + "/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "PulseTech Onboarding <onboarding@auth." + "pulsetechlabs.com>",
        to: [recipientEmail],
        reply_to: ownerEmail,
        subject: `[New Client Build] ${businessName} (${attachments.length} files)`,
        text: emailBody,
        attachments,
      }),
    });

    if (!resendResponse.ok) {
      const errText = await resendResponse.text();
      console.error("Resend API error:", errText);
      return NextResponse.json(
        { error: "Email delivery failed. Please verify Resend domain/API key." },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Onboarding route error:", error);
    return NextResponse.json({ error: "Unexpected server error." }, { status: 500 });
  }
}
