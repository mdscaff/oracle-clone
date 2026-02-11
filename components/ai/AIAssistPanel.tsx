"use client";

import { useState, useRef, useEffect } from "react";
import { mockAIResponses } from "@/lib/mock-data";

export function AIAssistPanel({
  open,
  onClose,
  context = "default",
}: {
  open: boolean;
  onClose: () => void;
  context?: "default" | "address" | "compliance";
}) {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<{ role: "user" | "assistant"; text: string }[]>([]);
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open && messages.length === 0) {
      setMessages([
        {
          role: "assistant",
          text: "I'm your permit assistant. Ask about this application, zoning, or next steps. All interactions are logged for audit.",
        },
      ]);
    }
  }, [open, messages.length]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = () => {
    if (!input.trim()) return;
    const userMessage = input.trim();
    setInput("");
    setMessages((m) => [...m, { role: "user", text: userMessage }]);
    setLoading(true);
    // Simulate API delay
    setTimeout(() => {
      const response =
        userMessage.toLowerCase().includes("address") || userMessage.toLowerCase().includes("parcel")
          ? mockAIResponses.address
          : userMessage.toLowerCase().includes("compliance") || userMessage.toLowerCase().includes("requirement")
          ? mockAIResponses.compliance
          : mockAIResponses[context] || mockAIResponses.default;
      setMessages((m) => [...m, { role: "assistant", text: response }]);
      setLoading(false);
    }, 800);
  };

  if (!open) return null;

  return (
    <div
      className="fixed top-0 right-0 h-full w-full max-w-md z-50 flex flex-col shadow-2xl"
      style={{ background: "var(--paper)", borderLeft: "1px solid var(--stone)" }}
    >
      <div className="flex items-center justify-between px-4 py-3 border-b" style={{ borderColor: "var(--stone)" }}>
        <div className="flex items-center gap-2">
          <span className="text-lg">🤖</span>
          <span className="font-semibold text-sm" style={{ color: "var(--ink)" }}>AI Assist</span>
          <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: "var(--accent-light)", color: "var(--accent)" }}>26A</span>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="p-2 rounded-lg hover:bg-[var(--stone)] transition-colors"
          style={{ color: "var(--muted)" }}
          aria-label="Close"
        >
          ✕
        </button>
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className="max-w-[85%] rounded-xl px-4 py-2.5 text-sm"
              style={{
                background: msg.role === "user" ? "var(--accent)" : "var(--stone)",
                color: msg.role === "user" ? "white" : "var(--ink)",
              }}
            >
              {msg.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="rounded-xl px-4 py-2.5 text-sm" style={{ background: "var(--stone)", color: "var(--muted)" }}>
              Thinking…
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>
      <div className="p-4 border-t" style={{ borderColor: "var(--stone)" }}>
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
            placeholder="Ask about this permit..."
            className="flex-1 px-4 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2"
            style={{ borderColor: "var(--stone)", background: "white", color: "var(--ink)" }}
          />
          <button
            type="button"
            onClick={send}
            className="px-4 py-2.5 rounded-lg text-sm font-medium text-white transition-opacity hover:opacity-90"
            style={{ background: "var(--accent)" }}
          >
            Send
          </button>
        </div>
        <p className="text-xs mt-2" style={{ color: "var(--muted)" }}>
          All interactions logged for audit. Response latency &lt; 3s.
        </p>
      </div>
    </div>
  );
}
