import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import type {
  AcademyUserState,
  AssessmentAttempt,
  MockContestAttempt,
  SpacedRepetitionCard,
  StudySession,
  TopicStatus,
  UserLevel,
  UserPreferences,
  UserProblemLog,
  UserProfile,
  UserTopicProgress,
} from "@/types/curriculum";

const DATA_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DATA_DIR, "academy.sqlite");

let dbInstance: DatabaseSync | null = null;

function getDb(): DatabaseSync {
  if (dbInstance) return dbInstance;
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const db = new DatabaseSync(DB_PATH);
  db.exec(`
    PRAGMA journal_mode = WAL;

    CREATE TABLE IF NOT EXISTS user_profile (
      id TEXT PRIMARY KEY,
      display_name TEXT NOT NULL,
      current_level TEXT NOT NULL,
      placement_completed INTEGER NOT NULL DEFAULT 0,
      placement_score INTEGER,
      preferences_json TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS user_topic_progress (
      topic_slug TEXT PRIMARY KEY,
      status TEXT NOT NULL,
      completed_sections_json TEXT NOT NULL,
      mastery_score INTEGER NOT NULL DEFAULT 0,
      weakness_flag INTEGER NOT NULL DEFAULT 0,
      last_studied_at TEXT
    );

    CREATE TABLE IF NOT EXISTS user_problem_logs (
      problem_slug TEXT PRIMARY KEY,
      status TEXT NOT NULL,
      revealed_hint_level INTEGER NOT NULL DEFAULT 0,
      viewed_editorial INTEGER NOT NULL DEFAULT 0,
      attempts_count INTEGER NOT NULL DEFAULT 0,
      accepted_count INTEGER NOT NULL DEFAULT 0,
      last_code_cpp17 TEXT NOT NULL DEFAULT '',
      notes TEXT NOT NULL DEFAULT '',
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS spaced_repetition_cards (
      topic_slug TEXT PRIMARY KEY,
      ease_factor REAL NOT NULL DEFAULT 2.5,
      interval_days INTEGER NOT NULL DEFAULT 1,
      repetitions INTEGER NOT NULL DEFAULT 0,
      next_review_at TEXT NOT NULL,
      last_quality INTEGER NOT NULL DEFAULT 0,
      last_reviewed_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS assessment_attempts (
      id TEXT PRIMARY KEY,
      assessment_id TEXT NOT NULL,
      score INTEGER NOT NULL,
      max_score INTEGER NOT NULL,
      percent INTEGER NOT NULL,
      assigned_level TEXT,
      weak_topics_json TEXT NOT NULL,
      strong_topics_json TEXT NOT NULL,
      recommended_topics_json TEXT NOT NULL,
      completed_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS study_sessions (
      id TEXT PRIMARY KEY,
      topic_slug TEXT NOT NULL,
      date TEXT NOT NULL,
      duration_minutes INTEGER NOT NULL,
      activity_type TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS mock_contest_attempts (
      id TEXT PRIMARY KEY,
      contest_id TEXT NOT NULL,
      completed_at TEXT NOT NULL,
      elapsed_minutes INTEGER NOT NULL,
      total_points INTEGER NOT NULL,
      max_points INTEGER NOT NULL,
      subtask_checks_json TEXT NOT NULL,
      post_mortem_notes TEXT NOT NULL DEFAULT ''
    );
  `);

  // Seed default learner profile if empty
  const existing = db
    .prepare("SELECT id FROM user_profile WHERE id = 'default'")
    .get();
  if (!existing) {
    const now = new Date().toISOString();
    const defaultPrefs: UserPreferences = {
      theme: "light",
      fontSize: "normal",
      dailyGoalMinutes: 90,
      strictPrerequisiteLock: true,
    };
    db.prepare(
      `INSERT INTO user_profile (id, display_name, current_level, placement_completed, placement_score, preferences_json, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?)`
    ).run(
      "default",
      "Học viên HSG Tin học",
      "Beginner",
      0,
      null,
      JSON.stringify(defaultPrefs),
      now
    );

    // Seed initial realistic starter progress on Phase 0 so user sees live progress mechanics immediately
    db.prepare(
      `INSERT OR IGNORE INTO user_topic_progress (topic_slug, status, completed_sections_json, mastery_score, weakness_flag, last_studied_at)
       VALUES (?, ?, ?, ?, ?, ?)`
    ).run(
      "cpp-basics-io",
      "mastered",
      JSON.stringify(["A", "B", "C", "D", "E", "F", "G"]),
      92,
      0,
      now
    );
    db.prepare(
      `INSERT OR IGNORE INTO user_topic_progress (topic_slug, status, completed_sections_json, mastery_score, weakness_flag, last_studied_at)
       VALUES (?, ?, ?, ?, ?, ?)`
    ).run(
      "cpp-control-flow",
      "mastered",
      JSON.stringify(["A", "B", "C", "D", "E", "F", "G"]),
      88,
      0,
      now
    );
    db.prepare(
      `INSERT OR IGNORE INTO user_topic_progress (topic_slug, status, completed_sections_json, mastery_score, weakness_flag, last_studied_at)
       VALUES (?, ?, ?, ?, ?, ?)`
    ).run(
      "cpp-arrays-strings",
      "practicing",
      JSON.stringify(["A", "B", "C", "D", "E"]),
      70,
      0,
      now
    );
    db.prepare(
      `INSERT OR IGNORE INTO user_topic_progress (topic_slug, status, completed_sections_json, mastery_score, weakness_flag, last_studied_at)
       VALUES (?, ?, ?, ?, ?, ?)`
    ).run(
      "cpp-big-o",
      "learning",
      JSON.stringify(["A", "B", "C"]),
      55,
      1,
      now
    );

    // Seed one due spaced-repetition card so SM-2 queue is immediately demonstrable
    const yesterday = new Date(Date.now() - 86400 * 1000).toISOString();
    db.prepare(
      `INSERT OR IGNORE INTO spaced_repetition_cards (topic_slug, ease_factor, interval_days, repetitions, next_review_at, last_quality, last_reviewed_at)
       VALUES (?, ?, ?, ?, ?, ?, ?)`
    ).run("cpp-basics-io", 2.5, 1, 1, yesterday, 4, yesterday);

    const today = now.slice(0, 10);
    db.prepare(
      `INSERT OR IGNORE INTO study_sessions (id, topic_slug, date, duration_minutes, activity_type)
       VALUES (?, ?, ?, ?, ?)`
    ).run("seed-session-1", "cpp-big-o", today, 45, "lesson");
  }

  dbInstance = db;
  return db;
}

export function getFullUserState(): AcademyUserState {
  const db = getDb();

  const profRow = db
    .prepare("SELECT * FROM user_profile WHERE id = 'default'")
    .get() as Record<string, unknown>;

  const profile: UserProfile = {
    id: String(profRow.id),
    displayName: String(profRow.display_name),
    currentLevel: String(profRow.current_level) as UserLevel,
    placementCompleted: Boolean(profRow.placement_completed),
    placementScore:
      profRow.placement_score === null || profRow.placement_score === undefined
        ? null
        : Number(profRow.placement_score),
    preferences: JSON.parse(String(profRow.preferences_json)) as UserPreferences,
    updatedAt: String(profRow.updated_at),
  };

  const topicRows = db
    .prepare("SELECT * FROM user_topic_progress")
    .all() as Array<Record<string, unknown>>;
  const topicProgress: Record<string, UserTopicProgress> = {};
  for (const row of topicRows) {
    const slug = String(row.topic_slug);
    topicProgress[slug] = {
      topicSlug: slug,
      status: String(row.status) as TopicStatus,
      completedSections: JSON.parse(
        String(row.completed_sections_json || "[]")
      ) as string[],
      masteryScore: Number(row.mastery_score),
      weaknessFlag: Boolean(row.weakness_flag),
      lastStudiedAt: row.last_studied_at ? String(row.last_studied_at) : null,
    };
  }

  const probRows = db
    .prepare("SELECT * FROM user_problem_logs")
    .all() as Array<Record<string, unknown>>;
  const problemLogs: Record<string, UserProblemLog> = {};
  for (const row of probRows) {
    const slug = String(row.problem_slug);
    problemLogs[slug] = {
      problemSlug: slug,
      status: String(row.status) as UserProblemLog["status"],
      revealedHintLevel: Number(row.revealed_hint_level),
      viewedEditorial: Boolean(row.viewed_editorial),
      attemptsCount: Number(row.attempts_count),
      acceptedCount: Number(row.accepted_count),
      lastCodeCpp17: String(row.last_code_cpp17 || ""),
      notes: String(row.notes || ""),
      updatedAt: String(row.updated_at),
    };
  }

  const srRows = db
    .prepare("SELECT * FROM spaced_repetition_cards")
    .all() as Array<Record<string, unknown>>;
  const srCards: Record<string, SpacedRepetitionCard> = {};
  for (const row of srRows) {
    const slug = String(row.topic_slug);
    srCards[slug] = {
      topicSlug: slug,
      easeFactor: Number(row.ease_factor),
      intervalDays: Number(row.interval_days),
      repetitions: Number(row.repetitions),
      nextReviewAt: String(row.next_review_at),
      lastQuality: Number(row.last_quality),
      lastReviewedAt: String(row.last_reviewed_at),
    };
  }

  const assessRows = db
    .prepare("SELECT * FROM assessment_attempts ORDER BY completed_at DESC")
    .all() as Array<Record<string, unknown>>;
  const assessmentAttempts: AssessmentAttempt[] = assessRows.map((row) => ({
    id: String(row.id),
    assessmentId: String(row.assessment_id),
    score: Number(row.score),
    maxScore: Number(row.max_score),
    percent: Number(row.percent),
    assignedLevel: row.assigned_level
      ? (String(row.assigned_level) as UserLevel)
      : undefined,
    weakTopicSlugs: JSON.parse(String(row.weak_topics_json || "[]")) as string[],
    strongTopicSlugs: JSON.parse(
      String(row.strong_topics_json || "[]")
    ) as string[],
    recommendedTopicSlugs: JSON.parse(
      String(row.recommended_topics_json || "[]")
    ) as string[],
    completedAt: String(row.completed_at),
  }));

  const sessionRows = db
    .prepare("SELECT * FROM study_sessions ORDER BY date DESC")
    .all() as Array<Record<string, unknown>>;
  const studySessions: StudySession[] = sessionRows.map((row) => ({
    id: String(row.id),
    topicSlug: String(row.topic_slug),
    date: String(row.date),
    durationMinutes: Number(row.duration_minutes),
    activityType: String(row.activity_type) as StudySession["activityType"],
  }));

  const contestRows = db
    .prepare("SELECT * FROM mock_contest_attempts ORDER BY completed_at DESC")
    .all() as Array<Record<string, unknown>>;
  const contestAttempts: MockContestAttempt[] = contestRows.map((row) => ({
    id: String(row.id),
    contestId: String(row.contest_id),
    completedAt: String(row.completed_at),
    elapsedMinutes: Number(row.elapsed_minutes),
    totalPoints: Number(row.total_points),
    maxPoints: Number(row.max_points),
    subtaskChecks: JSON.parse(
      String(row.subtask_checks_json || "{}")
    ) as Record<string, boolean>,
    postMortemNotes: String(row.post_mortem_notes || ""),
  }));

  return {
    profile,
    topicProgress,
    problemLogs,
    srCards,
    assessmentAttempts,
    studySessions,
    contestAttempts,
  };
}

export function updateProfile(
  patch: Partial<Pick<UserProfile, "displayName" | "currentLevel" | "placementCompleted" | "placementScore">> & {
    preferences?: Partial<UserPreferences>;
  }
): UserProfile {
  const db = getDb();
  const current = getFullUserState().profile;
  const merged: UserProfile = {
    ...current,
    ...patch,
    preferences: {
      ...current.preferences,
      ...(patch.preferences || {}),
    },
    updatedAt: new Date().toISOString(),
  };
  db.prepare(
    `UPDATE user_profile
     SET display_name = ?, current_level = ?, placement_completed = ?, placement_score = ?, preferences_json = ?, updated_at = ?
     WHERE id = 'default'`
  ).run(
    merged.displayName,
    merged.currentLevel,
    merged.placementCompleted ? 1 : 0,
    merged.placementScore,
    JSON.stringify(merged.preferences),
    merged.updatedAt
  );
  return merged;
}

export function upsertTopicProgress(
  topicSlug: string,
  patch: Partial<Omit<UserTopicProgress, "topicSlug">>
): UserTopicProgress {
  const db = getDb();
  const existing = getFullUserState().topicProgress[topicSlug] ?? {
    topicSlug,
    status: "not_started" as TopicStatus,
    completedSections: [],
    masteryScore: 0,
    weaknessFlag: false,
    lastStudiedAt: null,
  };
  const merged: UserTopicProgress = {
    ...existing,
    ...patch,
    topicSlug,
    lastStudiedAt: new Date().toISOString(),
  };
  db.prepare(
    `INSERT INTO user_topic_progress (topic_slug, status, completed_sections_json, mastery_score, weakness_flag, last_studied_at)
     VALUES (?, ?, ?, ?, ?, ?)
     ON CONFLICT(topic_slug) DO UPDATE SET
       status = excluded.status,
       completed_sections_json = excluded.completed_sections_json,
       mastery_score = excluded.mastery_score,
       weakness_flag = excluded.weakness_flag,
       last_studied_at = excluded.last_studied_at`
  ).run(
    merged.topicSlug,
    merged.status,
    JSON.stringify(merged.completedSections),
    merged.masteryScore,
    merged.weaknessFlag ? 1 : 0,
    merged.lastStudiedAt
  );

  // Auto-enroll into SM-2 spaced repetition when status becomes practicing or mastered
  if (merged.status === "practicing" || merged.status === "mastered") {
    const existingCard = db
      .prepare("SELECT topic_slug FROM spaced_repetition_cards WHERE topic_slug = ?")
      .get(topicSlug);
    if (!existingCard) {
      const now = new Date();
      const nextDate = new Date(
        now.getTime() + (merged.status === "mastered" ? 3 : 1) * 86400 * 1000
      );
      db.prepare(
        `INSERT INTO spaced_repetition_cards (topic_slug, ease_factor, interval_days, repetitions, next_review_at, last_quality, last_reviewed_at)
         VALUES (?, ?, ?, ?, ?, ?, ?)`
      ).run(
        topicSlug,
        2.5,
        merged.status === "mastered" ? 3 : 1,
        1,
        nextDate.toISOString(),
        merged.status === "mastered" ? 4 : 3,
        now.toISOString()
      );
    }
  }

  return merged;
}

export function upsertProblemLog(
  problemSlug: string,
  patch: Partial<Omit<UserProblemLog, "problemSlug">>
): UserProblemLog {
  const db = getDb();
  const existing = getFullUserState().problemLogs[problemSlug] ?? {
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
  const merged: UserProblemLog = {
    ...existing,
    ...patch,
    problemSlug,
    updatedAt: new Date().toISOString(),
  };
  db.prepare(
    `INSERT INTO user_problem_logs (problem_slug, status, revealed_hint_level, viewed_editorial, attempts_count, accepted_count, last_code_cpp17, notes, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(problem_slug) DO UPDATE SET
       status = excluded.status,
       revealed_hint_level = excluded.revealed_hint_level,
       viewed_editorial = excluded.viewed_editorial,
       attempts_count = excluded.attempts_count,
       accepted_count = excluded.accepted_count,
       last_code_cpp17 = excluded.last_code_cpp17,
       notes = excluded.notes,
       updated_at = excluded.updated_at`
  ).run(
    merged.problemSlug,
    merged.status,
    merged.revealedHintLevel,
    merged.viewedEditorial ? 1 : 0,
    merged.attemptsCount,
    merged.acceptedCount,
    merged.lastCodeCpp17,
    merged.notes,
    merged.updatedAt
  );
  return merged;
}

export function upsertSpacedRepetitionCard(
  card: SpacedRepetitionCard
): SpacedRepetitionCard {
  const db = getDb();
  db.prepare(
    `INSERT INTO spaced_repetition_cards (topic_slug, ease_factor, interval_days, repetitions, next_review_at, last_quality, last_reviewed_at)
     VALUES (?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(topic_slug) DO UPDATE SET
       ease_factor = excluded.ease_factor,
       interval_days = excluded.interval_days,
       repetitions = excluded.repetitions,
       next_review_at = excluded.next_review_at,
       last_quality = excluded.last_quality,
       last_reviewed_at = excluded.last_reviewed_at`
  ).run(
    card.topicSlug,
    card.easeFactor,
    card.intervalDays,
    card.repetitions,
    card.nextReviewAt,
    card.lastQuality,
    card.lastReviewedAt
  );
  return card;
}

export function saveAssessmentAttempt(attempt: AssessmentAttempt): void {
  const db = getDb();
  db.prepare(
    `INSERT INTO assessment_attempts (id, assessment_id, score, max_score, percent, assigned_level, weak_topics_json, strong_topics_json, recommended_topics_json, completed_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(
    attempt.id,
    attempt.assessmentId,
    attempt.score,
    attempt.maxScore,
    attempt.percent,
    attempt.assignedLevel ?? null,
    JSON.stringify(attempt.weakTopicSlugs),
    JSON.stringify(attempt.strongTopicSlugs),
    JSON.stringify(attempt.recommendedTopicSlugs),
    attempt.completedAt
  );
}

export function addStudySession(session: StudySession): void {
  const db = getDb();
  db.prepare(
    `INSERT INTO study_sessions (id, topic_slug, date, duration_minutes, activity_type)
     VALUES (?, ?, ?, ?, ?)`
  ).run(
    session.id,
    session.topicSlug,
    session.date,
    session.durationMinutes,
    session.activityType
  );
}

export function saveMockContestAttempt(attempt: MockContestAttempt): void {
  const db = getDb();
  db.prepare(
    `INSERT INTO mock_contest_attempts (id, contest_id, completed_at, elapsed_minutes, total_points, max_points, subtask_checks_json, post_mortem_notes)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(
    attempt.id,
    attempt.contestId,
    attempt.completedAt,
    attempt.elapsedMinutes,
    attempt.totalPoints,
    attempt.maxPoints,
    JSON.stringify(attempt.subtaskChecks),
    attempt.postMortemNotes
  );
}

export function resetAllProgress(): AcademyUserState {
  const db = getDb();
  db.exec(`
    DELETE FROM user_topic_progress;
    DELETE FROM user_problem_logs;
    DELETE FROM spaced_repetition_cards;
    DELETE FROM assessment_attempts;
    DELETE FROM study_sessions;
    DELETE FROM mock_contest_attempts;
  `);
  updateProfile({
    currentLevel: "Beginner",
    placementCompleted: false,
    placementScore: null,
  });
  return getFullUserState();
}
