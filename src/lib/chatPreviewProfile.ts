import { texasSolarProfessionalTestProfile } from "@/data/testBusinessProfiles";
import { loadSharedProfile } from "./sharedProfileStore";
import { createClient } from "./supabase/server";

export const solarChatPreviewProfile = {
  ...texasSolarProfessionalTestProfile,
  businessName: "Solar installation test",
  leadQuestions: [],
  ownerLeadQuestions: [],
  pricingRules: [
    "Installation quote: exact price requires an on-site assessment and depends on system size and site conditions.",
    "Estimate visit: $85, waived if the customer proceeds with installation.",
    "Subscription: available to existing customers starting at $49/month.",
  ].join("\n"),
  systemPrompt: "Use the listed business facts and pricing. A team member confirms visit availability.",
};

export function isChatPreviewEnabled() {
  return process.env.VERCEL_ENV === "preview" || process.env.NODE_ENV === "development";
}

export async function loadChatPreviewAccount(useSolarTest: boolean) {
  const client = await createClient();
  const { data: { user } } = await client.auth.getUser();
  if (!user) return null;
  if (useSolarTest) return { userId: user.id, profile: solarChatPreviewProfile };

  const { data: membership, error: membershipError } = await client
    .from("customer_memberships").select("customer_account_id").eq("user_id", user.id).maybeSingle();
  if (membershipError) throw membershipError;
  if (!membership) return { userId: user.id, profile: null };

  const { data: account, error: accountError } = await client
    .from("customer_accounts").select("demo_id").eq("id", membership.customer_account_id).maybeSingle();
  if (accountError) throw accountError;
  const demo = account?.demo_id ? await loadSharedProfile(account.demo_id) : null;
  return { userId: user.id, profile: demo?.profile ?? null };
}
