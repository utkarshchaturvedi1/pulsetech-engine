import { loadDatabaseSharedProfile } from "./sharedProfileStore";
import { createClient } from "./supabase/server";

export function isChatPreviewEnabled() {
  return process.env.VERCEL_ENV === "preview" || process.env.NODE_ENV === "development";
}

export async function loadChatPreviewAccount() {
  const client = await createClient();
  const { data: { user } } = await client.auth.getUser();
  if (!user) return null;

  const { data: membership, error: membershipError } = await client
    .from("customer_memberships").select("customer_account_id").eq("user_id", user.id).maybeSingle();
  if (membershipError) throw membershipError;
  if (!membership) return { profile: null, demoId: null };

  const { data: account, error: accountError } = await client
    .from("customer_accounts").select("demo_id").eq("id", membership.customer_account_id).maybeSingle();
  if (accountError) throw accountError;
  const demo = account?.demo_id ? await loadDatabaseSharedProfile(account.demo_id) : null;
  return { profile: demo?.profile ?? null, demoId: demo?.id ?? null };
}
