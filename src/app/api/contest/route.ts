import { NextResponse } from "next/server";
import {
  addStudySession,
  getFullUserState,
  saveMockContestAttempt,
} from "@/lib/db";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      contestId: string;
      elapsedMinutes: number;
      totalPoints: number;
      maxPoints: number;
      subtaskChecks: Record<string, boolean>;
      postMortemNotes: string;
    };

    const attempt = {
      id: `contest-${Date.now()}`,
      contestId: body.contestId,
      completedAt: new Date().toISOString(),
      elapsedMinutes: Math.max(1, Number(body.elapsedMinutes || 1)),
      totalPoints: Number(body.totalPoints || 0),
      maxPoints: Number(body.maxPoints || 21),
      subtaskChecks: body.subtaskChecks || {},
      postMortemNotes: String(body.postMortemNotes || ""),
    };

    saveMockContestAttempt(attempt);
    addStudySession({
      id: `sess-contest-${Date.now()}`,
      topicSlug: "hsgqg-real-contests",
      date: new Date().toISOString().slice(0, 10),
      durationMinutes: attempt.elapsedMinutes,
      activityType: "contest",
    });

    return NextResponse.json({ attempt, state: getFullUserState() });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to save contest attempt" },
      { status: 500 }
    );
  }
}
