"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, GitBranch, Layers } from "lucide-react";
import { useAcademy } from "@/components/AcademyProvider";
import { RoadmapDAG } from "@/components/RoadmapDAG";
import { CHAPTER_EXAMS } from "@/data/assessments";
import {
  PHASE_BY_ID,
  TOPIC_BY_SLUG,
  TRAINING_STAGES,
} from "@/data/phases-and-stages";
import { PROBLEM_BY_SLUG } from "@/data/problems";
import { getStageStats } from "@/lib/prerequisite";

export default function RoadmapPage() {
  const { state, loading } = useAcademy();
  const [view, setView] = useState<"dag" | "stages">("dag");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    if (params.get("view") === "stages") {
      setView("stages");
    }
  }, []);

  if (loading || !state) {
    return (
      <div className="page-content">
        <div className="surface">Đang tải lộ trình học tập...</div>
      </div>
    );
  }

  return (
    <div className="page-content wide stack-md">
      <div className="page-header">
        <div>
          <h1 className="page-title">Lộ trình Tin học HSGQG (Master Roadmap)</h1>
          <p className="page-subtitle">
            71 chủ đề được sắp xếp chặt chẽ theo đồ thị quan hệ tiên quyết thực tế (DAG) — không nhảy cóc kiến thức,
            liên kết trực tiếp từ C++17 cơ bản tới Chiến lược phòng thi Quốc gia.
          </p>
        </div>
        <div className="row">
          <button
            type="button"
            className={`btn ${view === "dag" ? "btn-primary" : ""}`}
            onClick={() => setView("dag")}
          >
            <GitBranch size={15} /> Cây Kiến thức (8 Phases DAG)
          </button>
          <button
            type="button"
            className={`btn ${view === "stages" ? "btn-primary" : ""}`}
            onClick={() => setView("stages")}
          >
            <Layers size={15} /> 5 Chặng luyện thi HSGQG
          </button>
        </div>
      </div>

      {view === "dag" ? (
        <RoadmapDAG state={state} />
      ) : (
        <div className="stack-md">
          {TRAINING_STAGES.map((stage) => {
            const st = getStageStats(state, stage.id);
            return (
              <section key={stage.id} className="surface stack-md">
                <div className="row-between">
                  <div>
                    <div className="row" style={{ marginBottom: 4 }}>
                      <span className="badge badge-accent mono">CHẶNG {stage.order}</span>
                      {stage.phaseIds.map((pid) => (
                        <Link
                          key={pid}
                          href={`/phases/${PHASE_BY_ID[pid]?.slug}`}
                          className="badge"
                        >
                          {PHASE_BY_ID[pid]?.code}: {PHASE_BY_ID[pid]?.title}
                        </Link>
                      ))}
                    </div>
                    <h2 style={{ fontSize: 19, fontWeight: 750 }}>{stage.title}</h2>
                    <p style={{ fontSize: 13.5, color: "var(--text-secondary)", marginTop: 2 }}>
                      {stage.subtitle}
                    </p>
                  </div>
                  <div style={{ minWidth: 180 }}>
                    <div className="row-between" style={{ fontSize: 13, marginBottom: 6 }}>
                      <span>Tiến độ cốt lõi</span>
                      <strong className="mono">{st.percent}%</strong>
                    </div>
                    <div className="progress-track">
                      <div className="progress-fill" style={{ width: `${st.percent}%` }} />
                    </div>
                  </div>
                </div>

                <div className="grid-2">
                  <div className="surface-subtle stack-sm">
                    <div style={{ fontWeight: 700, fontSize: 13.5 }}>Mục tiêu đầu ra</div>
                    <ul style={{ paddingLeft: 18, fontSize: 13.5, color: "var(--text-secondary)" }}>
                      {stage.outcomes.map((o, i) => (
                        <li key={i} style={{ marginBottom: 4 }}>{o}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="surface-subtle stack-sm">
                    <div style={{ fontWeight: 700, fontSize: 13.5 }}>Tiêu chí chuyển chặng tiếp theo</div>
                    <ul style={{ paddingLeft: 18, fontSize: 13.5, color: "var(--text-secondary)" }}>
                      {stage.passingCriteria.map((c, i) => (
                        <li key={i} style={{ marginBottom: 4 }}>{c}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="grid-2">
                  <div className="stack-sm">
                    <div style={{ fontWeight: 700, fontSize: 13.5 }}>Kiến thức bắt buộc</div>
                    <div className="row" style={{ gap: 6 }}>
                      {stage.requiredTopicSlugs.map((slug) => {
                        const done = state.topicProgress[slug]?.status === "mastered";
                        return (
                          <Link
                            key={slug}
                            href={`/lessons/${slug}`}
                            className={`badge ${done ? "badge-success" : ""}`}
                          >
                            {done && <CheckCircle2 size={12} />}
                            {TOPIC_BY_SLUG[slug]?.title ?? slug}
                          </Link>
                        );
                      })}
                    </div>
                  </div>

                  <div className="stack-sm">
                    <div style={{ fontWeight: 700, fontSize: 13.5 }}>Bài tập chuẩn bắt buộc</div>
                    <div className="row" style={{ gap: 6 }}>
                      {stage.requiredProblemSlugs.map((slug) => {
                        const solved = state.problemLogs[slug]?.status === "solved";
                        return (
                          <Link
                            key={slug}
                            href={`/practice/${slug}`}
                            className={`badge ${solved ? "badge-success" : "badge-info"}`}
                          >
                            {solved && <CheckCircle2 size={12} />}
                            {PROBLEM_BY_SLUG[slug]?.title ?? slug}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="row-between" style={{ paddingTop: 6, borderTop: "1px solid var(--border-subtle)" }}>
                  <span style={{ fontSize: 13, color: "var(--text-secondary)" }}>
                    Bài kiểm tra cuối chặng:{" "}
                    <strong>
                      {CHAPTER_EXAMS.find((e) => e.id === stage.examId)?.title ?? stage.examId}
                    </strong>
                  </span>
                  <Link
                    href={`/phases/${PHASE_BY_ID[stage.phaseIds[stage.phaseIds.length - 1]]?.slug}#chapter-exam`}
                    className="btn btn-sm btn-primary"
                  >
                    Làm bài kiểm tra cuối chặng <ArrowRight size={13} />
                  </Link>
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
