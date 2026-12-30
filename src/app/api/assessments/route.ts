import { NextResponse } from "next/server";
import { getAssessmentById } from "@/data/assessments";
import {
  addStudySession,
  getFullUserState,
  saveAssessmentAttempt,
  updateProfile,
  upsertTopicProgress,
} from "@/lib/db";
import type { UserLevel } from "@/types/curriculum";

export const dynamic = "force-dynamic";

function classifyLevel(percent: number): UserLevel {
  if (percent >= 90) return "Olympiad Level";
  if (percent >= 72) return "Advanced";
  if (percent >= 52) return "Intermediate";
  if (percent >= 30) return "Basic";
  return "Beginner";
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      assessmentId: string;
      answers: Record<string, number>;
    };

    const assessment = getAssessmentById(body.assessmentId);
    if (!assessment) {
      return NextResponse.json({ error: "Assessment not found" }, { status: 404 });
    }

    let score = 0;
    let maxScore = 0;
    const topicHits: Record<string, { right: number; total: number }> = {};

    for (const q of assessment.questions) {
      maxScore += q.difficultyWeight;
      if (!topicHits[q.topicSlug]) {
        topicHits[q.topicSlug] = { right: 0, total: 0 };
      }
      topicHits[q.topicSlug].total += 1;
      const chosen = body.answers[q.id];
      if (chosen === q.correctIndex) {
        score += q.difficultyWeight;
        topicHits[q.topicSlug].right += 1;
      }
    }

    const percent = maxScore > 0 ? Math.round((score / maxScore) * 100) : 0;
    const weakTopicSlugs: string[] = [];
    const strongTopicSlugs: string[] = [];

    for (const [slug, stats] of Object.entries(topicHits)) {
      if (stats.right < stats.total) {
        weakTopicSlugs.push(slug);
        upsertTopicProgress(slug, {
          weaknessFlag: true,
          masteryScore: Math.round((stats.right / stats.total) * 60),
        });
      } else {
        strongTopicSlugs.push(slug);
        const current = getFullUserState().topicProgress[slug];
        upsertTopicProgress(slug, {
          weaknessFlag: false,
          status: current?.status === "mastered" ? "mastered" : "practicing",
          masteryScore: Math.max(current?.masteryScore ?? 0, 82),
        });
      }
    }

    const assignedLevel =
      assessment.kind === "placement" ? classifyLevel(percent) : undefined;

    if (assessment.kind === "placement" && assignedLevel) {
      updateProfile({
        placementCompleted: true,
        placementScore: percent,
        currentLevel: assignedLevel,
      });
    }

    const recommendedTopicSlugs =
      weakTopicSlugs.length > 0 ? weakTopicSlugs.slice(0, 4) : strongTopicSlugs.slice(0, 2);

    const attempt = {
      id: `att-${Date.now()}`,
      assessmentId: assessment.id,
      score,
      maxScore,
      percent,
      assignedLevel,
      weakTopicSlugs,
      strongTopicSlugs,
      recommendedTopicSlugs,
      completedAt: new Date().toISOString(),
    };

    saveAssessmentAttempt(attempt);
    addStudySession({
      id: `sess-exam-${Date.now()}`,
      topicSlug: assessment.phaseId ?? "placement",
      date: new Date().toISOString().slice(0, 10),
      durationMinutes: Math.max(10, Math.round(assessment.durationMinutes * 0.7)),
      activityType: "review",
    });

    return NextResponse.json({
      attempt,
      state: getFullUserState(),
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to grade assessment" },
      { status: 500 }
    );
  }
}
