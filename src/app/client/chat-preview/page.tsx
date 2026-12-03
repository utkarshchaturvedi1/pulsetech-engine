import { notFound, redirect } from "next/navigation";
import { isChatPreviewEnabled, loadChatPreviewAccount } from "@/lib/chatPreviewProfile";
import PreviewWorkspace from "./PreviewWorkspace";

export const metadata = { title: "Chat preview | PulseTech Labs" };
export const dynamic = "force-dynamic";

export default async function ChatPreviewPage() {
  if (!isChatPreviewEnabled()) notFound();
  const account = await loadChatPreviewAccount();
  if (!account) redirect("/login?next=%2Fclient%2Fchat-preview");

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-5 px-5 py-8">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-950">{account.profile?.businessName ?? "Chat preview"}</h1>
          <p className="text-sm text-slate-600">Use fictional details. Test leads do not send notifications.</p>
        </div>

      </header>
      {account.profile && account.demoId
        ? <PreviewWorkspace profile={account.profile} demoId={account.demoId} />
        : <p className="rounded-xl border border-slate-200 bg-white p-5 text-slate-700">Your login has no saved business profile. Save a business profile through Peter and connect it to this account to test the chat.</p>}
    </main>
  );
}
