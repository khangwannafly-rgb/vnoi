"use client";

import React, { useMemo } from "react";
import katex from "katex";

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderFormattedLine(line: string): string {
  // 1. Protect display math $$...$$ and inline math $...$
  const tokens: string[] = [];
  const withMath = line
    .replace(/\$\$(.+?)\$\$/g, (_, expr: string) => {
      const idx = tokens.length;
      try {
        tokens.push(
          `<div style="margin:8px 0;overflow-x:auto;">${katex.renderToString(expr.trim(), {
            displayMode: true,
            throwOnError: false,
          })}</div>`
        );
      } catch {
        tokens.push(`<code>${escapeHtml(expr)}</code>`);
      }
      return `@@TOK_${idx}@@`;
    })
    .replace(/\$([^$\n]+?)\$/g, (_, expr: string) => {
      const idx = tokens.length;
      try {
        tokens.push(
          katex.renderToString(expr.trim(), {
            displayMode: false,
            throwOnError: false,
          })
        );
      } catch {
        tokens.push(`<code>${escapeHtml(expr)}</code>`);
      }
      return `@@TOK_${idx}@@`;
    })
    .replace(/`([^`\n]+?)`/g, (_, code: string) => {
      const idx = tokens.length;
      tokens.push(`<code class="inline-code mono">${escapeHtml(code)}</code>`);
      return `@@TOK_${idx}@@`;
    });

  let html = escapeHtml(withMath);
  html = html.replace(/\*\*([^*]+?)\*\*/g, "<strong>$1</strong>");
  html = html.replace(/\*([^*\n]+?)\*/g, "<em>$1</em>");

  html = html.replace(/@@TOK_(\d+)@@/g, (_, idxStr: string) => tokens[Number(idxStr)] ?? "");
  return html;
}

export function MathText({
  text,
  className = "prose",
}: {
  text: string;
  className?: string;
}) {
  const paragraphs = useMemo(() => {
    return text.split("\n").map((line) => line.trim()).filter((l) => l.length > 0);
  }, [text]);

  return (
    <div className={className}>
      {paragraphs.map((p, idx) => (
        <p
          key={idx}
          dangerouslySetInnerHTML={{ __html: renderFormattedLine(p) }}
        />
      ))}
    </div>
  );
}
