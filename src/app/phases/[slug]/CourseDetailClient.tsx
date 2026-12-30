"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Lock,
} from "lucide-react";
import { useAcademy } from "@/components/AcademyProvider";
import { AssessmentRunner } from "@/components/AssessmentRunner";
import { CHAPTER_EXAMS } from "@/data/assessments";
import {
  getTopicsByPhase,
  PHASE_BY_ID,
  PHASE_BY_SLUG,
  PHASES,
  TOPIC_BY_ID,
  TRAINING_STAGES,
} from "@/data/phases-and-stages";
import { evaluateTopicUnlock, getPhaseStats } from "@/lib/prerequisite";
import type { TopicStatus } from "@/types/curriculum";

export default function CourseDetailPage() {
  const params = useParams<{ slug: string }>();
  const { state, setTopicStatus } = useAcademy();
  const [showExam, setShowExam] = useState(false);

  const phase = PHASE_BY_SLUG[params.slug] ?? PHASES[0];
  const topics = useMemo(() => getTopicsByPhase(phase.id), [phase.id]);
  const stage = TRAINING_STAGES.find((s) => s.id === phase.stageId);
  const exam = CHAPTER_EXAMS.find(
    (e) => e.phaseId === phase.id || e.id === stage?.examId
  );

  useEffect(() => {
    if (typeof window === "undefined") return;
    const syncHash = () => {
      if (window.location.hash === "#chapter-exam") {
        setShowExam(true);
        setTimeout(() => {
          document.getElementById("chapter-exam")?.scrollIntoView({ behavior: "smooth" });
        }, 120);
      } else {
        setShowExam(false);
      }
    };
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, [phase.id]);

  if (!state) {
    return (
      <div className="page-content">
        <div className="surface">Đang tải thông tin giai đoạn...</div>
      </div>
    );
  }

  const stats = getPhaseStats(state, phase.id);

  return (
    <div className="page-content stack-lg">
      {/* Phase Switcher Strip */}
      <div className="row" style={{ gap: 6 }}>
        {PHASES.map((p) => (
          <Link
            key={p.id}
            href={`/phases/${p.slug}`}
            className={`btn btn-sm ${p.slug === phase.slug ? "btn-primary" : ""}`}
          >
            {p.code}
          </Link>
        ))}
      </div>

      {/* Phase Header */}
      <div className="page-header">
        <div>
          <div className="row" style={{ marginBottom: 6 }}>
            <span className="badge badge-accent mono">{phase.code}</span>
            {stage && <span className="badge">{stage.title}</span>}
            <span className="badge">
              <Clock size={12} /> ~{phase.estimatedHours} giờ học
            </span>
          </div>
          <h1 className="page-title">{phase.title}</h1>
          <p className="page-subtitle">{phase.summary}</p>
        </div>

        <div style={{ minWidth: 220 }} className="stack-sm">
          <div className="row-between" style={{ fontSize: 13 }}>
            <span>Hoàn thành giai đoạn</span>
            <strong className="mono">{stats.percent}%</strong>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${stats.percent}%` }} />
          </div>
          <div style={{ fontSize: 12, color: "var(--text-muted)" }}>
            Thành thạo: {stats.mastered}/{stats.total} • Đang học: {stats.learning + stats.practicing}
          </div>
        </div>
      </div>

      {/* Prerequisite Phases */}
      {phase.prerequisitePhaseIds.length > 0 && (
        <div className="surface-subtle row" style={{ fontSize: 13.5 }}>
          <strong style={{ color: "var(--text-secondary)" }}>Giai đoạn tiên quyết:</strong>
          {phase.prerequisitePhaseIds.map((pid) => {
            const pre = PHASE_BY_ID[pid];
            if (!pre) return null;
            return (
              <Link key={pid} href={`/phases/${pre.slug}`} className="badge badge-info">
                {pre.code}: {pre.title} →
              </Link>
            );
          })}
        </div>
      )}

      {/* Topics Ordered List */}
      <section className="stack-md">
        <div className="row-between">
          <h2 className="section-title" style={{ marginBottom: 0 }}>
            <BookOpen size={17} /> Danh sách Chủ đề theo thứ tự tiên quyết ({topics.length} bài giảng)
          </h2>
          {exam && (
            <a
              href="#chapter-exam"
              onClick={() => setShowExam(true)}
              className="btn btn-sm btn-primary"
            >
              <ClipboardCheck size={14} /> Kiểm tra cuối chương
            </a>
          )}
        </div>

        <div className="stack-sm">
          {topics.map((topic, idx) => {
            const ev = evaluateTopicUnlock(state, topic);
            return (
              <div
                key={topic.id}
                className="surface row-between"
                style={{
                  padding: "16px 18px",
                  opacity: ev.unlocked ? 1 : 0.78,
                  alignItems: "flex-start",
                }}
              >
                <div className="stack-sm" style={{ flex: 1, minWidth: 260 }}>
                  <div className="row" style={{ gap: 6 }}>
                    <span className="mono" style={{ fontWeight: 700, color: "var(--text-muted)", fontSize: 13 }}>
                      #{idx + 1}
                    </span>
                    <span className="badge">
                      {topic.tier === "foundation"
                        ? "Cơ bản"
                        : topic.tier === "advanced"
                          ? "Nâng cao"
                          : "Chuyên sâu Olympic"}
                    </span>
                    {topic.hasFullDeepLesson && (
                      <span className="badge badge-accent">Chuyên sâu A–G + Mô phỏng</span>
                    )}
                    {!ev.unlocked && (
                      <span className="badge badge-danger">
                        <Lock size={11} /> Cần hoàn thành tiên quyết
                      </span>
                    )}
                  </div>

                  <Link
                    href={`/lessons/${topic.slug}`}
                    style={{ fontWeight: 750, fontSize: 16 }}
                  >
                    {topic.title}
                  </Link>
                  <div style={{ fontSize: 13.5, color: "var(--text-secondary)" }}>
                    {topic.subtitle}
                  </div>

                  {topic.prerequisiteIds.length > 0 && (
                    <div style={{ fontSize: 12.5, color: "var(--text-muted)" }}>
                      Tiên quyết:{" "}
                      {topic.prerequisiteIds
                        .map((id) => TOPIC_BY_ID[id]?.title)
                        .filter(Boolean)
                        .join(" • ")}
                    </div>
                  )}
                </div>

                <div className="row" style={{ gap: 8 }}>
                  <select
                    aria-label={`Trạng thái học ${topic.title}`}
                    className="select"
                    style={{ width: 148 }}
                    value={ev.status}
                    onChange={(e) =>
                      void setTopicStatus(topic.slug, e.target.value as TopicStatus)
                    }
                  >
                    <option value="not_started">Chưa học</option>
                    <option value="learning">Đang học</option>
                    <option value="practicing">Đang luyện tập</option>
                    <option value="mastered">Thành thạo</option>
                  </select>
                  <Link href={`/lessons/${topic.slug}`} className="btn btn-primary btn-sm">
                    Vào bài học <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Chapter Exam Section */}
      {exam && (
        <section id="chapter-exam" className="stack-md">
          <div className="row-between">
            <h2 className="section-title" style={{ marginBottom: 0 }}>
              <CheckCircle2 size={17} /> Hệ thống Kiểm tra cuối chương
            </h2>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => setShowExam((v) => !v)}
            >
              {showExam ? "Thu gọn bài kiểm tra" : "Mở bài kiểm tra cuối chương"}
            </button>
          </div>
          {showExam ? (
            <AssessmentRunner assessment={exam} />
          ) : (
            <div className="surface row-between">
              <div>
                <div style={{ fontWeight: 700 }}>{exam.title}</div>
                <div style={{ fontSize: 13.5, color: "var(--text-secondary)", marginTop: 2 }}>
                  {exam.subtitle} • Chuẩn đạt: &ge; {exam.passingPercent}%
                </div>
              </div>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setShowExam(true)}
              >
                Làm bài kiểm tra ({exam.questions.length} câu)
              </button>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
