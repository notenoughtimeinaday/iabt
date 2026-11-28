export const HANDOFF_STATUS = [
  { label: "Application", value: "IABT-JERICHO · app ID 6a849bcd3e04d068553b4af7" },
  { label: "Published", value: "Yes — crazy-creator-flow-hub.base44.app (last published 2026-10-27)" },
  { label: "Unpublished work", value: "Yes — editor changes not yet published" },
  { label: "Access", value: "Public, no login required · email, Google, Microsoft, Facebook, Apple · MFA off" },
  { label: "Custom domain", value: "iabt.insuredspending.org — DNS verified 2026-08-20" },
  { label: "Collaborators", value: "2 · no pending invites" },
  { label: "Security scan", value: "Out of date · 3 open findings" },
  { label: "Workspace", value: "Starter · 83.09 / 100 message credits · 1,985 / 2,000 integration credits" },
];

export const HANDOFF_SECTIONS = [
  {
    title: "What the product is",
    paragraph:
      "IABT (Interactive Applied Business Transmission) is an AI application-building and delivery platform. JERICHO Studio turns a plain-language objective into a plan, a cost quote, generated deliverables, and a saved project with a download.",
    items: [
      "Describe the app or tool you want in plain language.",
      "JERICHO returns a structured plan and a priced quote before production starts.",
      "Approved work runs as a generation job and produces artifacts.",
      "Finished files land in Deliverables and in the project workspace.",
      "Unverified or simulated results must never be presented as real execution.",
    ],
  },
  {
    title: "How it is built",
    paragraph:
      "A Vite single-page React app with the Base44 backend: entities for data, backend functions for privileged work, and platform auth. No second app exists; continue inside this one.",
    items: [
      "Screens: / (dashboard), /studio, /deliverables, /projects/:id, /integrations, /connect, /exchange, /exchange/assistant, /exchange/rooms/:roomId, /admin/compliance, /admin/exchange, /handoff, plus legal and auth pages.",
      "34 backend functions under base44/functions, including plan-creation, execute-creation, get-creation-status, stripe-create-checkout, stripe-webhook, get-account-entitlement, and the Exchange functions.",
      "33 data models, including Project, Asset, GenerationJob, CreationPlan, CreationArtifact, AccountEntitlement, AiUsage, UsageLedger, ProviderSpendLedger, BillingEvent, IntegrationConnection, and GitHubRepository.",
      "Row-level security is set on every entity. Do not weaken it to make a screen work.",
    ],
  },
  {
    title: "Integrations and configured secrets",
    paragraph:
      "Secret names only. Values live in the workspace Secrets page and must never be printed, committed, or returned to the browser.",
    items: [
      "Stripe: live mode, products and prices created, checkout, credit packs, customer portal, and a signature-verified webhook.",
      "Resend for transactional email.",
      "ElevenLabs for audio, Luma for video, both gated behind readiness flags.",
      "App MCP server with OAuth and read-only entity access, so an external AI client can read project and repository context.",
      "GitHub repository sync using a personal access token entered by the owner in the browser.",
    ],
  },
  {
    title: "Fix these first",
    items: [
      "Run a fresh security scan; the last one is out of date.",
      "Asset entity finding, rated critical.",
      "Two potential hardcoded secrets, both rated critical.",
      "Confirm every paid provider call is idempotent and retry-bounded before scaling usage.",
      "Decide whether to require MFA for accounts that can reach billing or admin screens.",
    ],
  },
  {
    title: "Domain and DNS",
    paragraph:
      "One domain is attached to this app today: iabt.insuredspending.org, DNS verified. insuredspending.com is not attached to this app.",
    items: [
      "Exact record values are only ever shown on the Domains page for this app. Never copy DNS values from an old document or chat message.",
      "Never change nameservers and never transfer the domain.",
      "Never delete or overwrite MX, SPF, DKIM, DMARC, or other mail records.",
      "Add a domain on the Domains page, then create only the web records it asks for at the registrar.",
      "The domain owner signs in at the registrar and makes or approves the change. Registrar passwords never go into chat.",
      "After the change, verify DNS, HTTPS, sign-in, and redirects before pointing anything production at it.",
      "Keep iabt.insuredspending.org intact until a cutover is approved.",
    ],
  },
  {
    title: "Open engineering work",
    items: [
      "Audit current screens, functions, and RLS rules; record which historical features are present, partial, simulated, or broken.",
      "Finish the full journey: prompt, plan, generation job, real build and test, bounded repair, preview, save and export.",
      "Make failure states explicit with logs, retry limits, and cost tracking.",
      "Verify exports and downloads produce complete, usable files.",
      "Verify GitHub sync, provider adapters, and device behavior.",
      "Add end-to-end regression coverage before calling anything production-ready.",
    ],
  },
  {
    title: "How to keep going",
    items: [
      "Invite a co-builder from the editor top bar with Invite collaborators. That is separate from App Users, which manages the people who use the app.",
      "Publish with the Publish button in the editor. Changes made here are not live until published.",
      "Workflows require Builder plan or above; this workspace is on Starter today.",
      "Secrets, Domains, Security scan, Logs, App Users, Analytics, and Emails all live in the dashboard for this app.",
    ],
  },
  {
    title: "Ground rules for whoever picks this up",
    items: [
      "Continue in this app. Do not create a duplicate.",
      "Read before changing; preserve existing records, schemas, and security policies.",
      "State the intended change and affected areas before a substantial change, and report what was tested afterwards.",
      "Never claim something works without evidence from a real run.",
      "Keep credentials server-side and out of logs, prompts, client errors, and exports.",
      "Do not invent prices or change plan entitlements silently.",
    ],
  },
];

const HEADER_LINES = [
  "# IABT / JERICHO — Handoff Brief",
  "",
  "Prepared: 2026-11-28",
  "Owner: Derik Randolph",
  "App: IABT-JERICHO (6a849bcd3e04d068553b4af7)",
  "Live: https://crazy-creator-flow-hub.base44.app",
  "Attached domain: iabt.insuredspending.org",
  "",
  "Continue development inside this existing Base44 app. Do not create a second app.",
  "Verify every claim below against the app before relying on it.",
  "",
];

export function buildHandoffMarkdown() {
  const lines = [...HEADER_LINES, "## Status today", ""];
  HANDOFF_STATUS.forEach((item) => lines.push(`- ${item.label}: ${item.value}`));
  HANDOFF_SECTIONS.forEach((section) => {
    lines.push("", `## ${section.title}`, "");
    if (section.paragraph) lines.push(section.paragraph, "");
    if (section.items) section.items.forEach((item) => lines.push(`- ${item}`));
  });
  lines.push(
    "",
    "## Where the code is",
    "",
    "The source archive is stored privately in this app and downloads from the dashboard (admins only).",
    "It is not published at any public URL, and no expiring link needs to be saved.",
    ""
  );
  return lines.join("\n");
}