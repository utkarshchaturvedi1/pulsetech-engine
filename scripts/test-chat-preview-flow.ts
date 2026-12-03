import assert from "node:assert/strict";
import { runChatPreviewTurn, type PreviewLead } from "../src/lib/chatPreviewFlow";
import { texasSolarProfessionalTestProfile } from "../src/data/testBusinessProfiles";
import type { SalesChatMessage } from "../src/lib/salesChat";

const solarChatPreviewProfile = {
  ...texasSolarProfessionalTestProfile,
  pricingRules: "Installation requires an assessment. The visit is $85, waived if you proceed. The subscription starts at $49/month for existing customers.",
};

async function main() {
  let lead: PreviewLead | undefined;
  const messages: SalesChatMessage[] = [];
  async function turn(content: string, output: string[], expected: RegExp) {
    messages.push({ role: "user", content });
    const result = await runChatPreviewTurn(solarChatPreviewProfile, messages, lead, async () => {
      const next = output.shift();
      assert.notEqual(next, undefined);
      return next!;
    });
    assert.equal(output.length, 0);
    assert.match(result.reply, expected);
    messages.push({ role: "assistant", content: result.reply });
    lead = result.lead;
    return result;
  }

  await turn("I want to install solar panel at my home", [
    '{"need":"install solar panel at my home"}', "Happy to help. What’s your first name?", "OK",
  ], /first name/);
  await turn("how much will it cost?", [
    "{}", "Subscriptions start at $49/month", "Use installation pricing only.",
    "Installation depends on the system and site. The estimate visit is $85, waived if you proceed.", "OK",
  ], /\$85/);
  await turn("ok. when can you come/", [
    "{}", "A team member would need to confirm visit availability.", "OK",
  ], /confirm visit/);
  await turn("ok. so what now>", [
    '{"name":"ok"}', "A team member would confirm the next step. What name should I use?", "OK",
  ], /next step/);
  assert.equal(lead?.name, null);
  await turn("UTK", ['{"name":"UTK"}', "Thanks, UTK. What’s the best number for you?", "OK"], /best number/);
  await turn("202-555-0147", [
    '{"phone":"202-555-0147"}', "What’s the installation address?", "OK",
  ], /installation address/);
  const result = await turn("123 Audit Test Lane, Dallas TX 75201", [
    '{"address":"123 Audit Test Lane, Dallas TX 75201"}', "I’ve captured those details for the test, UTK.", "OK",
  ], /captured/);
  assert.equal(result.complete, true);
  assert.equal(result.lead.phone, "+12025550147");
  await turn("What does the subscription cost?", [
    '{"address":"123 Audit Test Lane"}', "It starts at $49/month for existing customers.", "OK",
  ], /\$49\/month/);
  assert.equal(lead?.address, "123 Audit Test Lane, Dallas TX 75201");
  const plumbing = {
    ...texasSolarProfessionalTestProfile,
    businessName: "Test Plumbing",
    services: ["Drain repair"],
    pricingRules: "The drain visit fee is $63.",
  };
  let requests = 0;
  const otherBusiness = await runChatPreviewTurn(
    plumbing,
    [{ role: "user", content: "How much is a drain visit?" }],
    undefined,
    async (_instructions, input) => {
      requests += 1;
      if (requests === 1) return "{}";
      assert.match(input, /Test Plumbing/);
      assert.match(input, /\$63/);
      assert.doesNotMatch(input, /\$(?:85|49)/);
      return requests === 2 ? "A drain visit is $63." : "OK";
    },
  );
  assert.match(otherBusiness.reply, /\$63/);
  console.log("PASS Preview solar flow, price correction, contact capture, and direct subscription question");
}

main().catch((error) => { console.error(error); process.exitCode = 1; });
