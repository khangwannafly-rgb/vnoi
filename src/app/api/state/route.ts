import { NextResponse } from "next/server";
import {
  addStudySession,
  getFullUserState,
  resetAllProgress,
  updateProfile,
  upsertProblemLog,
  upsertTopicProgress,
} from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const state = getFullUserState();
    return NextResponse.json(state);
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Database error" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as Record<string, unknown>;
    const action = String(body.action ?? "");

    if (action === "update_profile") {
      updateProfile(body.patch as Parameters<typeof updateProfile>[0]);
      return NextResponse.json(getFullUserState());
    }

    if (action === "update_topic") {
      const topicSlug = String(body.topicSlug ?? "");
      if (!topicSlug) {
        return NextResponse.json({ error: "Missing topicSlug" }, { status: 400 });
      }
      upsertTopicProgress(
        topicSlug,
        body.patch as Parameters<typeof upsertTopicProgress>[1]
      );
      return NextResponse.json(getFullUserState());
    }

    if (action === "update_problem") {
      const problemSlug = String(body.problemSlug ?? "");
      if (!problemSlug) {
        return NextResponse.json({ error: "Missing problemSlug" }, { status: 400 });
      }
      upsertProblemLog(
        problemSlug,
        body.patch as Parameters<typeof upsertProblemLog>[1]
      );
      return NextResponse.json(getFullUserState());
    }

    if (action === "log_study") {
      addStudySession({
        id: `sess-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        topicSlug: String(body.topicSlug ?? "general"),
        date: new Date().toISOString().slice(0, 10),
        durationMinutes: Math.max(1, Number(body.durationMinutes ?? 15)),
        activityType: (body.activityType as "lesson" | "practice" | "review" | "contest") ?? "lesson",
      });
      return NextResponse.json(getFullUserState());
    }

    if (action === "reset_all") {
      const fresh = resetAllProgress();
      return NextResponse.json(fresh);
    }

    return NextResponse.json({ error: "Unsupported action" }, { status: 400 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Request failed" },
      { status: 500 }
    );
  }
}
