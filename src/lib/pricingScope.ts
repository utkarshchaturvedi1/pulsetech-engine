import type { BusinessProfile } from "../types/business";
import { verifiedPricingRulesText } from "./businessProfile";

export const VISIT_SCOPE_RE = /\b(visit(?:ing)?|diagnostic|diagnosis|call[- ]?out|dispatch|inspection|assessment|estimate|estimation)\b/i;


const PRICE_COPY_STOP_WORDS = new Set([
  "a", "an", "and", "are", "also", "at", "be", "by", "can", "for", "from",
  "have", "if", "in", "is", "it", "of", "on", "only", "our", "per", "the",
  "this", "to", "we", "will", "with", "you", "your", "start", "starting",
  "starts", "charge", "charges", "charged", "apply", "applies", "fee",
]);

function pricingCopyWords(text: string): Set<string> {
  return new Set(
    text.toLowerCase()
      .replace(/\$([0-9,]+)(?:\.([0-9]+))?/g, " $1 $2 ")
      .replace(/\bmonthly\b|\bper month\b|\/month\b/gi, " month ")
      .match(/[a-z0-9]+/g)
      ?.map((word) => word.length > 4 && word.endsWith("s") ? word.slice(0, -1) : word)
      .filter((word) => !PRICE_COPY_STOP_WORDS.has(word)) || []
  );
}

function priceCopyKey(sentence: string): string | null {
  const amount = sentence.match(/\$\s?([0-9][0-9,]*(?:\.[0-9]+)?)/)?.[1]?.replace(/,/g, "") || "";
  if (amount && /\b(subscription|maintenance|monthly|per month)\b|\/month/i.test(sentence)) {
    return `recurring:${amount}`;
  }
  if (amount && /\b(fee|visit|estimation|estimate|assessment|diagnostic|call[- ]?out)\b/i.test(sentence)) {
    return `visit-fee:${amount}`;
  }
  if (!amount && /\b(installation|project|overall|total)\b/i.test(sentence) &&
      /\b(varies|depends|system size|roof|materials|equipment|site conditions)\b/i.test(sentence)) {
    return "project-price-factors";
  }
  if (!amount && /\b(installation|project|overall|total|job)\b/i.test(sentence) &&
      /\b(visit|assessment|estimate|quote)\b/i.test(sentence)) {
    return "project-quote-process";
  }
  return null;
}

/** Remove repeated statements from owner pricing copy without changing amounts or terms. */
export function deduplicatePricingText(text: string): string {
  const fragments = text.match(/[^.!?;]+[.!?;]?/g) || [text];
  const kept: string[] = [];
  const keys = new Map<string, number>();
  const normalized = new Set<string>();

  for (const fragment of fragments) {
    const rawSentence = fragment.trim();
    const sentence = /^(?:it|the (?:visit |estimation )?fee) (?:gets|is|will be) (?:waved off|waived) if (?:they|you|the customer) (?:continue|proceed) with (?:our|the) services[.!]?$/i.test(rawSentence)
      ? "The fee is waived if you proceed with the service."
      : rawSentence;
    if (!sentence) continue;
    const exactKey = sentence.toLowerCase().replace(/[^a-z0-9$]+/g, " ").trim();
    if (normalized.has(exactKey)) continue;
    normalized.add(exactKey);

    const category = priceCopyKey(sentence);
    if (!category) {
      kept.push(sentence);
      continue;
    }

    const existingIndex = keys.get(category);
    if (existingIndex === undefined) {
      keys.set(category, kept.length);
      kept.push(sentence);
      continue;
    }

    const oldSentence = kept[existingIndex];
    if (category.startsWith("visit-fee:") && /\bwaiv/i.test(sentence) && !/\bwaiv/i.test(oldSentence)) {
      const feeClause = sentence.match(/\bfee\b([^.!?]*[.!?]?)/i)?.[1]?.trim();
      if (feeClause) kept[existingIndex] = `${oldSentence} The fee ${feeClause}`;
      continue;
    }
    const oldWords = pricingCopyWords(oldSentence);
    const newWords = pricingCopyWords(sentence);
    const shared = [...newWords].filter((word) => oldWords.has(word)).length;
    const overlap = shared / Math.max(1, Math.min(oldWords.size, newWords.size));
    const canMerge = category.startsWith("project-") ||
      category.startsWith("visit-fee:") ||
      (category.startsWith("recurring:") && overlap >= 0.6);
    if (!canMerge) {
      kept.push(sentence);
      continue;
    }

    const score = (value: string, words: Set<string>) =>
      words.size +
      (/waiv/i.test(value) ? 3 : 0) +
      (/official|site assessment/i.test(value) ? 3 : 0) +
      (/exact (?:installation )?quote|formal estimate/i.test(value) ? 2 : 0);
    const oldScore = score(oldSentence, oldWords);
    const newScore = score(sentence, newWords);
    if (newScore > oldScore) kept[existingIndex] = sentence;
  }

  return kept.join(" ").replace(/\s{2,}/g, " ").trim();
}

const RECURRING_PRICE_RE = /\b(?:subscriptions?|monthly|per month|maintenance plans?|memberships?)\b|\/month\b/i;

export function asksRecurringPrice(message?: string): boolean {
  return RECURRING_PRICE_RE.test(message || "") &&
    /\b(?:cost|price|pricing|charge|fee|how much|what|tell me|do you|is there)\b/i.test(message || "");
}

/** Separate recurring terms, visit terms and service quotes using the saved profile. */
export function scopedPricing(business: BusinessProfile): { visit: string; service: string; recurring: string } {
  const raw = verifiedPricingRulesText(business.pricingRules) || "";
  const visit: string[] = [], service: string[] = [], recurring: string[] = [];
  let previousVisit = false;
  for (const part of raw.split(/(?<=[.!?])\s+|\n+/).filter(Boolean)) {
    if (RECURRING_PRICE_RE.test(part)) {
      recurring.push(part);
      previousVisit = false;
      continue;
    }
    const isVisit: boolean = VISIT_SCOPE_RE.test(part) || (previousVisit && /\b(waiv|waved|credit|deduct|appl|refund|proceed|continu)/i.test(part));
    (isVisit ? visit : service).push(part);
    previousVisit = isVisit;
  }
  return {
    visit: deduplicatePricingText(visit.join(" ")),
    service: deduplicatePricingText(service.join(" ")),
    recurring: deduplicatePricingText(recurring.join(" ")),
  };
}

export function asksVisitPrice(message?: string): boolean {
  const text = message || "";
  if (!VISIT_SCOPE_RE.test(text)) return false;
  const asksForPrice = /\b(how much|price|cost|fee|charge|pay|payment|estimate|quote)\b/i.test(text);
  return asksForPrice && !/\b(total|overall|entire|full|project|installation|repair|replacement)\b/i.test(text);
}

export function separateVisitFee(business: BusinessProfile): string {
  const { visit } = scopedPricing(business);
  return visit ? `Separately, the visit/diagnostic fee is not the total service or project price. ${visit}` : "";
}

export function feeOnlyPriceReply(reply: string, business: BusinessProfile, message?: string): boolean {
  const { visit, service } = scopedPricing(business);
  if (!visit || asksVisitPrice(message)) return false;
  const visitAmounts = visit.match(/\$\s?\d[\d,]*(?:\.\d+)?/g) || [];
  for (const sentence of reply.split(/(?<=[.!?])\s+/)) {
    // Price scope belongs to the clause containing the amount. A total-price
    // explanation and a visit fee may share a sentence without sharing scope.
    // Keep commas within currency amounts intact (e.g. $1,000).
    if (/\b(total|overall|entire|full)\b/i.test(sentence) && !/\b(not|separate|only)\b/i.test(sentence)) {
      for (const clause of sentence.split(/;\s*|,(?!\d)\s*|\s+(?:and|but)\s+/i)) {
        if (visitAmounts.some((amount) => clause.includes(amount) && !service.includes(amount)) &&
          (/\b(total|overall|entire|full)\b/i.test(clause) || !VISIT_SCOPE_RE.test(clause))) return true;
      }
    }
  }
  return VISIT_SCOPE_RE.test(reply) && !/\b(materials|equipment|labor|scope|requirements|extent|depends|varies|capacity|wiring|panel|site conditions)\b/i.test(reply) && !service;
}
