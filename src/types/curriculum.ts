export type KnowledgeTier = "foundation" | "advanced" | "olympiad";

export type TopicStatus = "not_started" | "learning" | "practicing" | "mastered";

export type UserLevel =
  | "Beginner"
  | "Basic"
  | "Intermediate"
  | "Advanced"
  | "Olympiad Level";

export type ProblemLevel = 1 | 2 | 3 | 4 | 5;

export interface TrainingStage {
  id: string;
  order: number;
  title: string;
  subtitle: string;
  phaseIds: string[];
  outcomes: string[];
  requiredTopicSlugs: string[];
  requiredProblemSlugs: string[];
  examId: string;
  passingCriteria: string[];
}

export interface Phase {
  id: string;
  order: number;
  code: string;
  slug: string;
  title: string;
  subtitle: string;
  stageId: string;
  tier: KnowledgeTier;
  summary: string;
  estimatedHours: number;
  prerequisitePhaseIds: string[];
}

export interface Topic {
  id: string;
  slug: string;
  phaseId: string;
  order: number;
  title: string;
  subtitle: string;
  tier: KnowledgeTier;
  estimatedHours: number;
  prerequisiteIds: string[];
  relatedTopicIds: string[];
  hasFullDeepLesson: boolean;
  keyTakeaways: string[];
}

export interface GlossaryTerm {
  term: string;
  definition: string;
  example?: string;
}

export interface TheorySection {
  heading: string;
  tier: KnowledgeTier;
  content: string;
}

export interface ArrayCell {
  index: number;
  value: number | string;
  label?: string;
  highlight?: "default" | "active" | "pivot" | "sorted" | "window" | "eliminated" | "found";
}

export interface SimulationStep {
  stepIndex: number;
  title: string;
  explanation: string;
  variables: Record<string, string | number>;
  arrayState?: ArrayCell[];
  secondaryArray?: {
    name: string;
    cells: ArrayCell[];
  };
  graphState?: {
    nodes: Array<{
      id: string;
      x: number;
      y: number;
      dist?: string | number;
      state: "unvisited" | "queued" | "current" | "visited";
    }>;
    edges: Array<{
      from: string;
      to: string;
      weight?: number;
      active?: boolean;
      relaxed?: boolean;
    }>;
  };
  dpTable?: {
    rowLabels: string[];
    colLabels: string[];
    cells: Array<Array<string | number>>;
    activeCell?: [number, number];
    dependencyCells?: Array<[number, number]>;
  };
}

export interface CodeVariant {
  id: string;
  label: string;
  description: string;
  cpp17Code: string;
  lineAnnotations: Array<{ lines: string; explanation: string }>;
  keyVariables: Array<{ name: string; role: string }>;
  commonPitfalls: Array<{ bug: string; whyWrong: string; fix: string }>;
}

export interface ComparisonRow {
  algorithm: string;
  coreIdea: string;
  timeComplexity: string;
  spaceComplexity: string;
  pros: string;
  cons: string;
  whenToUse: string;
}

export interface LessonDocument {
  topicId: string;
  topicSlug: string;
  version: string;
  tier: KnowledgeTier;
  // A. Giới thiệu
  intro: {
    problemSolved: string;
    whyLearn: string;
    whenToUse: string[];
    problemPatterns: string[];
  };
  // B. Lý thuyết
  theory: {
    glossary: GlossaryTerm[];
    intuitionFirst: string;
    stepByStepIdea: TheorySection[];
    concreteWorkedExample: {
      inputDescription: string;
      walkthrough: string;
      finalResult: string;
    };
  };
  // C. Mô phỏng thuật toán
  simulation: {
    visualizerType:
      | "array_pointers"
      | "binary_search"
      | "prefix_sum"
      | "graph_traversal"
      | "dp_table"
      | "segment_tree"
      | "trace_table";
    title: string;
    sampleInput: string;
    steps: SimulationStep[];
  };
  // D. Code C++17
  codeVariants: CodeVariant[];
  // E. Phân tích thuật toán
  analysis: {
    timeComplexity: string;
    timeDerivation: string;
    spaceComplexity: string;
    spaceDerivation: string;
    correctnessProof: string;
    applicabilityConditions: string[];
    limitationsAndCounterexamples: string[];
  };
  // F. So sánh
  comparison: ComparisonRow[];
  // G. Bài tập (>= 10 bài cho mỗi bài học chuyên sâu)
  problemSlugs: string[];
}

export interface SampleTest {
  input: string;
  output: string;
  explanation?: string;
}

export interface ProblemDocument {
  id: string;
  slug: string;
  title: string;
  topicSlugs: string[];
  algorithms: string[];
  level: ProblemLevel;
  levelLabel:
    | "Level 1: Basic Understanding"
    | "Level 2: Application"
    | "Level 3: Intermediate"
    | "Level 4: Advanced"
    | "Level 5: Olympiad Challenge";
  rating: number | null;
  prerequisiteTopicSlugs: string[];
  skillGoal: string;
  sourceType: "verified_oj" | "original_authored";
  sourceName: string;
  sourceUrl: string | null;
  isBugHunt?: boolean;
  buggyStarterCode?: string;
  statement: string;
  inputSpec: string;
  outputSpec: string;
  constraints: string[];
  samples: SampleTest[];
  hints: string[];
  editorial: string;
  referenceCodeCpp17: string;
  starterCodeCpp17?: string;
}

export type QuestionKind =
  | "mcq"
  | "complexity"
  | "trace"
  | "bug_fix"
  | "coding_reasoning";

export interface AssessmentQuestion {
  id: string;
  kind: QuestionKind;
  topicSlug: string;
  phaseId: string;
  difficultyWeight: number;
  prompt: string;
  codeSnippet?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface AssessmentDefinition {
  id: string;
  kind: "placement" | "chapter_exam";
  title: string;
  subtitle: string;
  phaseId?: string;
  durationMinutes: number;
  passingPercent: number;
  questions: AssessmentQuestion[];
}

export interface MockContestProblem {
  code: string;
  title: string;
  problemSlug: string;
  maxPoints: number;
  subtasks: Array<{
    id: string;
    points: number;
    constraints: string;
    expectedTechnique: string;
  }>;
}

export interface MockContestDefinition {
  id: string;
  title: string;
  formatLabel: string;
  durationMinutes: number;
  targetStage: string;
  description: string;
  strategyTips: string[];
  problems: MockContestProblem[];
  editorialSummary: string;
}

export interface UserPreferences {
  theme: "light" | "dark";
  fontSize: "normal" | "large";
  dailyGoalMinutes: number;
  strictPrerequisiteLock: boolean;
}

export interface UserProfile {
  id: string;
  displayName: string;
  currentLevel: UserLevel;
  placementCompleted: boolean;
  placementScore: number | null;
  preferences: UserPreferences;
  updatedAt: string;
}

export interface UserTopicProgress {
  topicSlug: string;
  status: TopicStatus;
  completedSections: string[];
  masteryScore: number;
  weaknessFlag: boolean;
  lastStudiedAt: string | null;
}

export interface UserProblemLog {
  problemSlug: string;
  status: "unattempted" | "attempted" | "solved";
  revealedHintLevel: number;
  viewedEditorial: boolean;
  attemptsCount: number;
  acceptedCount: number;
  lastCodeCpp17: string;
  notes: string;
  updatedAt: string;
}

export interface SpacedRepetitionCard {
  topicSlug: string;
  easeFactor: number;
  intervalDays: number;
  repetitions: number;
  nextReviewAt: string;
  lastQuality: number;
  lastReviewedAt: string;
}

export interface AssessmentAttempt {
  id: string;
  assessmentId: string;
  score: number;
  maxScore: number;
  percent: number;
  assignedLevel?: UserLevel;
  weakTopicSlugs: string[];
  strongTopicSlugs: string[];
  recommendedTopicSlugs: string[];
  completedAt: string;
}

export interface StudySession {
  id: string;
  topicSlug: string;
  date: string;
  durationMinutes: number;
  activityType: "lesson" | "practice" | "review" | "contest";
}

export interface MockContestAttempt {
  id: string;
  contestId: string;
  completedAt: string;
  elapsedMinutes: number;
  totalPoints: number;
  maxPoints: number;
  subtaskChecks: Record<string, boolean>;
  postMortemNotes: string;
}

export interface AcademyUserState {
  profile: UserProfile;
  topicProgress: Record<string, UserTopicProgress>;
  problemLogs: Record<string, UserProblemLog>;
  srCards: Record<string, SpacedRepetitionCard>;
  assessmentAttempts: AssessmentAttempt[];
  studySessions: StudySession[];
  contestAttempts: MockContestAttempt[];
}
