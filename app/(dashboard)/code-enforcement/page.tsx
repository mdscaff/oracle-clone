import Link from "next/link";
import { codeEnforcementCases } from "@/lib/mock-data";

const statusColors: Record<string, string> = {
  open: "var(--warning)",
  inspection: "var(--info)",
  compliance: "var(--accent)",
  closed: "var(--success)",
};

export default function CodeEnforcementPage() {
  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold" style={{ fontFamily: "var(--font-display)", color: "var(--ink)" }}>
          Code Enforcement
        </h1>
        <p className="text-sm mt-1" style={{ color: "var(--muted)" }}>
          Cases and attachments with full audit trail
        </p>
      </div>

      <div className="rounded-xl border overflow-hidden" style={{ background: "white", borderColor: "var(--stone)" }}>
        <table className="w-full text-sm">
          <thead>
            <tr style={{ background: "var(--paper)" }}>
              <th className="text-left p-4 font-semibold" style={{ color: "var(--ink)" }}>Case #</th>
              <th className="text-left p-4 font-semibold" style={{ color: "var(--ink)" }}>Address</th>
              <th className="text-left p-4 font-semibold" style={{ color: "var(--ink)" }}>Type</th>
              <th className="text-left p-4 font-semibold" style={{ color: "var(--ink)" }}>Status</th>
              <th className="text-left p-4 font-semibold" style={{ color: "var(--ink)" }}>Assigned</th>
              <th className="text-left p-4 font-semibold" style={{ color: "var(--ink)" }}>Attachments</th>
              <th className="p-4" />
            </tr>
          </thead>
          <tbody>
            {codeEnforcementCases.map((c) => (
              <tr key={c.id} className="border-t" style={{ borderColor: "var(--stone)" }}>
                <td className="p-4 font-medium" style={{ color: "var(--ink)" }}>{c.caseNumber}</td>
                <td className="p-4" style={{ color: "var(--ink)" }}>{c.address}</td>
                <td className="p-4" style={{ color: "var(--muted)" }}>{c.type}</td>
                <td className="p-4">
                  <span
                    className="inline-block px-2.5 py-1 rounded-full text-xs font-medium capitalize"
                    style={{ background: `${statusColors[c.status]}22`, color: statusColors[c.status] }}
                  >
                    {c.status}
                  </span>
                </td>
                <td className="p-4" style={{ color: "var(--muted)" }}>{c.assignedTo}</td>
                <td className="p-4 font-mono text-xs" style={{ color: "var(--muted)" }}>{c.attachmentCount} files</td>
                <td className="p-4">
                  <Link href={`/code-enforcement/${c.id}`} className="text-sm font-medium" style={{ color: "var(--accent)" }}>
                    View →
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
