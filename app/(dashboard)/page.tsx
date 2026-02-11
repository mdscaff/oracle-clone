import Link from "next/link";
import { permits, licenses, renewalInvoices, codeEnforcementCases } from "@/lib/mock-data";

const statCards = [
  { label: "Permits in review", value: permits.filter((p) => p.status === "in_review").length, href: "/permits", color: "var(--accent)" },
  { label: "Active licenses", value: licenses.filter((l) => l.status === "active").length, href: "/licenses", color: "var(--success)" },
  { label: "Pending renewals", value: renewalInvoices.filter((i) => i.status === "pending" || i.status === "partial").length, href: "/licenses/renewals", color: "var(--warning)" },
  { label: "Open cases", value: codeEnforcementCases.filter((c) => c.status !== "closed").length, href: "/code-enforcement", color: "var(--info)" },
];

export default function DashboardPage() {
  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold mb-1" style={{ fontFamily: "var(--font-display)", color: "var(--ink)" }}>
          Dashboard
        </h1>
        <p className="text-sm" style={{ color: "var(--muted)" }}>
          Municipal Permitting & Licensing Platform — 26A
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {statCards.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className="rounded-xl p-5 border transition-all hover:shadow-md hover:-translate-y-0.5"
            style={{ background: "white", borderColor: "var(--stone)" }}
          >
            <div className="text-3xl font-semibold mb-1" style={{ color: card.color }}>
              {card.value}
            </div>
            <div className="text-sm" style={{ color: "var(--muted)" }}>
              {card.label}
            </div>
          </Link>
        ))}
      </div>

      <section className="rounded-xl border overflow-hidden" style={{ background: "white", borderColor: "var(--stone)" }}>
        <div className="px-6 py-4 border-b" style={{ borderColor: "var(--stone)" }}>
          <h2 className="font-semibold" style={{ color: "var(--ink)" }}>Recent activity</h2>
        </div>
        <ul className="divide-y" style={{ divideColor: "var(--stone)" }}>
          {[
            { text: "Permit PER-2026-00142 moved to In Review", time: "Today, 10:32", href: "/permits/1" },
            { text: "Renewal invoice INV-001 sent to Oak Street Café", time: "Today, 09:15", href: "/licenses/renewals" },
            { text: "Code enforcement case CE-2026-0881 — inspection scheduled", time: "Yesterday", href: "/code-enforcement/C1" },
          ].map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="flex items-center justify-between px-6 py-4 hover:bg-[var(--paper)] transition-colors">
                <span className="text-sm" style={{ color: "var(--ink)" }}>{item.text}</span>
                <span className="text-xs" style={{ color: "var(--muted)" }}>{item.time}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
