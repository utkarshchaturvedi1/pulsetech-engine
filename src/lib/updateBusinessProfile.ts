import OpenAI from "openai";
import { BusinessProfile } from "../types/business";
import {
  buildOwnerUpdateReply,
  mergeOwnerProfileUpdate,
  normalizeOwnerProfilePatch,
  summarizeOwnerProfileChanges,
  type OwnerProfilePatch,
} from "./ownerProfileUpdate";

function openaiClient() {
  return new OpenAI({ apiKey: process.env.OPENAI_API_KEY, timeout: 60000 });
}

function visitFeeAmounts(text?: string): string[] {
  const fees = new Set<string>();
  for (const clause of (typeof text === "string" ? text : "").split(/(?<=[.!?])\s+|[;\n]+/)) {
    if (!/\b(?:visit(?:s|ing)?|on[- ]site|call[- ]?out|diagnostic|estimation (?:fees?|charges?))\b/i.test(clause) ||
        !/\b(?:fee|charge|charges|cost|costs|pay)\b/i.test(clause) ||
        /\b(?:subscription|per month|monthly)\b|\/month/i.test(clause)) continue;
    for (const amount of clause.matchAll(/\$\s?(\d[\d,]*(?:\.\d+)?)/g)) {
      fees.add(amount[1].replace(/,/g, "").replace(/\.0+$/, ""));
    }
  }
  return [...fees];
}

export async function applyOwnerFeedbackToProfile(
  business: BusinessProfile,
  feedback: string
): Promise<{ profile: BusinessProfile; reply: string; changes: string[]; needsConfirmation?: boolean }> {
  // A standalone plan price is business knowledge and needs no model interpretation.
  // Leave corrections, bundled instructions and requests to ask questions on the model path.
  const declaration = feedback.trim();
  const existingVisitFees = [...new Set([
    ...visitFeeAmounts(business.pricingRules),
    ...visitFeeAmounts(business.systemPrompt),
  ])];
  const isExplicitVisitFeeUpdate = /\b(?:update|change|correct|replace|set|remove|delete)\b/i.test(declaration);
  function confirmVisitFee(amount: string) {
    const savedFees = existingVisitFees.map(fee => "$" + fee).join(" and ");
    return {
      profile: business,
      changes: [],
      needsConfirmation: true,
      reply: `I already have ${savedFees} saved for visit fees. Would you like to update the existing information to $${amount}? Use “See what Peter knows” below to review it. If so, tell me “Update the existing visit fee to $${amount}.”`,
    };
  }
  const requestedVisitFee = visitFeeAmounts(declaration).find(amount => existingVisitFees.some(saved => saved !== amount));
  if (requestedVisitFee && !isExplicitVisitFeeUpdate) {
    return confirmVisitFee(requestedVisitFee);
  }
  const repeatFee = /^(?:we charge|(?:our |the )?(?:visit fee|estimation charges?) (?:is|are))\s+\$\s?(\d[\d,]*(?:\.\d{2})?)(?:\s+(?:estimation (?:fees?|charges?)|(?:for (?:a |the )?)?visit(?:ing)?(?: fees?| charges?)?))?\.?$/i.exec(declaration);
  if (repeatFee && visitFeeAmounts(declaration).length && existingVisitFees.includes(repeatFee[1].replace(/,/g, "").replace(/\.0+$/, ""))) {
    return {
      profile: business,
      changes: [],
      needsConfirmation: true,
      reply: `I already have that visit fee saved. Use “See what Peter knows” below to review it.`,
    };
  }


  if (
    /^we (?:also )?(?:have|offer|provide) (?:a |an |our )?[^.!?\n]{0,100}\b(?:subscription|membership|maintenance plan)\b[^.!?\n]{0,100}\$\s?\d+(?:\.\d{2})?(?:\s*(?:per month|\/month|monthly))?\.?$/i.test(declaration) &&
    !/\b(?:ask|confirm|instead|replace|change|remove|but|and)\b/i.test(declaration)
  ) {
    const pricingRule = declaration.endsWith(".") ? declaration : declaration + ".";
    const profile = mergeOwnerProfileUpdate(business, { pricingRules: pricingRule });
    const changes = summarizeOwnerProfileChanges(business, profile);
    return { profile, changes, reply: buildOwnerUpdateReply(changes, true) };
  }

  if (/^(?:please )?close after (?:collecting )?the (?:service )?address[.!]?$/i.test(declaration)) {
    const profile = mergeOwnerProfileUpdate(business, { ownerLeadQuestions: [] });
    return {
      profile,
      changes: summarizeOwnerProfileChanges(business, profile),
      reply: "I’ll close after collecting the service address. Your saved questions are now optional.",
    };
  }

  const prompt = `
You are helping a business owner correct the shared BusinessProfile used by website chat and inbound phone.

Current BusinessProfile JSON:
${JSON.stringify(business, null, 2)}

Owner feedback / correction:
${feedback}

Return ONLY valid JSON with this shape:
{
  "reply": "short confirmation of what changed",
  "patch": { ...only fields the owner explicitly added or corrected... }
}

Rules:
- Identify explicit corrections or additions only.
- Allowed patch fields: businessName, tagline, phone, email, address, services, serviceAreas, faqs, leadQuestions, ownerLeadQuestions, systemPrompt, agentName, agentIntroduction, businessHours, pricingRules, tone, leadNotificationEmail, leadNotificationPhone.
- Do not remove existing accurate information unless the owner clearly corrects it.
- For additions, return only NEW items/text. The application accumulates them without a small instruction-count cap.
- For an explicit correction/removal, use patch.removeValues: an object mapping affected fields to exact OLD text/items to remove. For faqs, target the exact old question. Then put only replacement/new values in patch fields. Remove only the specific outdated rule, never unrelated facts or a whole field. Apply the targeted correction wherever that fact exists, including systemPrompt. Never remove values for ordinary additions.
- pricingRules and systemPrompt MUST be strings. Arrays must contain strings, except faqs which contains question/answer objects.
- For every owner request to check/ask/confirm something with a customer, add a natural customer-facing question ending in ? to leadQuestions. It is mandatory after core contact capture and before handoff, even for access, pets, parking or other topics excluded by generic defaults.
- Do not invent prices, visit charges, free estimates, or promises. Set pricingRules only if the owner explicitly stated them.
- Put hours into businessHours, tone into tone, qualifying questions into leadQuestions, lead-alert recipients into leadNotificationEmail / leadNotificationPhone, agent intro/name into agentName / agentIntroduction.
- Only set ownerLeadQuestions when the owner explicitly selects which existing questions are mandatory or optional. Use exact saved question strings, preserve all leadQuestions and unrelated facts. For ordinary additions, omit ownerLeadQuestions; the application marks newly added owner questions required.
- Also fold the new facts into systemPrompt so the sales employee knows them.
- Never change website.
- reply must be a short confirmation of the actual change.
- Return JSON only.
`;

  const response = await openaiClient().responses.create({
    model: "gpt-5-mini",
    input: prompt,
    text: {
      format: {
        type: "json_object",
      },
    },
  });

  const text = response.output_text?.trim();

  if (!text) {
    throw new Error("Empty profile update response.");
  }

  const normalized = text
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/\s*```$/, "")
    .trim();

  const data = JSON.parse(normalized) as {
    reply?: string;
    patch?: OwnerProfilePatch;
    profile?: OwnerProfilePatch;
  };

  const patch = normalizeOwnerProfilePatch(data.patch || data.profile || {});
  const isExplicitCorrection = /\b(change|correct|replace|remove|delete|stop|instead|no longer|actually|now|not|waiv\w*|waved\w*)\b/i.test(feedback);
  const safePatch = { ...patch };
  if (Object.keys(patch.removeValues || {}).length && !isExplicitCorrection) {
    // The model can misclassify an addition as a correction. Keep additive
    // requests additive instead of failing the entire owner update.
    delete safePatch.removeValues;
  }
  const profile = mergeOwnerProfileUpdate(business, safePatch);
  const resultingFees = [...new Set([
    ...visitFeeAmounts(profile.pricingRules),
    ...visitFeeAmounts(profile.systemPrompt),
  ])];
  const addedFee = resultingFees.find(amount => !existingVisitFees.includes(amount));
  if (existingVisitFees.length && addedFee &&
      (!isExplicitVisitFeeUpdate || resultingFees.some(amount => existingVisitFees.includes(amount)))) {
    return confirmVisitFee(addedFee);
  }
  const changes = summarizeOwnerProfileChanges(business, profile);
  const reply =
    data.reply?.trim() ||
    buildOwnerUpdateReply(changes, true);

  return { profile, reply, changes };
}
