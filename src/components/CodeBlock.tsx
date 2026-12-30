"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Check, Copy, ShieldCheck } from "lucide-react";
import { MathText } from "@/components/MathText";

function parseLineRanges(spec: string): Set<number> {
  const set = new Set<number>();
  for (const part of spec.split(",")) {
    const trimmed = part.trim();
    if (trimmed.includes("-")) {
      const [a, b] = trimmed.split("-").map(Number);
      if (!Number.isNaN(a) && !Number.isNaN(b)) {
        for (let i = a; i <= b; ++i) set.add(i);
      }
    } else {
      const n = Number(trimmed);
      if (!Number.isNaN(n)) set.add(n);
    }
  }
  return set;
}

export function CodeBlock({
  code,
  title = "C++17",
  annotations = [],
}: {
  code: string;
  title?: string;
  annotations?: Array<{ lines: string; explanation: string }>;
}) {
  const [copied, setCopied] = useState(false);
  const [activeAnn, setActiveAnn] = useState<number | null>(null);

  useEffect(() => {
    setActiveAnn(null);
  }, [code]);

  const lines = useMemo(() => code.replace(/\r\n/g, "\n").split("\n"), [code]);
  const highlightedLines = useMemo(() => {
    if (activeAnn === null || !annotations[activeAnn]) return new Set<number>();
    return parseLineRanges(annotations[activeAnn].lines);
  }, [activeAnn, annotations]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = code;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="stack-sm">
      <div className="code-shell">
        <div className="code-header">
          <div className="row" style={{ gap: 8 }}>
            <span className="mono" style={{ fontWeight: 600 }}>{title}</span>
            <span className="badge badge-success" style={{ fontSize: 11 }}>
              <ShieldCheck size={12} /> g++ -std=c++17
            </span>
          </div>
          <button
            type="button"
            className="btn btn-sm"
            onClick={handleCopy}
          >
            {copied ? <Check size={13} /> : <Copy size={13} />}
            {copied ? "Đã chép" : "Sao chép"}
          </button>
        </div>
        <div className="code-body mono">
          {lines.map((line, idx) => {
            const ln = idx + 1;
            const isHi = highlightedLines.has(ln);
            return (
              <div
                key={ln}
                className={`code-line ${isHi ? "highlighted" : ""}`}
              >
                <span className="code-ln">{ln}</span>
                <span className="code-text">{line || " "}</span>
              </div>
            );
          })}
        </div>
      </div>

      {annotations.length > 0 && (
        <div className="stack-sm">
          <div style={{ fontSize: 12.5, fontWeight: 600, color: "var(--text-secondary)" }}>
            Giải thích các dòng quan trọng (nhấn để tô sáng dòng tương ứng):
          </div>
          <div className="stack-sm">
            {annotations.map((ann, idx) => {
              const isOpen = activeAnn === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveAnn(isOpen ? null : idx)}
                  style={{
                    textAlign: "left",
                    padding: "9px 12px",
                    borderRadius: "var(--radius-sm)",
                    border: `1px solid ${isOpen ? "var(--accent)" : "var(--border-subtle)"}`,
                    background: isOpen ? "var(--accent-soft)" : "var(--bg-surface)",
                    cursor: "pointer",
                    fontSize: 13,
                  }}
                >
                  <span className="badge badge-accent mono" style={{ marginRight: 8 }}>
                    Dòng {ann.lines}
                  </span>
                  <MathText inline text={ann.explanation} />
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
