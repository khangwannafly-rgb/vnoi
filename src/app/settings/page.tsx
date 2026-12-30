"use client";

import React, { useEffect, useState } from "react";
import {
  Download,
  Moon,
  RotateCcw,
  Save,
  Sun,
  Terminal,
} from "lucide-react";
import { useAcademy } from "@/components/AcademyProvider";
import { isStaticDeployment } from "@/lib/client-state";
import type { CompilerStatus } from "@/lib/cpp-runner";

export default function SettingsPage() {
  const {
    state,
    isStaticMode,
    updateDisplayName,
    updatePreferences,
    resetProgress,
  } = useAcademy();

  const [nameInput, setNameInput] = useState("");
  const [goalInput, setGoalInput] = useState(90);
  const [compiler, setCompiler] = useState<CompilerStatus | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    if (state) {
      setNameInput(state.profile.displayName);
      setGoalInput(state.profile.preferences.dailyGoalMinutes);
    }
  }, [state]);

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

  if (!state) {
    return (
      <div className="page-content">
        <div className="surface">Đang tải cài đặt...</div>
      </div>
    );
  }

  const prefs = state.profile.preferences;
  const storageLabel = isStaticMode ? "trình duyệt (localStorage)" : "cơ sở dữ liệu SQLite";

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateDisplayName(nameInput.trim() || "Học viên HSG Tin học");
    await updatePreferences({ dailyGoalMinutes: Math.max(15, Number(goalInput) || 90) });
    setMessage(`Đã lưu thông tin học viên và mục tiêu học tập vào ${storageLabel}.`);
    setTimeout(() => setMessage(null), 2500);
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `hsg-informatics-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="page-content stack-lg" style={{ maxWidth: 880 }}>
      <div className="page-header">
        <div>
          <h1 className="page-title">Cài đặt Hệ thống & Trải nghiệm Học tập</h1>
          <p className="page-subtitle">
            Tùy chỉnh giao diện đọc lâu không mỏi mắt (Light / Dark mode, cỡ chữ), chế độ khóa tiên quyết DAG
            và kiểm tra trạng thái lưu trữ / trình biên dịch C++17.
          </p>
        </div>
      </div>

      {message && <div className="callout">{message}</div>}

      {/* Profile & Goal */}
      <form onSubmit={handleSaveProfile} className="surface stack-md">
        <h2 className="section-title">Hồ sơ học viên</h2>
        <div className="grid-2">
          <div className="stack-sm">
            <label htmlFor="display-name-input" style={{ fontSize: 13, fontWeight: 600 }}>
              Tên hiển thị học viên
            </label>
            <input
              id="display-name-input"
              className="input"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
            />
          </div>
          <div className="stack-sm">
            <label htmlFor="daily-goal-input" style={{ fontSize: 13, fontWeight: 600 }}>
              Mục tiêu thời gian học mỗi ngày (phút)
            </label>
            <input
              id="daily-goal-input"
              type="number"
              min={15}
              max={600}
              className="input"
              value={goalInput}
              onChange={(e) => setGoalInput(Number(e.target.value))}
            />
          </div>
        </div>
        <div>
          <button type="submit" className="btn btn-primary">
            <Save size={14} /> Lưu hồ sơ
          </button>
        </div>
      </form>

      {/* Appearance & Reading Preferences */}
      <section className="surface stack-md">
        <h2 className="section-title">Giao diện & Chế độ đọc dài hạn</h2>
        <div className="row-between">
          <div>
            <div style={{ fontWeight: 650 }}>Chế độ màu (Theme)</div>
            <div style={{ fontSize: 13, color: "var(--text-secondary)" }}>
              Giao diện sáng màu giấy ấm hoặc giao diện tối tương phản dịu mắt khi học đêm.
            </div>
          </div>
          <div className="row">
            <button
              type="button"
              className={`btn btn-sm ${prefs.theme === "light" ? "btn-primary" : ""}`}
              onClick={() => void updatePreferences({ theme: "light" })}
            >
              <Sun size={14} /> Light Mode
            </button>
            <button
              type="button"
              className={`btn btn-sm ${prefs.theme === "dark" ? "btn-primary" : ""}`}
              onClick={() => void updatePreferences({ theme: "dark" })}
            >
              <Moon size={14} /> Dark Mode
            </button>
          </div>
        </div>

        <div className="row-between" style={{ borderTop: "1px solid var(--border-subtle)", paddingTop: 14 }}>
          <div>
            <div style={{ fontWeight: 650 }}>Cỡ chữ bài giảng</div>
            <div style={{ fontSize: 13, color: "var(--text-secondary)" }}>
              Phóng to chữ và công thức toán học để đọc thoải mái trên màn hình lớn.
            </div>
          </div>
          <div className="row">
            <button
              type="button"
              className={`btn btn-sm ${prefs.fontSize === "normal" ? "btn-primary" : ""}`}
              onClick={() => void updatePreferences({ fontSize: "normal" })}
            >
              Tiêu chuẩn (15px)
            </button>
            <button
              type="button"
              className={`btn btn-sm ${prefs.fontSize === "large" ? "btn-primary" : ""}`}
              onClick={() => void updatePreferences({ fontSize: "large" })}
            >
              Lớn (17px)
            </button>
          </div>
        </div>

        <div className="row-between" style={{ borderTop: "1px solid var(--border-subtle)", paddingTop: 14 }}>
          <div>
            <div style={{ fontWeight: 650 }}>Cảnh báo khóa Kiến thức Tiên quyết (Strict Prerequisite Gate)</div>
            <div style={{ fontSize: 13, color: "var(--text-secondary)" }}>
              Đánh dấu khóa các chủ đề nâng cao nếu bạn chưa nắm vững chủ đề nền tảng phía trước.
            </div>
          </div>
          <input
            type="checkbox"
            aria-label="Bật khóa tiên quyết"
            checked={prefs.strictPrerequisiteLock}
            onChange={(e) =>
              void updatePreferences({ strictPrerequisiteLock: e.target.checked })
            }
            style={{ width: 18, height: 18, cursor: "pointer" }}
          />
        </div>
      </section>

      {/* C++17 Compiler Diagnostics */}
      <section className="surface stack-sm">
        <h2 className="section-title">
          <Terminal size={17} /> Chẩn đoán Trình biên dịch C++17 Thực tế
        </h2>
        <div className="row-between">
          <div>
            <div style={{ fontWeight: 650 }}>
              Trạng thái máy chủ biên dịch:{" "}
              {compiler?.available ? (
                <span className="badge badge-success">Hoạt động thật (Live g++17)</span>
              ) : isStaticMode ? (
                <span className="badge badge-info">Chế độ Web Tĩnh (GitHub Pages)</span>
              ) : (
                <span className="badge badge-warning">Không khả dụng (Chỉ dùng OJ ngoài)</span>
              )}
            </div>
            <div className="mono" style={{ fontSize: 12.5, color: "var(--text-secondary)", marginTop: 4 }}>
              {compiler?.available
                ? `${compiler.version ?? "g++"} • Flags: -std=c++17 -O2 -Wall -Wextra`
                : isStaticMode
                  ? "GitHub Pages chỉ phục vụ web tĩnh (không chạy g++ backend). Hãy chép code nộp lên OJ hoặc chạy cục bộ (npm run dev) để biên dịch thật."
                  : "Không tìm thấy g++ trên PATH • Flags: -std=c++17 -O2 -Wall -Wextra"}
            </div>
          </div>
        </div>
      </section>

      {/* Backup & Reset */}
      <section className="surface stack-md">
        <h2 className="section-title">
          {isStaticMode
            ? "Sao lưu & Quản lý dữ liệu Trình duyệt (localStorage)"
            : "Sao lưu & Quản lý dữ liệu SQLite"}
        </h2>
        <div className="row-between">
          <div>
            <div style={{ fontWeight: 650 }}>Xuất bản sao lưu tiến độ học tập (JSON)</div>
            <div style={{ fontSize: 13, color: "var(--text-secondary)" }}>
              Tải về toàn bộ tiến độ 71 chủ đề, lịch sử AC 196 bài tập, thẻ SM-2 và ghi chú Mock Contest.
            </div>
          </div>
          <button type="button" className="btn" onClick={handleExportJson}>
            <Download size={14} /> Xuất JSON
          </button>
        </div>

        <div className="row-between" style={{ borderTop: "1px solid var(--border-subtle)", paddingTop: 14 }}>
          <div>
            <div style={{ fontWeight: 650, color: "var(--danger)" }}>Đặt lại toàn bộ tiến độ</div>
            <div style={{ fontSize: 13, color: "var(--text-secondary)" }}>
              Xóa toàn bộ tiến độ học tập hiện tại trong {storageLabel} để bắt đầu lại từ đầu.
            </div>
          </div>
          {!confirmReset ? (
            <button
              type="button"
              className="btn btn-danger"
              onClick={() => setConfirmReset(true)}
            >
              <RotateCcw size={14} /> Đặt lại tiến độ
            </button>
          ) : (
            <div className="row">
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => setConfirmReset(false)}
              >
                Hủy
              </button>
              <button
                type="button"
                className="btn btn-sm btn-danger"
                onClick={async () => {
                  await resetProgress();
                  setConfirmReset(false);
                  setMessage("Đã đặt lại toàn bộ dữ liệu học tập về trạng thái ban đầu.");
                }}
              >
                Xác nhận xóa hết
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
