import { calculateNextSM2 } from "@/lib/sm2";
import type {
  AcademyUserState,
  AssessmentAttempt,
  AssessmentDefinition,
  MockContestAttempt,
  TopicStatus,
  UserLevel,
} from "@/types/curriculum";

const STORAGE_KEY = "hsg-informatics-academy-state-v1";

export function isStaticDeployment(): boolean {
  if (process.env.NEXT_PUBLIC_STATIC_MODE === "true") return true;
  if (typeof window !== "undefined") {
    const host = window.location.hostname;
    if (host.endsWith(".github.io")) return true;
  }
  return false;
}

export function createDefaultClientState(): AcademyUserState {
  const now = new Date().toISOString();
  const yesterday = new Date(Date.now() - 86400 * 1000).toISOString();
  return {
    profile: {
      id: "default",
      displayName: "Học viên HSG Tin học",
      currentLevel: "Beginner",
      placementCompleted: false,
      placementScore: null,
      preferences: {
        theme: "light",
        fontSize: "normal",
        dailyGoalMinutes: 90,
        strictPrerequisiteLock: true,
      },
      updatedAt: now,
    },
    topicProgress: {
      "cpp-basics-io": {
        topicSlug: "cpp-basics-io",
        status: "mastered",
        completedSections: ["A", "B", "C", "D", "E", "F", "G"],
        masteryScore: 92,
        weaknessFlag: false,
        lastStudiedAt: now,
      },
      "cpp-control-flow": {
        topicSlug: "cpp-control-flow",
        status: "mastered",
        completedSections: ["A", "B", "C", "D", "E", "F", "G"],
        masteryScore: 88,
        weaknessFlag: false,
        lastStudiedAt: now,
      },
      "cpp-arrays-strings": {
        topicSlug: "cpp-arrays-strings",
        status: "practicing",
        completedSections: ["A", "B", "C", "D", "E"],
        masteryScore: 70,
        weaknessFlag: false,
        lastStudiedAt: now,
      },
      "cpp-big-o": {
        topicSlug: "cpp-big-o",
        status: "learning",
        completedSections: ["A", "B", "C"],
        masteryScore: 55,
        weaknessFlag: true,
        lastStudiedAt: now,
      },
    },
    problemLogs: {},
    srCards: {
      "cpp-basics-io": {
        topicSlug: "cpp-basics-io",
        easeFactor: 2.5,
        intervalDays: 1,
        repetitions: 1,
        nextReviewAt: yesterday,
        lastQuality: 4,
        lastReviewedAt: yesterday,
      },
    },
    assessmentAttempts: [],
    studySessions: [
      {
        id: "seed-session-1",
        topicSlug: "cpp-big-o",
        date: now.slice(0, 10),
        durationMinutes: 45,
        activityType: "lesson",
      },
    ],
    contestAttempts: [],
  };
}

export function loadLocalState(): AcademyUserState {
  if (typeof window === "undefined") return createDefaultClientState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const seed = createDefaultClientState();
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
      return seed;
    }
    return JSON.parse(raw) as AcademyUserState;
  } catch {
    return createDefaultClientState();
  }
}

export function saveLocalState(state: AcademyUserState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export function applySM2Locally(
  state: AcademyUserState,
  topicSlug: string,
  quality: number
): AcademyUserState {
  const nextCard = calculateNextSM2(state.srCards[topicSlug], topicSlug, quality);
  const prevTopic = state.topicProgress[topicSlug] ?? {
    topicSlug,
    status: "practicing" as TopicStatus,
    completedSections: [],
    masteryScore: 60,
    weaknessFlag: false,
    lastStudiedAt: new Date().toISOString(),
  };
  const next: AcademyUserState = {
    ...state,
    srCards: { ...state.srCards, [topicSlug]: nextCard },
    topicProgress: {
      ...state.topicProgress,
      [topicSlug]: {
        ...prevTopic,
        weaknessFlag: quality <= 2 ? true : quality >= 4 ? false : prevTopic.weaknessFlag,
      },
    },
    studySessions: [
      {
        id: `sess-sr-${Date.now()}`,
        topicSlug,
        date: new Date().toISOString().slice(0, 10),
        durationMinutes: 10,
        activityType: "review",
      },
      ...state.studySessions,
    ],
  };
  saveLocalState(next);
  return next;
}

function classifyLevel(percent: number): UserLevel {
  if (percent >= 90) return "Olympiad Level";
  if (percent >= 72) return "Advanced";
  if (percent >= 52) return "Intermediate";
  if (percent >= 30) return "Basic";
  return "Beginner";
}

export function gradeAssessmentLocally(
  state: AcademyUserState,
  assessment: AssessmentDefinition,
  answers: Record<string, number>
): { attempt: AssessmentAttempt; state: AcademyUserState } {
  let score = 0;
  let maxScore = 0;
  const topicHits: Record<string, { right: number; total: number }> = {};

  for (const q of assessment.questions) {
    maxScore += q.difficultyWeight;
    if (!topicHits[q.topicSlug]) topicHits[q.topicSlug] = { right: 0, total: 0 };
    topicHits[q.topicSlug].total += 1;
    if (answers[q.id] === q.correctIndex) {
      score += q.difficultyWeight;
      topicHits[q.topicSlug].right += 1;
    }
  }

  const percent = maxScore > 0 ? Math.round((score / maxScore) * 100) : 0;
  const weakTopicSlugs: string[] = [];
  const strongTopicSlugs: string[] = [];
  const nextTopicProgress = { ...state.topicProgress };
  const now = new Date().toISOString();

  for (const [slug, stats] of Object.entries(topicHits)) {
    const cur = nextTopicProgress[slug] ?? {
      topicSlug: slug,
      status: "not_started" as TopicStatus,
      completedSections: [],
      masteryScore: 0,
      weaknessFlag: false,
      lastStudiedAt: now,
    };
    if (stats.right < stats.total) {
      weakTopicSlugs.push(slug);
      nextTopicProgress[slug] = {
        ...cur,
        weaknessFlag: true,
        masteryScore: Math.round((stats.right / stats.total) * 60),
        lastStudiedAt: now,
      };
    } else {
      strongTopicSlugs.push(slug);
      nextTopicProgress[slug] = {
        ...cur,
        weaknessFlag: false,
        status: cur.status === "mastered" ? "mastered" : "practicing",
        masteryScore: Math.max(cur.masteryScore, 82),
        lastStudiedAt: now,
      };
    }
  }

  const assignedLevel =
    assessment.kind === "placement" ? classifyLevel(percent) : undefined;

  const attempt: AssessmentAttempt = {
    id: `att-${Date.now()}`,
    assessmentId: assessment.id,
    score,
    maxScore,
    percent,
    assignedLevel,
    weakTopicSlugs,
    strongTopicSlugs,
    recommendedTopicSlugs:
      weakTopicSlugs.length > 0 ? weakTopicSlugs.slice(0, 4) : strongTopicSlugs.slice(0, 2),
    completedAt: now,
  };

  const nextState: AcademyUserState = {
    ...state,
    profile:
      assessment.kind === "placement" && assignedLevel
        ? {
            ...state.profile,
            placementCompleted: true,
            placementScore: percent,
            currentLevel: assignedLevel,
            updatedAt: now,
          }
        : state.profile,
    topicProgress: nextTopicProgress,
    assessmentAttempts: [attempt, ...state.assessmentAttempts],
    studySessions: [
      {
        id: `sess-exam-${Date.now()}`,
        topicSlug: assessment.phaseId ?? "placement",
        date: now.slice(0, 10),
        durationMinutes: Math.max(10, Math.round(assessment.durationMinutes * 0.7)),
        activityType: "review",
      },
      ...state.studySessions,
    ],
  };

  saveLocalState(nextState);
  return { attempt, state: nextState };
}

export function saveContestLocally(
  state: AcademyUserState,
  payload: Omit<MockContestAttempt, "id" | "completedAt">
): AcademyUserState {
  const now = new Date().toISOString();
  const attempt: MockContestAttempt = {
    id: `contest-${Date.now()}`,
    completedAt: now,
    ...payload,
  };
  const nextState: AcademyUserState = {
    ...state,
    contestAttempts: [attempt, ...state.contestAttempts],
    studySessions: [
      {
        id: `sess-contest-${Date.now()}`,
        topicSlug: "hsgqg-real-contests",
        date: now.slice(0, 10),
        durationMinutes: attempt.elapsedMinutes,
        activityType: "contest",
      },
      ...state.studySessions,
    ],
  };
  saveLocalState(nextState);
  return nextState;
}
