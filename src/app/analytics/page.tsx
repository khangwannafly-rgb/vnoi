"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Compass,
  RefreshCw,
} from "lucide-react";
import { useAcademy } from "@/components/AcademyProvider";
import { AssessmentRunner } from "@/components/AssessmentRunner";
import { PLACEMENT_ASSESSMENT } from "@/data/assessments";
import { PHASES, TOPIC_BY_SLUG, TOPICS } from "@/data/phases-and-stages";
import { ALL_PROBLEMS } from "@/data/problems";
import { getPhaseStats } from "@/lib/prerequisite";
import { isCardDue } from "@/lib/sm2";

export default function ProgressAnalyticsPage() {
  const { state, gradeSM2 } = useAcademy();

  const analytics = useMemo(() => {
    if (!state) return null;
    const logs = Object.values(state.problemLogs);
    const solved = logs.filter((l) => l.status === "solved");
    const totalAttempts = logs.reduce((s, l) => s + l.attemptsCount, 0);
    const totalAccepted = logs.reduce((s, l) => s + l.acceptedCount, 0);
    const acRate =
      totalAttempts > 0 ? Math.round((totalAccepted / totalAttempts) * 100) : 0;

    const byLevel = [1, 2, 3, 4, 5].map((lv) => {
      const pool = ALL_PROBLEMS.filter((p) => p.level === lv);
      const done = pool.filter((p) => state.problemLogs[p.slug]?.status === "solved").length;
      return { level: lv, done, total: pool.length };
    });

    const weakTopics = TOPICS.filter(
      (t) => state.topicProgress[t.slug]?.weaknessFlag && state.topicProgress[t.slug]?.status !== "mastered"
    );

    const srList = Object.values(state.srCards).sort(
      (a, b) => new Date(a.nextReviewAt).getTime() - new Date(b.nextReviewAt).getTime()
    );

    const totalStudyMin = state.studySessions.reduce((s, x) => s + x.durationMinutes, 0);

    return {
      solvedCount: solved.length,
      totalAttempts,
      acRate,
      byLevel,
      weakTopics,
      srList,
      totalStudyMin,
    };
  }, [state]);

  if (!state || !analytics) {
    return (
      <div className="page-content">
        <div className="surface">Đang tải dữ liệu phân tích tiến độ...</div>
      </div>
    );
  }

  return (
    <div className="page-content stack-lg">
      <div className="page-header">
        <div>
          <h1 className="page-title">Phân tích Năng lực, Đánh giá Đầu vào & Spaced Repetition</h1>
          <p className="page-subtitle">
            Theo dõi mức độ thành thạo theo từng giai đoạn, tỷ lệ AC theo cấp độ Level 1–5, danh sách lỗ hổng kiến thức
            và hệ thống nhắc ôn tập ngắt quãng SM-2.
          </p>
        </div>
        <span className="badge badge-accent" style={{ fontSize: 13.5, padding: "5px 12px" }}>
          Trình độ hiện tại: {state.profile.currentLevel}
        </span>
      </div>

      {/* Summary Metrics */}
      <div className="grid-4">
        <div className="metric-card">
          <div className="metric-label">Điểm đánh giá đầu vào</div>
          <div className="metric-value mono">
            {state.profile.placementScore !== null ? `${state.profile.placementScore}%` : "Chưa thi"}
          </div>
          <div className="metric-note">Xếp loại: {state.profile.currentLevel}</div>
        </div>
        <div className="metric-card">
          <div className="metric-label">Bài đã giải / Tỷ lệ AC</div>
          <div className="metric-value mono">
            {analytics.solvedCount} <span style={{ fontSize: 15, color: "var(--text-muted)" }}>({analytics.acRate}%)</span>
          </div>
          <div className="metric-note">Tổng số lần chạy/nộp: {analytics.totalAttempts}</div>
        </div>
        <div className="metric-card">
          <div className="metric-label">Tổng thời gian học</div>
          <div className="metric-value mono">{analytics.totalStudyMin} phút</div>
          <div className="metric-note">{state.studySessions.length} phiên học đã ghi nhận</div>
        </div>
        <div className="metric-card">
          <div className="metric-label">Chủ đề yếu / Thẻ SM-2</div>
          <div className="metric-value mono">
            {analytics.weakTopics.length} / {analytics.srList.length}
          </div>
          <div className="metric-note">
            Đến hạn ôn tập: {analytics.srList.filter((c) => isCardDue(c)).length}
          </div>
        </div>
      </div>

      {/* Phase Breakdown + Level 1-5 Breakdown */}
      <div className="grid-2">
        <section className="surface stack-md">
          <h2 className="section-title">
            <BarChart3 size={17} /> Tiến độ theo 8 Giai đoạn (Phase 0–7)
          </h2>
          <div className="stack-sm">
            {PHASES.map((phase) => {
              const ps = getPhaseStats(state, phase.id);
              return (
                <div key={phase.id} className="stack-sm" style={{ gap: 4 }}>
                  <div className="row-between" style={{ fontSize: 13.5 }}>
                    <Link href={`/phases/${phase.slug}`} style={{ fontWeight: 600 }}>
                      <span className="mono" style={{ color: "var(--accent-text)", marginRight: 6 }}>
                        {phase.code}
                      </span>
                      {phase.title}
                    </Link>
                    <span className="mono" style={{ fontSize: 12.5, color: "var(--text-secondary)" }}>
                      {ps.mastered}/{ps.total} ({ps.percent}%)
                    </span>
                  </div>
                  <div className="progress-track">
                    <div className="progress-fill" style={{ width: `${ps.percent}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="surface stack-md">
          <h2 className="section-title">Phân bố Bài tập đã giải (Level 1–5)</h2>
          <div className="stack-sm">
            {analytics.byLevel.map((row) => {
              const pct = row.total ? Math.round((row.done / row.total) * 100) : 0;
              return (
                <div key={row.level} className="stack-sm" style={{ gap: 4 }}>
                  <div className="row-between" style={{ fontSize: 13.5 }}>
                    <strong>
                      Level {row.level}{" "}
                      <span style={{ fontWeight: 400, color: "var(--text-secondary)" }}>
                        ({["Basic", "Application", "Intermediate", "Advanced", "Olympiad"][row.level - 1]})
                      </span>
                    </strong>
                    <span className="mono" style={{ fontSize: 12.5 }}>
                      {row.done} / {row.total} ({pct}%)
                    </span>
                  </div>
                  <div className="progress-track">
                    <div className="progress-fill" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{ borderTop: "1px solid var(--border-subtle)", paddingTop: 12 }}>
            <div style={{ fontWeight: 700, fontSize: 13.5, marginBottom: 8, color: "var(--danger)" }}>
              Danh sách Kiến thức yếu cần bù đắp ({analytics.weakTopics.length})
            </div>
            {analytics.weakTopics.length === 0 ? (
              <div style={{ fontSize: 13, color: "var(--text-secondary)" }}>
                <CheckCircle2 size={14} color="var(--success)" style={{ display: "inline", marginRight: 6 }} />
                Không có chủ đề yếu nào đang mở.
              </div>
            ) : (
              <div className="row" style={{ gap: 6 }}>
                {analytics.weakTopics.map((t) => (
                  <Link key={t.slug} href={`/lessons/${t.slug}`} className="badge badge-danger">
                    <AlertTriangle size={11} /> {t.title} →
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>

      {/* SM-2 Spaced Repetition Queue */}
      <section id="spaced-repetition" className="surface stack-md">
        <div className="row-between">
          <div>
            <h2 className="section-title" style={{ marginBottom: 2 }}>
              <RefreshCw size={17} /> Hệ thống Ôn tập Ngắt quãng (Spaced Repetition SM-2)
            </h2>
            <p style={{ fontSize: 13.5, color: "var(--text-secondary)" }}>
              Mỗi chủ đề ở trạng thái Luyện tập / Thành thạo được lập lịch ôn tập tự động theo thuật toán SM-2 (chu kỳ 1 → 3 → 7 → ... ngày).
              Hãy tự đánh giá mức độ nhớ bản chất thuật toán & code C++17 của bạn!
            </p>
          </div>
        </div>

        {analytics.srList.length === 0 ? (
          <div className="surface-subtle" style={{ fontSize: 13.5, color: "var(--text-secondary)" }}>
            Chưa có thẻ SM-2 nào. Chuyển một chủ đề sang trạng thái <strong>Luyện tập</strong> hoặc <strong>Thành thạo</strong> để tự động tạo lịch ôn tập!
          </div>
        ) : (
          <div className="stack-sm">
            {analytics.srList.map((card) => {
              const due = isCardDue(card);
              const topic = TOPIC_BY_SLUG[card.topicSlug];
              return (
                <div
                  key={card.topicSlug}
                  style={{
                    padding: "14px 16px",
                    borderRadius: "var(--radius-sm)",
                    border: `1px solid ${due ? "var(--warning)" : "var(--border-subtle)"}`,
                    background: due ? "var(--warning-soft)" : "var(--bg-canvas)",
                  }}
                  className="row-between"
                >
                  <div className="stack-sm" style={{ gap: 4 }}>
                    <div className="row">
                      <Link href={`/lessons/${card.topicSlug}`} style={{ fontWeight: 700, fontSize: 14.5 }}>
                        {topic?.title ?? card.topicSlug}
                      </Link>
                      {due ? (
                        <span className="badge badge-warning">Đến hạn ôn ngay</span>
                      ) : (
                        <span className="badge badge-success">
                          Ôn lại ngày {card.nextReviewAt.slice(0, 10)}
                        </span>
                      )}
                    </div>
                    <div className="mono" style={{ fontSize: 12, color: "var(--text-secondary)" }}>
                      Lần lặp: {card.repetitions} • Chu kỳ hiện tại: {card.intervalDays} ngày • Ease Factor: {card.easeFactor}
                    </div>
                  </div>

                  <div className="row" style={{ gap: 6 }}>
                    <button
                      type="button"
                      className="btn btn-sm btn-danger"
                      onClick={() => void gradeSM2(card.topicSlug, 1)}
                    >
                      Quên (1d)
                    </button>
                    <button
                      type="button"
                      className="btn btn-sm"
                      onClick={() => void gradeSM2(card.topicSlug, 3)}
                    >
                      Còn vấp
                    </button>
                    <button
                      type="button"
                      className="btn btn-sm btn-primary"
                      onClick={() => void gradeSM2(card.topicSlug, 5)}
                    >
                      Nhớ rất vững
                    </button>
                    <Link href={`/lessons/${card.topicSlug}`} className="btn btn-sm">
                      Xem bài <ArrowRight size={12} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Diagnostic Placement Test */}
      <section id="placement" className="stack-md">
        <h2 className="section-title">
          <Compass size={17} /> Bài kiểm tra Đánh giá Năng lực Đầu vào (Placement Diagnostic)
        </h2>
        <AssessmentRunner assessment={PLACEMENT_ASSESSMENT} />
      </section>
    </div>
  );
}
