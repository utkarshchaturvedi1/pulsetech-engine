"use client";

import { useCallback, useEffect, useState, type CSSProperties } from "react";
import Link from "next/link";
import { createClient } from "../lib/supabase/client";
import PulseTechEngineChat from "./PulseTechEngineChat";
import PeterSavedProfile from "./PeterSavedProfile";
import CustomerAI from "./CustomerAI";
import VoiceDemoCard from "./VoiceDemoCard";
import { BusinessProfile } from "../types/business";
import { demoIdFromWebsite, saveDemoLocal } from "../lib/demoStore";
import { DEMO_CHAT_LAYOUT } from "../lib/demoChatLayout";
import { hasConfiguredWebsiteChatLeadAlerts } from "../lib/leadAlertRecipients";
import { PULSETECH_CHAT_ICON } from "../lib/chatAvatar";

type DemoWorkspaceProps = {
  initialProfile: BusinessProfile;
  demoId?: string;
};

const PETER_AVATAR = PULSETECH_CHAT_ICON;
const PULSETECH_LOGO = "/branding/pulsetech-logo-color.svg";

function DemoAccountAction({ demoId }: { demoId: string }) {
  const authConfigured = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
  const [signedIn, setSignedIn] = useState<boolean | null>(authConfigured ? null : false);
  useEffect(() => {
    if (!authConfigured) return;
    const { data: { subscription } } = createClient().auth.onAuthStateChange(
      (_event, session) => setSignedIn(Boolean(session))
    );
    return () => subscription.unsubscribe();
  }, [authConfigured]);

  if (signedIn === null) return null;

  return (
    <div className="pt-demo-account-actions">
      {signedIn
        ? <Link href="/client" className="pt-demo-dashboard-link">Open dashboard</Link>
        : <Link href={`/login?next=${encodeURIComponent(`/demo?id=${demoId}`)}`} className="pt-demo-login-link pt-demo-account-link">Log-in to save changes &amp; view dashboard</Link>}
    </div>
  );
}

function BrandLogo() {
  return <img src={PULSETECH_LOGO} alt="PulseTech Labs" className="pt-logo" />;
}

export function DemoStatusScreen({
  message,
  showHomeLink = false,
}: {
  message: string;
  showHomeLink?: boolean;
}) {
  return (
    <div className="pt-landing pt-demo pt-demo-status min-h-screen">
      <div className="pt-shell min-h-screen">
        <div className="pt-content flex min-h-screen flex-col items-center justify-center px-6 py-12">
          <BrandLogo />
          <p className="pt-demo-status-message mt-8 max-w-md text-center text-lg leading-8">
            {message}
          </p>
          {showHomeLink ? (
            <Link href="/" className="pt-btn-primary mt-8 inline-flex">
              Back to Homepage
            </Link>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export default function DemoWorkspace({
  initialProfile,
  demoId,
}: DemoWorkspaceProps) {
  const [business, setBusiness] = useState<BusinessProfile>(initialProfile);
  const resolvedDemoId = demoId || demoIdFromWebsite(business.website || "demo");

  const handleProfileUpdate = useCallback(
    (profile: BusinessProfile) => {
      setBusiness(profile);
      saveDemoLocal({ id: resolvedDemoId, profile, updatedAt: new Date().toISOString() });
    },
    [resolvedDemoId]
  );

  useEffect(() => {
    saveDemoLocal({
      id: resolvedDemoId,
      profile: initialProfile,
      updatedAt: new Date().toISOString(),
    });
  }, [initialProfile, resolvedDemoId]);

  return (
    <div
      className="pt-landing pt-demo"
      style={
        {
          "--pt-demo-chat-height": `${DEMO_CHAT_LAYOUT.panelHeightPx}px`,
        } as CSSProperties
      }
    >
      <div className="pt-shell">
        <div className="pt-content flex min-h-0 min-w-0 flex-col">
          <header className="pt-header shrink-0">
            <div className="pt-demo-header-inner">
              <BrandLogo />
              <div className="pt-demo-header-copy min-w-0">
                {business.businessName ? (
                  <p className="pt-kicker truncate">{business.businessName}</p>
                ) : null}
                <h1 className="pt-demo-header-title">
                  Meet your AI Sales Employee
                </h1>
                <p className="pt-demo-header-lead pt-demo-header-lead-desktop">
                  Guide your setup on the left. Test the customer experience on the right.
                </p>
                <p className="pt-demo-header-lead pt-demo-header-lead-mobile">
                  Customize your AI Sales Employee below. Then test the customer experience in the next chat.
                </p>
                <a
                  href="#customer-experience"
                  className="pt-demo-skip-customer"
                  onClick={(event) => {
                    event.preventDefault();
                    document
                      .getElementById("customer-experience")
                      ?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                >
                  Skip to customer test ↓
                </a>
                <DemoAccountAction demoId={resolvedDemoId} />
              </div>
            </div>
          </header>

          <div className="pt-demo-workspace">
            <section
              className="pt-demo-panel pt-demo-panel-owner"
              data-demo-owner-panel
            >
              <div className="pt-demo-frame">
                <div className="pt-demo-caption">
                  <p className="pt-demo-label pt-demo-label-setup">1 · Customize</p>
                  <p className="pt-demo-caption-note">PulseTech setup assistant</p>
                </div>
                <div className="pt-demo-chat">
                  <PulseTechEngineChat
                    website={business.website}
                    agentName="Peter"
                    agentRole="AI Sales Agent"
                    agentAvatar={PETER_AVATAR}
                    business={business}
                    demoId={resolvedDemoId}
                    skipAnalysis
                    onProfileUpdate={handleProfileUpdate}
                    savedProfileHref="#saved-with-peter"
                    className="h-full min-h-0 min-w-0 w-full"
                  />
                </div>
              </div>
            </section>

            <section
              id="customer-experience"
              className="pt-demo-panel pt-demo-panel-customer"
              data-demo-customer-panel
              style={
                {
                  "--pt-accent": business.primaryColor || "#209EBB",
                  "--pt-accent-secondary": business.secondaryColor || "#023047",
                } as CSSProperties
              }
            >
              <div className="pt-demo-frame">
                <div className="pt-demo-caption">
                  <p className="pt-demo-label pt-demo-label-customer">
                    2 · Test as a customer
                  </p>
                  <p className="pt-demo-caption-note">Live sales conversation</p>
                </div>
                <div className="pt-demo-chat">
                  <CustomerAI
                    demoId={resolvedDemoId}
                    business={business}
                    disabled={!hasConfiguredWebsiteChatLeadAlerts(business)}
                    className="h-full min-h-0 min-w-0 w-full"
                  />
                </div>
              </div>
            </section>
          </div>

          {/* Outside the two-panel grid — must stay visible on mobile after both chats. */}
          <div
            id="phone-test"
            className="pt-voice-demo-wrap shrink-0"
            data-demo-phone-test
          >
            <VoiceDemoCard demoId={resolvedDemoId} />
          </div>
          <PeterSavedProfile profile={business} demoId={resolvedDemoId} onSaved={handleProfileUpdate} />
        </div>
      </div>
    </div>
  );
}
