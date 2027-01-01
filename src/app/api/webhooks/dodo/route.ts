import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const payload = await req.json();
    const eventType = String(payload.type || payload.event_type || "");
    const data = payload.data || payload;

    // Only trigger on successful payment or active subscription events
    const validEvents = [
      "payment.succeeded",
      "subscription.active",
      "subscription.created",
    ];
    if (eventType && !validEvents.includes(eventType)) {
      return NextResponse.json({ received: true, ignored: eventType });
    }

    const paymentId = String(data.payment_id || data.subscription_id || data.id || "");
    const status = String(data.status || "").toLowerCase();

    if (!paymentId || (status && status !== "succeeded" && status !== "active")) {
      return NextResponse.json({ received: true, skipped: "not_paid" });
    }

    const customerEmail = String(data.customer?.email || "").trim();
    const customerName = String(data.customer?.name || "Valued Client").trim();
    const selectedModules = String(
      data.metadata?.selected_modules || data.product_id || "Selected Revenue Protection Stack"
    );
    const amountPaid = data.total_amount
      ? `$${(Number(data.total_amount) / 100).toFixed(2)} ${data.currency || "USD"}`
      : "Confirmed";

    const onboardingLink =
      "https://pulsetechlabs.com" +
      "/onboarding?payment_id=" +
      encodeURIComponent(paymentId) +
      "&status=succeeded";

    const resendApiKey = process.env.RESEND_API_KEY;
    const ownerEmail = process.env.NOTIFICATION_EMAIL || "contact@pulsetechlabs.com";
    const resendEndpoint = "https://api." + "resend.com" + "/emails";
    const senderAddress = "PulseTech Labs <onboarding@auth." + "pulsetechlabs.com>";

    if (!resendApiKey) {
      return NextResponse.json({ error: "Missing RESEND_API_KEY" }, { status: 500 });
    }

    // 1. Guaranteed Internal Alert to You (contact@pulsetechlabs.com)
    await fetch(resendEndpoint, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: senderAddress,
        to: [ownerEmail],
        reply_to: customerEmail || ownerEmail,
        subject: `[NEW SALE ${amountPaid}] ${customerName} (${customerEmail || "No email"})`,
        text: [
          `NEW DODO PAYMENTS CHECKOUT CONFIRMED`,
          `=====================================`,
          `Customer Name: ${customerName}`,
          `Customer Email: ${customerEmail}`,
          `Amount Paid: ${amountPaid}`,
          `Payment / Sub ID: ${paymentId}`,
          `Modules / Product: ${selectedModules}`,
          ``,
          `Direct Unlocked Onboarding Link (already sent to customer):`,
          onboardingLink,
        ].join("\n"),
      }),
    });

    // 2. Guaranteed Welcome Email to Buyer with Direct Unlocked Onboarding Link
    if (customerEmail) {
      await fetch(resendEndpoint, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: senderAddress,
          to: [customerEmail],
          reply_to: ownerEmail,
          subject: `Welcome to PulseTech Labs — Complete Your 48-Hour Setup Brief`,
          text: [
            `Hi ${customerName},`,
            ``,
            `Thank you for activating PulseTech Labs (${amountPaid}). Your payment reference is ${paymentId}.`,
            ``,
            `To start your 48-hour zero-install setup, please complete your short routing brief using your direct onboarding link below:`,
            onboardingLink,
            ``,
            `You can also reply directly to this email with your main business phone number, service areas, and dispatch rules if you prefer.`,
            ``,
            `Best,`,
            `Utkarsh & The PulseTech Labs Team`,
            `contact@pulsetechlabs.com`,
          ].join("\n"),
        }),
      });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Dodo webhook error:", err);
    return NextResponse.json({ error: "Webhook processing error" }, { status: 500 });
  }
}