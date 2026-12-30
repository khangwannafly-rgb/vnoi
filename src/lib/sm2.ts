import type { SpacedRepetitionCard } from "@/types/curriculum";

/**
 * Modified SM-2 Spaced Repetition Algorithm
 * quality: 0..5
 *   0-2: Quên / Chưa vững -> Reset lặp lại, ôn lại sau 1 ngày
 *   3: Nhớ nhưng còn vấp -> Tăng chu kỳ chậm
 *   4: Nắm chắc -> Chu kỳ tiêu chuẩn
 *   5: Thành thạo hoàn toàn -> Tăng chu kỳ nhanh
 */
export function calculateNextSM2(
  existing: SpacedRepetitionCard | undefined,
  topicSlug: string,
  quality: number
): SpacedRepetitionCard {
  const q = Math.max(0, Math.min(5, Math.round(quality)));
  const now = new Date();
  let easeFactor = existing?.easeFactor ?? 2.5;
  let repetitions = existing?.repetitions ?? 0;
  let intervalDays = existing?.intervalDays ?? 1;

  if (q < 3) {
    repetitions = 0;
    intervalDays = 1;
  } else {
    if (repetitions === 0) {
      intervalDays = 1;
    } else if (repetitions === 1) {
      intervalDays = 3;
    } else if (repetitions === 2) {
      intervalDays = 7;
    } else {
      intervalDays = Math.round(intervalDays * easeFactor);
    }
    repetitions += 1;
  }

  easeFactor = easeFactor + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02));
  if (easeFactor < 1.3) easeFactor = 1.3;
  easeFactor = Number(easeFactor.toFixed(2));

  const nextReviewAt = new Date(
    now.getTime() + intervalDays * 24 * 60 * 60 * 1000
  ).toISOString();

  return {
    topicSlug,
    easeFactor,
    intervalDays,
    repetitions,
    nextReviewAt,
    lastQuality: q,
    lastReviewedAt: now.toISOString(),
  };
}

export function isCardDue(card: SpacedRepetitionCard, refDate = new Date()): boolean {
  return new Date(card.nextReviewAt).getTime() <= refDate.getTime();
}
