import Link from "next/link";
import { permits } from "@/lib/mock-data";

const statusColors: Record<string, string> = {
  draft: "var(--muted)",
  submitted: "var(--info)",
  in_review: "var(--warning)",
  approved: "var(--success)",
  denied: "var(--accent)",
  issued: "var(--success)",
};

export default function PermitsPage() {
  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold" style={{ fontFamily: "var(--font-display)", color: "var(--ink)" }}>
          Permits
        </h1>
      </div>

      <div className="rounded-xl border overflow-hidden" style={{ background: "white", borderColor: "var(--stone)" }}>
        <table className="w-full text-sm">
          <thead>
            <tr style={{ background: "var(--paper)" }}>
              <th className="text-left p-4 font-semibold" style={{ color: "var(--ink)" }}>Application #</th>
              <th className="text-left p-4 font-semibold" style={{ color: "var(--ink)" }}>Type</th>
              <th className="text-left p-4 font-semibold" style={{ color: "var(--ink)" }}>Address</th>
              <th className="text-left p-4 font-semibold" style={{ color: "var(--ink)" }}>Applicant</th>
              <th className="text-left p-4 font-semibold" style={{ color: "var(--ink)" }}>Status</th>
              <th className="text-left p-4 font-semibold" style={{ color: "var(--ink)" }}>Submitted</th>
              <th className="p-4" />
            </tr>
          </thead>
          <tbody>
            {permits.map((p) => (
              <tr key={p.id} className="border-t" style={{ borderColor: "var(--stone)" }}>
                <td className="p-4 font-medium" style={{ color: "var(--ink)" }}>{p.applicationNumber}</td>
                <td className="p-4" style={{ color: "var(--muted)" }}>{p.type}</td>
                <td className="p-4" style={{ color: "var(--ink)" }}>{p.address}</td>
                <td className="p-4" style={{ color: "var(--muted)" }}>{p.applicantName}</td>
                <td className="p-4">
                  <span
                    className="inline-block px-2.5 py-1 rounded-full text-xs font-medium capitalize"
                    style={{ background: `${statusColors[p.status]}22`, color: statusColors[p.status] }}
                  >
                    {p.status.replace("_", " ")}
                  </span>
                </td>
                <td className="p-4" style={{ color: "var(--muted)" }}>{p.submittedAt}</td>
                <td className="p-4">
                  <Link
                    href={`/permits/${p.id}`}
                    className="text-sm font-medium"
                    style={{ color: "var(--accent)" }}
                  >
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
