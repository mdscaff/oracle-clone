"use client";

import { useState, useRef, useEffect } from "react";
import { mockPropertySearch, type PropertyRecord } from "@/lib/mock-data";

export function AddressSearch({
  value,
  onChange,
  placeholder = "Search address...",
}: {
  value: string;
  onChange: (address: string, record?: PropertyRecord) => void;
  placeholder?: string;
}) {
  const [query, setQuery] = useState(value);
  const [results, setResults] = useState<PropertyRecord[]>([]);
  const [open, setOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setQuery(value);
  }, [value]);

  useEffect(() => {
    const r = mockPropertySearch(query);
    setResults(r);
    setOpen(r.length > 0);
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const select = (record: PropertyRecord) => {
    onChange(record.address, record);
    setQuery(record.address);
    setOpen(false);
  };

  return (
    <div ref={wrapperRef} className="relative">
      <div className="flex items-center gap-2">
        <span className="text-lg" title="GIS">🗺️</span>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => results.length > 0 && setOpen(true)}
          placeholder={placeholder}
          className="flex-1 px-4 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2"
          style={{
            borderColor: "var(--stone)",
            background: "var(--paper)",
            color: "var(--ink)",
            fontFamily: "var(--font-body)",
          }}
          aria-autocomplete="list"
          aria-expanded={open}
          aria-controls="address-results"
        />
      </div>
      {open && results.length > 0 && (
        <ul
          id="address-results"
          className="absolute top-full left-0 right-0 mt-1 rounded-lg border shadow-lg overflow-hidden z-50 max-h-64 overflow-y-auto"
          style={{ background: "white", borderColor: "var(--stone)" }}
        >
          {results.map((r, i) => (
            <li key={r.id}>
              <button
                type="button"
                onClick={() => select(r)}
                className="w-full text-left px-4 py-3 text-sm hover:bg-[var(--accent-light)] transition-colors flex items-center justify-between gap-2"
                style={{ color: "var(--ink)" }}
              >
                <span>{r.address}</span>
                <span className="text-xs font-mono" style={{ color: "var(--muted)" }}>
                  {r.parcelId} · {r.zoning}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
