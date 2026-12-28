import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { isPulseTechAdmin, normalizeClientEmail, safeClientRedirect } from "../src/lib/clientAccess";

assert.equal(safeClientRedirect("/client?tab=requests"), "/client?tab=requests");
assert.equal(safeClientRedirect("//attacker.example"), "/client");
assert.equal(safeClientRedirect("https://attacker.example"), "/client");
assert.equal(safeClientRedirect(undefined), "/client");
for (const unsafe of ["/\\attacker.example", "/\t/attacker.example", "/\n/attacker.example", "/\r/attacker.example", "///attacker.example"]) {
  assert.equal(safeClientRedirect(unsafe), "/client");
  assert.equal(new URL(safeClientRedirect(unsafe), "https://preview.example").origin, "https://preview.example");
}

assert.equal(isPulseTechAdmin(" Owner@PulseTechLabs.com ", "owner@pulsetechlabs.com, admin@pulsetechlabs.com"), true);
assert.equal(isPulseTechAdmin("owner@pulsetechlabs.com.attacker.example", "owner@pulsetechlabs.com"), false);
assert.equal(isPulseTechAdmin("owner@pulsetechlabs.com", undefined), false);

assert.equal(normalizeClientEmail("  Client@Example.com "), "client@example.com");
assert.equal(normalizeClientEmail("not-an-email"), null);
assert.equal(normalizeClientEmail("name@example.com\nBcc:other@example.com"), null);
assert.equal(normalizeClientEmail("x".repeat(250) + "@x.com"), null);

console.log("PASS client account regression: safe auth redirects, exact admin allowlist, normalized and bounded client email");

const portalSource = readFileSync(new URL("../src/app/client/page.tsx", import.meta.url), "utf8");
const setupSource = readFileSync(new URL("../src/app/client/ClientBusinessSetup.tsx", import.meta.url), "utf8");
const claimRouteSource = readFileSync(new URL("../src/app/api/client/claim-demo/route.ts", import.meta.url), "utf8");
assert.match(portalSource, /<ClientBusinessSetup \/>/);
assert.match(portalSource, /\{account && <PlanPricingSection \/>\}/);
assert.match(setupSource, /fetch\("\/api\/analyze"/);
assert.match(setupSource, /fetch\("\/api\/client\/claim-demo"/);
assert.match(setupSource, /\/demo\/\$\{encodeURIComponent\(analysis\.id\)\}/);
assert.match(setupSource, /web chat and inbound voice assistant/);
assert.match(claimRouteSource, /claimDemoForUser\(demoId, user\)/);
