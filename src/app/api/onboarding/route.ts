import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();

    const paymentId = String(formData.get("paymentId") || "").trim();
    const businessName = String(formData.get("businessName") || "").trim();
    const websiteUrl = String(formData.get("websiteUrl") || "").trim();
    const ownerEmail = String(formData.get("ownerEmail") || "").trim();
    const phoneNumbers = String(formData.get("phoneNumbers") || "").trim();
    const selectedModules = String(formData.get("selectedModules") || "").trim();
    const routingRules = String(formData.get("routingRules") || "").trim();

    if (!paymentId) {
      return NextResponse.json(
        { error: "Missing Dodo Payments transaction reference. Please complete checkout first." },
        { status: 403 }
      );
    }

    if (!businessName || !ownerEmail) {
      return NextResponse.json(
        { error: "Business name and owner email are required." },
        { status: 400 }
      );
    }

    // Verify payment/subscription against Dodo Payments API
    const dodoApiKey = process.env.DODO_PAYMENTS_API_KEY;
    let verificationSummary = `Reference: ${paymentId} (API key check skipped)`;

    if (dodoApiKey) {
      const endpointPath = paymentId.startsWith("sub_") ? "subscriptions" : "payments";
      const dodoUrl = "https://live." + "dodopayments.com" + endpointPath + "/" + encodeURIComponent(paymentId);

      const dodoRes = await fetch(dodoUrl, {
        headers: {
          Authorization: `Bearer ${dodoApiKey}`,
          "Content-Type": "application/json",
        },
      });

      if (!dodoRes.ok) {
        return NextResponse.json(
          { error: "Could not verify this payment ID with Dodo Payments. Please check your receipt link." },
          { status: 403 }
        );
      }

      const dodoData = await dodoRes.json();
      const status = String(dodoData.status || "").toLowerCase();

      if (status !== "succeeded" && status !== "active") {
        return NextResponse.json(
          { error: `Payment status is "${status}". Please complete payment before submitting.` },
          { status: 403 }
        );
      }

      const amountPaid = dodoData.total_amount
        ? `$${(Number(dodoData.total_amount) / 100).toFixed(2)} ${dodoData.currency || "USD"}`
        : "Confirmed";
      const payerEmail = dodoData.customer?.email || ownerEmail;
      verificationSummary = `VERIFIED PAID (${amountPaid}) | Payer: ${payerEmail} | ID: ${paymentId}`;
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
      `NEW VERIFIED PULSETECH LABS CLIENT INTAKE`,
      `=========================================`,
      `Payment Status: ${verificationSummary}`,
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

    const resendEndpoint = "https://api." + "resend.com" + "/emails";
    const senderAddress = "PulseTech Onboarding <onboarding@auth." + "pulsetechlabs.com>";

    const resendResponse = await fetch(resendEndpoint, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: senderAddress,
        to: [recipientEmail],
        reply_to: ownerEmail,
        subject: `[PAID CLIENT] ${businessName} — ${verificationSummary}`,
        text: emailBody,
        attachments,
      }),
    });

    if (!resendResponse.ok) {
      const errText = await resendResponse.text();
      console.error("Resend API error:", errText);
      return NextResponse.json(
        { error: "Email delivery failed. Please contact support." },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Onboarding route error:", error);
    return NextResponse.json({ error: "Unexpected server error." }, { status: 500 });
  }
}
