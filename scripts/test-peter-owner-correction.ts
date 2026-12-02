import assert from "node:assert/strict";
import { config } from "dotenv";
config({ path: ".env.local" });

import { createBusinessProfile } from "../src/lib/businessProfile";
import { applyOwnerFeedbackToProfile } from "../src/lib/updateBusinessProfile";

async function main() {
  const previous = {
    apiKey: process.env.OPENAI_API_KEY,
    fetch: globalThis.fetch,
  };
  process.env.OPENAI_API_KEY = "test-only";

  const oldFee = "No charge for site visits.";
  const oldSubscription = "Subscription for new solar systems starts at $49/month.";
  const existingRule = `${oldFee} ${oldSubscription}`;
  const business = createBusinessProfile({
    website: "https://sunrun.test",
    businessName: "Sunrun",
    pricingRules: existingRule,
    systemPrompt: `Sunrun pricing: ${existingRule}`,
  });
  const replacement = "Sunrun charges an $85 estimation fee, waived if the customer proceeds. Existing customers can choose a subscription plan starting at $49/month.";
  const modelPatch = {
    reply: "Updated the estimation fee and existing-customer subscription details.",
    patch: {
      // Reproduce the model response shape that caused the production error:
      // a single removal value returned as a string rather than an array.
      removeValues: {
        pricingRules: oldFee + " " + oldSubscription,
        systemPrompt: `Sunrun pricing: ${existingRule}`,
      },
      pricingRules: replacement,
      systemPrompt: replacement,
    },
  };

  globalThis.fetch = (async () => new Response(JSON.stringify({
    id: "resp_test_owner_correction",
    object: "response",
    output: [{
      type: "message",
      role: "assistant",
      content: [{ type: "output_text", text: JSON.stringify(modelPatch), annotations: [] }],
    }],
  }), { status: 200, headers: { "Content-Type": "application/json" } })) as typeof fetch;

  try {
    const result = await applyOwnerFeedbackToProfile(
      business,
      "We charge $85 estimation charges. Waived if they continue. We offer subscription plan to our existing customer from $49."
    );
    assert(result.profile.pricingRules?.includes("$85 estimation fee"));
    assert(result.profile.pricingRules?.includes("Existing customers"));
    assert(!result.profile.pricingRules?.includes("No charge for site visits"));
    assert(!result.profile.pricingRules?.includes("new solar systems"));
    assert(result.profile.systemPrompt.includes("$85 estimation fee"));
    assert(result.profile.systemPrompt.includes("Existing customers"));
    assert(!result.profile.systemPrompt.includes("No charge for site visits"));
    assert(!result.profile.systemPrompt.includes("new solar systems"));
    console.log("PASS — Peter accepts a single removal target and saves the corrected fee and subscription facts");
  } finally {
    globalThis.fetch = previous.fetch;
    if (previous.apiKey === undefined) delete process.env.OPENAI_API_KEY;
    else process.env.OPENAI_API_KEY = previous.apiKey;
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
