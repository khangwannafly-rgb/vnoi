"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bug,
  CheckCircle2,
  ExternalLink,
  Search,
} from "lucide-react";
import { useAcademy } from "@/components/AcademyProvider";
import { MathText } from "@/components/MathText";
import { ALL_PROBLEMS } from "@/data/problems";
import { TOPIC_BY_SLUG, TOPICS } from "@/data/phases-and-stages";

export default function ProblemLibraryPage() {
  const { state } = useAcademy();
  const [query, setQuery] = useState("");
  const [levelFilter, setLevelFilter] = useState<string>("all");
  const [sourceFilter, setSourceFilter] = useState<string>("all");
  const [topicFilter, setTopicFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_PROBLEMS.filter((p) => {
      if (levelFilter !== "all" && String(p.level) !== levelFilter) return false;
      if (sourceFilter === "verified_oj" && p.sourceType !== "verified_oj") return false;
      if (sourceFilter === "original" && p.sourceType !== "original_authored") return false;
      if (sourceFilter === "bug_hunt" && !p.isBugHunt) return false;
      if (topicFilter !== "all" && !p.topicSlugs.includes(topicFilter)) return false;

      const status = state?.problemLogs[p.slug]?.status ?? "unattempted";
      if (statusFilter !== "all" && status !== statusFilter) return false;

      if (q) {
        const hay = `${p.title} ${p.skillGoal} ${p.algorithms.join(" ")} ${p.sourceName}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [levelFilter, query, sourceFilter, state?.problemLogs, statusFilter, topicFilter]);

  const flagshipTopics = useMemo(
    () => TOPICS.filter((t) => t.hasFullDeepLesson),
    []
  );
  const verifiedCount = useMemo(
    () => ALL_PROBLEMS.filter((p) => p.sourceType === "verified_oj").length,
    []
  );
  const bugHuntCount = useMemo(
    () => ALL_PROBLEMS.filter((p) => p.isBugHunt).length,
    []
  );
  const originalCount = useMemo(
    () => ALL_PROBLEMS.filter((p) => p.sourceType === "original_authored" && !p.isBugHunt).length,
    []
  );

  return (
    <div className="page-content wide stack-md">
      <div className="page-header">
        <div>
          <h1 className="page-title">Thư viện Bài tập Thực chiến ({ALL_PROBLEMS.length} bài)</h1>
          <p className="page-subtitle">
            Tổng hợp bài tập nguồn xác thực (CSES, Codeforces, AtCoder Educational DP), bài tập tự biên soạn chuẩn HSGQG
            và bộ {bugHuntCount} thử thách <strong>Tìm & Sửa lỗi C++17</strong> phân theo 5 cấp độ.
          </p>
        </div>
        <div className="row">
          <span className="badge badge-info">Verified OJ: {verifiedCount}</span>
          <span className="badge badge-danger">Bug-Hunt: {bugHuntCount}</span>
          <span className="badge">Tự biên soạn: {originalCount}</span>
        </div>
      </div>

      {/* Filters */}
      <div className="surface problems-filter-grid">
        <div style={{ position: "relative" }}>
          <Search
            size={15}
            style={{
              position: "absolute",
              left: 10,
              top: "50%",
              transform: "translateY(-50%)",
              color: "var(--text-muted)",
            }}
          />
          <input
            type="text"
            className="input"
            style={{ paddingLeft: 32 }}
            placeholder="Tìm theo tên bài, thuật toán..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <select
          aria-label="Lọc theo cấp độ"
          className="select"
          value={levelFilter}
          onChange={(e) => setLevelFilter(e.target.value)}
        >
          <option value="all">Tất cả cấp độ (Level 1–5)</option>
          <option value="1">Level 1: Basic Understanding</option>
          <option value="2">Level 2: Application</option>
          <option value="3">Level 3: Intermediate</option>
          <option value="4">Level 4: Advanced</option>
          <option value="5">Level 5: Olympiad Challenge</option>
        </select>

        <select
          aria-label="Lọc theo nguồn bài tập"
          className="select"
          value={sourceFilter}
          onChange={(e) => setSourceFilter(e.target.value)}
        >
          <option value="all">Tất cả nguồn bài</option>
          <option value="verified_oj">Nguồn OJ xác thực (CSES / CF / AtCoder)</option>
          <option value="bug_hunt">Thử thách Tìm & Sửa lỗi (Bug-Hunt)</option>
          <option value="original">Bài tập tự biên soạn (HSG Academy)</option>
        </select>

        <select
          aria-label="Lọc theo chủ đề"
          className="select"
          value={topicFilter}
          onChange={(e) => setTopicFilter(e.target.value)}
        >
          <option value="all">Tất cả chuyên đề</option>
          {flagshipTopics.map((t) => (
            <option key={t.slug} value={t.slug}>
              {t.title}
            </option>
          ))}
        </select>

        <select
          aria-label="Lọc theo trạng thái"
          className="select"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="all">Mọi trạng thái</option>
          <option value="unattempted">Chưa làm</option>
          <option value="attempted">Đang thử</option>
          <option value="solved">Đã AC</option>
        </select>
      </div>

      <div style={{ fontSize: 13, color: "var(--text-secondary)" }}>
        Đang hiển thị <strong>{filtered.length}</strong> / {ALL_PROBLEMS.length} bài tập.
      </div>

      {/* Problem Table */}
      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Tên bài & Mục tiêu kỹ năng</th>
              <th>Chủ đề & Thuật toán</th>
              <th>Độ khó</th>
              <th>Nguồn</th>
              <th>Trạng thái</th>
              <th>Thực hành</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => {
              const status = state?.problemLogs[p.slug]?.status ?? "unattempted";
              return (
                <tr key={p.slug}>
                  <td>
                    <div className="row" style={{ gap: 8, alignItems: "center" }}>
                      <Link
                        href={`/practice/${p.slug}`}
                        style={{ fontWeight: 700, fontSize: 14, lineHeight: 1.35 }}
                      >
                        {p.title}
                      </Link>
                      {p.isBugHunt && (
                        <span className="badge badge-danger" style={{ flexShrink: 0 }}>
                          <Bug size={11} /> Bug-Hunt
                        </span>
                      )}
                    </div>
                    <div style={{ fontSize: 12.5, color: "var(--text-secondary)", marginTop: 4 }}>
                      <MathText inline text={p.skillGoal} />
                    </div>
                  </td>
                  <td>
                    <div className="row" style={{ gap: 4 }}>
                      {p.topicSlugs.slice(0, 2).map((ts) => (
                        <Link key={ts} href={`/lessons/${ts}`} className="badge badge-accent">
                          {TOPIC_BY_SLUG[ts]?.title.split(" (")[0] ?? ts}
                        </Link>
                      ))}
                    </div>
                    <div className="mono" style={{ fontSize: 11.5, color: "var(--text-muted)", marginTop: 4 }}>
                      {p.algorithms.join(" • ")}
                    </div>
                  </td>
                  <td>
                    <span
                      className={`badge ${
                        p.level >= 5
                          ? "badge-danger"
                          : p.level >= 4
                            ? "badge-warning"
                            : p.level >= 3
                              ? "badge-info"
                              : "badge-success"
                      }`}
                    >
                      Lv {p.level}
                    </span>
                    {p.rating && (
                      <div className="mono" style={{ fontSize: 11.5, color: "var(--text-muted)", marginTop: 3 }}>
                        Rating {p.rating}
                      </div>
                    )}
                  </td>
                  <td>
                    {p.sourceType === "verified_oj" && p.sourceUrl ? (
                      <a
                        href={p.sourceUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="row"
                        style={{ gap: 4, color: "var(--accent-text)", fontWeight: 600, fontSize: 13 }}
                      >
                        {p.sourceName} <ExternalLink size={12} />
                      </a>
                    ) : (
                      <span style={{ fontSize: 12.5, color: "var(--text-secondary)" }}>
                        Tự biên soạn
                      </span>
                    )}
                  </td>
                  <td>
                    {status === "solved" ? (
                      <span className="badge badge-success">
                        <CheckCircle2 size={12} /> Đã AC
                      </span>
                    ) : status === "attempted" ? (
                      <span className="badge badge-warning">Đang thử</span>
                    ) : (
                      <span className="badge">Chưa làm</span>
                    )}
                  </td>
                  <td>
                    <Link href={`/practice/${p.slug}`} className="btn btn-sm btn-primary">
                      Code C++17 <ArrowRight size={13} />
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
