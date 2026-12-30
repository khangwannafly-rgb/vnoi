import { NextResponse } from "next/server";
import {
  addStudySession,
  getFullUserState,
  upsertSpacedRepetitionCard,
  upsertTopicProgress,
} from "@/lib/db";
import { calculateNextSM2 } from "@/lib/sm2";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { topicSlug: string; quality: number };
    if (!body.topicSlug) {
      return NextResponse.json({ error: "Missing topicSlug" }, { status: 400 });
    }
    const state = getFullUserState();
    const existing = state.srCards[body.topicSlug];
    const nextCard = calculateNextSM2(existing, body.topicSlug, Number(body.quality));
    upsertSpacedRepetitionCard(nextCard);

    if (body.quality <= 2) {
      upsertTopicProgress(body.topicSlug, { weaknessFlag: true });
    } else if (body.quality >= 4) {
      upsertTopicProgress(body.topicSlug, { weaknessFlag: false });
    }

    addStudySession({
      id: `sess-sr-${Date.now()}`,
      topicSlug: body.topicSlug,
      date: new Date().toISOString().slice(0, 10),
      durationMinutes: 10,
      activityType: "review",
    });

    return NextResponse.json({ card: nextCard, state: getFullUserState() });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to update SM-2 card" },
      { status: 500 }
    );
  }
}
