"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, XCircle, ArrowRight, RotateCcw } from "lucide-react";
import { MathText } from "@/components/MathText";
import { TOPIC_BY_SLUG } from "@/data/phases-and-stages";
import { useAcademy } from "@/components/AcademyProvider";
import { gradeAssessmentLocally, loadLocalState } from "@/lib/client-state";
import type {
  AcademyUserState,
  AssessmentAttempt,
  AssessmentDefinition,
} from "@/types/curriculum";

const KIND_LABELS = {
  mcq: "Trắc nghiệm lý thuyết",
  complexity: "Phân tích Độ phức tạp",
  trace: "Mô phỏng thuật toán",
  bug_fix: "Tìm & Sửa lỗi C++17",
  coding_reasoning: "Tư duy giải bài thực tế",
};

export function AssessmentRunner({
  assessment,
  onCompleted,
}: {
  assessment: AssessmentDefinition;
  onCompleted?: (attempt: AssessmentAttempt) => void;
}) {
  const { state, isStaticMode, setStateDirect } = useAcademy();
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<AssessmentAttempt | null>(null);

  const answeredCount = Object.keys(answers).length;
  const totalCount = assessment.questions.length;

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      if (!isStaticMode) {
        try {
          const res = await fetch("/api/assessments", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              assessmentId: assessment.id,
              answers,
            }),
          });
          if (res.ok && res.headers.get("content-type")?.includes("application/json")) {
            const data = (await res.json()) as {
              attempt: AssessmentAttempt;
              state: AcademyUserState;
            };
            setStateDirect(data.state);
            setResult(data.attempt);
            onCompleted?.(data.attempt);
            return;
          }
        } catch {
          // Fall back to client-side grading
        }
      }
      const localRes = gradeAssessmentLocally(
        state ?? loadLocalState(),
        assessment,
        answers
      );
      setStateDirect(localRes.state);
      setResult(localRes.attempt);
      onCompleted?.(localRes.attempt);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="surface stack-md">
      <div className="row-between">
        <div>
          <h3 style={{ fontSize: 18, fontWeight: 750 }}>{assessment.title}</h3>
          <p style={{ fontSize: 13.5, color: "var(--text-secondary)", marginTop: 4 }}>
            {assessment.subtitle}
          </p>
        </div>
        <div className="row">
          <span className="badge">{totalCount} câu hỏi</span>
          <span className="badge">~{assessment.durationMinutes} phút</span>
        </div>
      </div>

      {result && (
        <div className="callout stack-sm">
          <div className="row-between">
            <div style={{ fontWeight: 750, fontSize: 16 }}>
              Kết quả: {result.percent}% ({result.score}/{result.maxScore} điểm trọng số)
            </div>
            {result.assignedLevel && (
              <span className="badge badge-accent" style={{ fontSize: 13 }}>
                Xếp loại trình độ: {result.assignedLevel}
              </span>
            )}
          </div>
          <div className="grid-2" style={{ marginTop: 6 }}>
            <div>
              <div style={{ fontSize: 12.5, fontWeight: 700, color: "var(--success)", marginBottom: 4 }}>
                Điểm mạnh đã xác nhận ({result.strongTopicSlugs.length}):
              </div>
              <div className="row" style={{ gap: 6 }}>
                {result.strongTopicSlugs.length === 0 ? (
                  <span style={{ fontSize: 13, color: "var(--text-muted)" }}>
                    Hãy bắt đầu xây nền vững từ Phase 0.
                  </span>
                ) : (
                  result.strongTopicSlugs.map((slug) => (
                    <span key={slug} className="badge badge-success">
                      {TOPIC_BY_SLUG[slug]?.title ?? slug}
                    </span>
                  ))
                )}
              </div>
            </div>
            <div>
              <div style={{ fontSize: 12.5, fontWeight: 700, color: "var(--danger)", marginBottom: 4 }}>
                Kiến thức còn hổng / Đề xuất học ngay ({result.weakTopicSlugs.length}):
              </div>
              <div className="row" style={{ gap: 6 }}>
                {result.weakTopicSlugs.length === 0 ? (
                  <span style={{ fontSize: 13, color: "var(--success)" }}>
                    Xuất sắc — không phát hiện lỗ hổng trong phạm vi bài kiểm tra này!
                  </span>
                ) : (
                  result.weakTopicSlugs.map((slug) => (
                    <Link key={slug} href={`/lessons/${slug}`} className="badge badge-danger">
                      {TOPIC_BY_SLUG[slug]?.title ?? slug} <ArrowRight size={11} />
                    </Link>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="stack-md">
        {assessment.questions.map((q, idx) => {
          const chosen = answers[q.id];
          return (
            <div
              key={q.id}
              style={{
                padding: 16,
                border: "1px solid var(--border-subtle)",
                borderRadius: "var(--radius-sm)",
                background: "var(--bg-canvas)",
              }}
              className="stack-sm"
            >
              <div className="row-between">
                <span style={{ fontWeight: 700, fontSize: 13.5 }}>
                  Câu {idx + 1} / {totalCount}
                </span>
                <div className="row" style={{ gap: 6 }}>
                  <span className="badge">{KIND_LABELS[q.kind]}</span>
                  <span className="badge badge-accent">
                    {TOPIC_BY_SLUG[q.topicSlug]?.title ?? q.topicSlug}
                  </span>
                </div>
              </div>

              <MathText text={q.prompt} />

              {q.codeSnippet && (
                <pre
                  className="mono"
                  style={{
                    background: "var(--bg-code)",
                    border: "1px solid var(--border-subtle)",
                    borderRadius: "var(--radius-sm)",
                    padding: "10px 12px",
                    fontSize: 13,
                    overflowX: "auto",
                  }}
                >
                  {q.codeSnippet}
                </pre>
              )}

              <div className="stack-sm">
                {q.options.map((opt, optIdx) => {
                  const isSelected = chosen === optIdx;
                  const isCorrect = q.correctIndex === optIdx;
                  let borderColor = "var(--border-subtle)";
                  let bg = "var(--bg-surface)";
                  if (result) {
                    if (isCorrect) {
                      borderColor = "var(--success)";
                      bg = "var(--success-soft)";
                    } else if (isSelected && !isCorrect) {
                      borderColor = "var(--danger)";
                      bg = "var(--danger-soft)";
                    }
                  } else if (isSelected) {
                    borderColor = "var(--accent)";
                    bg = "var(--accent-soft)";
                  }
                  return (
                    <button
                      key={optIdx}
                      type="button"
                      disabled={Boolean(result)}
                      onClick={() =>
                        setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                      }
                      style={{
                        textAlign: "left",
                        padding: "10px 12px",
                        borderRadius: "var(--radius-sm)",
                        border: `1.5px solid ${borderColor}`,
                        background: bg,
                        cursor: result ? "default" : "pointer",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 10,
                        fontSize: 13.5,
                      }}
                    >
                      <span>
                        <strong className="mono" style={{ marginRight: 8 }}>
                          {String.fromCharCode(65 + optIdx)}.
                        </strong>
                        <MathText inline text={opt} />
                      </span>
                      {result && isCorrect && (
                        <CheckCircle2 size={16} color="var(--success)" />
                      )}
                      {result && isSelected && !isCorrect && (
                        <XCircle size={16} color="var(--danger)" />
                      )}
                    </button>
                  );
                })}
              </div>

              {result && (
                <div
                  style={{
                    marginTop: 6,
                    padding: "10px 12px",
                    borderRadius: "var(--radius-sm)",
                    background: "var(--bg-subtle)",
                    fontSize: 13,
                  }}
                >
                  <strong>Giải thích học thuật: </strong>
                  <MathText text={q.explanation} />
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="row-between">
        <span style={{ fontSize: 13, color: "var(--text-secondary)" }}>
          Đã trả lời {answeredCount}/{totalCount} câu
        </span>
        <div className="row">
          {result ? (
            <button
              type="button"
              className="btn"
              onClick={() => {
                setAnswers({});
                setResult(null);
              }}
            >
              <RotateCcw size={14} /> Làm lại bài kiểm tra
            </button>
          ) : (
            <button
              type="button"
              className="btn btn-primary"
              disabled={submitting || answeredCount < totalCount}
              onClick={handleSubmit}
            >
              {submitting ? "Đang chấm bài..." : "Nộp bài & Phân tích năng lực"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
