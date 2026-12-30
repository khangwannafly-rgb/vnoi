"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Code2,
  Compass,
  RefreshCw,
  Timer,
} from "lucide-react";
import { useAcademy } from "@/components/AcademyProvider";
import {
  PHASES,
  TOPIC_BY_SLUG,
  TOPICS,
  TRAINING_STAGES,
} from "@/data/phases-and-stages";
import { ALL_PROBLEMS } from "@/data/problems";
import {
  getPhaseStats,
  getRecommendedNextTopics,
  getStageStats,
} from "@/lib/prerequisite";
import { isCardDue } from "@/lib/sm2";

export default function DashboardPage() {
  const { state, loading } = useAcademy();

  const metrics = useMemo(() => {
    if (!state) return null;
    let mastered = 0;
    let learning = 0;
    let practicing = 0;
    const weakTopics: string[] = [];

    for (const t of TOPICS) {
      const p = state.topicProgress[t.slug];
      if (!p) continue;
      if (p.status === "mastered") mastered++;
      else if (p.status === "practicing") practicing++;
      else if (p.status === "learning") learning++;
      if (p.weaknessFlag && p.status !== "mastered") weakTopics.push(t.slug);
    }

    const logs = Object.values(state.problemLogs);
    const solvedCount = logs.filter((l) => l.status === "solved").length;
    const totalAttempts = logs.reduce((acc, l) => acc + l.attemptsCount, 0);
    const totalAccepted = logs.reduce((acc, l) => acc + l.acceptedCount, 0);
    const acRate =
      totalAttempts > 0 ? Math.round((totalAccepted / totalAttempts) * 100) : 0;

    const totalMinutes = state.studySessions.reduce(
      (acc, s) => acc + s.durationMinutes,
      0
    );

    const dueCards = Object.values(state.srCards).filter((c) => isCardDue(c));
    const recommended = getRecommendedNextTopics(state, 4);

    return {
      mastered,
      learning,
      practicing,
      notStarted: TOPICS.length - mastered - learning - practicing,
      weakTopics,
      solvedCount,
      acRate,
      totalMinutes,
      dueCards,
      recommended,
    };
  }, [state]);

  if (loading || !state || !metrics) {
    return (
      <div className="page-content">
        <div className="surface">Đang tải dữ liệu học tập từ SQLite...</div>
      </div>
    );
  }

  return (
    <div className="page-content stack-lg">
      <div className="page-header">
        <div>
          <h1 className="page-title">HSG Informatics Academy</h1>
          <p className="page-subtitle">
            Xin chào <strong>{state.profile.displayName}</strong> — Trình độ hiện tại:{" "}
            <span className="badge badge-accent">{state.profile.currentLevel}</span>.
            Mọi bài học được liên kết theo đồ thị tiên quyết để bạn xây nền tảng vững chắc tới kỳ thi HSGQG.
          </p>
        </div>
        <div className="row">
          <Link href="/analytics#placement" className="btn">
            <Compass size={15} />
            {state.profile.placementCompleted ? "Xem kết quả đầu vào" : "Làm bài Đánh giá đầu vào"}
          </Link>
          <Link href="/roadmap" className="btn btn-primary">
            Mở Roadmap DAG <ArrowRight size={15} />
          </Link>
        </div>
      </div>

      {/* Placement Test Banner if not yet taken */}
      {!state.profile.placementCompleted && (
        <div className="callout row-between">
          <div style={{ maxWidth: 740 }}>
            <div style={{ fontWeight: 700, fontSize: 15 }}>
              Chưa thực hiện Bài Đánh giá Năng lực Đầu vào
            </div>
            <p style={{ fontSize: 13.5, color: "var(--text-secondary)", marginTop: 2 }}>
              Hoàn thành bài kiểm tra 12 câu (Phase 0–6) để hệ thống xác định chính xác cấp độ (Beginner → Olympiad Level),
              mở khóa các giai đoạn bạn đã nắm vững và khoanh vùng lỗ hổng kiến thức cần bù ngay.
            </p>
          </div>
          <Link href="/analytics#placement" className="btn btn-primary">
            Bắt đầu kiểm tra ngay <ArrowRight size={15} />
          </Link>
        </div>
      )}

      {/* Key Metrics */}
      <div className="grid-4">
        <div className="metric-card">
          <div className="metric-label">Chủ đề đã hoàn thành</div>
          <div className="metric-value mono">
            {metrics.mastered} <span style={{ fontSize: 15, color: "var(--text-muted)" }}>/ {TOPICS.length}</span>
          </div>
          <div className="metric-note">
            Đang học: {metrics.learning} • Luyện tập: {metrics.practicing}
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-label">Bài tập đã giải (AC)</div>
          <div className="metric-value mono">
            {metrics.solvedCount} <span style={{ fontSize: 15, color: "var(--text-muted)" }}>/ {ALL_PROBLEMS.length}</span>
          </div>
          <div className="metric-note">
            Tỷ lệ AC: <strong className="mono">{metrics.acRate}%</strong>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-label">Thời gian học tích lũy</div>
          <div className="metric-value mono">
            {(metrics.totalMinutes / 60).toFixed(1)}h
          </div>
          <div className="metric-note">
            Mục tiêu: {state.profile.preferences.dailyGoalMinutes} phút/ngày
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-label">Ôn tập Spaced Repetition</div>
          <div className="metric-value mono" style={{ color: metrics.dueCards.length > 0 ? "var(--warning)" : "var(--success)" }}>
            {metrics.dueCards.length}
          </div>
          <div className="metric-note">
            {metrics.dueCards.length > 0 ? "Chủ đề đến hạn ôn tập SM-2" : "Đã hoàn thành ôn tập hôm nay"}
          </div>
        </div>
      </div>

      {/* Main 2-column action area */}
      <div className="grid-2">
        {/* Recommended Next Lessons */}
        <section className="surface stack-md">
          <div className="row-between">
            <h2 className="section-title" style={{ marginBottom: 0 }}>
              <BookOpen size={17} /> Bài học đề xuất tiếp theo
            </h2>
            <Link href="/roadmap" style={{ fontSize: 13, color: "var(--accent-text)", fontWeight: 600 }}>
              Xem toàn bộ 71 chủ đề →
            </Link>
          </div>
          <div className="stack-sm">
            {metrics.recommended.map((item) => (
              <Link
                key={item.topic.slug}
                href={`/lessons/${item.topic.slug}`}
                style={{
                  padding: "12px 14px",
                  border: "1px solid var(--border-subtle)",
                  borderRadius: "var(--radius-sm)",
                  background: "var(--bg-canvas)",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 12,
                }}
              >
                <div style={{ minWidth: 0 }}>
                  <div className="row" style={{ gap: 6, marginBottom: 3 }}>
                    <span className="badge badge-accent mono" style={{ fontSize: 10.5 }}>
                      {PHASES.find((p) => p.id === item.topic.phaseId)?.code}
                    </span>
                    {item.weaknessFlag && (
                      <span className="badge badge-danger">Cần củng cố</span>
                    )}
                    {item.topic.hasFullDeepLesson && (
                      <span className="badge badge-info">Đầy đủ A–G</span>
                    )}
                  </div>
                  <div style={{ fontWeight: 650, fontSize: 14 }}>{item.topic.title}</div>
                  <div style={{ fontSize: 12.5, color: "var(--text-secondary)" }}>
                    {item.topic.subtitle}
                  </div>
                </div>
                <ArrowRight size={16} style={{ flexShrink: 0, color: "var(--accent-text)" }} />
              </Link>
            ))}
          </div>
        </section>

        {/* Weaknesses & SM-2 Due Review */}
        <section className="surface stack-md">
          <div className="row-between">
            <h2 className="section-title" style={{ marginBottom: 0 }}>
              <RefreshCw size={17} /> Kiến thức yếu & Hàng đợi SM-2
            </h2>
            <Link href="/analytics#spaced-repetition" style={{ fontSize: 13, color: "var(--accent-text)", fontWeight: 600 }}>
              Mở trang ôn tập →
            </Link>
          </div>

          {metrics.dueCards.length > 0 && (
            <div className="stack-sm">
              <div style={{ fontSize: 12.5, fontWeight: 700, color: "var(--warning)" }}>
                Đến hạn ôn tập lặp lại ngắt quãng (SM-2):
              </div>
              {metrics.dueCards.slice(0, 3).map((card) => {
                const t = TOPIC_BY_SLUG[card.topicSlug];
                return (
                  <div
                    key={card.topicSlug}
                    className="row-between"
                    style={{
                      padding: "10px 12px",
                      borderRadius: "var(--radius-sm)",
                      background: "var(--warning-soft)",
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 650, fontSize: 13.5 }}>
                        {t?.title ?? card.topicSlug}
                      </div>
                      <div style={{ fontSize: 12, color: "var(--text-secondary)" }}>
                        Chu kỳ hiện tại: {card.intervalDays} ngày • EF = {card.easeFactor}
                      </div>
                    </div>
                    <Link href="/analytics#spaced-repetition" className="btn btn-sm btn-primary">
                      Ôn ngay
                    </Link>
                  </div>
                );
              })}
            </div>
          )}

          <div className="stack-sm">
            <div style={{ fontSize: 12.5, fontWeight: 700, color: "var(--danger)" }}>
              Chủ đề đánh dấu yếu ({metrics.weakTopics.length}):
            </div>
            {metrics.weakTopics.length === 0 ? (
              <div className="surface-subtle" style={{ fontSize: 13.5, color: "var(--text-secondary)" }}>
                <CheckCircle2 size={14} style={{ display: "inline", marginRight: 6, color: "var(--success)" }} />
                Chưa có chủ đề nào bị cảnh báo yếu. Hãy làm bài đánh giá đầu vào hoặc kiểm tra cuối chương để kiểm chứng!
              </div>
            ) : (
              metrics.weakTopics.map((slug) => (
                <Link
                  key={slug}
                  href={`/lessons/${slug}`}
                  className="row-between"
                  style={{
                    padding: "10px 12px",
                    borderRadius: "var(--radius-sm)",
                    border: "1px solid var(--border-subtle)",
                  }}
                >
                  <span className="row" style={{ fontSize: 13.5, fontWeight: 600 }}>
                    <AlertTriangle size={14} color="var(--danger)" />
                    {TOPIC_BY_SLUG[slug]?.title ?? slug}
                  </span>
                  <span style={{ fontSize: 12.5, color: "var(--accent-text)", fontWeight: 600 }}>
                    Ôn lại →
                  </span>
                </Link>
              ))
            )}
          </div>
        </section>
      </div>

      {/* 5 HSGQG Training Stages */}
      <section className="surface stack-md">
        <div className="row-between">
          <div>
            <h2 className="section-title" style={{ marginBottom: 2 }}>
              Lộ trình Luyện thi HSGQG theo 5 Chặng
            </h2>
            <p style={{ fontSize: 13.5, color: "var(--text-secondary)" }}>
              Mỗi chặng có mục tiêu đầu ra, chủ đề bắt buộc, bài tập chuẩn và bài kiểm tra điều kiện qua chặng.
            </p>
          </div>
          <Link href="/roadmap?view=stages" className="btn btn-sm">
            Chi tiết 5 chặng <ArrowRight size={13} />
          </Link>
        </div>

        <div className="stack-sm">
          {TRAINING_STAGES.map((stage) => {
            const st = getStageStats(state, stage.id);
            return (
              <div
                key={stage.id}
                style={{
                  padding: "12px 14px",
                  border: "1px solid var(--border-subtle)",
                  borderRadius: "var(--radius-sm)",
                  background: "var(--bg-canvas)",
                }}
                className="stack-sm"
              >
                <div className="row-between">
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 14.5 }}>{stage.title}</div>
                    <div style={{ fontSize: 12.5, color: "var(--text-secondary)" }}>
                      {stage.subtitle}
                    </div>
                  </div>
                  <div className="row">
                    <span className="mono" style={{ fontWeight: 700, fontSize: 13.5 }}>
                      {st.percent}%
                    </span>
                    <span className="badge">
                      {st.masteredRequired}/{st.totalRequired} cốt lõi
                    </span>
                  </div>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${st.percent}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 8-Phase Progress Overview + Quick Action Strip */}
      <section className="stack-md">
        <div className="row-between">
          <h2 className="section-title" style={{ marginBottom: 0 }}>
            Tiến độ 8 Giai đoạn Học thuật (Phase 0 → Phase 7)
          </h2>
          <div className="row">
            <Link href="/problems" className="btn btn-sm">
              <Code2 size={14} /> Kho 196 Bài tập
            </Link>
            <Link href="/contest" className="btn btn-sm">
              <Timer size={14} /> Thi thử 180 phút
            </Link>
          </div>
        </div>

        <div className="grid-4">
          {PHASES.map((phase) => {
            const ps = getPhaseStats(state, phase.id);
            return (
              <Link
                key={phase.id}
                href={`/phases/${phase.slug}`}
                className="surface stack-sm"
                style={{ padding: 16 }}
              >
                <div className="row-between">
                  <span className="badge badge-accent mono">{phase.code}</span>
                  <span className="mono" style={{ fontSize: 12.5, fontWeight: 700 }}>
                    {ps.percent}%
                  </span>
                </div>
                <div style={{ fontWeight: 700, fontSize: 14.5 }}>{phase.title}</div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${ps.percent}%` }} />
                </div>
                <div className="row-between" style={{ fontSize: 12, color: "var(--text-muted)" }}>
                  <span>{ps.mastered}/{ps.total} chủ đề</span>
                  <span className="row" style={{ gap: 4 }}>
                    <Clock size={12} /> {phase.estimatedHours}h
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
