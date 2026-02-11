"use client";

import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import { permits } from "@/lib/mock-data";
import { AddressSearch } from "@/components/permits/AddressSearch";
import { AIAssistPanel } from "@/components/ai/AIAssistPanel";
import type { PropertyRecord } from "@/lib/mock-data";

export default function PermitDetailPage() {
  const params = useParams();
  const router = useRouter();
  const permit = permits.find((p) => p.id === params.id);
  const [address, setAddress] = useState(permit?.address ?? "");
  const [property, setProperty] = useState<PropertyRecord | null>(null);
  const [aiOpen, setAIOpen] = useState(false);

  if (!permit) {
    return (
      <div className="max-w-2xl mx-auto text-center py-12">
        <p className="text-lg" style={{ color: "var(--muted)" }}>Permit not found.</p>
        <Link href="/permits" className="text-sm font-medium mt-4 inline-block" style={{ color: "var(--accent)" }}>
          ← Back to Permits
        </Link>
      </div>
    );
  }

  const handleAddressChange = (newAddress: string, record?: PropertyRecord) => {
    setAddress(newAddress);
    setProperty(record ?? null);
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-6 flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-4">
          <Link href="/permits" className="text-sm" style={{ color: "var(--muted)" }}>← Permits</Link>
          <h1 className="text-2xl font-semibold" style={{ fontFamily: "var(--font-display)", color: "var(--ink)" }}>
            {permit.applicationNumber}
          </h1>
        </div>
        <button
          type="button"
          onClick={() => setAIOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-white"
          style={{ background: "var(--accent)" }}
        >
          🤖 AI Assist
        </button>
      </div>

      <div className="space-y-6">
        <section className="rounded-xl border p-6" style={{ background: "white", borderColor: "var(--stone)" }}>
          <h2 className="text-sm font-semibold uppercase tracking-wider mb-4" style={{ color: "var(--accent)" }}>
            Property &amp; GIS
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: "var(--ink)" }}>Address (GIS-validated)</label>
              <AddressSearch value={address} onChange={handleAddressChange} />
            </div>
            {property && (
              <div className="rounded-lg p-4 text-sm" style={{ background: "var(--accent-light)" }}>
                <div className="grid grid-cols-2 gap-2">
                  <span style={{ color: "var(--muted)" }}>Parcel ID</span>
                  <span className="font-mono" style={{ color: "var(--ink)" }}>{property.parcelId}</span>
                  <span style={{ color: "var(--muted)" }}>Zoning</span>
                  <span style={{ color: "var(--ink)" }}>{property.zoning}</span>
                  <span style={{ color: "var(--muted)" }}>District</span>
                  <span style={{ color: "var(--ink)" }}>{property.district}</span>
                  <span style={{ color: "var(--muted)" }}>Lot size</span>
                  <span style={{ color: "var(--ink)" }}>{property.lotSize}</span>
                </div>
              </div>
            )}
          </div>
        </section>

        <section className="rounded-xl border p-6" style={{ background: "white", borderColor: "var(--stone)" }}>
          <h2 className="text-sm font-semibold uppercase tracking-wider mb-4" style={{ color: "var(--accent)" }}>
            Application details
          </h2>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div>
              <dt className="font-medium mb-1" style={{ color: "var(--muted)" }}>Type</dt>
              <dd style={{ color: "var(--ink)" }}>{permit.type}</dd>
            </div>
            <div>
              <dt className="font-medium mb-1" style={{ color: "var(--muted)" }}>Applicant</dt>
              <dd style={{ color: "var(--ink)" }}>{permit.applicantName}</dd>
            </div>
            <div>
              <dt className="font-medium mb-1" style={{ color: "var(--muted)" }}>Status</dt>
              <dd>
                <span className="capitalize" style={{ color: "var(--ink)" }}>{permit.status.replace("_", " ")}</span>
              </dd>
            </div>
            <div>
              <dt className="font-medium mb-1" style={{ color: "var(--muted)" }}>Submitted</dt>
              <dd style={{ color: "var(--ink)" }}>{permit.submittedAt}</dd>
            </div>
            <div>
              <dt className="font-medium mb-1" style={{ color: "var(--muted)" }}>Est. turnaround</dt>
              <dd style={{ color: "var(--ink)" }}>{permit.estimatedDays} days</dd>
            </div>
          </dl>
        </section>
      </div>

      <AIAssistPanel open={aiOpen} onClose={() => setAIOpen(false)} context="default" />
    </div>
  );
}
