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
  const tokens: string[] = [];

  // 1. Protect inline code first so characters inside backticks are never parsed as math
  const withProtected = line
    .replace(/`([^`\n]+?)`/g, (_, code: string) => {
      const idx = tokens.length;
      tokens.push(`<code class="inline-code mono">${escapeHtml(code)}</code>`);
      return `@@TOK_${idx}@@`;
    })
    .replace(/\$\$([\s\S]+?)\$\$/g, (_, expr: string) => {
      const idx = tokens.length;
      try {
        tokens.push(
          `<span style="display:block;margin:8px 0;overflow-x:auto;">${katex.renderToString(expr.trim(), {
            displayMode: true,
            throwOnError: false,
            strict: false,
          })}</span>`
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
            strict: false,
          })
        );
      } catch {
        tokens.push(`<code>${escapeHtml(expr)}</code>`);
      }
      return `@@TOK_${idx}@@`;
    });

  let html = escapeHtml(withProtected);
  html = html.replace(/\*\*([^*]+?)\*\*/g, "<strong>$1</strong>");
  html = html.replace(/\*([^*\n]+?)\*/g, "<em>$1</em>");

  html = html.replace(/@@TOK_(\d+)@@/g, (_, idxStr: string) => tokens[Number(idxStr)] ?? "");
  return html;
}

export function MathText({
  text,
  className,
  inline = false,
}: {
  text: string;
  className?: string;
  inline?: boolean;
}) {
  const inlineHtml = useMemo(
    () => (inline ? renderFormattedLine(text.replace(/\n+/g, " ")) : ""),
    [inline, text]
  );

  const paragraphs = useMemo(() => {
    if (inline) return [];
    // Collapse newlines inside $$...$$ blocks before splitting paragraphs
    const normalized = text.replace(/\$\$([\s\S]+?)\$\$/g, (m) =>
      m.replace(/\s*\n\s*/g, " ")
    );
    return normalized
      .split("\n")
      .map((line) => line.trim())
      .filter((l) => l.length > 0);
  }, [inline, text]);

  if (inline) {
    return (
      <span
        className={className}
        dangerouslySetInnerHTML={{ __html: inlineHtml }}
      />
    );
  }

  return (
    <div className={className ?? "prose"}>
      {paragraphs.map((p, idx) => (
        <p
          key={idx}
          dangerouslySetInnerHTML={{ __html: renderFormattedLine(p) }}
        />
      ))}
    </div>
  );
}
