import { NextResponse } from "next/server";
import { compileAndRunCpp17, getCpp17CompilerStatus } from "@/lib/cpp-runner";
import {
  addStudySession,
  getFullUserState,
  upsertProblemLog,
} from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  const status = await getCpp17CompilerStatus();
  return NextResponse.json(status);
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      code: string;
      problemSlug?: string;
      testCases: Array<{ input: string; expectedOutput?: string }>;
      timeLimitMs?: number;
    };

    if (!body.code || !body.code.trim()) {
      return NextResponse.json(
        { error: "Mã nguồn C++17 đang trống." },
        { status: 400 }
      );
    }

    const result = await compileAndRunCpp17({
      code: body.code,
      testCases: body.testCases ?? [{ input: "" }],
      timeLimitMs: body.timeLimitMs ?? 2000,
    });

    let updatedState = null;
    if (body.problemSlug && result.compilerAvailable) {
      const state = getFullUserState();
      const prev = state.problemLogs[body.problemSlug];
      const hasExpected = result.results.some((r) => r.expectedOutput !== undefined);
      const allPassed =
        result.compiled &&
        hasExpected &&
        result.results.length > 0 &&
        result.results.every((r) => r.verdict === "PASSED");

      upsertProblemLog(body.problemSlug, {
        lastCodeCpp17: body.code,
        attemptsCount: (prev?.attemptsCount ?? 0) + 1,
        acceptedCount: (prev?.acceptedCount ?? 0) + (allPassed ? 1 : 0),
        status:
          allPassed || prev?.status === "solved"
            ? "solved"
            : "attempted",
      });

      if (allPassed) {
        addStudySession({
          id: `sess-ac-${Date.now()}`,
          topicSlug: body.problemSlug,
          date: new Date().toISOString().slice(0, 10),
          durationMinutes: 15,
          activityType: "practice",
        });
      }
      updatedState = getFullUserState();
    }

    return NextResponse.json({ ...result, state: updatedState });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Compile/run failed" },
      { status: 500 }
    );
  }
}
