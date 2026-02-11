"use client";

export function Header({ title }: { title?: string }) {
  return (
    <header
      className="sticky top-0 z-30 flex items-center justify-between h-14 px-6 border-b"
      style={{ background: "var(--paper)", borderColor: "var(--stone)" }}
    >
      <h1 className="text-lg font-semibold" style={{ color: "var(--ink)" }}>
        {title ?? "Dashboard"}
      </h1>
      <div className="flex items-center gap-4">
        <button
          type="button"
          className="p-2 rounded-lg text-sm transition-colors hover:bg-[var(--stone)]"
          style={{ color: "var(--muted)" }}
          aria-label="Notifications"
        >
          🔔
        </button>
        <div className="flex items-center gap-2 pl-2 border-l" style={{ borderColor: "var(--stone)" }}>
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium" style={{ background: "var(--accent-light)", color: "var(--accent)" }}>
            MR
          </div>
          <div className="hidden sm:block text-left">
            <div className="text-sm font-medium" style={{ color: "var(--ink)" }}>Staff User</div>
            <div className="text-xs" style={{ color: "var(--muted)" }}>Reviewer</div>
          </div>
        </div>
      </div>
    </header>
  );
}
