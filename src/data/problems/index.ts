import { HSG_BUG_HUNT_PROBLEMS } from "@/data/problems/hsg-bug-hunt";
import { HSG_ORIGINAL_PROBLEMS } from "@/data/problems/hsg-original";
import { VERIFIED_OJ_PROBLEMS } from "@/data/problems/verified-oj";
import type { ProblemDocument } from "@/types/curriculum";

export const ALL_PROBLEMS: ProblemDocument[] = [
  ...VERIFIED_OJ_PROBLEMS,
  ...HSG_BUG_HUNT_PROBLEMS,
  ...HSG_ORIGINAL_PROBLEMS,
];

export const PROBLEM_BY_SLUG: Record<string, ProblemDocument> =
  Object.fromEntries(ALL_PROBLEMS.map((p) => [p.slug, p]));

export function getProblemBySlug(slug: string): ProblemDocument | undefined {
  return PROBLEM_BY_SLUG[slug];
}

export function getProblemsForTopic(topicSlug: string): ProblemDocument[] {
  return ALL_PROBLEMS.filter((p) => p.topicSlugs.includes(topicSlug)).sort(
    (a, b) => a.level - b.level
  );
}
