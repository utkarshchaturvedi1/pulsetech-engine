"use client";

import { useState } from "react";
import PulseTechEngineChat from "@/components/PulseTechEngineChat";
import { PULSETECH_CHAT_ICON } from "@/lib/chatAvatar";
import type { BusinessProfile } from "@/types/business";
import PreviewChat from "./PreviewChat";

export default function PreviewWorkspace({
  profile,
  demoId,
}: { profile: BusinessProfile; demoId: string }) {
  const [business, setBusiness] = useState(profile);
  const [revision, setRevision] = useState(0);

  function handleProfileUpdate(updated: BusinessProfile) {
    setBusiness(updated);
    setRevision((current) => current + 1);
  }

  return (
    <div className="grid min-w-0 gap-6 lg:grid-cols-2">
      <section className="min-w-0" aria-labelledby="peter-heading">
        <h2 id="peter-heading" className="mb-2 text-lg font-semibold text-slate-950">Configure with Peter</h2>
        <div className="h-[31rem] min-w-0">
          <PulseTechEngineChat
            website={business.website}
            business={business}
            demoId={demoId}
            skipAnalysis
            requireDurableSave
            agentAvatar={PULSETECH_CHAT_ICON}
            onProfileUpdate={handleProfileUpdate}
            className="h-full min-h-0 min-w-0 w-full"
          />
        </div>
      </section>
      <section className="min-w-0" aria-labelledby="customer-heading">
        <h2 id="customer-heading" className="mb-2 text-lg font-semibold text-slate-950">Test as a customer</h2>
        <p role="status" className="mb-2 text-sm text-slate-600">
          {revision ? "Peter saved your update. A fresh customer chat is ready." : "Peter’s saved instructions apply here."}
        </p>
        <PreviewChat key={revision} />
      </section>
    </div>
  );
}
