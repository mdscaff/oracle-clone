import Link from "next/link";
import { licenses } from "@/lib/mock-data";

const statusColors: Record<string, string> = {
  active: "var(--success)",
  expired: "var(--accent)",
  pending_renewal: "var(--warning)",
  suspended: "var(--muted)",
};

export default function LicensesPage() {
  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold" style={{ fontFamily: "var(--font-display)", color: "var(--ink)" }}>
          Business Licensing
        </h1>
        <Link href="/licenses/renewals" className="text-sm font-medium" style={{ color: "var(--accent)" }}>
          Renewal Invoices →
        </Link>
      </div>

      <div className="rounded-xl border overflow-hidden" style={{ background: "white", borderColor: "var(--stone)" }}>
        <table className="w-full text-sm">
          <thead>
            <tr style={{ background: "var(--paper)" }}>
              <th className="text-left p-4 font-semibold" style={{ color: "var(--ink)" }}>License #</th>
              <th className="text-left p-4 font-semibold" style={{ color: "var(--ink)" }}>Business</th>
              <th className="text-left p-4 font-semibold" style={{ color: "var(--ink)" }}>Owner</th>
              <th className="text-left p-4 font-semibold" style={{ color: "var(--ink)" }}>Type</th>
              <th className="text-left p-4 font-semibold" style={{ color: "var(--ink)" }}>Status</th>
              <th className="text-left p-4 font-semibold" style={{ color: "var(--ink)" }}>Expires</th>
            </tr>
          </thead>
          <tbody>
            {licenses.map((l) => (
              <tr key={l.id} className="border-t" style={{ borderColor: "var(--stone)" }}>
                <td className="p-4 font-medium" style={{ color: "var(--ink)" }}>{l.licenseNumber}</td>
                <td className="p-4" style={{ color: "var(--ink)" }}>{l.businessName}</td>
                <td className="p-4" style={{ color: "var(--muted)" }}>{l.ownerName}</td>
                <td className="p-4" style={{ color: "var(--muted)" }}>{l.type}</td>
                <td className="p-4">
                  <span
                    className="inline-block px-2.5 py-1 rounded-full text-xs font-medium capitalize"
                    style={{ background: `${statusColors[l.status]}22`, color: statusColors[l.status] }}
                  >
                    {l.status.replace("_", " ")}
                  </span>
                </td>
                <td className="p-4" style={{ color: "var(--muted)" }}>{l.expiresAt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
