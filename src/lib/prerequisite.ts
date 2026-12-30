import {
  PHASES,
  TOPICS,
  TOPIC_BY_ID,
  TOPIC_BY_SLUG,
  TRAINING_STAGES,
} from "@/data/phases-and-stages";
import type {
  AcademyUserState,
  Topic,
  TopicStatus,
  UserLevel,
} from "@/types/curriculum";

const LEVEL_PHASE_UNLOCK: Record<UserLevel, number> = {
  Beginner: 0,
  Basic: 1,
  Intermediate: 3,
  Advanced: 5,
  "Olympiad Level": 7,
};

export interface TopicUnlockInfo {
  topic: Topic;
  status: TopicStatus;
  unlocked: boolean;
  missingPrerequisites: Topic[];
  weaknessFlag: boolean;
  masteryScore: number;
}

export function getTopicStatus(
  state: AcademyUserState,
  topicSlug: string
): TopicStatus {
  return state.topicProgress[topicSlug]?.status ?? "not_started";
}

export function isPrerequisiteSatisfied(
  state: AcademyUserState,
  prereqTopic: Topic
): boolean {
  const prog = state.topicProgress[prereqTopic.slug];
  if (prog && (prog.status === "practicing" || prog.status === "mastered")) {
    return true;
  }
  // If user passed placement test at a higher level, earlier phases are unlocked
  if (state.profile.placementCompleted) {
    const unlockedPhaseOrder = LEVEL_PHASE_UNLOCK[state.profile.currentLevel] ?? 0;
    const phase = PHASES.find((p) => p.id === prereqTopic.phaseId);
    if (phase && phase.order < unlockedPhaseOrder) {
      return true;
    }
  }
  return false;
}

export function evaluateTopicUnlock(
  state: AcademyUserState,
  topic: Topic
): TopicUnlockInfo {
  const prog = state.topicProgress[topic.slug];
  const status: TopicStatus = prog?.status ?? "not_started";
  const missingPrerequisites: Topic[] = [];

  for (const preId of topic.prerequisiteIds) {
    const preTopic = TOPIC_BY_ID[preId];
    if (preTopic && !isPrerequisiteSatisfied(state, preTopic)) {
      missingPrerequisites.push(preTopic);
    }
  }

  const strict = state.profile.preferences.strictPrerequisiteLock;
  const alreadyStarted = status !== "not_started";
  const unlocked = !strict || alreadyStarted || missingPrerequisites.length === 0;

  return {
    topic,
    status,
    unlocked,
    missingPrerequisites,
    weaknessFlag: prog?.weaknessFlag ?? false,
    masteryScore: prog?.masteryScore ?? 0,
  };
}

export function getRecommendedNextTopics(
  state: AcademyUserState,
  limit = 4
): TopicUnlockInfo[] {
  const evaluated = TOPICS.map((t) => evaluateTopicUnlock(state, t));

  // Priority 1: Weak topics that are unlocked
  const weak = evaluated.filter(
    (e) => e.weaknessFlag && e.status !== "mastered" && e.unlocked
  );
  // Priority 2: Currently learning / practicing
  const active = evaluated.filter(
    (e) =>
      !e.weaknessFlag &&
      (e.status === "learning" || e.status === "practicing")
  );
  // Priority 3: Unlocked not_started (prefer full deep lessons first)
  const nextUnlocked = evaluated
    .filter((e) => e.status === "not_started" && e.unlocked)
    .sort((a, b) => Number(b.topic.hasFullDeepLesson) - Number(a.topic.hasFullDeepLesson));

  const seen = new Set<string>();
  const ordered: TopicUnlockInfo[] = [];
  for (const item of [...weak, ...active, ...nextUnlocked]) {
    if (!seen.has(item.topic.slug)) {
      seen.add(item.topic.slug);
      ordered.push(item);
    }
    if (ordered.length >= limit) break;
  }
  return ordered;
}

export function getPhaseStats(state: AcademyUserState, phaseId: string) {
  const phaseTopics = TOPICS.filter((t) => t.phaseId === phaseId);
  let mastered = 0;
  let practicing = 0;
  let learning = 0;
  for (const t of phaseTopics) {
    const st = getTopicStatus(state, t.slug);
    if (st === "mastered") mastered++;
    else if (st === "practicing") practicing++;
    else if (st === "learning") learning++;
  }
  const total = phaseTopics.length;
  const percent = total
    ? Math.round(((mastered + practicing * 0.6 + learning * 0.25) / total) * 100)
    : 0;
  return { total, mastered, practicing, learning, notStarted: total - mastered - practicing - learning, percent };
}

export function getStageStats(state: AcademyUserState, stageId: string) {
  const stage = TRAINING_STAGES.find((s) => s.id === stageId);
  if (!stage) return { percent: 0, masteredRequired: 0, totalRequired: 0 };
  const totalRequired = stage.requiredTopicSlugs.length;
  let masteredRequired = 0;
  let partial = 0;
  for (const slug of stage.requiredTopicSlugs) {
    const st = getTopicStatus(state, slug);
    if (st === "mastered") masteredRequired++;
    else if (st === "practicing") partial += 0.6;
    else if (st === "learning") partial += 0.25;
  }
  const percent = totalRequired
    ? Math.round(((masteredRequired + partial) / totalRequired) * 100)
    : 0;
  return { percent, masteredRequired, totalRequired };
}

export function getTopicBySlugSafe(slug: string): Topic | undefined {
  return TOPIC_BY_SLUG[slug];
}
