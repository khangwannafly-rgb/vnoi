"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  BookOpen,
  Code2,
  GitBranch,
  GraduationCap,
  LayoutDashboard,
  Library,
  Menu,
  Moon,
  Settings,
  Sun,
  Timer,
  X,
} from "lucide-react";
import { useAcademy } from "@/components/AcademyProvider";
import { isCardDue } from "@/lib/sm2";

const NAV_MAIN = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/roadmap", label: "Lộ trình (Roadmap DAG)", icon: GitBranch },
  { href: "/phases/programming-foundation", label: "Chi tiết Giai đoạn", icon: GraduationCap, matchPrefix: "/phases" },
  { href: "/lessons/prefix-sum-diff", label: "Bài giảng chuyên sâu", icon: BookOpen, matchPrefix: "/lessons" },
];

const NAV_PRACTICE = [
  { href: "/problems", label: "Thư viện Bài tập", icon: Library },
  { href: "/practice/cses-static-range-sum", label: "Không gian Code C++17", icon: Code2, matchPrefix: "/practice" },
  { href: "/contest", label: "Thi thử HSGQG (Mock)", icon: Timer },
];

const NAV_TRACKING = [
  { href: "/analytics", label: "Đánh giá & Tiến độ", icon: BarChart3 },
  { href: "/settings", label: "Cài đặt hệ thống", icon: Settings },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { state, updatePreferences } = useAcademy();
  const [mobileOpen, setMobileOpen] = useState(false);

  const theme = state?.profile.preferences.theme ?? "light";
  const dueCount = useMemo(() => {
    if (!state) return 0;
    return Object.values(state.srCards).filter((c) => isCardDue(c)).length;
  }, [state]);

  const isActive = (href: string, matchPrefix?: string) => {
    if (href === "/") return pathname === "/";
    if (matchPrefix) return pathname.startsWith(matchPrefix);
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const toggleTheme = () => {
    void updatePreferences({ theme: theme === "dark" ? "light" : "dark" });
  };

  const renderLink = (item: {
    href: string;
    label: string;
    icon: React.ComponentType<{ size?: number }>;
    matchPrefix?: string;
  }) => {
    const Icon = item.icon;
    const active = isActive(item.href, item.matchPrefix);
    return (
      <Link
        key={item.href}
        href={item.href}
        onClick={() => setMobileOpen(false)}
        className={`nav-item ${active ? "active" : ""}`}
      >
        <Icon size={16} />
        <span>{item.label}</span>
      </Link>
    );
  };

  return (
    <div className="app-shell">
      <div
        className={`sidebar-backdrop ${mobileOpen ? "open" : ""}`}
        onClick={() => setMobileOpen(false)}
      />

      <aside className={`sidebar ${mobileOpen ? "open" : ""}`}>
        <div className="sidebar-brand">
          <div className="brand-mark mono">H</div>
          <div style={{ minWidth: 0, flex: 1 }}>
            <div className="brand-title">HSG Informatics</div>
            <div className="brand-sub">Academy • C++17 VOI</div>
          </div>
          <button
            type="button"
            className="mobile-menu-btn"
            aria-label="Đóng menu"
            onClick={() => setMobileOpen(false)}
          >
            <X size={16} />
          </button>
        </div>

        <nav className="sidebar-nav" aria-label="Điều hướng chính">
          <div className="nav-section-label">Học thuật</div>
          {NAV_MAIN.map(renderLink)}

          <div className="nav-section-label">Thực chiến C++17</div>
          {NAV_PRACTICE.map(renderLink)}

          <div className="nav-section-label">Phân tích & Cá nhân</div>
          {NAV_TRACKING.map(renderLink)}
        </nav>

        <div className="sidebar-footer">
          <div style={{ fontWeight: 600, color: "var(--text-primary)", marginBottom: 4 }}>
            {state?.profile.displayName ?? "Học viên HSG Tin học"}
          </div>
          <div className="row-between" style={{ gap: 6 }}>
            <span className="badge badge-accent">
              {state?.profile.currentLevel ?? "Beginner"}
            </span>
            <span className="mono" style={{ fontSize: 11.5, color: "var(--text-muted)" }}>
              8 Phases • 71 Topics
            </span>
          </div>
        </div>
      </aside>

      <div className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button
              type="button"
              className="mobile-menu-btn"
              aria-label="Mở menu điều hướng"
              onClick={() => setMobileOpen(true)}
            >
              <Menu size={18} />
            </button>
            <span className="topbar-title-mobile">HSG Academy</span>
            <span className="topbar-subtitle">
              HSG Informatics Master Roadmap — Đào tạo HSG Tin học cấp Tỉnh & Quốc gia
            </span>
          </div>

          <div className="topbar-right">
            {dueCount > 0 && (
              <Link href="/analytics#spaced-repetition" className="badge badge-warning topbar-sm2-badge">
                Ôn SM-2: {dueCount}
              </Link>
            )}
            <Link href="/analytics#placement" className="btn btn-sm topbar-placement-btn">
              {state?.profile.placementCompleted ? "Đánh giá lại" : "Kiểm tra đầu vào"}
            </Link>
            <button
              type="button"
              id="theme-toggle-btn"
              className="btn btn-sm"
              onClick={toggleTheme}
              title={theme === "dark" ? "Chuyển sang giao diện sáng" : "Chuyển sang giao diện tối"}
            >
              {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
              <span>{theme === "dark" ? "Sáng" : "Tối"}</span>
            </button>
          </div>
        </header>

        <main>{children}</main>
      </div>
    </div>
  );
}
