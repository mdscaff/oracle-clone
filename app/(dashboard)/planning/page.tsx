import Link from "next/link";
import { zoningRequests } from "@/lib/mock-data";

export default function PlanningPage() {
  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold" style={{ fontFamily: "var(--font-display)", color: "var(--ink)" }}>
          Planning & Zoning
        </h1>
        <p className="text-sm mt-1" style={{ color: "var(--muted)" }}>
          Zoning requests and variance applications
        </p>
      </div>

      <div className="rounded-xl border overflow-hidden" style={{ background: "white", borderColor: "var(--stone)" }}>
        <table className="w-full text-sm">
          <thead>
            <tr style={{ background: "var(--paper)" }}>
              <th className="text-left p-4 font-semibold" style={{ color: "var(--ink)" }}>Request #</th>
              <th className="text-left p-4 font-semibold" style={{ color: "var(--ink)" }}>Address</th>
              <th className="text-left p-4 font-semibold" style={{ color: "var(--ink)" }}>Type</th>
              <th className="text-left p-4 font-semibold" style={{ color: "var(--ink)" }}>Status</th>
              <th className="text-left p-4 font-semibold" style={{ color: "var(--ink)" }}>Submitted</th>
            </tr>
          </thead>
          <tbody>
            {zoningRequests.map((z) => (
              <tr key={z.id} className="border-t" style={{ borderColor: "var(--stone)" }}>
                <td className="p-4 font-medium" style={{ color: "var(--ink)" }}>{z.requestNumber}</td>
                <td className="p-4" style={{ color: "var(--ink)" }}>{z.address}</td>
                <td className="p-4" style={{ color: "var(--muted)" }}>{z.type}</td>
                <td className="p-4" style={{ color: "var(--ink)" }}>{z.status}</td>
                <td className="p-4" style={{ color: "var(--muted)" }}>{z.submittedAt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
