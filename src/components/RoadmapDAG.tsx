"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Circle,
  Clock,
  Lock,
  Sparkles,
} from "lucide-react";
import { PHASES, TOPIC_BY_ID, TOPICS } from "@/data/phases-and-stages";
import { evaluateTopicUnlock } from "@/lib/prerequisite";
import type { AcademyUserState, Topic, TopicStatus } from "@/types/curriculum";

const STATUS_META: Record<
  TopicStatus,
  { label: string; badgeClass: string; icon: React.ComponentType<{ size?: number }> }
> = {
  not_started: { label: "Chưa học", badgeClass: "badge", icon: Circle },
  learning: { label: "Đang học", badgeClass: "badge badge-info", icon: Clock },
  practicing: { label: "Luyện tập", badgeClass: "badge badge-warning", icon: Sparkles },
  mastered: { label: "Thành thạo", badgeClass: "badge badge-success", icon: CheckCircle2 },
};

const TIER_LABEL: Record<Topic["tier"], string> = {
  foundation: "Cơ bản",
  advanced: "Nâng cao",
  olympiad: "Chuyên sâu Olympic",
};

export function RoadmapDAG({ state }: { state: AcademyUserState }) {
  const [selectedSlug, setSelectedSlug] = useState<string>("prefix-sum-diff");
  const [tierFilter, setTierFilter] = useState<string>("all");
  const [onlyFlagship, setOnlyFlagship] = useState(false);

  const evaluatedMap = useMemo(() => {
    const map: Record<string, ReturnType<typeof evaluateTopicUnlock>> = {};
    for (const t of TOPICS) {
      map[t.slug] = evaluateTopicUnlock(state, t);
    }
    return map;
  }, [state]);

  const selectedTopic = TOPICS.find((t) => t.slug === selectedSlug) ?? TOPICS[0];
  const selectedEval = evaluatedMap[selectedTopic.slug];

  const relatedDownstream = useMemo(() => {
    return TOPICS.filter((t) => t.prerequisiteIds.includes(selectedTopic.id));
  }, [selectedTopic.id]);

  return (
    <div className="stack-md">
      {/* Controls */}
      <div className="row-between surface" style={{ padding: "14px 18px" }}>
        <div className="row">
          <span style={{ fontSize: 13, fontWeight: 600, color: "var(--text-secondary)" }}>
            Cấp độ kiến thức:
          </span>
          {[
            { id: "all", label: "Tất cả (71)" },
            { id: "foundation", label: "Cơ bản" },
            { id: "advanced", label: "Nâng cao" },
            { id: "olympiad", label: "Chuyên sâu Olympic" },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              className={`btn btn-sm ${tierFilter === opt.id ? "btn-primary" : ""}`}
              onClick={() => setTierFilter(opt.id)}
            >
              {opt.label}
            </button>
          ))}
        </div>
        <label className="row" style={{ fontSize: 13, cursor: "pointer" }}>
          <input
            type="checkbox"
            checked={onlyFlagship}
            onChange={(e) => setOnlyFlagship(e.target.checked)}
          />
          <span>Chỉ hiện bài giảng chuyên sâu đầy đủ mô phỏng</span>
        </label>
      </div>

      {/* Inspector Card for Selected Node in DAG */}
      <div className="surface" style={{ borderLeft: "4px solid var(--accent)" }}>
        <div className="row-between" style={{ alignItems: "flex-start" }}>
          <div className="stack-sm" style={{ flex: 1, minWidth: 260 }}>
            <div className="row">
              <span className="badge badge-accent mono">
                {PHASES.find((p) => p.id === selectedTopic.phaseId)?.code}
              </span>
              <span className="badge">{TIER_LABEL[selectedTopic.tier]}</span>
              {selectedTopic.hasFullDeepLesson && (
                <span className="badge badge-info">Bài giảng đầy đủ A–G + Mô phỏng</span>
              )}
              <span className={STATUS_META[selectedEval.status].badgeClass}>
                {STATUS_META[selectedEval.status].label}
              </span>
              {!selectedEval.unlocked && (
                <span className="badge badge-danger">
                  <Lock size={12} /> Chưa mở khóa tiên quyết
                </span>
              )}
            </div>
            <h2 style={{ fontSize: 19, fontWeight: 750 }}>{selectedTopic.title}</h2>
            <p style={{ fontSize: 13.5, color: "var(--text-secondary)" }}>
              {selectedTopic.subtitle}
            </p>
            <div className="row" style={{ gap: 18, marginTop: 4, fontSize: 13 }}>
              <div>
                <span style={{ color: "var(--text-muted)", fontWeight: 600 }}>Tiên quyết: </span>
                {selectedTopic.prerequisiteIds.length === 0 ? (
                  <span>Không yêu cầu (Điểm khởi đầu)</span>
                ) : (
                  selectedTopic.prerequisiteIds.map((pid, idx) => {
                    const pt = TOPIC_BY_ID[pid];
                    if (!pt) return null;
                    const missing = selectedEval.missingPrerequisites.some(
                      (m) => m.id === pid
                    );
                    return (
                      <React.Fragment key={pid}>
                        {idx > 0 && " • "}
                        <button
                          type="button"
                          onClick={() => setSelectedSlug(pt.slug)}
                          style={{
                            background: "none",
                            border: "none",
                            padding: 0,
                            cursor: "pointer",
                            textDecoration: "underline",
                            color: missing ? "var(--danger)" : "var(--success)",
                            fontWeight: 600,
                          }}
                        >
                          {pt.title}
                        </button>
                      </React.Fragment>
                    );
                  })
                )}
              </div>
              {relatedDownstream.length > 0 && (
                <div>
                  <span style={{ color: "var(--text-muted)", fontWeight: 600 }}>Mở khóa cho: </span>
                  {relatedDownstream.slice(0, 3).map((dt, idx) => (
                    <React.Fragment key={dt.id}>
                      {idx > 0 && ", "}
                      <button
                        type="button"
                        onClick={() => setSelectedSlug(dt.slug)}
                        style={{
                          background: "none",
                          border: "none",
                          padding: 0,
                          cursor: "pointer",
                          color: "var(--accent-text)",
                          fontWeight: 600,
                        }}
                      >
                        {dt.title}
                      </button>
                    </React.Fragment>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="row">
            <Link
              href={`/lessons/${selectedTopic.slug}`}
              className="btn btn-primary"
            >
              Mở bài giảng <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>

      {/* 8-Phase Interactive Knowledge Tree Columns */}
      <div className="stack-md">
        {PHASES.map((phase) => {
          const phaseTopics = TOPICS.filter((t) => {
            if (t.phaseId !== phase.id) return false;
            if (tierFilter !== "all" && t.tier !== tierFilter) return false;
            if (onlyFlagship && !t.hasFullDeepLesson) return false;
            return true;
          });
          if (phaseTopics.length === 0) return null;

          return (
            <section key={phase.id} className="surface stack-sm">
              <div className="row-between">
                <div>
                  <div className="row">
                    <span className="badge badge-accent mono">{phase.code}</span>
                    <Link
                      href={`/phases/${phase.slug}`}
                      style={{ fontWeight: 750, fontSize: 16 }}
                    >
                      {phase.title}
                    </Link>
                  </div>
                  <div style={{ fontSize: 13, color: "var(--text-secondary)", marginTop: 2 }}>
                    {phase.subtitle}
                  </div>
                </div>
                <Link href={`/phases/${phase.slug}`} className="btn btn-sm">
                  Chi tiết giai đoạn <ArrowRight size={13} />
                </Link>
              </div>

              <div className="grid-3" style={{ marginTop: 8 }}>
                {phaseTopics.map((topic) => {
                  const ev = evaluatedMap[topic.slug];
                  const isSelected = topic.slug === selectedSlug;
                  const isPrereqOfSelected = selectedTopic.prerequisiteIds.includes(topic.id);
                  const isChildOfSelected = topic.prerequisiteIds.includes(selectedTopic.id);
                  const StatusIcon = STATUS_META[ev.status].icon;

                  return (
                    <div
                      key={topic.id}
                      onClick={() => setSelectedSlug(topic.slug)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") setSelectedSlug(topic.slug);
                      }}
                      style={{
                        padding: "12px 14px",
                        borderRadius: "var(--radius-sm)",
                        border: `1.5px solid ${
                          isSelected
                            ? "var(--accent)"
                            : isPrereqOfSelected
                              ? "var(--warning)"
                              : isChildOfSelected
                                ? "var(--info)"
                                : "var(--border-subtle)"
                        }`,
                        background: isSelected
                          ? "var(--accent-soft)"
                          : "var(--bg-canvas)",
                        cursor: "pointer",
                        opacity: ev.unlocked ? 1 : 0.72,
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        gap: 8,
                      }}
                    >
                      <div className="row-between" style={{ gap: 6 }}>
                        <span className="row" style={{ gap: 5, fontSize: 11.5, fontWeight: 600 }}>
                          {ev.unlocked ? (
                            <StatusIcon size={13} />
                          ) : (
                            <Lock size={13} />
                          )}
                          <span>{STATUS_META[ev.status].label}</span>
                        </span>
                        <span className="row" style={{ gap: 4 }}>
                          {ev.weaknessFlag && (
                            <span className="badge badge-danger" title="Kiến thức yếu cần ôn lại">
                              <AlertTriangle size={11} /> Yếu
                            </span>
                          )}
                          {topic.hasFullDeepLesson && (
                            <span className="badge badge-accent" style={{ fontSize: 10.5 }}>
                              A–G
                            </span>
                          )}
                        </span>
                      </div>

                      <div style={{ fontWeight: 650, fontSize: 13.5, lineHeight: 1.35 }}>
                        {topic.title}
                      </div>

                      <div className="row-between" style={{ fontSize: 11.5, color: "var(--text-muted)" }}>
                        <span>{TIER_LABEL[topic.tier]} • {topic.estimatedHours}h</span>
                        <Link
                          href={`/lessons/${topic.slug}`}
                          onClick={(e) => e.stopPropagation()}
                          style={{ color: "var(--accent-text)", fontWeight: 600 }}
                        >
                          Học →
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
