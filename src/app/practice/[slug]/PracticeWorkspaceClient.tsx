"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  Bug,
  CheckCircle2,
  Copy,
  ExternalLink,
  Eye,
  Lightbulb,
  Play,
  RotateCcw,
  Terminal,
  XCircle,
} from "lucide-react";
import { useAcademy } from "@/components/AcademyProvider";
import { CodeBlock } from "@/components/CodeBlock";
import { MathText } from "@/components/MathText";
import { TOPIC_BY_SLUG } from "@/data/phases-and-stages";
import { getProblemBySlug } from "@/data/problems";
import { isStaticDeployment } from "@/lib/client-state";
import type { AcademyUserState } from "@/types/curriculum";
import type { CompileAndRunResponse, CompilerStatus } from "@/lib/cpp-runner";

const DEFAULT_STARTER = `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    // Viết lời giải C++17 của bạn tại đây
    return 0;
}
`;

export default function PracticeWorkspacePage() {
  const params = useParams<{ slug: string }>();
  const { state, isStaticMode, updateProblemLog, setStateDirect } = useAcademy();
  const problem = getProblemBySlug(params.slug);

  const [code, setCode] = useState<string>("");
  const [customInput, setCustomInput] = useState<string>("");
  const [runMode, setRunMode] = useState<"samples" | "custom">("samples");
  const [compiler, setCompiler] = useState<CompilerStatus | null>(null);
  const [running, setRunning] = useState(false);
  const [runResult, setRunResult] = useState<CompileAndRunResponse | null>(null);
  const [runError, setRunError] = useState<string | null>(null);
  const [hintLevel, setHintLevel] = useState(0);
  const [showEditorial, setShowEditorial] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const hydratedKeyRef = useRef<string | null>(null);

  const getInitialStarter = () => {
    if (!problem) return DEFAULT_STARTER;
    if (problem.isBugHunt && problem.buggyStarterCode) return problem.buggyStarterCode;
    if (problem.starterCodeCpp17) return problem.starterCodeCpp17;
    return DEFAULT_STARTER;
  };

  useEffect(() => {
    if (isStaticMode || isStaticDeployment()) {
      setCompiler({ available: false, version: null, standard: "C++17" });
      return;
    }
    fetch("/api/compile-run")
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error("unavailable"))))
      .then((d: CompilerStatus) => setCompiler(d))
      .catch(() => setCompiler({ available: false, version: null, standard: "C++17" }));
  }, [isStaticMode]);

  // Reset UI states immediately when navigating to a different problem slug
  useEffect(() => {
    if (!problem) return;
    hydratedKeyRef.current = null;
    setCode(getInitialStarter());
    setHintLevel(0);
    setShowEditorial(false);
    setRunResult(null);
    setRunError(null);
    setCustomInput(problem.samples[0]?.input ?? "");
  }, [problem?.slug]); // eslint-disable-line react-hooks/exhaustive-deps

  // Hydrate persisted code & revealed hint level once state finishes loading
  useEffect(() => {
    if (!problem || !state) return;
    if (hydratedKeyRef.current === problem.slug) return;
    hydratedKeyRef.current = problem.slug;
    const saved = state.problemLogs[problem.slug];
    if (saved?.lastCodeCpp17) {
      setCode(saved.lastCodeCpp17);
    }
    if (typeof saved?.revealedHintLevel === "number") {
      setHintLevel(Math.min(problem.hints.length, saved.revealedHintLevel));
    }
  }, [problem, state]);

  // Debounced auto-save of user code edits so reload preserves progress
  useEffect(() => {
    if (!problem || !state || hydratedKeyRef.current !== problem.slug) return;
    const starter = getInitialStarter();
    const savedCode = state.problemLogs[problem.slug]?.lastCodeCpp17 ?? "";
    if (!code || code === savedCode || (!savedCode && code === starter)) return;
    const timer = setTimeout(() => {
      void updateProblemLog(problem.slug, { lastCodeCpp17: code });
    }, 600);
    return () => clearTimeout(timer);
  }, [code, problem, state, updateProblemLog]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!problem) {
    return (
      <div className="page-content">
        <div className="surface stack-sm">
          <h1>Không tìm thấy bài tập</h1>
          <Link href="/problems" className="btn btn-primary" style={{ width: "fit-content" }}>
            Quay về Thư viện Bài tập
          </Link>
        </div>
      </div>
    );
  }

  const log = state?.problemLogs[problem.slug];

  const handleRun = async () => {
    if (!compiler?.available || isStaticMode) return;
    setRunning(true);
    setRunResult(null);
    setRunError(null);
    try {
      const testCases =
        runMode === "samples"
          ? problem.samples.map((s) => ({ input: s.input, expectedOutput: s.output }))
          : [{ input: customInput }];

      const res = await fetch("/api/compile-run", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code,
          problemSlug: problem.slug,
          testCases,
          timeLimitMs: 2500,
        }),
      });
      if (!res.ok) {
        setRunError(`Không thể kết nối máy chủ biên dịch C++17 (HTTP ${res.status}). Bạn vẫn có thể sao chép code và nộp trực tiếp trên OJ ngoài.`);
        return;
      }
      const data = (await res.json()) as CompileAndRunResponse & {
        state?: AcademyUserState | null;
      };
      setRunResult(data);
      if (data.state) setStateDirect(data.state);
    } catch (err) {
      setRunError(err instanceof Error ? err.message : "Lỗi kết nối khi biên dịch.");
    } finally {
      setRunning(false);
    }
  };

  const handleRevealHint = async () => {
    const next = Math.min(problem.hints.length, hintLevel + 1);
    setHintLevel(next);
    await updateProblemLog(problem.slug, { revealedHintLevel: next });
  };

  const handleToggleSolved = async () => {
    const nextStatus = log?.status === "solved" ? "attempted" : "solved";
    await updateProblemLog(problem.slug, {
      status: nextStatus,
      lastCodeCpp17: code,
      acceptedCount:
        nextStatus === "solved" ? Math.max(1, log?.acceptedCount ?? 0) : log?.acceptedCount ?? 0,
      attemptsCount: Math.max(1, log?.attemptsCount ?? 0),
    });
  };

  const handleCopyCode = async () => {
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
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 1600);
  };

  return (
    <div className="page-content wide stack-md">
      {/* Top Bar */}
      <div className="row-between">
        <div className="row" style={{ gap: 10 }}>
          <Link href="/problems" className="btn btn-sm">
            <ArrowLeft size={14} /> Thư viện Bài tập
          </Link>
          {problem.topicSlugs[0] && (
            <Link href={`/lessons/${problem.topicSlugs[0]}`} className="btn btn-sm">
              Xem lý thuyết: {TOPIC_BY_SLUG[problem.topicSlugs[0]]?.title.split(" (")[0]}
            </Link>
          )}
        </div>
        <div className="row">
          {problem.sourceType === "verified_oj" && problem.sourceUrl && (
            <a
              href={problem.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-sm"
            >
              Nộp trên {problem.sourceName} <ExternalLink size={13} />
            </a>
          )}
          <button
            type="button"
            className={`btn btn-sm ${log?.status === "solved" ? "btn-primary" : ""}`}
            onClick={handleToggleSolved}
          >
            <CheckCircle2 size={14} />
            {log?.status === "solved" ? "Đã đánh dấu AC" : "Đánh dấu đã AC"}
          </button>
        </div>
      </div>

      {/* Split Pane */}
      <div className="split-workspace">
        {/* LEFT PANE: Statement, Samples, Progressive Hints, Locked Editorial */}
        <div className="stack-md">
          <div className="surface stack-md">
            <div className="stack-sm">
              <div className="row" style={{ gap: 6 }}>
                <span className="badge badge-info">{problem.levelLabel}</span>
                {problem.isBugHunt && (
                  <span className="badge badge-danger">
                    <Bug size={12} /> Chế độ Tìm & Sửa lỗi C++17
                  </span>
                )}
                {problem.rating && <span className="badge mono">Rating {problem.rating}</span>}
                <span className="badge">{problem.sourceName}</span>
              </div>
              <h1 style={{ fontSize: 22, fontWeight: 750, lineHeight: 1.25 }}>
                {problem.title}
              </h1>
              <div style={{ fontSize: 13, color: "var(--text-secondary)" }}>
                <strong>Mục tiêu kỹ năng:</strong>{" "}
                <MathText inline text={problem.skillGoal} />
              </div>
            </div>

            <div style={{ borderTop: "1px solid var(--border-subtle)", paddingTop: 14 }}>
              <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 6 }}>Đề bài</div>
              <MathText text={problem.statement} />
            </div>

            <div className="grid-2">
              <div className="surface-subtle stack-sm">
                <div style={{ fontWeight: 700, fontSize: 13 }}>Input</div>
                <div style={{ fontSize: 13.5 }}>
                  <MathText text={problem.inputSpec} />
                </div>
              </div>
              <div className="surface-subtle stack-sm">
                <div style={{ fontWeight: 700, fontSize: 13 }}>Output</div>
                <div style={{ fontSize: 13.5 }}>
                  <MathText text={problem.outputSpec} />
                </div>
              </div>
            </div>

            <div>
              <div style={{ fontWeight: 700, fontSize: 13.5, marginBottom: 6 }}>Giới hạn (Constraints)</div>
              <div className="row" style={{ gap: 6 }}>
                {problem.constraints.map((c, i) => (
                  <span key={i} className="badge mono">{c}</span>
                ))}
              </div>
            </div>

            {/* Sample Tests */}
            <div className="stack-sm">
              <div style={{ fontWeight: 700, fontSize: 13.5 }}>Ví dụ mẫu</div>
              {problem.samples.map((s, idx) => (
                <div key={idx} className="grid-2" style={{ gap: 10 }}>
                  <div className="code-shell">
                    <div className="code-header">
                      <span className="mono">Input #{idx + 1}</span>
                    </div>
                    <pre className="mono" style={{ padding: "10px 12px", fontSize: 13, overflowX: "auto" }}>
                      {s.input}
                    </pre>
                  </div>
                  <div className="code-shell">
                    <div className="code-header">
                      <span className="mono">Expected Output #{idx + 1}</span>
                    </div>
                    <pre className="mono" style={{ padding: "10px 12px", fontSize: 13, overflowX: "auto" }}>
                      {s.output}
                    </pre>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Progressive Hints (Hidden by default) */}
          <div className="surface stack-md">
            <div className="row-between">
              <div className="row" style={{ fontWeight: 700, fontSize: 14.5 }}>
                <Lightbulb size={16} color="var(--warning)" />
                <span>Gợi ý tư duy theo cấp độ ({hintLevel}/{problem.hints.length} đã mở)</span>
              </div>
              {hintLevel < problem.hints.length && (
                <button
                  type="button"
                  id="reveal-hint-btn"
                  className="btn btn-sm"
                  onClick={handleRevealHint}
                >
                  Mở Gợi ý cấp {hintLevel + 1}
                </button>
              )}
            </div>

            {hintLevel === 0 ? (
              <div style={{ fontSize: 13.5, color: "var(--text-secondary)" }}>
                Gợi ý đang được ẩn để rèn tư duy tự giải quyết bài toán. Hãy thử suy nghĩ ít nhất 10 phút trước khi mở Gợi ý cấp 1!
              </div>
            ) : (
              <div className="stack-sm">
                {problem.hints.slice(0, hintLevel).map((h, idx) => (
                  <div key={idx} className="callout">
                    <div style={{ fontSize: 12, fontWeight: 700, color: "var(--accent-text)", marginBottom: 2 }}>
                      GỢI Ý CẤP {idx + 1}
                    </div>
                    <MathText text={h} />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Locked Editorial & Reference C++17 Code */}
          <div className="surface stack-md">
            <div className="row-between">
              <div style={{ fontWeight: 700, fontSize: 14.5 }}>
                Lời giải & Mã nguồn tham khảo C++17
              </div>
              <button
                type="button"
                id="toggle-editorial-btn"
                className="btn btn-sm"
                onClick={() => {
                  const next = !showEditorial;
                  setShowEditorial(next);
                  if (next) void updateProblemLog(problem.slug, { viewedEditorial: true });
                }}
              >
                <Eye size={14} />
                {showEditorial ? "Ẩn lời giải" : "Mở lời giải & Code mẫu"}
              </button>
            </div>

            {!showEditorial ? (
              <div style={{ fontSize: 13.5, color: "var(--text-secondary)" }}>
                Lời giải mặc định bị khóa để đảm bảo hiệu quả luyện thi. Bạn có thể mở sau khi đã tự cài đặt hoặc bế tắc hoàn toàn sau 3 cấp gợi ý.
              </div>
            ) : (
              <div className="stack-md">
                <div className="surface-subtle">
                  <div style={{ fontWeight: 700, fontSize: 13.5, marginBottom: 4 }}>
                    Thuật toán phù hợp: {problem.algorithms.join(" • ")}
                  </div>
                  <MathText text={problem.editorial} />
                </div>
                <CodeBlock code={problem.referenceCodeCpp17} title={`${problem.slug}_solution.cpp`} />
              </div>
            )}
          </div>
        </div>

        {/* RIGHT PANE: C++17 Editor & Real g++ Runner */}
        <div className="stack-md">
          <div className="code-shell">
            <div className="code-header">
              <div className="row" style={{ gap: 8 }}>
                <span className="mono" style={{ fontWeight: 700 }}>main.cpp</span>
                {compiler?.available ? (
                  <span className="badge badge-success" title={compiler.version ?? ""}>
                    <Terminal size={12} /> {compiler.standard}
                  </span>
                ) : (
                  <span className="badge badge-info">
                    {isStaticMode ? "Web Tĩnh — Nộp OJ / Chạy cục bộ" : "Không có g++ trên máy chủ"}
                  </span>
                )}
              </div>
              <div className="row" style={{ gap: 6 }}>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={handleCopyCode}
                >
                  <Copy size={13} /> {copiedCode ? "Đã chép" : "Chép code"}
                </button>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => {
                    const starter = getInitialStarter();
                    setCode(starter);
                    void updateProblemLog(problem.slug, { lastCodeCpp17: starter });
                  }}
                  title="Khôi phục code ban đầu"
                >
                  <RotateCcw size={13} /> Đặt lại
                </button>
              </div>
            </div>

            <textarea
              id="cpp17-code-editor"
              aria-label="Trình soạn thảo mã C++17"
              className="code-editor-textarea"
              spellCheck={false}
              value={code}
              onChange={(e) => setCode(e.target.value)}
            />

            <div
              className="code-header"
              style={{ borderTop: "1px solid var(--border-subtle)", borderBottom: "none", flexWrap: "wrap" }}
            >
              {compiler?.available ? (
                <>
                  <div className="row" style={{ gap: 6 }}>
                    <button
                      type="button"
                      className={`btn btn-sm ${runMode === "samples" ? "btn-primary" : ""}`}
                      onClick={() => setRunMode("samples")}
                    >
                      Chạy Test mẫu ({problem.samples.length})
                    </button>
                    <button
                      type="button"
                      className={`btn btn-sm ${runMode === "custom" ? "btn-primary" : ""}`}
                      onClick={() => setRunMode("custom")}
                    >
                      Input tùy chỉnh
                    </button>
                  </div>

                  <button
                    type="button"
                    id="run-cpp17-btn"
                    className="btn btn-primary"
                    disabled={running}
                    onClick={handleRun}
                  >
                    <Play size={14} />
                    {running ? "Đang biên dịch & chạy g++17..." : "Biên dịch & Chạy C++17"}
                  </button>
                </>
              ) : (
                <div className="row-between" style={{ width: "100%", gap: 8 }}>
                  <span style={{ fontSize: 12.5, color: "var(--text-secondary)" }}>
                    Web tĩnh không giả lập biên dịch — hãy chép code để chạy thật trên trình biên dịch C++17 hoặc nộp OJ:
                  </span>
                  <div className="row" style={{ gap: 6 }}>
                    <a
                      href="https://wandbox.org/"
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-sm"
                    >
                      Mở Wandbox C++17 <ExternalLink size={12} />
                    </a>
                    {problem.sourceType === "verified_oj" && problem.sourceUrl && (
                      <a
                        href={problem.sourceUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-sm btn-primary"
                      >
                        Nộp {problem.sourceName} <ExternalLink size={12} />
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {!compiler?.available && (
            <div className="surface-subtle" style={{ fontSize: 13, color: "var(--text-secondary)" }}>
              <strong>Mẹo thực hành:</strong> Code bạn sửa trong trình soạn thảo và cấp độ gợi ý đã mở được tự động lưu vào trình duyệt (không mất khi tải lại trang). Nếu muốn biên dịch và chấm test mẫu trực tiếp bằng <code className="inline-code mono">g++ -std=c++17 -O2</code>, hãy chạy dự án ở chế độ cục bộ (<code className="inline-code mono">npm run dev</code>).
            </div>
          )}

          {compiler?.available && runMode === "custom" && (
            <div className="surface stack-sm">
              <label htmlFor="custom-stdin" style={{ fontWeight: 700, fontSize: 13 }}>
                Dữ liệu đầu vào tùy chỉnh (stdin)
              </label>
              <textarea
                id="custom-stdin"
                className="textarea mono"
                rows={4}
                value={customInput}
                onChange={(e) => setCustomInput(e.target.value)}
              />
            </div>
          )}

          {/* Real Compiler Error Banner */}
          {runError && (
            <div className="callout callout-danger">
              <strong>Lỗi thực thi:</strong> {runError}
            </div>
          )}

          {/* Real Compiler Output Panel (Honest — Never Faked) */}
          {runResult && (
            <div className="surface stack-md">
              <div className="row-between">
                <div style={{ fontWeight: 750, fontSize: 15 }}>
                  Kết quả thực thi thực tế (`g++ -std=c++17 -O2`)
                </div>
                <span className="mono" style={{ fontSize: 12.5, color: "var(--text-muted)" }}>
                  Thời gian biên dịch: {runResult.compileTimeMs} ms
                </span>
              </div>

              {!runResult.compiled ? (
                <div className="callout callout-danger stack-sm">
                  <div style={{ fontWeight: 700 }}>Compile Error (Lỗi biên dịch C++17)</div>
                  <pre className="mono" style={{ fontSize: 12.5, overflowX: "auto", whiteSpace: "pre-wrap" }}>
                    {runResult.compileStderr}
                  </pre>
                </div>
              ) : (
                <div className="stack-sm">
                  {runResult.compileStderr && (
                    <div className="callout callout-warning stack-sm">
                      <div style={{ fontWeight: 700, fontSize: 12.5 }}>
                        Cảnh báo biên dịch (-Wall -Wextra):
                      </div>
                      <pre className="mono" style={{ fontSize: 12, overflowX: "auto", whiteSpace: "pre-wrap" }}>
                        {runResult.compileStderr}
                      </pre>
                    </div>
                  )}

                  {runResult.results.map((r) => (
                    <div
                      key={r.index}
                      style={{
                        padding: 12,
                        borderRadius: "var(--radius-sm)",
                        border: "1px solid var(--border-subtle)",
                        background: "var(--bg-canvas)",
                      }}
                      className="stack-sm"
                    >
                      <div className="row-between">
                        <span className="row" style={{ fontWeight: 700, fontSize: 13.5 }}>
                          {r.verdict === "PASSED" ? (
                            <CheckCircle2 size={15} color="var(--success)" />
                          ) : r.verdict === "EXECUTED" ? (
                            <Terminal size={15} color="var(--info)" />
                          ) : (
                            <XCircle size={15} color="var(--danger)" />
                          )}
                          Test #{r.index}: {r.verdict}
                        </span>
                        <span className="mono" style={{ fontSize: 12, color: "var(--text-muted)" }}>
                          {r.timeMs} ms • exit {r.exitCode}
                        </span>
                      </div>

                      <div className="grid-2" style={{ gap: 10 }}>
                        <div>
                          <div style={{ fontSize: 11.5, fontWeight: 700, color: "var(--text-muted)" }}>
                            Actual Output
                          </div>
                          <pre className="mono" style={{ background: "var(--bg-code)", padding: 8, borderRadius: 4, fontSize: 12.5, overflowX: "auto" }}>
                            {r.actualOutput || "(rỗng)"}
                          </pre>
                        </div>
                        {r.expectedOutput !== undefined && (
                          <div>
                            <div style={{ fontSize: 11.5, fontWeight: 700, color: "var(--text-muted)" }}>
                              Expected Output
                            </div>
                            <pre className="mono" style={{ background: "var(--bg-code)", padding: 8, borderRadius: 4, fontSize: 12.5, overflowX: "auto" }}>
                              {r.expectedOutput}
                            </pre>
                          </div>
                        )}
                      </div>
                      {r.stderr && (
                        <pre className="mono" style={{ color: "var(--danger)", fontSize: 12 }}>
                          stderr: {r.stderr}
                        </pre>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
