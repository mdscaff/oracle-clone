import Link from "next/link";
import { renewalInvoices } from "@/lib/mock-data";

const statusColors: Record<string, string> = {
  pending: "var(--warning)",
  partial: "var(--info)",
  paid: "var(--success)",
  overdue: "var(--accent)",
};

export default function RenewalsPage() {
  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <Link href="/licenses" className="text-sm mb-2 block" style={{ color: "var(--muted)" }}>← Business Licensing</Link>
          <h1 className="text-2xl font-semibold" style={{ fontFamily: "var(--font-display)", color: "var(--ink)" }}>
            Renewal Invoices
          </h1>
        </div>
      </div>

      <div className="rounded-xl border overflow-hidden" style={{ background: "white", borderColor: "var(--stone)" }}>
        <table className="w-full text-sm">
          <thead>
            <tr style={{ background: "var(--paper)" }}>
              <th className="text-left p-4 font-semibold" style={{ color: "var(--ink)" }}>Invoice</th>
              <th className="text-left p-4 font-semibold" style={{ color: "var(--ink)" }}>Business</th>
              <th className="text-right p-4 font-semibold" style={{ color: "var(--ink)" }}>Total due</th>
              <th className="text-right p-4 font-semibold" style={{ color: "var(--ink)" }}>Paid</th>
              <th className="text-left p-4 font-semibold" style={{ color: "var(--ink)" }}>Due date</th>
              <th className="text-left p-4 font-semibold" style={{ color: "var(--ink)" }}>Status</th>
              <th className="p-4" />
            </tr>
          </thead>
          <tbody>
            {renewalInvoices.map((inv) => (
              <tr key={inv.id} className="border-t" style={{ borderColor: "var(--stone)" }}>
                <td className="p-4 font-medium" style={{ color: "var(--ink)" }}>{inv.id}</td>
                <td className="p-4" style={{ color: "var(--ink)" }}>{inv.businessName}</td>
                <td className="p-4 text-right font-mono" style={{ color: "var(--ink)" }}>${inv.totalDue.toLocaleString()}</td>
                <td className="p-4 text-right font-mono" style={{ color: "var(--success)" }}>${inv.amountPaid.toLocaleString()}</td>
                <td className="p-4" style={{ color: "var(--muted)" }}>{inv.dueDate}</td>
                <td className="p-4">
                  <span
                    className="inline-block px-2.5 py-1 rounded-full text-xs font-medium capitalize"
                    style={{ background: `${statusColors[inv.status]}22`, color: statusColors[inv.status] }}
                  >
                    {inv.status}
                  </span>
                </td>
                <td className="p-4">
                  {(inv.status === "pending" || inv.status === "partial") && (
                    <Link
                      href={`/licenses/renewals/${inv.id}`}
                      className="text-sm font-medium"
                      style={{ color: "var(--accent)" }}
                    >
                      Pay →
                    </Link>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
