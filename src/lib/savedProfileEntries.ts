import type { BusinessProfile } from "../types/business";
import { mergeOwnerProfileUpdate } from "./ownerProfileUpdate";

const textFields = {
  tagline: "Tagline",
  phone: "Business phone",
  email: "Business email",
  address: "Business address",
  businessHours: "Business hours",
  agentName: "Agent name",
  agentIntroduction: "Agent introduction",
  tone: "Tone",
  leadNotificationEmail: "Lead-alert email",
  leadNotificationPhone: "Lead-alert mobile",
} as const;

const listFields = {
  pricingRules: "Pricing and policies",
  systemPrompt: "Business instructions",
  services: "Services",
  serviceAreas: "Service areas",
  leadQuestions: "Customer questions",
  faqs: "FAQs",
} as const;

type Field = keyof typeof textFields | keyof typeof listFields;
export type SavedProfileEntry = { field: Field; label: string; key: string; text: string };

export function savedProfileEntries(profile: BusinessProfile): SavedProfileEntry[] {
  const entries: SavedProfileEntry[] = [];
  for (const field of Object.keys(textFields) as Array<keyof typeof textFields>) {
    const value = profile[field];
    if (value?.trim()) entries.push({ field, label: textFields[field], key: value, text: value });
  }
  for (const field of Object.keys(listFields) as Array<keyof typeof listFields>) {
    const add = (key: string, text = key) => entries.push({ field, label: listFields[field], key, text });
    if (field === "faqs") {
      for (const faq of profile.faqs) add(faq.question, faq.question + "\n" + faq.answer);
    } else {
      const values = profile[field];
      const items = typeof values === "string" ? values.split(/\r?\n/).map(value => value.trim()) : values ?? [];
      for (const value of new Set(items.filter(Boolean))) add(value);
    }
  }
  return entries;
}

export function removeSavedProfileEntry(profile: BusinessProfile, field: unknown, key: unknown): BusinessProfile | null {
  const entry = savedProfileEntries(profile).find(item => item.field === field && item.key === key);
  if (!entry) return null;
  if (Object.hasOwn(textFields, entry.field)) return mergeOwnerProfileUpdate(profile, { [entry.field]: "" });

  if (entry.field === "pricingRules" || entry.field === "systemPrompt") {
    const withoutEntry = (value?: string) => (value ?? "").split(/\r?\n/)
      .filter(line => line.trim() !== entry.key).join("\n").trim();
    // Peter can save the same sentence as both pricing and business knowledge.
    return { ...profile, pricingRules: withoutEntry(profile.pricingRules), systemPrompt: withoutEntry(profile.systemPrompt) };
  }

  return mergeOwnerProfileUpdate(profile, { removeValues: { [entry.field]: [entry.key] } });
}
