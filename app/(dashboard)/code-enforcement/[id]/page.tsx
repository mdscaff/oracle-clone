"use client";

import { useParams } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import { codeEnforcementCases, caseAttachments } from "@/lib/mock-data";
import type { Attachment } from "@/lib/mock-data";

const tabs = [
  { id: "case" as const, label: "Case" },
  { id: "intake" as const, label: "Intake" },
  { id: "all" as const, label: "All" },
];

function AttachmentsList({ list }: { list: Attachment[] }) {
  if (list.length === 0) {
    return (
      <p className="text-sm py-8 text-center" style={{ color: "var(--muted)" }}>No attachments in this category.</p>
    );
  }
  return (
    <ul className="divide-y" style={{ divideColor: "var(--stone)" }}>
      {list.map((a) => (
        <li key={a.id} className="flex items-center justify-between px-4 py-3 hover:bg-[var(--paper)]">
          <div className="flex items-center gap-3">
            <span className="text-lg">
              {a.type.startsWith("image") ? "🖼️" : a.type.includes("pdf") ? "📄" : "📎"}
            </span>
            <div>
              <div className="text-sm font-medium" style={{ color: "var(--ink)" }}>{a.name}</div>
              <div className="text-xs" style={{ color: "var(--muted)" }}>
                {a.uploadedBy} · {new Date(a.uploadedAt).toLocaleDateString()} · {a.size}
              </div>
            </div>
          </div>
          <button
            type="button"
            className="text-xs font-medium px-3 py-1.5 rounded-lg"
            style={{ background: "var(--accent-light)", color: "var(--accent)" }}
          >
            Download
          </button>
        </li>
      ))}
    </ul>
  );
}

export default function CodeEnforcementCasePage() {
  const params = useParams();
  const [activeTab, setActiveTab] = useState<"case" | "intake" | "all">("all");
  const caseId = String(params.id);
  const caseData = codeEnforcementCases.find((c) => c.id === caseId);
  const attachments = caseAttachments[caseId] ?? [];

  const caseAtts = attachments.filter((a) => a.category === "case");
  const intakeAtts = attachments.filter((a) => a.category === "intake");

  if (!caseData) {
    return (
      <div className="max-w-2xl mx-auto text-center py-12">
        <p className="text-lg" style={{ color: "var(--muted)" }}>Case not found.</p>
        <Link href="/code-enforcement" className="text-sm font-medium mt-4 inline-block" style={{ color: "var(--accent)" }}>
          ← Code Enforcement
        </Link>
      </div>
    );
  }

  const listToShow =
    activeTab === "case" ? caseAtts : activeTab === "intake" ? intakeAtts : attachments;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <Link href="/code-enforcement" className="text-sm mb-2 block" style={{ color: "var(--muted)" }}>← Code Enforcement</Link>
        <h1 className="text-2xl font-semibold" style={{ fontFamily: "var(--font-display)", color: "var(--ink)" }}>
          {caseData.caseNumber}
        </h1>
        <p className="text-sm mt-1" style={{ color: "var(--muted)" }}>{caseData.address} · {caseData.type}</p>
      </div>

      <div className="rounded-xl border overflow-hidden mb-6" style={{ background: "white", borderColor: "var(--stone)" }}>
        <h2 className="text-sm font-semibold uppercase tracking-wider px-6 py-4 border-b" style={{ borderColor: "var(--stone)", color: "var(--accent)" }}>
          Case details
        </h2>
        <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 px-6 py-4 text-sm">
          <div>
            <dt className="font-medium mb-1" style={{ color: "var(--muted)" }}>Status</dt>
            <dd className="capitalize" style={{ color: "var(--ink)" }}>{caseData.status}</dd>
          </div>
          <div>
            <dt className="font-medium mb-1" style={{ color: "var(--muted)" }}>Opened</dt>
            <dd style={{ color: "var(--ink)" }}>{caseData.openedAt}</dd>
          </div>
          <div>
            <dt className="font-medium mb-1" style={{ color: "var(--muted)" }}>Assigned to</dt>
            <dd style={{ color: "var(--ink)" }}>{caseData.assignedTo}</dd>
          </div>
        </dl>
      </div>

      <div className="rounded-xl border overflow-hidden" style={{ background: "white", borderColor: "var(--stone)" }}>
        <h2 className="text-sm font-semibold uppercase tracking-wider px-6 py-4 border-b" style={{ borderColor: "var(--stone)", color: "var(--accent)" }}>
          Attachments — Case, Intake, All
        </h2>
        <div className="flex border-b" style={{ borderColor: "var(--stone)" }}>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className="px-6 py-3 text-sm font-medium transition-colors"
              style={{
                borderBottom: activeTab === tab.id ? "2px solid var(--accent)" : "2px solid transparent",
                color: activeTab === tab.id ? "var(--accent)" : "var(--muted)",
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <AttachmentsList list={listToShow} />
        <div className="px-6 py-4 border-t flex justify-between items-center" style={{ borderColor: "var(--stone)" }}>
          <p className="text-xs" style={{ color: "var(--muted)" }}>
            Full audit trail: uploader, date, case stage. Virus scanning on upload.
          </p>
          <button
            type="button"
            className="text-sm font-medium px-4 py-2 rounded-lg"
            style={{ background: "var(--accent-light)", color: "var(--accent)" }}
          >
            Export as ZIP
          </button>
        </div>
      </div>
    </div>
  );
}
