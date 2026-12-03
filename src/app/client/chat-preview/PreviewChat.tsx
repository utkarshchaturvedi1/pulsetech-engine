"use client";

import { useState, type FormEvent } from "react";
import type { PreviewLead } from "@/lib/chatPreviewFlow";
import type { SalesChatMessage } from "@/lib/salesChat";

const opening: SalesChatMessage = { role: "assistant", content: "Hi! How can I help you today?" };

export default function PreviewChat({ solarTest }: { solarTest: boolean }) {
  const [messages, setMessages] = useState<SalesChatMessage[]>([opening]);
  const [lead, setLead] = useState<PreviewLead | null>(null);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const [complete, setComplete] = useState(false);

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const content = message.trim();
    if (!content || busy) return;
    const next: SalesChatMessage[] = [...messages, { role: "user", content }];
    setBusy(true);
    setStatus("");
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ flow: "chat-preview", solarTest, messages: next, lead }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "The preview could not reply.");
      setMessages([...next, { role: "assistant", content: result.reply }]);
      setLead(result.lead);
      setComplete(result.complete);
      setMessage("");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "The preview could not reply.");
    } finally {
      setBusy(false);
    }
  }

  function restart() {
    setMessages([opening]);
    setLead(null);
    setMessage("");
    setComplete(false);
    setStatus("");
  }

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <ol aria-live="polite" className="flex min-h-72 flex-col gap-3 bg-slate-50 p-4 sm:p-6">
        {messages.map((entry, index) => (
          <li key={index} className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm ${entry.role === "user" ? "self-end bg-blue-700 text-white" : "self-start border border-slate-200 bg-white text-slate-900"}`}>
            <span className="sr-only">{entry.role === "user" ? "You: " : "Assistant: "}</span>{entry.content}
          </li>
        ))}
        {busy && <li className="text-sm text-slate-500">Assistant is replying…</li>}
      </ol>
      <form onSubmit={send} className="flex gap-2 border-t border-slate-200 p-4">
        <input aria-label="Message" placeholder="Type your message" value={message} maxLength={2000} disabled={busy} onChange={(event) => setMessage(event.target.value)} className="min-w-0 flex-1 rounded-xl border border-slate-300 px-3 py-2 text-slate-900" />
        <button disabled={!message.trim() || busy} className="rounded-xl bg-blue-700 px-4 py-2 font-semibold text-white disabled:opacity-50">Send</button>
      </form>
      {status && <p role="alert" className="px-4 pb-3 text-sm text-red-700">{status}</p>}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 pb-4 text-sm text-slate-600">
        <p role="status">{complete ? "Test lead captured" : lead ? `${[lead.name, lead.phone, lead.address].filter(Boolean).length} of 3 contact details captured` : ""}</p>
        <button type="button" disabled={busy} onClick={restart} className="font-semibold text-blue-700 underline disabled:opacity-50">Restart test</button>
      </div>
    </section>
  );
}
