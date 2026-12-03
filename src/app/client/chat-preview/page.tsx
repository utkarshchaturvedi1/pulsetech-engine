import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { isChatPreviewEnabled, loadChatPreviewAccount } from "@/lib/chatPreviewProfile";
import PreviewChat from "./PreviewChat";

export const metadata = { title: "Chat preview | PulseTech Labs" };
export const dynamic = "force-dynamic";

export default async function ChatPreviewPage({
  searchParams,
}: { searchParams: Promise<{ business?: string }> }) {
  if (!isChatPreviewEnabled()) notFound();
  const { business } = await searchParams;
  const solarTest = business === "solar";
  const destination = solarTest ? "/client/chat-preview?business=solar" : "/client/chat-preview";
  const account = await loadChatPreviewAccount(solarTest);
  if (!account) redirect(`/login?next=${encodeURIComponent(destination)}`);

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col gap-5 px-5 py-8">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-950">{account.profile?.businessName ?? "Chat preview"}</h1>
          <p className="text-sm text-slate-600">Use fictional details. Test leads do not send notifications.</p>
        </div>
        <Link className="text-sm font-semibold text-blue-700 underline" href={solarTest ? "/client/chat-preview" : "/client/chat-preview?business=solar"}>
          {solarTest ? "Try your business" : "Open the solar test"}
        </Link>
      </header>
      {account.profile
        ? <PreviewChat solarTest={solarTest} key={destination} />
        : <p className="rounded-xl border border-slate-200 bg-white p-5 text-slate-700">Your login has no connected business profile. You can use the solar test above.</p>}
    </main>
  );
}
