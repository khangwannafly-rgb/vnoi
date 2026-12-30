"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ExternalLink,
  Pause,
  Play,
  RotateCcw,
  Save,
  Timer,
} from "lucide-react";
import { useAcademy } from "@/components/AcademyProvider";
import { MathText } from "@/components/MathText";
import { MOCK_CONTESTS } from "@/data/mock-contests";
import { getProblemBySlug } from "@/data/problems";
import { loadLocalState, saveContestLocally } from "@/lib/client-state";
import type { AcademyUserState } from "@/types/curriculum";

export default function MockContestPage() {
  const { state, isStaticMode, setStateDirect } = useAcademy();
  const [contestIdx, setContestIdx] = useState(0);
  const [problemIdx, setProblemIdx] = useState(0);
  const [runningTimer, setRunningTimer] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(180 * 60);
  const [subtaskChecks, setSubtaskChecks] = useState<Record<string, boolean>>({});
  const [postMortem, setPostMortem] = useState("");
  const [showEditorial, setShowEditorial] = useState(false);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  const contest = MOCK_CONTESTS[contestIdx];
  const currentEntry = contest.problems[problemIdx];
  const currentProblem = getProblemBySlug(currentEntry.problemSlug);

  useEffect(() => {
    setSecondsLeft(contest.durationMinutes * 60);
    setRunningTimer(false);
    setProblemIdx(0);
    setSubtaskChecks({});
    setPostMortem("");
    setShowEditorial(false);
  }, [contest.id, contest.durationMinutes]);

  useEffect(() => {
    if (!runningTimer) return;
    const id = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          setRunningTimer(false);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [runningTimer]);

  const { totalPoints, maxPoints } = useMemo(() => {
    let earned = 0;
    let maxP = 0;
    for (const p of contest.problems) {
      maxP += p.maxPoints;
      for (const st of p.subtasks) {
        if (subtaskChecks[st.id]) earned += st.points;
      }
    }
    return { totalPoints: earned, maxPoints: maxP };
  }, [contest.problems, subtaskChecks]);

  const formatTime = (sec: number) => {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  const handleFinishContest = async () => {
    setRunningTimer(false);
    const elapsedMinutes = Math.max(
      1,
      Math.round((contest.durationMinutes * 60 - secondsLeft) / 60)
    );
    const payload = {
      contestId: contest.id,
      elapsedMinutes,
      totalPoints,
      maxPoints,
      subtaskChecks,
      postMortemNotes: postMortem,
    };

    if (!isStaticMode) {
      try {
        const res = await fetch("/api/contest", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (res.ok && res.headers.get("content-type")?.includes("application/json")) {
          const data = (await res.json()) as { state: AcademyUserState };
          setStateDirect(data.state);
          setShowEditorial(true);
          setSavedNotice(`Đã lưu kết quả Mock Contest (${totalPoints}/${maxPoints} điểm)!`);
          setTimeout(() => setSavedNotice(null), 4000);
          return;
        }
      } catch {
        // Fall through to local save
      }
    }

    const next = saveContestLocally(state ?? loadLocalState(), payload);
    setStateDirect(next);
    setShowEditorial(true);
    setSavedNotice(`Đã lưu kết quả Mock Contest (${totalPoints}/${maxPoints} điểm)!`);
    setTimeout(() => setSavedNotice(null), 4000);
  };

  return (
    <div className="page-content wide stack-lg">
      <div className="page-header">
        <div>
          <h1 className="page-title">Phòng thi thử HSGQG theo thời gian thực (Mock Contest)</h1>
          <p className="page-subtitle">
            Luyện áp lực 180 phút × 3 bài × 21 điểm với bảng đánh dấu ăn điểm từng Subtask (Partial Scoring)
            và sổ ghi chép hậu kiểm (Post-mortem) sau kỳ thi.
          </p>
        </div>

        {/* Live Contest Timer */}
        <div className="surface row" style={{ padding: "10px 16px", gap: 12 }}>
          <Timer size={18} color="var(--accent)" />
          <span className="mono" style={{ fontSize: 22, fontWeight: 800 }}>
            {formatTime(secondsLeft)}
          </span>
          <button
            type="button"
            id="contest-timer-toggle"
            className="btn btn-sm btn-primary"
            onClick={() => setRunningTimer((r) => !r)}
          >
            {runningTimer ? <Pause size={14} /> : <Play size={14} />}
            <span>{runningTimer ? "Tạm dừng" : "Bắt đầu giờ"}</span>
          </button>
          <button
            type="button"
            id="contest-timer-reset"
            className="btn btn-sm"
            aria-label="Đặt lại đồng hồ"
            title="Đặt lại đồng hồ"
            onClick={() => {
              setRunningTimer(false);
              setSecondsLeft(contest.durationMinutes * 60);
            }}
          >
            <RotateCcw size={14} />
          </button>
        </div>
      </div>

      {/* Contest Selector */}
      <div className="grid-2">
        {MOCK_CONTESTS.map((c, idx) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setContestIdx(idx)}
            className="surface stack-sm"
            style={{
              textAlign: "left",
              cursor: "pointer",
              border: `1.5px solid ${idx === contestIdx ? "var(--accent)" : "var(--border-subtle)"}`,
              background: idx === contestIdx ? "var(--accent-soft)" : "var(--bg-surface)",
            }}
          >
            <div className="row-between">
              <span className="badge badge-accent">{c.targetStage}</span>
              <span className="mono" style={{ fontSize: 12, color: "var(--text-muted)" }}>
                {c.formatLabel}
              </span>
            </div>
            <div style={{ fontWeight: 750, fontSize: 15.5 }}>{c.title}</div>
            <div style={{ fontSize: 13, color: "var(--text-secondary)" }}>
              {c.description}
            </div>
          </button>
        ))}
      </div>

      {savedNotice && <div className="callout">{savedNotice}</div>}

      {/* Strategy Guide */}
      <div className="surface-subtle stack-sm">
        <div style={{ fontWeight: 700, fontSize: 13.5 }}>
          Chiến thuật phòng thi khuyến nghị cho bộ đề này:
        </div>
        <ul style={{ paddingLeft: 20, fontSize: 13.5, color: "var(--text-secondary)" }}>
          {contest.strategyTips.map((tip, i) => (
            <li key={i} style={{ marginBottom: 4 }}>{tip}</li>
          ))}
        </ul>
      </div>

      {/* Main Contest Area */}
      <div className="split-workspace">
        {/* Left: Active Contest Problem */}
        <div className="surface stack-md">
          <div className="tabs-bar" style={{ marginBottom: 4 }}>
            {contest.problems.map((p, idx) => (
              <button
                key={p.code}
                type="button"
                className={`tab-btn ${idx === problemIdx ? "active" : ""}`}
                onClick={() => setProblemIdx(idx)}
              >
                {p.code}: {p.title} ({p.maxPoints}đ)
              </button>
            ))}
          </div>

          {currentProblem && (
            <div className="stack-md">
              <div className="row-between">
                <h2 style={{ fontSize: 18, fontWeight: 750 }}>
                  {currentEntry.code}. {currentEntry.title}
                </h2>
                <Link
                  href={`/practice/${currentProblem.slug}`}
                  className="btn btn-sm btn-primary"
                >
                  Mở Trình biên dịch C++17 <ExternalLink size={13} />
                </Link>
              </div>

              <MathText text={currentProblem.statement} />

              <div className="grid-2">
                <div className="surface-subtle">
                  <div style={{ fontWeight: 700, fontSize: 12.5 }}>Input</div>
                  <MathText text={currentProblem.inputSpec} />
                </div>
                <div className="surface-subtle">
                  <div style={{ fontWeight: 700, fontSize: 12.5 }}>Output</div>
                  <MathText text={currentProblem.outputSpec} />
                </div>
              </div>

              <div className="stack-sm">
                <div style={{ fontWeight: 700, fontSize: 13.5 }}>
                  Bảng phân rã Subtask & Tự chấm Partial Scoring ({currentEntry.maxPoints} điểm)
                </div>
                {currentEntry.subtasks.map((st) => (
                  <label
                    key={st.id}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 10,
                      padding: "10px 12px",
                      borderRadius: "var(--radius-sm)",
                      border: "1px solid var(--border-subtle)",
                      background: subtaskChecks[st.id] ? "var(--success-soft)" : "var(--bg-canvas)",
                      cursor: "pointer",
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={Boolean(subtaskChecks[st.id])}
                      onChange={(e) =>
                        setSubtaskChecks((prev) => ({
                          ...prev,
                          [st.id]: e.target.checked,
                        }))
                      }
                      style={{ marginTop: 3 }}
                    />
                    <div style={{ flex: 1 }}>
                      <div className="row-between">
                        <strong className="mono">{st.constraints}</strong>
                        <span className="badge badge-accent">+{st.points} điểm</span>
                      </div>
                      {showEditorial && (
                        <div style={{ fontSize: 12.5, color: "var(--text-secondary)", marginTop: 3 }}>
                          Hướng kỹ thuật chuẩn: {st.expectedTechnique}
                        </div>
                      )}
                    </div>
                  </label>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right: Scoreboard, Post-Mortem & History */}
        <div className="stack-md">
          <div className="surface stack-md">
            <div className="row-between">
              <div style={{ fontWeight: 750, fontSize: 16 }}>
                Tổng điểm tạm tính (Partial Scoring)
              </div>
              <div className="mono" style={{ fontSize: 24, fontWeight: 800, color: "var(--accent-text)" }}>
                {totalPoints} / {maxPoints}
              </div>
            </div>
            <div className="progress-track">
              <div
                className="progress-fill"
                style={{ width: `${Math.round((totalPoints / maxPoints) * 100)}%` }}
              />
            </div>

            <div className="stack-sm">
              <label htmlFor="post-mortem-notes" style={{ fontWeight: 700, fontSize: 13.5 }}>
                Sổ hậu kiểm sau thi (Post-mortem): Lỗi sai, bước tư duy bỏ lỡ & bài học
              </label>
              <textarea
                id="post-mortem-notes"
                className="textarea"
                rows={5}
                placeholder="Ví dụ: Tốn quá nhiều thời gian ở bài 2 trước khi ăn Subtask 1 bài 3; quên kiểm tra tràn long long ở bước..."
                value={postMortem}
                onChange={(e) => setPostMortem(e.target.value)}
              />
            </div>

            <div className="row-between">
              <button
                type="button"
                id="toggle-contest-editorial"
                aria-expanded={showEditorial}
                className={`btn btn-sm ${showEditorial ? "btn-primary" : ""}`}
                onClick={() => setShowEditorial((v) => !v)}
              >
                {showEditorial ? "Ẩn Phân tích Editorial" : "Xem Phân tích Editorial"}
              </button>
              <button
                type="button"
                id="finish-contest-btn"
                className="btn btn-primary"
                onClick={handleFinishContest}
              >
                <Save size={14} /> Kết thúc & Lưu kết quả thi thử
              </button>
            </div>

            {showEditorial && (
              <div id="contest-editorial-panel" className="callout stack-sm">
                <div style={{ fontWeight: 700, fontSize: 13.5, color: "var(--accent-text)" }}>
                  Phân tích Editorial & Hậu kiểm đề thi
                </div>
                <MathText text={contest.editorialSummary} />
              </div>
            )}
          </div>

          {/* Past Mock Contest Attempts */}
          <div className="surface stack-sm">
            <div style={{ fontWeight: 700, fontSize: 14.5 }}>
              Lịch sử thi thử đã lưu ({state?.contestAttempts.length ?? 0})
            </div>
            {!state || state.contestAttempts.length === 0 ? (
              <div style={{ fontSize: 13.5, color: "var(--text-secondary)" }}>
                Chưa có lượt thi thử nào được lưu. Hoàn thành bài thi thử để theo dõi sự tiến bộ điểm số!
              </div>
            ) : (
              state.contestAttempts.map((att) => (
                <div
                  key={att.id}
                  style={{
                    padding: "10px 12px",
                    border: "1px solid var(--border-subtle)",
                    borderRadius: "var(--radius-sm)",
                  }}
                >
                  <div className="row-between">
                    <span style={{ fontWeight: 700, fontSize: 13.5 }}>
                      <CheckCircle2 size={14} color="var(--success)" style={{ display: "inline", marginRight: 6 }} />
                      {MOCK_CONTESTS.find((c) => c.id === att.contestId)?.title ?? att.contestId}
                    </span>
                    <span className="badge badge-accent mono">
                      {att.totalPoints}/{att.maxPoints} điểm ({att.elapsedMinutes}p)
                    </span>
                  </div>
                  {att.postMortemNotes && (
                    <div style={{ fontSize: 12.5, color: "var(--text-secondary)", marginTop: 4 }}>
                      Ghi chú: {att.postMortemNotes}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
