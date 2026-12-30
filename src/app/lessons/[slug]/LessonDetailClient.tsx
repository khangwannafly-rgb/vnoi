"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bug,
  CheckCircle2,
  Clock,
  ExternalLink,
  Lock,
  Sparkles,
} from "lucide-react";
import { useAcademy } from "@/components/AcademyProvider";
import { AlgorithmVisualizer } from "@/components/AlgorithmVisualizer";
import { CodeBlock } from "@/components/CodeBlock";
import { MathText } from "@/components/MathText";
import { getLessonByTopicSlug } from "@/data/lessons";
import {
  PHASE_BY_ID,
  TOPIC_BY_ID,
  TOPIC_BY_SLUG,
} from "@/data/phases-and-stages";
import { PROBLEM_BY_SLUG } from "@/data/problems";
import { evaluateTopicUnlock } from "@/lib/prerequisite";
import type { TopicStatus } from "@/types/curriculum";

const SECTIONS = [
  { id: "A", label: "A. Giới thiệu" },
  { id: "B", label: "B. Lý thuyết" },
  { id: "C", label: "C. Mô phỏng" },
  { id: "D", label: "D. Code C++17" },
  { id: "E", label: "E. Phân tích" },
  { id: "F", label: "F. So sánh" },
  { id: "G", label: "G. Bài tập (10+)" },
];

export default function LessonDetailPage() {
  const params = useParams<{ slug: string }>();
  const { state, setTopicStatus, logStudySession } = useAcademy();
  const [activeTab, setActiveTab] = useState<string>("ALL");
  const [activeCodeIdx, setActiveCodeIdx] = useState(0);
  const [loggedMsg, setLoggedMsg] = useState<string | null>(null);

  useEffect(() => {
    setActiveTab("ALL");
    setActiveCodeIdx(0);
  }, [params.slug]);

  const topic = TOPIC_BY_SLUG[params.slug];
  const lesson = getLessonByTopicSlug(params.slug);

  const problems = useMemo(() => {
    if (!lesson) return [];
    return lesson.problemSlugs
      .map((slug) => PROBLEM_BY_SLUG[slug])
      .filter((p): p is NonNullable<typeof p> => Boolean(p));
  }, [lesson]);

  if (!topic || !lesson) {
    return (
      <div className="page-content">
        <div className="surface stack-sm">
          <h1>Không tìm thấy bài học</h1>
          <Link href="/roadmap" className="btn btn-primary" style={{ width: "fit-content" }}>
            Quay về Roadmap
          </Link>
        </div>
      </div>
    );
  }

  const phase = PHASE_BY_ID[topic.phaseId];
  const unlockInfo = state ? evaluateTopicUnlock(state, topic) : null;
  const currentStatus: TopicStatus = unlockInfo?.status ?? "not_started";
  const showSection = (id: string) => activeTab === "ALL" || activeTab === id;

  const handleLogStudy = async () => {
    await logStudySession(topic.slug, 25, "lesson");
    setLoggedMsg("Đã ghi nhận +25 phút học vào lịch sử tiến độ!");
    setTimeout(() => setLoggedMsg(null), 2500);
  };

  return (
    <div className="page-content stack-lg">
      {/* Breadcrumb + Status bar */}
      <div className="row-between">
        <div className="row" style={{ fontSize: 13, color: "var(--text-secondary)" }}>
          <Link href="/roadmap" className="row" style={{ gap: 4 }}>
            <ArrowLeft size={14} /> Roadmap
          </Link>
          <span>/</span>
          {phase && (
            <Link href={`/phases/${phase.slug}`}>
              {phase.code}: {phase.title}
            </Link>
          )}
        </div>
        <div className="row">
          <button type="button" className="btn btn-sm" onClick={handleLogStudy}>
            <Clock size={14} /> +25 phút học
          </button>
          <select
            aria-label="Cập nhật trạng thái bài học"
            className="select"
            style={{ width: 165 }}
            value={currentStatus}
            onChange={(e) =>
              void setTopicStatus(topic.slug, e.target.value as TopicStatus)
            }
          >
            <option value="not_started">Chưa học</option>
            <option value="learning">Đang học</option>
            <option value="practicing">Đang luyện tập</option>
            <option value="mastered">Đã thành thạo</option>
          </select>
        </div>
      </div>

      {loggedMsg && <div className="callout">{loggedMsg}</div>}

      {/* Prerequisite Gate Warning */}
      {unlockInfo && !unlockInfo.unlocked && (
        <div className="callout callout-warning stack-sm">
          <div className="row" style={{ fontWeight: 700, color: "var(--warning)" }}>
            <Lock size={16} /> Cảnh báo Kiến thức Tiên quyết chưa hoàn tất
          </div>
          <p style={{ fontSize: 13.5 }}>
            Để không bị hổng nền tảng (nguyên tắc không nhảy cóc), hệ thống khuyên bạn hoàn thành các chủ đề tiên quyết sau trước khi học sâu bài này:
          </p>
          <div className="row" style={{ gap: 6 }}>
            {unlockInfo.missingPrerequisites.map((mp) => (
              <Link key={mp.id} href={`/lessons/${mp.slug}`} className="badge badge-warning">
                {mp.title} →
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Header */}
      <div className="page-header">
        <div>
          <div className="row" style={{ marginBottom: 8 }}>
            <span className="badge badge-accent mono">{phase?.code}</span>
            <span className="badge">
              {topic.tier === "foundation"
                ? "Kiến thức Cơ bản"
                : topic.tier === "advanced"
                  ? "Kiến thức Nâng cao"
                  : "Chuyên sâu Olympic"}
            </span>
            <span className="badge badge-info">Chuẩn cấu trúc 7 phần A–G</span>
            <span className="badge">~{topic.estimatedHours} giờ</span>
          </div>
          <h1 className="page-title">{topic.title}</h1>
          <p className="page-subtitle">{topic.subtitle}</p>
        </div>
      </div>

      {/* Section Filter Tabs */}
      <div className="tabs-bar">
        <button
          type="button"
          className={`tab-btn ${activeTab === "ALL" ? "active" : ""}`}
          onClick={() => setActiveTab("ALL")}
        >
          Toàn bộ bài giảng (A–G)
        </button>
        {SECTIONS.map((s) => (
          <button
            key={s.id}
            type="button"
            className={`tab-btn ${activeTab === s.id ? "active" : ""}`}
            onClick={() => setActiveTab(s.id)}
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* ================= SECTION A: GIỚI THIỆU ================= */}
      {showSection("A") && (
        <section id="section-A" className="surface stack-md">
          <h2 className="section-title">A. Giới thiệu & Bản chất bài toán</h2>
          <div className="grid-2">
            <div className="surface-subtle stack-sm">
              <div style={{ fontWeight: 700, fontSize: 14 }}>Giải quyết vấn đề gì?</div>
              <MathText text={lesson.intro.problemSolved} />
            </div>
            <div className="surface-subtle stack-sm">
              <div style={{ fontWeight: 700, fontSize: 14 }}>Tại sao cần học nó cho HSGQG?</div>
              <MathText text={lesson.intro.whyLearn} />
            </div>
          </div>

          <div className="grid-2">
            <div className="stack-sm">
              <div style={{ fontWeight: 700, fontSize: 14 }}>Khi nào nên sử dụng?</div>
              <ul style={{ paddingLeft: 20, fontSize: 14 }}>
                {lesson.intro.whenToUse.map((item, i) => (
                  <li key={i} style={{ marginBottom: 6 }}>
                    <MathText text={item} />
                  </li>
                ))}
              </ul>
            </div>
            <div className="stack-sm">
              <div style={{ fontWeight: 700, fontSize: 14 }}>Những dạng bài giải quyết được</div>
              <ul style={{ paddingLeft: 20, fontSize: 14 }}>
                {lesson.intro.problemPatterns.map((item, i) => (
                  <li key={i} style={{ marginBottom: 6 }}>
                    <MathText text={item} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* ================= SECTION B: LÝ THUYẾT ================= */}
      {showSection("B") && (
        <section id="section-B" className="surface stack-md">
          <h2 className="section-title">B. Lý thuyết chuyên sâu (Từ bản chất đến công thức)</h2>

          {/* Glossary */}
          <div className="stack-sm">
            <div style={{ fontWeight: 700, fontSize: 14 }}>
              Định nghĩa thuật ngữ chuyên môn (không giả định đã biết trước)
            </div>
            <div className="grid-2">
              {lesson.theory.glossary.map((g, i) => (
                <div key={i} className="surface-subtle stack-sm">
                  <div style={{ fontWeight: 700, color: "var(--accent-text)", fontSize: 14 }}>
                    <MathText text={g.term} />
                  </div>
                  <div style={{ fontSize: 13.5 }}>
                    <MathText text={g.definition} />
                  </div>
                  {g.example && (
                    <div className="mono" style={{ fontSize: 12.5, color: "var(--text-muted)" }}>
                      Ví dụ: <MathText inline text={g.example} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Intuition First */}
          <div className="callout stack-sm">
            <div style={{ fontWeight: 750, fontSize: 14.5 }}>
              Giải thích bản chất trực quan trước khi đưa ra công thức
            </div>
            <MathText text={lesson.theory.intuitionFirst} />
          </div>

          {/* Step-by-step tiered theory */}
          <div className="stack-md">
            {lesson.theory.stepByStepIdea.map((step, i) => (
              <div
                key={i}
                style={{
                  padding: "16px 18px",
                  border: "1px solid var(--border-subtle)",
                  borderRadius: "var(--radius-sm)",
                }}
                className="stack-sm"
              >
                <div className="row-between">
                  <h3 style={{ fontSize: 15.5, fontWeight: 700 }}>
                    <MathText inline text={step.heading} />
                  </h3>
                  <span
                    className={`badge ${
                      step.tier === "olympiad"
                        ? "badge-warning"
                        : step.tier === "advanced"
                          ? "badge-info"
                          : "badge-success"
                    }`}
                  >
                    {step.tier === "foundation"
                      ? "Cơ bản"
                      : step.tier === "advanced"
                        ? "Nâng cao"
                        : "Chuyên sâu Olympic"}
                  </span>
                </div>
                <MathText text={step.content} />
              </div>
            ))}
          </div>

          {/* Concrete Worked Example */}
          <div className="surface-subtle stack-sm">
            <div style={{ fontWeight: 750, fontSize: 14.5 }}>
              Ví dụ minh họa bằng dữ liệu cụ thể
            </div>
            <div style={{ fontSize: 13.5, fontWeight: 600 }}>
              <MathText text={lesson.theory.concreteWorkedExample.inputDescription} />
            </div>
            <MathText text={lesson.theory.concreteWorkedExample.walkthrough} />
            <div style={{ fontWeight: 700, color: "var(--success)", fontSize: 14 }}>
              Kết quả: <MathText inline text={lesson.theory.concreteWorkedExample.finalResult} />
            </div>
          </div>
        </section>
      )}

      {/* ================= SECTION C: MÔ PHỎNG ================= */}
      {showSection("C") && (
        <section id="section-C" className="stack-sm">
          <h2 className="section-title">C. Mô phỏng thuật toán từng bước (Interactive Visualizer)</h2>
          <AlgorithmVisualizer simulation={lesson.simulation} />
        </section>
      )}

      {/* ================= SECTION D: CODE C++17 ================= */}
      {showSection("D") && (
        <section id="section-D" className="surface stack-md">
          <div className="row-between">
            <h2 className="section-title" style={{ marginBottom: 0 }}>
              D. Mã nguồn chuẩn C++17, Phân tích & Lỗi thường gặp
            </h2>
            {lesson.codeVariants.length > 1 && (
              <div className="row" style={{ gap: 6 }}>
                {lesson.codeVariants.map((cv, idx) => (
                  <button
                    key={cv.id}
                    type="button"
                    className={`btn btn-sm ${Math.min(activeCodeIdx, lesson.codeVariants.length - 1) === idx ? "btn-primary" : ""}`}
                    onClick={() => setActiveCodeIdx(idx)}
                  >
                    Phiên bản {idx + 1}
                  </button>
                ))}
              </div>
            )}
          </div>

          {(() => {
            const safeIdx = Math.min(activeCodeIdx, Math.max(0, lesson.codeVariants.length - 1));
            const cv = lesson.codeVariants[safeIdx];
            if (!cv) return null;
            return (
              <div className="stack-md">
                <div>
                  <div style={{ fontWeight: 700, fontSize: 15 }}>
                    <MathText inline text={cv.label} />
                  </div>
                  <div style={{ fontSize: 13.5, color: "var(--text-secondary)" }}>
                    <MathText inline text={cv.description} />
                  </div>
                </div>

                <CodeBlock
                  code={cv.cpp17Code}
                  title={`${cv.id}.cpp`}
                  annotations={cv.lineAnnotations}
                />

                {cv.keyVariables.length > 0 && (
                  <div className="table-wrap">
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>Biến quan trọng</th>
                          <th>Vai trò trong thuật toán</th>
                        </tr>
                      </thead>
                      <tbody>
                        {cv.keyVariables.map((kv) => (
                          <tr key={kv.name}>
                            <td className="mono" style={{ fontWeight: 700 }}>{kv.name}</td>
                            <td><MathText inline text={kv.role} /></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {cv.commonPitfalls.length > 0 && (
                  <div className="stack-sm">
                    <div style={{ fontWeight: 700, fontSize: 14, color: "var(--danger)" }}>
                      Các lỗi thường gặp cần tránh tuyệt đối
                    </div>
                    {cv.commonPitfalls.map((pit, idx) => (
                      <div key={idx} className="callout callout-danger stack-sm">
                        <div style={{ fontWeight: 700, fontSize: 13.5 }}>
                          <AlertTriangle size={14} style={{ display: "inline", marginRight: 6 }} />
                          Lỗi: <MathText inline text={pit.bug} />
                        </div>
                        <div style={{ fontSize: 13.5 }}>
                          <strong>Vì sao sai:</strong> <MathText inline text={pit.whyWrong} />
                        </div>
                        <div style={{ fontSize: 13.5, color: "var(--success)", fontWeight: 600 }}>
                          <strong>Cách sửa đúng:</strong> <MathText inline text={pit.fix} />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })()}
        </section>
      )}

      {/* ================= SECTION E: PHÂN TÍCH ================= */}
      {showSection("E") && (
        <section id="section-E" className="surface stack-md">
          <h2 className="section-title">E. Phân tích Độ phức tạp & Chứng minh tính đúng đắn</h2>
          <div className="grid-2">
            <div className="surface-subtle stack-sm">
              <div style={{ fontSize: 12, fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase" }}>
                Time Complexity
              </div>
              <div className="mono" style={{ fontWeight: 750, fontSize: 15, color: "var(--accent-text)" }}>
                <MathText inline text={lesson.analysis.timeComplexity} />
              </div>
              <div style={{ fontSize: 13.5 }}>
                <MathText text={lesson.analysis.timeDerivation} />
              </div>
            </div>
            <div className="surface-subtle stack-sm">
              <div style={{ fontSize: 12, fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase" }}>
                Space Complexity
              </div>
              <div className="mono" style={{ fontWeight: 750, fontSize: 15, color: "var(--accent-text)" }}>
                <MathText inline text={lesson.analysis.spaceComplexity} />
              </div>
              <div style={{ fontSize: 13.5 }}>
                <MathText text={lesson.analysis.spaceDerivation} />
              </div>
            </div>
          </div>

          <div className="callout stack-sm">
            <div style={{ fontWeight: 700, fontSize: 14.5 }}>Chứng minh tính đúng đắn</div>
            <MathText text={lesson.analysis.correctnessProof} />
          </div>

          <div className="grid-2">
            <div className="stack-sm">
              <div style={{ fontWeight: 700, fontSize: 14 }}>Điều kiện áp dụng</div>
              <ul style={{ paddingLeft: 20, fontSize: 13.5 }}>
                {lesson.analysis.applicabilityConditions.map((c, i) => (
                  <li key={i} style={{ marginBottom: 4 }}>
                    <MathText inline text={c} />
                  </li>
                ))}
              </ul>
            </div>
            <div className="stack-sm">
              <div style={{ fontWeight: 700, fontSize: 14, color: "var(--warning)" }}>
                Giới hạn & Trường hợp thuật toán KHÔNG phù hợp
              </div>
              <ul style={{ paddingLeft: 20, fontSize: 13.5 }}>
                {lesson.analysis.limitationsAndCounterexamples.map((c, i) => (
                  <li key={i} style={{ marginBottom: 4 }}>
                    <MathText inline text={c} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* ================= SECTION F: SO SÁNH ================= */}
      {showSection("F") && (
        <section id="section-F" className="surface stack-md">
          <h2 className="section-title">F. So sánh các Thuật toán giải cùng lớp bài toán</h2>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Thuật toán</th>
                  <th>Ý tưởng cốt lõi</th>
                  <th>Thời gian</th>
                  <th>Bộ nhớ</th>
                  <th>Ưu điểm</th>
                  <th>Nhược điểm</th>
                  <th>Khi nào dùng</th>
                </tr>
              </thead>
              <tbody>
                {lesson.comparison.map((row) => (
                  <tr key={row.algorithm}>
                    <td style={{ fontWeight: 700 }}>{row.algorithm}</td>
                    <td><MathText inline text={row.coreIdea} /></td>
                    <td className="mono"><MathText inline text={row.timeComplexity} /></td>
                    <td className="mono"><MathText inline text={row.spaceComplexity} /></td>
                    <td><MathText inline text={row.pros} /></td>
                    <td><MathText inline text={row.cons} /></td>
                    <td style={{ fontWeight: 600, color: "var(--accent-text)" }}>
                      <MathText inline text={row.whenToUse} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* ================= SECTION G: BÀI TẬP (10+) ================= */}
      {showSection("G") && (
        <section id="section-G" className="surface stack-md">
          <div className="row-between">
            <div>
              <h2 className="section-title" style={{ marginBottom: 2 }}>
                G. Hệ thống Bài tập Thực hành ({problems.length} bài — Level 1 đến Level 5)
              </h2>
              <p style={{ fontSize: 13.5, color: "var(--text-secondary)" }}>
                Lời giải luôn được ẩn mặc định trong Không gian Luyện tập — hãy tự tư duy, cài đặt C++17 và chỉ mở gợi ý từng cấp khi cần.
              </p>
            </div>
            <Link href="/problems" className="btn btn-sm">
              Mở toàn bộ Thư viện bài tập
            </Link>
          </div>

          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Bài tập</th>
                  <th>Mức độ (Level 1–5)</th>
                  <th>Nguồn</th>
                  <th>Trạng thái</th>
                  <th>Hành động</th>
                </tr>
              </thead>
              <tbody>
                {problems.map((prob, idx) => {
                  const log = state?.problemLogs[prob.slug];
                  return (
                    <tr key={prob.slug}>
                      <td className="mono">{idx + 1}</td>
                      <td>
                        <div className="row" style={{ gap: 8, alignItems: "center" }}>
                          <span style={{ fontWeight: 650 }}>{prob.title}</span>
                          {prob.isBugHunt && (
                            <span className="badge badge-danger" style={{ flexShrink: 0 }}>
                              <Bug size={11} /> Tìm lỗi sai
                            </span>
                          )}
                        </div>
                        <div style={{ fontSize: 12.5, color: "var(--text-secondary)", marginTop: 2 }}>
                          <MathText inline text={prob.skillGoal} />
                        </div>
                      </td>
                      <td>
                        <span
                          className={`badge ${
                            prob.level >= 5
                              ? "badge-danger"
                              : prob.level >= 4
                                ? "badge-warning"
                                : prob.level >= 3
                                  ? "badge-info"
                                  : "badge-success"
                          }`}
                        >
                          {prob.levelLabel}
                        </span>
                      </td>
                      <td>
                        {prob.sourceType === "verified_oj" && prob.sourceUrl ? (
                          <a
                            href={prob.sourceUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="row"
                            style={{ gap: 4, color: "var(--accent-text)", fontWeight: 600, fontSize: 13 }}
                          >
                            {prob.sourceName} <ExternalLink size={12} />
                          </a>
                        ) : (
                          <span style={{ fontSize: 12.5, color: "var(--text-secondary)" }}>
                            Tự biên soạn
                          </span>
                        )}
                      </td>
                      <td>
                        {log?.status === "solved" ? (
                          <span className="badge badge-success">
                            <CheckCircle2 size={12} /> Đã AC
                          </span>
                        ) : log?.status === "attempted" ? (
                          <span className="badge badge-warning">Đang thử</span>
                        ) : (
                          <span className="badge">Chưa làm</span>
                        )}
                      </td>
                      <td>
                        <Link
                          href={`/practice/${prob.slug}`}
                          className="btn btn-sm btn-primary"
                        >
                          Luyện tập <ArrowRight size={13} />
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Related Next Topics Footer */}
      {topic.relatedTopicIds.length > 0 && (
        <section className="surface-subtle row-between">
          <div className="row" style={{ gap: 8 }}>
            <Sparkles size={15} color="var(--accent)" />
            <span style={{ fontWeight: 700, fontSize: 13.5 }}>Chủ đề liên kết tiếp theo:</span>
            {topic.relatedTopicIds.map((rid) => {
              const rt = TOPIC_BY_ID[rid];
              if (!rt) return null;
              return (
                <Link key={rid} href={`/lessons/${rt.slug}`} className="badge badge-accent">
                  {rt.title} →
                </Link>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
