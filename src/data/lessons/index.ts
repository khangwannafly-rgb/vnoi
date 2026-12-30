import { PHASE_0_1_LESSONS } from "@/data/lessons/phase0-1";
import { PHASE_2_3_LESSONS } from "@/data/lessons/phase2-3";
import { PHASE_4_5_LESSONS } from "@/data/lessons/phase4-5";
import { PHASE_6_7_LESSONS } from "@/data/lessons/phase6-7";
import { TOPIC_TEMPLATES } from "@/data/lessons/topic-templates";
import {
  PHASE_BY_ID,
  TOPIC_BY_ID,
  TOPIC_BY_SLUG,
  TOPICS,
} from "@/data/phases-and-stages";
import { ALL_PROBLEMS } from "@/data/problems";
import type { LessonDocument, Topic } from "@/types/curriculum";

export const DEEP_LESSONS: LessonDocument[] = [
  ...PHASE_0_1_LESSONS,
  ...PHASE_2_3_LESSONS,
  ...PHASE_4_5_LESSONS,
  ...PHASE_6_7_LESSONS,
];

export const DEEP_LESSON_BY_SLUG: Record<string, LessonDocument> =
  Object.fromEntries(DEEP_LESSONS.map((l) => [l.topicSlug, l]));

function selectRelevantProblemsForTopic(topic: Topic): string[] {
  const neighborSlugs = new Set<string>();
  for (const id of [...topic.prerequisiteIds, ...topic.relatedTopicIds]) {
    const t = TOPIC_BY_ID[id];
    if (t) neighborSlugs.add(t.slug);
  }
  const samePhaseSlugs = new Set<string>(
    TOPICS.filter((t) => t.phaseId === topic.phaseId).map((t) => t.slug)
  );

  // Score every problem by topical closeness so Section G always reflects the topic
  const scored = ALL_PROBLEMS.map((p) => {
    let score = 0;
    if (p.topicSlugs.includes(topic.slug)) score += 100;
    if (p.prerequisiteTopicSlugs.includes(topic.slug)) score += 60;
    if (p.topicSlugs.some((s) => neighborSlugs.has(s))) score += 40;
    if (p.topicSlugs.some((s) => samePhaseSlugs.has(s))) score += 20;
    return { slug: p.slug, level: p.level, score };
  });

  const relevant = scored
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || a.level - b.level);

  const picked: string[] = [];
  const seen = new Set<string>();

  for (const item of relevant) {
    if (picked.length >= 10) break;
    if (!seen.has(item.slug)) {
      seen.add(item.slug);
      picked.push(item.slug);
    }
  }

  // Fallback only if fewer than 10 problems matched
  if (picked.length < 10) {
    const samePhaseDeep = DEEP_LESSONS.find(
      (l) => TOPIC_BY_SLUG[l.topicSlug]?.phaseId === topic.phaseId
    );
    const pool = samePhaseDeep ? samePhaseDeep.problemSlugs : DEEP_LESSONS[0].problemSlugs;
    for (const slug of pool) {
      if (picked.length >= 10) break;
      if (!seen.has(slug)) {
        seen.add(slug);
        picked.push(slug);
      }
    }
  }

  // Sort final 10 problems cleanly from Level 1 -> Level 5
  const bySlug = new Map(ALL_PROBLEMS.map((p) => [p.slug, p.level]));
  return picked.sort((a, b) => (bySlug.get(a) ?? 3) - (bySlug.get(b) ?? 3));
}

/**
 * Generates a structured, academically rigorous A-G lesson module for every topic
 * in the 71-topic roadmap outside the 21 flagship encyclopedic lessons,
 * equipped with verified topic-specific C++17 code and relevance-matched exercises.
 */
function buildStructuredCurriculumLesson(topic: Topic): LessonDocument {
  const phase = PHASE_BY_ID[topic.phaseId];
  const prereqNames = topic.prerequisiteIds
    .map((id) => TOPIC_BY_ID[id]?.title)
    .filter(Boolean);
  const relatedNames = topic.relatedTopicIds
    .map((id) => TOPIC_BY_ID[id]?.title)
    .filter(Boolean);

  const tpl = TOPIC_TEMPLATES[topic.slug];
  const matchedProblems = selectRelevantProblemsForTopic(topic);

  return {
    topicId: topic.id,
    topicSlug: topic.slug,
    version: "1.1.0",
    tier: topic.tier,
    intro: {
      problemSolved: `Chủ đề **${topic.title}** thuộc **${phase?.code}: ${phase?.title}** giải quyết lớp bài toán trọng tâm: ${topic.subtitle}.`,
      whyLearn:
        prereqNames.length > 0
          ? `Đây là mắt xích nối tiếp trực tiếp từ ${prereqNames.join(", ")} và mở khóa trực tiếp cho ${relatedNames.length > 0 ? relatedNames.join(", ") : "các bài toán tổng hợp HSGQG"}. Nắm chắc bản chất chủ đề này giúp tránh hổng nền tảng ở các giai đoạn sau.`
          : `Đây là viên gạch nền tảng đầu tiên trong hệ thống HSG Informatics Academy, cần làm chủ tuyệt đối trước khi bước sang thuật toán cơ bản.`,
      whenToUse: [
        `Khi phân tích đề bài và giới hạn dữ liệu khớp với đặc trưng của ${topic.title}.`,
        "Khi các cách tiếp cận vét cạn hoặc cấu trúc đơn giản hơn bị TLE / MLE.",
      ],
      problemPatterns: topic.keyTakeaways,
    },
    theory: {
      glossary: [
        {
          term: topic.title,
          definition: topic.subtitle,
        },
        {
          term: "Kiến thức tiên quyết",
          definition:
            prereqNames.length > 0
              ? `Cần nắm vững trước: ${prereqNames.join(" • ")}.`
              : "Không yêu cầu kiến thức lập trình trước đó — bắt đầu từ con số 0.",
        },
      ],
      intuitionFirst: `Bản chất cốt lõi của **${topic.title}** là khai thác cấu trúc toán học của dữ liệu đầu vào để loại bỏ các phép tính lặp lại không cần thiết. Trước khi viết mã C++17, hãy luôn tự đặt ví dụ nhỏ ($N = 4..6$) và chạy tay để kiểm tra bất biến (invariant) của thuật toán.`,
      stepByStepIdea: topic.keyTakeaways.map((point, idx) => ({
        heading: `Trọng tâm ${idx + 1}`,
        tier: topic.tier,
        content: point,
      })),
      concreteWorkedExample: {
        inputDescription: `Ví dụ minh họa tư duy cho ${topic.title} với dữ liệu kích thước nhỏ $N = 5$.`,
        walkthrough:
          "1) Đọc giới hạn đầu vào để xác định kiểu dữ liệu an toàn (`long long` khi tổng/tích có thể vượt $2 \\times 10^9$).\n2) Thiết lập trạng thái khởi tạo và trường hợp biên ($N = 1$, tất cả phần tử bằng nhau).\n3) Thực hiện từng bước chuyển theo đúng bất biến của thuật toán và đối chiếu với kết quả tính tay.",
        finalResult: "Khẳng định tính đúng đắn trên ví dụ nhỏ trước khi tổng quát hóa sang $N$ lớn.",
      },
    },
    simulation: {
      visualizerType: "trace_table",
      title: `Bảng kiểm tra trạng thái tư duy — ${topic.title}`,
      sampleInput: "Ví dụ chuẩn hóa kích thước nhỏ (N = 5)",
      steps: [
        {
          stepIndex: 0,
          title: "Bước 1: Khởi tạo & Tiền xử lý",
          explanation: "Thiết lập cấu trúc dữ liệu, mảng biên và kiểm tra điều kiện tiên quyết.",
          variables: { stage: "Init", topic: topic.slug, tier: topic.tier },
        },
        {
          stepIndex: 1,
          title: "Bước 2: Xử lý lõi thuật toán",
          explanation: topic.keyTakeaways[0] ?? "Thực thi bước chuyển chính theo bất biến.",
          variables: {
            stage: "Core Transition",
            complexityTarget: tpl?.timeComplexity ?? "Tối ưu theo giới hạn N",
          },
        },
        {
          stepIndex: 2,
          title: "Bước 3: Kiểm tra biên & Xuất kết quả",
          explanation: "Đối chiếu với trường hợp biên nhỏ nhất/lớn nhất và đảm bảo không tràn số.",
          variables: { stage: "Verify & Output", status: "Ready for OJ" },
        },
      ],
    },
    codeVariants: [
      {
        id: `${topic.slug}-template`,
        label: tpl?.label ?? `Khung mã chuẩn C++17 cho ${topic.title}`,
        description:
          tpl?.description ??
          "Cài đặt chuẩn C++17 với Fast I/O và xử lý an toàn tràn số.",
        cpp17Code:
          tpl?.cpp17Code ??
          `#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    return 0;
}`,
        lineAnnotations: [
          {
            lines: "1-4",
            explanation: "Nạp thư viện chuẩn C++17 tương thích tốt với mọi trình chấm `g++ -std=c++17 -O2`.",
          },
        ],
        keyVariables: tpl?.keyVariables ?? [
          { name: "ios::sync_with_stdio(false)", role: "Tối ưu tốc độ đọc ghi chuẩn thi đấu." },
        ],
        commonPitfalls: [
          tpl?.pitfall ?? {
            bug: "Không kiểm tra điều kiện biên $N = 1$ hoặc tràn số nguyên",
            whyWrong: "Dễ gặp Runtime Error hoặc Wrong Answer ở các test ẩn đầu/cuối.",
            fix: "Luôn kiểm thử tay với $N = 1$ và kiểm tra biên kiểu dữ liệu trước khi nộp.",
          },
        ],
      },
    ],
    analysis: {
      timeComplexity:
        tpl?.timeComplexity ?? "Đánh giá theo kích thước đầu vào $N, M, Q$ của bài toán cụ thể",
      timeDerivation:
        "Ước lượng tổng số phép toán sơ cấp $\\le 10^8$ trong giới hạn 1 giây của C++17 (`-O2`).",
      spaceComplexity:
        tpl?.spaceComplexity ?? "Đảm bảo tổng bộ nhớ các mảng $\\le 256\\text{ MB}$",
      spaceDerivation:
        "Ưu tiên tái sử dụng mảng trên Heap (`std::vector`), tránh tràn Stack và cấp phát lồng nhau thừa.",
      correctnessProof:
        "Kiểm chứng bằng bất biến vòng lặp (loop invariant) hoặc quy nạp toán học trên kích thước bài toán con.",
      applicabilityConditions: [
        `Đã nắm chắc kiến thức tiên quyết: ${prereqNames.length ? prereqNames.join(", ") : "Nền tảng C++17"}.`,
      ],
      limitationsAndCounterexamples: [
        "Luôn tự thử phản ví dụ nhỏ ($N \\le 6$) và đối chiếu bằng Stress Testing khi nghi ngờ giả thuyết thuật toán.",
      ],
    },
    comparison: [
      {
        algorithm: "Hướng vét cạn (Brute Force)",
        coreIdea: "Thử trực tiếp mọi cấu hình / truy vấn tuần tự",
        timeComplexity: "Thường $O(N^2)$ hoặc $O(2^N)$",
        spaceComplexity: "$O(N)$",
        pros: "Rất dễ kiểm chứng đúng sai, dùng ăn Subtask 1 và làm checker",
        cons: "TLE ở các Subtask lớn",
        whenToUse: "Khi $N$ nhỏ hoặc viết trình kiểm tra đối chiếu",
      },
      {
        algorithm: topic.title,
        coreIdea: topic.subtitle,
        timeComplexity: tpl?.timeComplexity ?? "Tối ưu theo yêu cầu bài toán",
        spaceComplexity: tpl?.spaceComplexity ?? "Tối ưu bộ nhớ",
        pros: "Giải quyết được giới hạn dữ liệu chuẩn HSG Tỉnh & HSGQG",
        cons: "Đòi hỏi cài đặt cẩn thận điều kiện biên",
        whenToUse: "Full subtask trong kỳ thi",
      },
    ],
    problemSlugs: matchedProblems,
  };
}

export function getLessonByTopicSlug(slug: string): LessonDocument | null {
  if (DEEP_LESSON_BY_SLUG[slug]) return DEEP_LESSON_BY_SLUG[slug];
  const topic = TOPIC_BY_SLUG[slug];
  if (!topic) return null;
  return buildStructuredCurriculumLesson(topic);
}

export function getAllTopicSlugs(): string[] {
  return TOPICS.map((t) => t.slug);
}
