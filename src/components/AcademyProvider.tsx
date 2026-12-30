"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  applySM2Locally,
  createDefaultClientState,
  isStaticDeployment,
  loadLocalState,
  saveLocalState,
} from "@/lib/client-state";
import type {
  AcademyUserState,
  TopicStatus,
  UserPreferences,
  UserProblemLog,
  UserTopicProgress,
} from "@/types/curriculum";

interface AcademyContextValue {
  state: AcademyUserState | null;
  loading: boolean;
  isStaticMode: boolean;
  refresh: () => Promise<void>;
  updatePreferences: (patch: Partial<UserPreferences>) => Promise<void>;
  updateDisplayName: (displayName: string) => Promise<void>;
  updateTopicProgress: (
    topicSlug: string,
    patch: Partial<Omit<UserTopicProgress, "topicSlug">>
  ) => Promise<void>;
  setTopicStatus: (topicSlug: string, status: TopicStatus) => Promise<void>;
  updateProblemLog: (
    problemSlug: string,
    patch: Partial<Omit<UserProblemLog, "problemSlug">>
  ) => Promise<void>;
  gradeSM2: (topicSlug: string, quality: number) => Promise<void>;
  logStudySession: (
    topicSlug: string,
    durationMinutes: number,
    activityType?: "lesson" | "practice" | "review" | "contest"
  ) => Promise<void>;
  resetProgress: () => Promise<void>;
  setStateDirect: (next: AcademyUserState) => void;
}

const AcademyContext = createContext<AcademyContextValue | null>(null);

export function AcademyProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AcademyUserState | null>(null);
  const [loading, setLoading] = useState(true);
  const [isStaticMode, setIsStaticMode] = useState<boolean>(() => isStaticDeployment());
  const staticRef = useRef<boolean>(isStaticDeployment());

  const applyDomPrefs = useCallback((prefs?: UserPreferences) => {
    if (!prefs || typeof document === "undefined") return;
    document.documentElement.setAttribute("data-theme", prefs.theme);
    document.documentElement.setAttribute("data-font-size", prefs.fontSize);
  }, []);

  const refresh = useCallback(async () => {
    if (isStaticDeployment()) {
      staticRef.current = true;
      setIsStaticMode(true);
      const local = loadLocalState();
      setState(local);
      applyDomPrefs(local.profile.preferences);
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/state", { cache: "no-store" });
      if (res.ok && res.headers.get("content-type")?.includes("application/json")) {
        const data = (await res.json()) as AcademyUserState;
        staticRef.current = false;
        setIsStaticMode(false);
        setState(data);
        applyDomPrefs(data.profile.preferences);
        return;
      }
      throw new Error("Static fallback");
    } catch {
      staticRef.current = true;
      setIsStaticMode(true);
      const local = loadLocalState();
      setState(local);
      applyDomPrefs(local.profile.preferences);
    } finally {
      setLoading(false);
    }
  }, [applyDomPrefs]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const persistLocal = useCallback(
    (updater: (prev: AcademyUserState) => AcademyUserState) => {
      setState((prev) => {
        const base = prev ?? loadLocalState();
        const next = updater(base);
        saveLocalState(next);
        applyDomPrefs(next.profile.preferences);
        return next;
      });
    },
    [applyDomPrefs]
  );

  const mutateApi = useCallback(
    async (payload: Record<string, unknown>) => {
      if (staticRef.current) return;
      try {
        const res = await fetch("/api/state", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (res.ok && res.headers.get("content-type")?.includes("application/json")) {
          const data = (await res.json()) as AcademyUserState;
          setState(data);
          applyDomPrefs(data.profile.preferences);
        }
      } catch {
        // Optimistic local state already persisted
      }
    },
    [applyDomPrefs]
  );

  const updatePreferences = useCallback(
    async (patch: Partial<UserPreferences>) => {
      persistLocal((prev) => ({
        ...prev,
        profile: {
          ...prev.profile,
          preferences: { ...prev.profile.preferences, ...patch },
          updatedAt: new Date().toISOString(),
        },
      }));
      await mutateApi({ action: "update_profile", patch: { preferences: patch } });
    },
    [mutateApi, persistLocal]
  );

  const updateDisplayName = useCallback(
    async (displayName: string) => {
      persistLocal((prev) => ({
        ...prev,
        profile: { ...prev.profile, displayName, updatedAt: new Date().toISOString() },
      }));
      await mutateApi({ action: "update_profile", patch: { displayName } });
    },
    [mutateApi, persistLocal]
  );

  const updateTopicProgress = useCallback(
    async (
      topicSlug: string,
      patch: Partial<Omit<UserTopicProgress, "topicSlug">>
    ) => {
      persistLocal((prev) => {
        const cur = prev.topicProgress[topicSlug] ?? {
          topicSlug,
          status: "not_started" as TopicStatus,
          completedSections: [],
          masteryScore: 0,
          weaknessFlag: false,
          lastStudiedAt: null,
        };
        const merged: UserTopicProgress = {
          ...cur,
          ...patch,
          topicSlug,
          lastStudiedAt: new Date().toISOString(),
        };
        const nextSR = { ...prev.srCards };
        if (
          (merged.status === "practicing" || merged.status === "mastered") &&
          !nextSR[topicSlug]
        ) {
          const now = new Date();
          const days = merged.status === "mastered" ? 3 : 1;
          nextSR[topicSlug] = {
            topicSlug,
            easeFactor: 2.5,
            intervalDays: days,
            repetitions: 1,
            nextReviewAt: new Date(now.getTime() + days * 86400 * 1000).toISOString(),
            lastQuality: merged.status === "mastered" ? 4 : 3,
            lastReviewedAt: now.toISOString(),
          };
        }
        return {
          ...prev,
          topicProgress: { ...prev.topicProgress, [topicSlug]: merged },
          srCards: nextSR,
        };
      });
      await mutateApi({ action: "update_topic", topicSlug, patch });
    },
    [mutateApi, persistLocal]
  );

  const setTopicStatus = useCallback(
    async (topicSlug: string, status: TopicStatus) => {
      const masteryMap: Record<TopicStatus, number> = {
        not_started: 0,
        learning: 35,
        practicing: 70,
        mastered: 100,
      };
      await updateTopicProgress(topicSlug, {
        status,
        masteryScore: masteryMap[status],
        ...(status === "mastered" ? { weaknessFlag: false } : {}),
      });
    },
    [updateTopicProgress]
  );

  const updateProblemLog = useCallback(
    async (
      problemSlug: string,
      patch: Partial<Omit<UserProblemLog, "problemSlug">>
    ) => {
      persistLocal((prev) => {
        const cur = prev.problemLogs[problemSlug] ?? {
          problemSlug,
          status: "unattempted" as const,
          revealedHintLevel: 0,
          viewedEditorial: false,
          attemptsCount: 0,
          acceptedCount: 0,
          lastCodeCpp17: "",
          notes: "",
          updatedAt: new Date().toISOString(),
        };
        return {
          ...prev,
          problemLogs: {
            ...prev.problemLogs,
            [problemSlug]: {
              ...cur,
              ...patch,
              problemSlug,
              updatedAt: new Date().toISOString(),
            },
          },
        };
      });
      await mutateApi({ action: "update_problem", problemSlug, patch });
    },
    [mutateApi, persistLocal]
  );

  const gradeSM2 = useCallback(
    async (topicSlug: string, quality: number) => {
      if (!staticRef.current) {
        try {
          const res = await fetch("/api/sm2", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ topicSlug, quality }),
          });
          if (res.ok && res.headers.get("content-type")?.includes("application/json")) {
            const data = (await res.json()) as { state: AcademyUserState };
            setState(data.state);
            return;
          }
        } catch {
          // Fall through to local SM-2
        }
      }
      persistLocal((prev) => applySM2Locally(prev, topicSlug, quality));
    },
    [persistLocal]
  );

  const logStudySession = useCallback(
    async (
      topicSlug: string,
      durationMinutes: number,
      activityType: "lesson" | "practice" | "review" | "contest" = "lesson"
    ) => {
      persistLocal((prev) => ({
        ...prev,
        studySessions: [
          {
            id: `sess-${Date.now()}`,
            topicSlug,
            date: new Date().toISOString().slice(0, 10),
            durationMinutes: Math.max(1, durationMinutes),
            activityType,
          },
          ...prev.studySessions,
        ],
      }));
      await mutateApi({ action: "log_study", topicSlug, durationMinutes, activityType });
    },
    [mutateApi, persistLocal]
  );

  const resetProgress = useCallback(async () => {
    const fresh = createDefaultClientState();
    fresh.topicProgress = {};
    fresh.srCards = {};
    fresh.studySessions = [];
    saveLocalState(fresh);
    setState(fresh);
    applyDomPrefs(fresh.profile.preferences);
    await mutateApi({ action: "reset_all" });
  }, [applyDomPrefs, mutateApi]);

  const setStateDirect = useCallback(
    (next: AcademyUserState) => {
      saveLocalState(next);
      setState(next);
      applyDomPrefs(next.profile.preferences);
    },
    [applyDomPrefs]
  );

  return (
    <AcademyContext.Provider
      value={{
        state,
        loading,
        isStaticMode,
        refresh,
        updatePreferences,
        updateDisplayName,
        updateTopicProgress,
        setTopicStatus,
        updateProblemLog,
        gradeSM2,
        logStudySession,
        resetProgress,
        setStateDirect,
      }}
    >
      {children}
    </AcademyContext.Provider>
  );
}

export function useAcademy() {
  const ctx = useContext(AcademyContext);
  if (!ctx) throw new Error("useAcademy must be used inside AcademyProvider");
  return ctx;
}
