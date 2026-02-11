"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import { renewalInvoices } from "@/lib/mock-data";

export default function PayInvoicePage() {
  const params = useParams();
  const invoice = renewalInvoices.find((i) => i.id === params.id);
  const [paymentAmount, setPaymentAmount] = useState<string>("");
  const [submitted, setSubmitted] = useState(false);

  if (!invoice) {
    return (
      <div className="max-w-2xl mx-auto text-center py-12">
        <p className="text-lg" style={{ color: "var(--muted)" }}>Invoice not found.</p>
        <Link href="/licenses/renewals" className="text-sm font-medium mt-4 inline-block" style={{ color: "var(--accent)" }}>
          ← Renewal Invoices
        </Link>
      </div>
    );
  }

  const totalDue = invoice.totalDue;
  const amountPaid = invoice.amountPaid;
  const remaining = totalDue - amountPaid;
  const payValue = paymentAmount === "" ? 0 : Math.max(0, Math.min(remaining, Number(paymentAmount) || 0));
  const isPartial = payValue > 0 && payValue < remaining;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (payValue <= 0) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="max-w-lg mx-auto text-center py-12">
        <div className="rounded-xl border p-8" style={{ background: "var(--accent-light)", borderColor: "var(--accent)" }}>
          <p className="text-lg font-medium mb-2" style={{ color: "var(--accent)" }}>Payment received</p>
          <p className="text-sm mb-4" style={{ color: "var(--muted)" }}>
            ${payValue.toLocaleString()} applied to {invoice.id}. {isPartial ? `Remaining balance: $${(remaining - payValue).toLocaleString()}.` : "Invoice paid in full."}
          </p>
          <Link href="/licenses/renewals" className="text-sm font-medium" style={{ color: "var(--accent)" }}>
            ← Back to Renewal Invoices
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <Link href="/licenses/renewals" className="text-sm mb-2 block" style={{ color: "var(--muted)" }}>← Renewal Invoices</Link>
        <h1 className="text-2xl font-semibold" style={{ fontFamily: "var(--font-display)", color: "var(--ink)" }}>
          Pay invoice — {invoice.id}
        </h1>
      </div>

      <div className="rounded-xl border p-6 mb-6" style={{ background: "white", borderColor: "var(--stone)" }}>
        <h2 className="text-sm font-semibold uppercase tracking-wider mb-4" style={{ color: "var(--accent)" }}>
          Invoice summary
        </h2>
        <p className="text-sm mb-4" style={{ color: "var(--ink)" }}>{invoice.businessName} · {invoice.licenseNumber}</p>
        <ul className="space-y-2 mb-4">
          {invoice.lineItems.map((item, i) => (
            <li key={i} className="flex justify-between text-sm">
              <span style={{ color: "var(--muted)" }}>{item.description}</span>
              <span className="font-mono" style={{ color: "var(--ink)" }}>
                ${item.amount.toLocaleString()}
                {item.paid > 0 && <span className="text-green-600 ml-1">(paid ${item.paid})</span>}
              </span>
            </li>
          ))}
        </ul>
        <div className="flex justify-between pt-3 border-t font-semibold" style={{ borderColor: "var(--stone)" }}>
          <span style={{ color: "var(--ink)" }}>Amount due</span>
          <span className="font-mono" style={{ color: "var(--ink)" }}>${remaining.toLocaleString()}</span>
        </div>
      </div>

      <div className="rounded-xl border p-6" style={{ background: "white", borderColor: "var(--stone)" }}>
        <h2 className="text-sm font-semibold uppercase tracking-wider mb-4" style={{ color: "var(--accent)" }}>
          Partial or full payment
        </h2>
        <p className="text-sm mb-4" style={{ color: "var(--muted)" }}>
          Enter the amount you want to pay now. You can pay less than the total; the remaining balance will stay on the account.
        </p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: "var(--ink)" }}>Payment amount ($)</label>
            <input
              type="number"
              min="0"
              max={remaining}
              step="0.01"
              value={paymentAmount}
              onChange={(e) => setPaymentAmount(e.target.value)}
              placeholder={String(remaining)}
              className="w-full px-4 py-2.5 rounded-lg border text-sm font-mono focus:outline-none focus:ring-2"
              style={{ borderColor: "var(--stone)", background: "var(--paper)" }}
            />
            <p className="text-xs mt-1" style={{ color: "var(--muted)" }}>
              Max: ${remaining.toLocaleString()}. Pay full amount or any partial amount.
            </p>
          </div>
          {payValue > 0 && (
            <p className="text-sm" style={{ color: isPartial ? "var(--warning)" : "var(--success)" }}>
              {isPartial
                ? `You will pay $${payValue.toLocaleString()}; $${(remaining - payValue).toLocaleString()} will remain due.`
                : "Full payment — invoice will be marked paid."}
            </p>
          )}
          <button
            type="submit"
            disabled={payValue <= 0}
            className="px-6 py-2.5 rounded-lg text-sm font-medium text-white disabled:opacity-50"
            style={{ background: "var(--accent)" }}
          >
            Submit payment
          </button>
        </form>
      </div>
    </div>
  );
}
