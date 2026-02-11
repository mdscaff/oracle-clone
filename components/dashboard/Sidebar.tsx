"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navItems = [
  { href: "/", label: "Dashboard", icon: "▣" },
  { href: "/permits", label: "Permits", icon: "◇" },
  { href: "/licenses", label: "Business Licensing", icon: "▤" },
  { href: "/licenses/renewals", label: "Renewal Invoices", icon: "◈" },
  { href: "/code-enforcement", label: "Code Enforcement", icon: "⬡" },
  { href: "/planning", label: "Planning & Zoning", icon: "▦" },
];

export function Sidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setMobileOpen(true)}
        className="fixed top-4 left-4 z-50 lg:hidden w-10 h-10 rounded-lg flex items-center justify-center"
        style={{ background: "var(--accent)", color: "white" }}
        aria-label="Open menu"
      >
        ☰
      </button>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 lg:hidden"
          style={{ background: "rgba(0,0,0,0.3)" }}
          onClick={() => setMobileOpen(false)}
          aria-hidden
        />
      )}
      <aside
        className={`fixed top-0 left-0 h-full z-40 flex flex-col w-64 border-r transition-transform duration-200 lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        style={{ background: "var(--paper)", borderColor: "var(--stone)" }}
      >
      <div className="p-6 border-b" style={{ borderColor: "var(--stone)" }}>
        <Link href="/" className="block">
          <div className="text-xs font-semibold tracking-widest uppercase" style={{ color: "var(--accent)" }}>
            MPLP
          </div>
          <div className="text-sm mt-0.5" style={{ fontFamily: "var(--font-display)", color: "var(--ink)" }}>
            Permitting & Licensing
          </div>
        </Link>
      </div>
      <nav className="flex-1 p-4 space-y-0.5 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors"
              style={{
                background: isActive ? "var(--accent-light)" : "transparent",
                color: isActive ? "var(--accent)" : "var(--muted)",
              }}
            >
              <span className="text-base opacity-80">{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t flex items-center justify-between" style={{ borderColor: "var(--stone)" }}>
        <Link href="/prd" onClick={() => setMobileOpen(false)} className="flex items-center gap-3 px-4 py-2 rounded-lg text-sm" style={{ color: "var(--muted)" }}>
          <span>📄</span> View PRD
        </Link>
        <button type="button" onClick={() => setMobileOpen(false)} className="lg:hidden text-sm font-medium" style={{ color: "var(--accent)" }}>Close</button>
      </div>
    </aside>
    </>
  );
}
