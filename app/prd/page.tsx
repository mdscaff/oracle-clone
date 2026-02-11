"use client";

import { useState } from "react";

/* ─── tiny helpers ─── */
const Badge = ({
  children,
  color = "accent",
}: {
  children: React.ReactNode;
  color?: "accent" | "success" | "warning" | "info" | "muted";
}) => {
  const colors: Record<string, { background: string; color: string }> = {
    accent: { background: "var(--accent-light)", color: "var(--accent)" },
    success: { background: "#e6f2e9", color: "var(--success)" },
    warning: { background: "#fdf3e0", color: "var(--warning)" },
    info: { background: "#e8eff8", color: "var(--info)" },
    muted: { background: "var(--stone)", color: "var(--muted)" },
  };
  return (
    <span
      style={colors[color]}
      className="inline-block text-xs font-semibold tracking-wide uppercase px-3 py-1 rounded-full"
    >
      {children}
    </span>
  );
};

const Divider = () => (
  <div className="my-12 flex items-center gap-4">
    <div className="h-px flex-1" style={{ background: "var(--stone)" }} />
    <div
      className="w-2 h-2 rotate-45"
      style={{ background: "var(--accent)" }}
    />
    <div className="h-px flex-1" style={{ background: "var(--stone)" }} />
  </div>
);

const SectionNumber = ({ n }: { n: string }) => (
  <span
    className="font-mono text-sm tracking-wider mr-3"
    style={{ color: "var(--accent)" }}
  >
    {n}
  </span>
);

/* ─── nav ─── */
const sections = [
  { id: "overview", label: "Overview" },
  { id: "objectives", label: "Objectives" },
  { id: "features", label: "Feature Requirements" },
  { id: "f1", label: "GIS Address Retrieval", sub: true },
  { id: "f2", label: "AI Agent Embedding", sub: true },
  { id: "f3", label: "Renewal Invoicing", sub: true },
  { id: "f4", label: "Partial Payments", sub: true },
  { id: "f5", label: "Attachment Consolidation", sub: true },
  { id: "architecture", label: "Architecture" },
  { id: "ux", label: "UX Requirements" },
  { id: "nfr", label: "Non-Functional Reqs" },
  { id: "milestones", label: "Milestones" },
  { id: "risks", label: "Risks & Mitigations" },
  { id: "success", label: "Success Metrics" },
  { id: "appendix", label: "Appendix" },
];

export default function PRD() {
  const [navOpen, setNavOpen] = useState(false);

  return (
    <div className="min-h-screen" style={{ background: "var(--paper)" }}>
      {/* ─── MOBILE NAV TOGGLE ─── */}
      <button
        onClick={() => setNavOpen(!navOpen)}
        className="fixed top-4 left-4 z-50 lg:hidden w-10 h-10 rounded-full flex items-center justify-center shadow-lg"
        style={{ background: "var(--ink)", color: "var(--paper)" }}
      >
        {navOpen ? "✕" : "☰"}
      </button>

      {/* ─── SIDEBAR ─── */}
      <aside
        className={`fixed top-0 left-0 h-full z-40 transition-transform duration-300 ${
          navOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
        style={{
          width: 280,
          background: "var(--paper)",
          borderRight: "1px solid var(--stone)",
        }}
      >
        <div className="p-8 pt-20 lg:pt-8 h-full overflow-y-auto">
          <div className="mb-8">
            <div
              className="text-xs font-semibold tracking-[0.2em] uppercase mb-1"
              style={{ color: "var(--accent)" }}
            >
              Product Requirements
            </div>
            <div
              className="text-sm"
              style={{ fontFamily: "var(--font-display)", color: "var(--ink)" }}
            >
              Municipal Permitting &amp; Licensing Platform
            </div>
          </div>
          <nav className="space-y-0.5">
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                onClick={() => setNavOpen(false)}
                className="block py-1.5 text-sm transition-colors hover:translate-x-1 transition-transform duration-200"
                style={{
                  color: "var(--muted)",
                  paddingLeft: s.sub ? "1.5rem" : "0",
                  fontSize: s.sub ? "0.8rem" : "0.875rem",
                }}
              >
                {s.label}
              </a>
            ))}
          </nav>
          <div
            className="mt-10 pt-6 text-xs"
            style={{
              borderTop: "1px solid var(--stone)",
              color: "var(--muted)",
            }}
          >
            <p>Version 1.0</p>
            <p>Feb 10, 2026</p>
            <p className="mt-2">Status: <span style={{ color: "var(--success)" }}>Draft — In Review</span></p>
          </div>
        </div>
      </aside>

      {/* ─── MAIN CONTENT ─── */}
      <main className="lg:ml-[280px]">
        {/* HERO */}
        <header
          className="relative overflow-hidden"
          style={{
            background:
              "linear-gradient(165deg, var(--deep) 0%, #3d1f10 40%, var(--accent) 100%)",
            minHeight: 520,
          }}
        >
          {/* texture */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                "radial-gradient(circle at 20% 80%, rgba(255,255,255,0.15) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255,255,255,0.1) 0%, transparent 50%)",
            }}
          />
          <div
            className="absolute top-0 right-0 w-96 h-96 opacity-5"
            style={{
              background:
                "repeating-linear-gradient(45deg, transparent, transparent 20px, rgba(255,255,255,0.1) 20px, rgba(255,255,255,0.1) 21px)",
            }}
          />

          <div className="relative z-10 max-w-4xl mx-auto px-8 py-24">
            <div className="animate-fade-up">
              <div
                className="inline-block text-xs font-semibold tracking-[0.25em] uppercase mb-6 px-4 py-2 rounded-full"
                style={{
                  background: "rgba(255,255,255,0.1)",
                  color: "rgba(255,255,255,0.7)",
                  border: "1px solid rgba(255,255,255,0.15)",
                }}
              >
                PRD v1.0 — Confidential
              </div>
            </div>
            <h1
              className="text-5xl md:text-6xl lg:text-7xl leading-[1.05] mb-6 animate-fade-up delay-1"
              style={{ fontFamily: "var(--font-display)", color: "white" }}
            >
              Municipal Permitting &amp;&nbsp;Licensing Platform
            </h1>
            <p
              className="text-lg md:text-xl max-w-2xl leading-relaxed animate-fade-up delay-2"
              style={{ color: "rgba(255,255,255,0.65)" }}
            >
              A modern, AI-augmented platform for government agencies to
              streamline permits, planning &amp; zoning, code enforcement, and
              business licensing — delivering faster citizen services and
              operational cost savings.
            </p>

            <div className="flex flex-wrap gap-6 mt-10 animate-fade-up delay-3">
              {[
                ["Author", "Sylogic Product Team"],
                ["Release Target", "26A — Q1 2026"],
                ["Stakeholders", "Engineering · Design · Gov Relations"],
              ].map(([label, value]) => (
                <div key={label}>
                  <div
                    className="text-xs uppercase tracking-wider mb-1"
                    style={{ color: "rgba(255,255,255,0.4)" }}
                  >
                    {label}
                  </div>
                  <div
                    className="text-sm font-medium"
                    style={{ color: "rgba(255,255,255,0.85)" }}
                  >
                    {value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </header>

        {/* BODY */}
        <div className="max-w-4xl mx-auto px-8 py-16">
          {/* ─── OVERVIEW ─── */}
          <section id="overview" className="animate-fade-up delay-4">
            <h2
              className="text-3xl mb-6"
              style={{ fontFamily: "var(--font-display)" }}
            >
              <SectionNumber n="01" />
              Executive Overview
            </h2>
            <p className="mb-4">
              Government agencies across municipal, county, and state levels
              manage millions of permit applications, business license renewals,
              zoning requests, and code enforcement cases annually. Legacy
              systems create bottlenecks, reduce transparency, and frustrate
              citizens and staff alike.
            </p>
            <p className="mb-4">
              This PRD defines the requirements for the <strong>Municipal
              Permitting &amp; Licensing Platform (MPLP)</strong>, a
              cloud-native SaaS solution designed to modernize and unify these
              workflows. The 26A release introduces five flagship capabilities —
              real-time GIS address retrieval, embedded AI agents, automated
              renewal invoicing, partial payment support, and attachment
              consolidation — that collectively reduce processing time by an
              estimated 35–50% while improving data accuracy and citizen
              satisfaction.
            </p>

            <div
              className="rounded-xl p-6 mt-8"
              style={{ background: "var(--accent-light)" }}
            >
              <div
                className="text-xs font-semibold tracking-wider uppercase mb-3"
                style={{ color: "var(--accent)" }}
              >
                Source Reference
              </div>
              <p className="text-sm" style={{ color: "var(--deep)" }}>
                This PRD is derived from Oracle&apos;s{" "}
                <a
                  href="https://blogs.oracle.com/oracle-government/new-capabilities-in-oracles-permitting-and-licensing-26a"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline"
                  style={{ color: "var(--accent)" }}
                >
                  Permitting and Licensing 26A announcement
                </a>{" "}
                (Feb 10, 2026), re-imagined as an independently developed
                platform specification encompassing Permits, Planning &amp;
                Zoning, Code Enforcement, and Business Licensing modules.
              </p>
            </div>
          </section>

          <Divider />

          {/* ─── OBJECTIVES ─── */}
          <section id="objectives">
            <h2
              className="text-3xl mb-6"
              style={{ fontFamily: "var(--font-display)" }}
            >
              <SectionNumber n="02" />
              Strategic Objectives
            </h2>

            <div className="grid md:grid-cols-2 gap-5">
              {[
                {
                  icon: "⚡",
                  title: "Accelerate Processing",
                  desc: "Reduce average permit turnaround from 14 days to under 7 days through automation, real-time data retrieval, and AI-assisted review.",
                },
                {
                  icon: "🏛️",
                  title: "Improve Citizen Experience",
                  desc: "Provide self-service portals with partial payment options, real-time status tracking, and automated notifications to reduce call volume by 40%.",
                },
                {
                  icon: "🤖",
                  title: "AI-Augmented Workflows",
                  desc: "Embed configurable AI agents directly in staff transaction pages to provide contextual guidance, auto-fill data, and flag compliance issues.",
                },
                {
                  icon: "💰",
                  title: "Revenue Optimization",
                  desc: "Automate renewal invoicing and support flexible payment structures to increase on-time renewal rates by 25% and reduce revenue leakage.",
                },
                {
                  icon: "🗺️",
                  title: "GIS-Native Architecture",
                  desc: "Integrate with ESRI ArcGIS and other GIS providers for real-time property data, reducing manual address lookups by 80%.",
                },
                {
                  icon: "📋",
                  title: "Audit & Transparency",
                  desc: "Consolidate case attachments with full audit trails, ensuring compliance with public records laws and reducing FOIA response time.",
                },
              ].map((obj) => (
                <div
                  key={obj.title}
                  className="rounded-xl p-6 transition-transform duration-200 hover:-translate-y-0.5"
                  style={{
                    background: "white",
                    border: "1px solid var(--stone)",
                  }}
                >
                  <div className="text-2xl mb-3">{obj.icon}</div>
                  <h3 className="font-semibold mb-2">{obj.title}</h3>
                  <p className="text-sm" style={{ color: "var(--muted)" }}>
                    {obj.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <Divider />

          {/* ─── FEATURE REQUIREMENTS ─── */}
          <section id="features">
            <h2
              className="text-3xl mb-4"
              style={{ fontFamily: "var(--font-display)" }}
            >
              <SectionNumber n="03" />
              Feature Requirements
            </h2>
            <p className="mb-10" style={{ color: "var(--muted)" }}>
              The 26A release encompasses five major feature workstreams. Each
              section below details the user stories, acceptance criteria,
              technical considerations, and priority classification.
            </p>

            {/* F1 — GIS Address Retrieval */}
            <article
              id="f1"
              className="mb-14 rounded-2xl overflow-hidden"
              style={{ border: "1px solid var(--stone)", background: "white" }}
            >
              <div className="p-8">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <Badge>P0 — Must Have</Badge>
                  <Badge color="info">Integration</Badge>
                </div>
                <h3
                  className="text-2xl mb-4"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  3.1 — External Address Information &amp; GIS Data Retrieval
                </h3>
                <p className="mb-6">
                  Agencies need real-time, authoritative property data to
                  validate permit applications and enforce zoning regulations.
                  Today, staff manually look up addresses across disconnected
                  GIS platforms, leading to errors and delays. This feature
                  enables direct integration with external GIS sources for
                  instantaneous property data retrieval by address.
                </p>

                <h4
                  className="font-semibold text-sm uppercase tracking-wider mb-3"
                  style={{ color: "var(--accent)" }}
                >
                  User Stories
                </h4>
                <div className="space-y-3 mb-6">
                  {[
                    "As a permit reviewer, I want to search for property information by address so that I can verify parcel data without leaving the application.",
                    "As a system administrator, I want to configure GIS data source connections (e.g., ESRI ArcGIS S3 layers) so that the platform retrieves data from our authoritative source.",
                    "As a citizen applying for a permit, I want my address auto-validated against GIS records so that errors are caught before submission.",
                  ].map((s, i) => (
                    <div
                      key={i}
                      className="flex gap-3 p-4 rounded-lg text-sm"
                      style={{ background: "var(--paper)" }}
                    >
                      <span
                        className="font-mono text-xs mt-0.5"
                        style={{ color: "var(--accent)" }}
                      >
                        US-{String(i + 1).padStart(2, "0")}
                      </span>
                      <span>{s}</span>
                    </div>
                  ))}
                </div>

                <h4
                  className="font-semibold text-sm uppercase tracking-wider mb-3"
                  style={{ color: "var(--accent)" }}
                >
                  Acceptance Criteria
                </h4>
                <div className="space-y-2 mb-6 text-sm">
                  {[
                    "Address search returns matching property records within 2 seconds for single-layer queries.",
                    "Platform supports ESRI ArcGIS REST API and OGC WFS endpoints as configurable GIS data sources.",
                    "Supplementary parcel district data loads asynchronously in the background without blocking the primary search result.",
                    "Invalid or ambiguous addresses return ranked suggestions with confidence scores.",
                    "All GIS queries are logged for audit with timestamp, user, and source layer metadata.",
                  ].map((c, i) => (
                    <div key={i} className="flex gap-3 items-start">
                      <span
                        style={{ color: "var(--success)" }}
                        className="mt-0.5"
                      >
                        ✓
                      </span>
                      <span>{c}</span>
                    </div>
                  ))}
                </div>

                <h4
                  className="font-semibold text-sm uppercase tracking-wider mb-3"
                  style={{ color: "var(--accent)" }}
                >
                  Technical Considerations
                </h4>
                <div
                  className="rounded-lg p-5 text-sm space-y-2"
                  style={{
                    background: "var(--code-bg)",
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.8rem",
                  }}
                >
                  <p>• Protocol: ESRI ArcGIS REST API (Feature Service layer queries) + OGC WFS fallback</p>
                  <p>• Caching: Redis-backed address cache with 24h TTL, LRU eviction at 500K entries</p>
                  <p>• Rate Limiting: Client-side token-bucket at 100 req/min per user session</p>
                  <p>• Background enrichment: Async worker queue (RabbitMQ/SQS) for parcel district data</p>
                  <p>• Geocoding fallback: Google Maps Geocoding API / Mapbox for non-GIS validated addresses</p>
                </div>
              </div>
            </article>

            {/* F2 — AI Agents */}
            <article
              id="f2"
              className="mb-14 rounded-2xl overflow-hidden"
              style={{ border: "1px solid var(--stone)", background: "white" }}
            >
              <div className="p-8">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <Badge>P0 — Must Have</Badge>
                  <Badge color="warning">AI/ML</Badge>
                </div>
                <h3
                  className="text-2xl mb-4"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  3.2 — Embedded AI Agents in Transaction Pages
                </h3>
                <p className="mb-6">
                  Agency staff navigate complex regulatory requirements across
                  hundreds of transaction types. By embedding AI agents directly
                  into transaction pages, staff can receive contextual guidance,
                  auto-complete fields, and flag potential compliance issues —
                  all without leaving their workflow. Agents are published from
                  an AI Agent Studio and rendered via configurable &quot;Assist&quot;
                  buttons on list and detail pages.
                </p>

                <h4
                  className="font-semibold text-sm uppercase tracking-wider mb-3"
                  style={{ color: "var(--accent)" }}
                >
                  User Stories
                </h4>
                <div className="space-y-3 mb-6">
                  {[
                    "As agency staff, I want an AI Assist button on my transaction pages so that I can ask questions and get guidance without leaving the screen.",
                    "As a system admin, I want to configure which AI agent model and prompt context is used per page type so that guidance is relevant to each workflow.",
                    "As an IT director, I want all AI interactions logged with full request/response audit trails for compliance and quality review.",
                    "As a permit reviewer, I want the AI agent to pre-populate common fields based on historical data so that I can process applications faster.",
                  ].map((s, i) => (
                    <div
                      key={i}
                      className="flex gap-3 p-4 rounded-lg text-sm"
                      style={{ background: "var(--paper)" }}
                    >
                      <span
                        className="font-mono text-xs mt-0.5"
                        style={{ color: "var(--accent)" }}
                      >
                        US-{String(i + 4).padStart(2, "0")}
                      </span>
                      <span>{s}</span>
                    </div>
                  ))}
                </div>

                <h4
                  className="font-semibold text-sm uppercase tracking-wider mb-3"
                  style={{ color: "var(--accent)" }}
                >
                  Acceptance Criteria
                </h4>
                <div className="space-y-2 mb-6 text-sm">
                  {[
                    "AI Assist button renders on Address, Parcel, Business, and Contractor list/detail pages.",
                    "Agent responses include contextual awareness of the current transaction record and user role.",
                    "Admins can configure agent model, system prompt, allowed actions, and UI placement via a no-code studio.",
                    "Agent response latency ≤ 3 seconds for 95th percentile queries.",
                    "Agents support dynamic container sections configurable via Visual Builder Studio.",
                    "All AI interactions are persisted with full audit trail (user, timestamp, prompt, response, model version).",
                  ].map((c, i) => (
                    <div key={i} className="flex gap-3 items-start">
                      <span
                        style={{ color: "var(--success)" }}
                        className="mt-0.5"
                      >
                        ✓
                      </span>
                      <span>{c}</span>
                    </div>
                  ))}
                </div>

                <h4
                  className="font-semibold text-sm uppercase tracking-wider mb-3"
                  style={{ color: "var(--accent)" }}
                >
                  Technical Considerations
                </h4>
                <div
                  className="rounded-lg p-5 text-sm space-y-2"
                  style={{
                    background: "var(--code-bg)",
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.8rem",
                  }}
                >
                  <p>• LLM Backend: Claude API (claude-sonnet-4-5) or equivalent; model-agnostic adapter layer</p>
                  <p>• Context injection: Page entity data serialized as structured context (JSON-LD)</p>
                  <p>• Agent Studio: Low-code editor for prompt templates, tool definitions, and guardrails</p>
                  <p>• Rendering: Iframe-isolated agent panel with postMessage API for bidirectional data flow</p>
                  <p>• Security: Row-level security enforcement; agent cannot access data outside user&apos;s permission scope</p>
                  <p>• Fallback: Graceful degradation to static help docs if agent service is unavailable</p>
                </div>
              </div>
            </article>

            {/* F3 — Renewal Invoicing */}
            <article
              id="f3"
              className="mb-14 rounded-2xl overflow-hidden"
              style={{ border: "1px solid var(--stone)", background: "white" }}
            >
              <div className="p-8">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <Badge color="success">P1 — Should Have</Badge>
                  <Badge color="info">Billing</Badge>
                </div>
                <h3
                  className="text-2xl mb-4"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  3.3 — Automated Renewal Invoicing with Estimated Fees
                </h3>
                <p className="mb-6">
                  Business license renewals currently require manual fee
                  calculation, invoice generation, and follow-up. This feature
                  automates the end-to-end renewal cycle: as a license
                  approaches expiration, the system converts estimated renewal
                  costs into payable invoices, processes payment, generates
                  renewal records, and triggers notifications — all without
                  manual intervention.
                </p>

                <h4
                  className="font-semibold text-sm uppercase tracking-wider mb-3"
                  style={{ color: "var(--accent)" }}
                >
                  User Stories
                </h4>
                <div className="space-y-3 mb-6">
                  {[
                    "As a business owner, I want to receive an automated invoice for my license renewal so that I can pay before my license expires.",
                    "As a licensing administrator, I want the system to auto-generate renewal records upon payment so that I don't have to create them manually.",
                    "As a finance officer, I want estimated fees to convert to actuals upon approval so that our GL reconciliation is accurate.",
                  ].map((s, i) => (
                    <div
                      key={i}
                      className="flex gap-3 p-4 rounded-lg text-sm"
                      style={{ background: "var(--paper)" }}
                    >
                      <span
                        className="font-mono text-xs mt-0.5"
                        style={{ color: "var(--accent)" }}
                      >
                        US-{String(i + 8).padStart(2, "0")}
                      </span>
                      <span>{s}</span>
                    </div>
                  ))}
                </div>

                <h4
                  className="font-semibold text-sm uppercase tracking-wider mb-3"
                  style={{ color: "var(--accent)" }}
                >
                  Acceptance Criteria
                </h4>
                <div className="space-y-2 mb-6 text-sm">
                  {[
                    "System generates invoices automatically N days (configurable, default 60) before license expiration.",
                    "Estimated fees pull from the fee schedule associated with the license type and jurisdiction.",
                    "Upon payment, the system creates a renewal record, updates license status, and sends confirmation notification.",
                    "Supports email, SMS, and in-app notification channels (configurable per agency).",
                    "Late renewal surcharges auto-apply based on configurable grace period rules.",
                    "Full audit trail of fee estimation, invoice generation, payment, and renewal lifecycle.",
                  ].map((c, i) => (
                    <div key={i} className="flex gap-3 items-start">
                      <span
                        style={{ color: "var(--success)" }}
                        className="mt-0.5"
                      >
                        ✓
                      </span>
                      <span>{c}</span>
                    </div>
                  ))}
                </div>

                <h4
                  className="font-semibold text-sm uppercase tracking-wider mb-3"
                  style={{ color: "var(--accent)" }}
                >
                  Technical Considerations
                </h4>
                <div
                  className="rounded-lg p-5 text-sm space-y-2"
                  style={{
                    background: "var(--code-bg)",
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.8rem",
                  }}
                >
                  <p>• Scheduler: Cron-based batch job (Kubernetes CronJob) scans expiring licenses nightly</p>
                  <p>• Fee Engine: Rule-based calculation engine with jurisdiction × license-type × fee-tier matrix</p>
                  <p>• Payment Gateway: Stripe / ACI Worldwide integration with PCI-DSS Level 1 compliance</p>
                  <p>• Notification Service: Multi-channel (email/SMS/push) via event-driven architecture (Kafka)</p>
                  <p>• Idempotency: Ensure duplicate invoice prevention with unique hash (license_id + period + fee_schedule_version)</p>
                </div>
              </div>
            </article>

            {/* F4 — Partial Payments */}
            <article
              id="f4"
              className="mb-14 rounded-2xl overflow-hidden"
              style={{ border: "1px solid var(--stone)", background: "white" }}
            >
              <div className="p-8">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <Badge color="success">P1 — Should Have</Badge>
                  <Badge color="info">Billing</Badge>
                </div>
                <h3
                  className="text-2xl mb-4"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  3.4 — Partial Payment for Multiple Fee Items
                </h3>
                <p className="mb-6">
                  Many citizens and businesses struggle to pay large permit or
                  licensing fees in full. This feature allows users to submit
                  payments for less than the total amount due across selected
                  applications or accounts, with real-time accounting of paid
                  and outstanding balances.
                </p>

                <h4
                  className="font-semibold text-sm uppercase tracking-wider mb-3"
                  style={{ color: "var(--accent)" }}
                >
                  User Stories
                </h4>
                <div className="space-y-3 mb-6">
                  {[
                    "As a citizen, I want to make a partial payment on my permit fees so that I can manage my finances while keeping my application active.",
                    "As a cashier, I want to allocate a partial payment across multiple fee line items so that each item reflects the correct balance.",
                    "As a finance officer, I want a real-time ledger of paid vs. outstanding balances per application so that our books are always accurate.",
                  ].map((s, i) => (
                    <div
                      key={i}
                      className="flex gap-3 p-4 rounded-lg text-sm"
                      style={{ background: "var(--paper)" }}
                    >
                      <span
                        className="font-mono text-xs mt-0.5"
                        style={{ color: "var(--accent)" }}
                      >
                        US-{String(i + 11).padStart(2, "0")}
                      </span>
                      <span>{s}</span>
                    </div>
                  ))}
                </div>

                <h4
                  className="font-semibold text-sm uppercase tracking-wider mb-3"
                  style={{ color: "var(--accent)" }}
                >
                  Acceptance Criteria
                </h4>
                <div className="space-y-2 mb-6 text-sm">
                  {[
                    "Users can submit a payment amount less than the total due; the system allocates across fee items per configurable rules (FIFO, proportional, or manual).",
                    "Outstanding balance updates in real-time after each payment transaction.",
                    "Agency can configure minimum payment thresholds per application type.",
                    "Partial payment status is clearly reflected on citizen portal and staff dashboards.",
                    "Receipt generation includes paid amount, remaining balance, and payment allocation breakdown.",
                    "Integration with existing payment gateway supports partial tender without requiring new merchant setup.",
                  ].map((c, i) => (
                    <div key={i} className="flex gap-3 items-start">
                      <span
                        style={{ color: "var(--success)" }}
                        className="mt-0.5"
                      >
                        ✓
                      </span>
                      <span>{c}</span>
                    </div>
                  ))}
                </div>

                <h4
                  className="font-semibold text-sm uppercase tracking-wider mb-3"
                  style={{ color: "var(--accent)" }}
                >
                  Technical Considerations
                </h4>
                <div
                  className="rounded-lg p-5 text-sm space-y-2"
                  style={{
                    background: "var(--code-bg)",
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.8rem",
                  }}
                >
                  <p>• Ledger: Double-entry accounting model; every payment creates debit/credit journal entries</p>
                  <p>• Allocation engine: Configurable strategies (FIFO by due date, proportional, priority-weighted)</p>
                  <p>• Concurrency: Optimistic locking on balance records to prevent race conditions</p>
                  <p>• Refunds: Partial refund support with automatic reallocation of remaining balances</p>
                </div>
              </div>
            </article>

            {/* F5 — Attachment Consolidation */}
            <article
              id="f5"
              className="mb-14 rounded-2xl overflow-hidden"
              style={{ border: "1px solid var(--stone)", background: "white" }}
            >
              <div className="p-8">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <Badge color="warning">P2 — Nice to Have</Badge>
                  <Badge color="muted">Code Enforcement</Badge>
                </div>
                <h3
                  className="text-2xl mb-4"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  3.5 — Consolidation of Code Enforcement Attachments
                </h3>
                <p className="mb-6">
                  Code enforcement officers upload documents across multiple
                  stages of a case lifecycle. Without a unified view, finding
                  critical documents — photos, violation notices, inspection
                  reports — is slow and error-prone. This feature consolidates
                  all case attachments into a structured, tabbed interface with
                  full upload audit trails.
                </p>

                <h4
                  className="font-semibold text-sm uppercase tracking-wider mb-3"
                  style={{ color: "var(--accent)" }}
                >
                  User Stories
                </h4>
                <div className="space-y-3 mb-6">
                  {[
                    "As a code enforcement officer, I want all case attachments organized into Case, Intake, and All tabs so that I can find documents quickly.",
                    "As a supervisor, I want to see who uploaded each attachment and at what stage so that I can audit document integrity.",
                    "As a legal counsel, I want to export all case attachments as a structured ZIP archive for litigation support.",
                  ].map((s, i) => (
                    <div
                      key={i}
                      className="flex gap-3 p-4 rounded-lg text-sm"
                      style={{ background: "var(--paper)" }}
                    >
                      <span
                        className="font-mono text-xs mt-0.5"
                        style={{ color: "var(--accent)" }}
                      >
                        US-{String(i + 14).padStart(2, "0")}
                      </span>
                      <span>{s}</span>
                    </div>
                  ))}
                </div>

                <h4
                  className="font-semibold text-sm uppercase tracking-wider mb-3"
                  style={{ color: "var(--accent)" }}
                >
                  Acceptance Criteria
                </h4>
                <div className="space-y-2 mb-6 text-sm">
                  {[
                    "Attachments display in three tabs: Case (case-level docs), Intake (initial filing docs), and All (unified view).",
                    "Each attachment shows uploader name, upload date, case stage at time of upload, and file type.",
                    "Search and filter within attachment tabs by date range, file type, and uploader.",
                    "Bulk download exports a structured ZIP with folders mirroring the tab structure.",
                    "Virus scanning on upload with quarantine workflow for flagged files.",
                  ].map((c, i) => (
                    <div key={i} className="flex gap-3 items-start">
                      <span
                        style={{ color: "var(--success)" }}
                        className="mt-0.5"
                      >
                        ✓
                      </span>
                      <span>{c}</span>
                    </div>
                  ))}
                </div>

                <h4
                  className="font-semibold text-sm uppercase tracking-wider mb-3"
                  style={{ color: "var(--accent)" }}
                >
                  Technical Considerations
                </h4>
                <div
                  className="rounded-lg p-5 text-sm space-y-2"
                  style={{
                    background: "var(--code-bg)",
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.8rem",
                  }}
                >
                  <p>• Storage: S3-compatible object store with versioning and lifecycle policies</p>
                  <p>• Metadata: PostgreSQL attachment_metadata table with case_stage, uploader, content_type columns</p>
                  <p>• Virus scanning: ClamAV integration via async scanning queue</p>
                  <p>• Export: Server-side ZIP generation with streaming for large case files (&gt;500MB)</p>
                </div>
              </div>
            </article>
          </section>

          <Divider />

          {/* ─── ARCHITECTURE ─── */}
          <section id="architecture">
            <h2
              className="text-3xl mb-6"
              style={{ fontFamily: "var(--font-display)" }}
            >
              <SectionNumber n="04" />
              System Architecture
            </h2>
            <p className="mb-6">
              The platform follows a modular, microservices-based architecture
              deployed on Kubernetes. Each capability maps to an independently
              deployable service, connected through an event-driven backbone.
            </p>

            <div
              className="rounded-2xl p-8 mb-8"
              style={{ background: "white", border: "1px solid var(--stone)" }}
            >
              <div
                className="rounded-xl p-6 font-mono text-sm leading-loose"
                style={{
                  background: "var(--deep)",
                  color: "#c8bfb3",
                  fontSize: "0.75rem",
                  overflow: "auto",
                }}
              >
                <pre>{`┌───────────────────────────────────────────────────────────────────────┐
│                        CITIZEN / STAFF PORTAL                         │
│                    (React SPA · Next.js · CDN Edge)                   │
└──────────────────────────┬────────────────────────────────────────────┘
                           │  REST / GraphQL
                           ▼
┌──────────────────────────────────────────────────────────────────────┐
│                         API GATEWAY (Kong)                            │
│              Auth · Rate Limiting · Request Routing                   │
└──┬──────────┬──────────┬──────────┬──────────┬───────────────────────┘
   │          │          │          │          │
   ▼          ▼          ▼          ▼          ▼
┌──────┐  ┌──────┐  ┌──────┐  ┌──────┐  ┌──────────┐
│ GIS  │  │  AI  │  │Billing│  │ Docs │  │ Permits  │
│ Svc  │  │Agent │  │  Svc  │  │  Svc │  │  Engine  │
│      │  │ Svc  │  │       │  │      │  │          │
└──┬───┘  └──┬───┘  └──┬───┘  └──┬───┘  └────┬─────┘
   │         │         │         │            │
   ▼         ▼         ▼         ▼            ▼
┌──────────────────────────────────────────────────────────────────────┐
│                    EVENT BUS (Apache Kafka)                           │
│          Audit · Notifications · Workflow Orchestration               │
└──────────────────────────────────────────────────────────────────────┘
   │              │                │                    │
   ▼              ▼                ▼                    ▼
┌──────┐    ┌──────────┐    ┌──────────┐        ┌──────────┐
│ ESRI │    │PostgreSQL│    │  Redis   │        │    S3    │
│ GIS  │    │  (OLTP)  │    │ (Cache)  │        │ (Objects)│
└──────┘    └──────────┘    └──────────┘        └──────────┘`}</pre>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              {[
                {
                  title: "Frontend",
                  items: "React 19 + Next.js 15, Tailwind CSS, Zustand state management, deployed to Vercel Edge",
                },
                {
                  title: "Backend Services",
                  items: "Go (GIS, Billing) + Python (AI Agent), gRPC inter-service, REST/GraphQL external API",
                },
                {
                  title: "Infrastructure",
                  items: "Kubernetes (EKS/GKE), Terraform IaC, Kafka event bus, PostgreSQL 16, Redis 7, S3-compatible storage",
                },
              ].map((stack) => (
                <div
                  key={stack.title}
                  className="rounded-xl p-5"
                  style={{
                    background: "white",
                    border: "1px solid var(--stone)",
                  }}
                >
                  <h4 className="font-semibold mb-2 text-sm">{stack.title}</h4>
                  <p className="text-sm" style={{ color: "var(--muted)" }}>
                    {stack.items}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <Divider />

          {/* ─── UX REQUIREMENTS ─── */}
          <section id="ux">
            <h2
              className="text-3xl mb-6"
              style={{ fontFamily: "var(--font-display)" }}
            >
              <SectionNumber n="05" />
              UX &amp; Design Requirements
            </h2>
            <div className="space-y-4">
              {[
                {
                  title: "Responsive Design",
                  desc: "All interfaces must work on desktop (1280px+), tablet (768px), and mobile (375px). Field inspectors use tablets; citizens primarily use mobile.",
                },
                {
                  title: "Accessibility",
                  desc: "WCAG 2.1 AA compliance minimum. All interactive elements keyboard-navigable. Screen reader support for all form flows. Color contrast ≥ 4.5:1.",
                },
                {
                  title: "Offline Capability",
                  desc: "Field inspection app supports offline data entry with automatic sync upon connectivity restoration. Conflict resolution via last-write-wins with manual review queue.",
                },
                {
                  title: "Multilingual Support",
                  desc: "i18n framework with initial support for English and Spanish. Content managed via external translation service integration (Crowdin/Lokalise).",
                },
                {
                  title: "Design System",
                  desc: "Shared component library (Storybook-documented) with agency-configurable theming: brand colors, logos, and typography overrides.",
                },
              ].map((req) => (
                <div
                  key={req.title}
                  className="flex gap-4 p-5 rounded-xl"
                  style={{
                    background: "white",
                    border: "1px solid var(--stone)",
                  }}
                >
                  <div
                    className="w-1 rounded-full flex-shrink-0"
                    style={{ background: "var(--accent)" }}
                  />
                  <div>
                    <h4 className="font-semibold mb-1">{req.title}</h4>
                    <p className="text-sm" style={{ color: "var(--muted)" }}>
                      {req.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <Divider />

          {/* ─── NON-FUNCTIONAL ─── */}
          <section id="nfr">
            <h2
              className="text-3xl mb-6"
              style={{ fontFamily: "var(--font-display)" }}
            >
              <SectionNumber n="06" />
              Non-Functional Requirements
            </h2>

            <div className="overflow-x-auto">
              <table className="w-full text-sm" style={{ borderCollapse: "separate", borderSpacing: 0 }}>
                <thead>
                  <tr>
                    {["Category", "Requirement", "Target"].map((h) => (
                      <th
                        key={h}
                        className="text-left p-4 font-semibold text-xs uppercase tracking-wider"
                        style={{
                          borderBottom: "2px solid var(--ink)",
                          color: "var(--ink)",
                        }}
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Performance", "Page load time (LCP)", "< 2.5s @ P95"],
                    ["Performance", "API response time", "< 500ms @ P95"],
                    ["Performance", "Concurrent users", "10,000+ per agency tenant"],
                    ["Availability", "Uptime SLA", "99.95% (< 4.38 hrs downtime/year)"],
                    ["Availability", "RTO / RPO", "RTO: 1 hour · RPO: 15 minutes"],
                    ["Security", "Authentication", "SAML 2.0 / OIDC SSO + MFA"],
                    ["Security", "Data encryption", "AES-256 at rest · TLS 1.3 in transit"],
                    ["Security", "Compliance", "FedRAMP Moderate · SOC 2 Type II · CJIS"],
                    ["Scalability", "Multi-tenancy", "Isolated schemas per agency, shared infrastructure"],
                    ["Scalability", "Data volume", "100M+ records per tenant, < 100ms query at P95"],
                  ].map((row, i) => (
                    <tr key={i}>
                      {row.map((cell, j) => (
                        <td
                          key={j}
                          className="p-4"
                          style={{
                            borderBottom: "1px solid var(--stone)",
                            fontFamily: j === 2 ? "var(--font-mono)" : undefined,
                            fontSize: j === 2 ? "0.8rem" : undefined,
                            color: j === 0 ? "var(--accent)" : undefined,
                            fontWeight: j === 0 ? 600 : undefined,
                          }}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <Divider />

          {/* ─── MILESTONES ─── */}
          <section id="milestones">
            <h2
              className="text-3xl mb-6"
              style={{ fontFamily: "var(--font-display)" }}
            >
              <SectionNumber n="07" />
              Milestones &amp; Timeline
            </h2>

            <div className="relative">
              <div
                className="absolute left-6 top-0 bottom-0 w-px"
                style={{ background: "var(--stone)" }}
              />
              {[
                {
                  date: "Jan 2026",
                  title: "M1 — Architecture & Design Finalization",
                  desc: "System architecture approved, API contracts finalized, design system foundation complete.",
                  status: "complete",
                },
                {
                  date: "Feb 2026",
                  title: "M2 — GIS Integration & AI Agent MVP",
                  desc: "External GIS address retrieval live in staging. AI Agent Assist button rendering on 4 page types.",
                  status: "active",
                },
                {
                  date: "Mar 2026",
                  title: "M3 — Billing Features Complete",
                  desc: "Renewal invoicing and partial payments feature-complete with payment gateway integration.",
                  status: "upcoming",
                },
                {
                  date: "Apr 2026",
                  title: "M4 — Attachment Consolidation & Integration Testing",
                  desc: "Code enforcement attachments consolidated. Full integration test suite passes. Performance benchmarks met.",
                  status: "upcoming",
                },
                {
                  date: "May 2026",
                  title: "M5 — UAT & Security Audit",
                  desc: "User acceptance testing with 3 pilot agencies. Third-party penetration testing and FedRAMP pre-assessment.",
                  status: "upcoming",
                },
                {
                  date: "Jun 2026",
                  title: "M6 — GA Release",
                  desc: "General availability. Production deployment to all enrolled agencies. Hypercare support period begins.",
                  status: "upcoming",
                },
              ].map((m, i) => (
                <div key={i} className="relative pl-14 pb-10">
                  <div
                    className="absolute left-4 top-1 w-5 h-5 rounded-full border-2 flex items-center justify-center"
                    style={{
                      borderColor:
                        m.status === "complete"
                          ? "var(--success)"
                          : m.status === "active"
                          ? "var(--accent)"
                          : "var(--stone)",
                      background:
                        m.status === "complete"
                          ? "var(--success)"
                          : m.status === "active"
                          ? "var(--accent)"
                          : "var(--paper)",
                    }}
                  >
                    {m.status === "complete" && (
                      <span className="text-white text-xs">✓</span>
                    )}
                    {m.status === "active" && (
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{ background: "white" }}
                      />
                    )}
                  </div>
                  <div
                    className="font-mono text-xs mb-1"
                    style={{ color: "var(--accent)" }}
                  >
                    {m.date}
                  </div>
                  <h4 className="font-semibold mb-1">{m.title}</h4>
                  <p className="text-sm" style={{ color: "var(--muted)" }}>
                    {m.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <Divider />

          {/* ─── RISKS ─── */}
          <section id="risks">
            <h2
              className="text-3xl mb-6"
              style={{ fontFamily: "var(--font-display)" }}
            >
              <SectionNumber n="08" />
              Risks &amp; Mitigations
            </h2>
            <div className="space-y-4">
              {[
                {
                  risk: "GIS provider API instability or rate limiting during peak loads",
                  severity: "High",
                  mitigation:
                    "Implement multi-layer caching (Redis + CDN), fallback geocoding provider, and circuit breaker patterns. Pre-warm cache with bulk address data during off-peak hours.",
                },
                {
                  risk: "AI agent hallucination providing incorrect regulatory guidance",
                  severity: "Critical",
                  mitigation:
                    "RAG-based grounding against jurisdiction-specific regulation corpus. Mandatory confidence scoring with disclaimer on low-confidence responses. Human-in-the-loop review for binding decisions.",
                },
                {
                  risk: "Payment reconciliation errors with partial payment allocation",
                  severity: "High",
                  mitigation:
                    "Double-entry ledger with automated reconciliation checks. Daily batch reconciliation report with anomaly alerting. End-of-day balance verification against payment gateway.",
                },
                {
                  risk: "FedRAMP authorization timeline exceeding schedule",
                  severity: "Medium",
                  mitigation:
                    "Engage 3PAO early (M1). Pre-populate SSP using inherited controls from cloud provider. Parallel-path provisional ATO with pilot agencies.",
                },
                {
                  risk: "Multi-tenant data isolation breach",
                  severity: "Critical",
                  mitigation:
                    "Schema-per-tenant with connection-level isolation. Row-level security policies enforced at database layer. Quarterly third-party penetration testing.",
                },
              ].map((r, i) => (
                <div
                  key={i}
                  className="rounded-xl p-5"
                  style={{
                    background: "white",
                    border: "1px solid var(--stone)",
                  }}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <Badge
                      color={
                        r.severity === "Critical"
                          ? "accent"
                          : r.severity === "High"
                          ? "warning"
                          : "info"
                      }
                    >
                      {r.severity}
                    </Badge>
                    <span className="font-semibold text-sm">{r.risk}</span>
                  </div>
                  <p className="text-sm pl-1" style={{ color: "var(--muted)" }}>
                    <strong style={{ color: "var(--ink)" }}>Mitigation:</strong>{" "}
                    {r.mitigation}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <Divider />

          {/* ─── SUCCESS METRICS ─── */}
          <section id="success">
            <h2
              className="text-3xl mb-6"
              style={{ fontFamily: "var(--font-display)" }}
            >
              <SectionNumber n="09" />
              Success Metrics
            </h2>
            <div className="grid md:grid-cols-2 gap-5">
              {[
                {
                  metric: "Permit Processing Time",
                  baseline: "14 days avg",
                  target: "< 7 days avg",
                  measurement: "Median time from application submission to decision, measured monthly.",
                },
                {
                  metric: "GIS Lookup Automation",
                  baseline: "20% automated",
                  target: "> 80% automated",
                  measurement: "% of address lookups resolved via API without manual GIS search.",
                },
                {
                  metric: "AI Agent Adoption",
                  baseline: "N/A (new feature)",
                  target: "> 60% staff weekly usage",
                  measurement: "Unique staff users interacting with AI Assist per week / total active staff.",
                },
                {
                  metric: "On-Time Renewal Rate",
                  baseline: "65%",
                  target: "> 85%",
                  measurement: "% of business licenses renewed before expiration date.",
                },
                {
                  metric: "Citizen Satisfaction (CSAT)",
                  baseline: "3.2 / 5.0",
                  target: "> 4.2 / 5.0",
                  measurement: "Post-interaction survey score, quarterly aggregate.",
                },
                {
                  metric: "Call Center Volume Reduction",
                  baseline: "100% (baseline)",
                  target: "< 60% (40% reduction)",
                  measurement: "Monthly inbound call volume for permit/license status inquiries.",
                },
              ].map((m) => (
                <div
                  key={m.metric}
                  className="rounded-xl p-5"
                  style={{
                    background: "white",
                    border: "1px solid var(--stone)",
                  }}
                >
                  <h4 className="font-semibold mb-3">{m.metric}</h4>
                  <div className="flex gap-4 mb-3">
                    <div>
                      <div
                        className="text-xs uppercase tracking-wider mb-1"
                        style={{ color: "var(--muted)" }}
                      >
                        Baseline
                      </div>
                      <div
                        className="font-mono text-sm"
                        style={{ color: "var(--muted)" }}
                      >
                        {m.baseline}
                      </div>
                    </div>
                    <div
                      className="text-lg"
                      style={{ color: "var(--stone)" }}
                    >
                      →
                    </div>
                    <div>
                      <div
                        className="text-xs uppercase tracking-wider mb-1"
                        style={{ color: "var(--success)" }}
                      >
                        Target
                      </div>
                      <div
                        className="font-mono text-sm font-semibold"
                        style={{ color: "var(--success)" }}
                      >
                        {m.target}
                      </div>
                    </div>
                  </div>
                  <p
                    className="text-xs"
                    style={{ color: "var(--muted)" }}
                  >
                    {m.measurement}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <Divider />

          {/* ─── APPENDIX ─── */}
          <section id="appendix">
            <h2
              className="text-3xl mb-6"
              style={{ fontFamily: "var(--font-display)" }}
            >
              <SectionNumber n="10" />
              Appendix
            </h2>

            <div className="space-y-6">
              <div
                className="rounded-xl p-6"
                style={{
                  background: "white",
                  border: "1px solid var(--stone)",
                }}
              >
                <h4
                  className="font-semibold mb-3"
                  style={{ color: "var(--accent)" }}
                >
                  A. Glossary
                </h4>
                <div className="grid md:grid-cols-2 gap-x-8 gap-y-2 text-sm">
                  {[
                    ["MPLP", "Municipal Permitting & Licensing Platform"],
                    ["GIS", "Geographic Information System"],
                    ["ESRI", "Environmental Systems Research Institute"],
                    ["OGC WFS", "Open Geospatial Consortium Web Feature Service"],
                    ["RAG", "Retrieval-Augmented Generation"],
                    ["FedRAMP", "Federal Risk and Authorization Management Program"],
                    ["CJIS", "Criminal Justice Information Services"],
                    ["3PAO", "Third Party Assessment Organization"],
                    ["SSP", "System Security Plan"],
                    ["ATO", "Authority to Operate"],
                    ["LCP", "Largest Contentful Paint"],
                    ["RTO/RPO", "Recovery Time Objective / Recovery Point Objective"],
                  ].map(([term, def]) => (
                    <div key={term} className="flex gap-2 py-1">
                      <span
                        className="font-mono font-medium flex-shrink-0"
                        style={{
                          color: "var(--ink)",
                          fontSize: "0.8rem",
                          minWidth: 80,
                        }}
                      >
                        {term}
                      </span>
                      <span style={{ color: "var(--muted)" }}>{def}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div
                className="rounded-xl p-6"
                style={{
                  background: "white",
                  border: "1px solid var(--stone)",
                }}
              >
                <h4
                  className="font-semibold mb-3"
                  style={{ color: "var(--accent)" }}
                >
                  B. External References
                </h4>
                <div className="space-y-2 text-sm">
                  <p>
                    <a
                      href="https://blogs.oracle.com/oracle-government/new-capabilities-in-oracles-permitting-and-licensing-26a"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline"
                      style={{ color: "var(--accent)" }}
                    >
                      Oracle Permitting &amp; Licensing 26A Blog Post
                    </a>{" "}
                    — Source material for feature scope
                  </p>
                  <p>
                    <a
                      href="https://docs.oracle.com/en/cloud/saas/readiness/public-sector/26a/pscd26a/index.html"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline"
                      style={{ color: "var(--accent)" }}
                    >
                      What&apos;s New in Permitting &amp; Licensing 26A
                    </a>{" "}
                    — Comprehensive feature listing
                  </p>
                </div>
              </div>

              <div
                className="rounded-xl p-6"
                style={{
                  background: "white",
                  border: "1px solid var(--stone)",
                }}
              >
                <h4
                  className="font-semibold mb-3"
                  style={{ color: "var(--accent)" }}
                >
                  C. Revision History
                </h4>
                <div className="text-sm space-y-2">
                  <div className="flex gap-4">
                    <span
                      className="font-mono flex-shrink-0"
                      style={{ fontSize: "0.8rem" }}
                    >
                      v1.0 — Feb 10, 2026
                    </span>
                    <span style={{ color: "var(--muted)" }}>
                      Initial draft. All five feature requirements defined.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* FOOTER */}
          <div
            className="mt-20 pt-8 pb-12 text-center text-xs"
            style={{
              borderTop: "1px solid var(--stone)",
              color: "var(--muted)",
            }}
          >
            <p>
              Municipal Permitting &amp; Licensing Platform — PRD v1.0
            </p>
            <p className="mt-1">
              Confidential · For Internal Review Only · © 2026
            </p>
          </div>
        </div>
      </main>

      {/* ─── OVERLAY FOR MOBILE NAV ─── */}
      {navOpen && (
        <div
          className="fixed inset-0 z-30 lg:hidden"
          style={{ background: "rgba(0,0,0,0.3)" }}
          onClick={() => setNavOpen(false)}
        />
      )}
    </div>
  );
}
