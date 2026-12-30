import type { MockContestDefinition } from "@/types/curriculum";

export const MOCK_CONTESTS: MockContestDefinition[] = [
  {
    id: "mock-provincial-a",
    title: "Đề thi thử HSG cấp Tỉnh / Bảng A — Bộ đề Chuẩn #1",
    formatLabel: "180 phút • 3 bài • 21 điểm (Thang chuẩn HSG/VOI)",
    durationMinutes: 180,
    targetStage: "Chặng 2–3 (Phase 1–5)",
    description:
      "Đề thi tổng hợp mô phỏng chuẩn cấu trúc HSG cấp Tỉnh bảng A và vòng Chọn đội tuyển: gồm 1 bài Chặt nhị phân / Tham lam, 1 bài Đồ thị trạng thái và 1 bài Cấu trúc dữ liệu Segment Tree Lazy.",
    strategyTips: [
      "15 phút đầu: Đọc kỹ cả 3 bài và khoanh vùng Subtask ăn chắc (mục tiêu thu về >= 10/21 điểm trong 75 phút đầu).",
      "Bài 1 là bài dễ ăn Full 7/7 nhất — hãy cẩn thận kiểm tra tràn số long long trong hàm check().",
      "Bài 2 có thể dùng Dijkstra 2 tầng (State-Space); nếu chưa kịp cài 2 tầng, ăn Subtask 1 bằng chạy Dijkstra N lần thử giảm giá từng cạnh!",
      "Bài 3 có 2 nhãn Lazy (Add & Set) — kiểm tra kỹ hàm push() trên bộ test tự sinh trước khi nộp.",
    ],
    problems: [
      {
        code: "P1",
        title: "Chia đoạn tối ưu (Array Division)",
        problemSlug: "cses-array-division",
        maxPoints: 7,
        subtasks: [
          { id: "p1-s1", points: 2, constraints: "N <= 20", expectedTechnique: "Quay lui / Bitmask chia vị trí cắt" },
          { id: "p1-s2", points: 2, constraints: "N <= 500, K <= 500", expectedTechnique: "Quy hoạch động dp[k][i] trong O(K·N^2)" },
          { id: "p1-s3", points: 3, constraints: "N <= 2×10^5", expectedTechnique: "Binary Search on Answer + Tham lam O(N log ΣA)" },
        ],
      },
      {
        code: "P2",
        title: "Hành trình Vé giảm giá (State-Space Dijkstra)",
        problemSlug: "hsg-dijkstra-discount-state",
        maxPoints: 7,
        subtasks: [
          { id: "p2-s1", points: 2, constraints: "N, M <= 300", expectedTechnique: "Thử áp dụng phiếu giảm giá cho từng cạnh + Dijkstra / Floyd" },
          { id: "p2-s2", points: 2, constraints: "Đồ thị là DAG", expectedTechnique: "Topological Sort + DP 2 trạng thái O(N + M)" },
          { id: "p2-s3", points: 3, constraints: "N <= 10^5, M <= 2×10^5", expectedTechnique: "Dijkstra 2 tầng dist[u][0/1] trong O((N+M) log N)" },
        ],
      },
      {
        code: "P3",
        title: "Cập nhật & Tổng đoạn (Lazy Segment Tree)",
        problemSlug: "cses-range-updates-sums",
        maxPoints: 7,
        subtasks: [
          { id: "p3-s1", points: 2, constraints: "N, Q <= 2000", expectedTechnique: "Mô phỏng trực tiếp vòng for O(N·Q)" },
          { id: "p3-s2", points: 2, constraints: "Chỉ có lệnh loại 1 (Add) và 3 (Sum)", expectedTechnique: "Dual Fenwick Tree hoặc Segment Tree 1 nhãn Lazy" },
          { id: "p3-s3", points: 3, constraints: "Đủ 3 loại lệnh, N, Q <= 2×10^5", expectedTechnique: "Segment Tree Lazy kết hợp applySet & applyAdd" },
        ],
      },
    ],
    editorialSummary:
      "**Tổng kết hậu kiểm Đề #1**: Bài 1 kiểm tra phản xạ nhận diện Min-of-Max + Binary Search on Answer; Bài 2 kiểm tra kỹ năng nhân bản trạng thái đồ thị (State-Space Dijkstra); Bài 3 kiểm tra kỷ luật cài đặt Segment Tree với tương tác 2 nhãn Lazy. Điểm mục tiêu an toàn giải Nhất cấp Tỉnh: >= 16/21 điểm.",
  },
  {
    id: "mock-voi-day1",
    title: "Đề thi thử chuẩn HSGQG (VOI-Style Ngày 1) — Bộ đề Tự biên soạn",
    formatLabel: "180 phút • 3 bài • 21 điểm (Áp lực phòng thi Quốc gia)",
    durationMinutes: 180,
    targetStage: "Chặng 4–5 (Phase 5–7)",
    description:
      "Bài thi mô phỏng áp lực Ngày 1 HSGQG (tự biên soạn bởi HSG Informatics Academy, không lấy giả mạo năm thi thật): kết hợp Kỹ thuật Partial Scoring + Monotonic Deque, Rerooting Tree DP và Mô hình hóa Min Cut (Project Selection).",
    strategyTips: [
      "Luôn dành 10 phút viết Stress Test cho Bài 1 (so sánh Monotonic Deque với O(N^2) brute trên mảng có số âm).",
      "Bài 2 trên Cây: cẩn thận tràn số nguyên long long và lỗi Stack Overflow khi cây suy biến thành đường thẳng 2×10^5 đỉnh -> dùng BFS order[] không đệ quy!",
      "Bài 3 là bài phân loại điểm cao: nếu chưa nhìn ra ngay mô hình Min Cut, ăn chắc Subtask 1 (N <= 20) bằng Bitmask duyệt tập đóng trong 10 phút để lấy trước 2–3 điểm!",
    ],
    problems: [
      {
        code: "V1",
        title: "Thu phí đoạn đường cực đại độ dài [L, R]",
        problemSlug: "hsg-subtask-bridge-toll",
        maxPoints: 7,
        subtasks: [
          { id: "v1-s1", points: 2, constraints: "N <= 2000", expectedTechnique: "Prefix Sum + 2 vòng for O(N^2)" },
          { id: "v1-s2", points: 2, constraints: "L = 1, R = N", expectedTechnique: "Kadane / Prefix Min O(N)" },
          { id: "v1-s3", points: 3, constraints: "N <= 2×10^5, L <= R", expectedTechnique: "Prefix Sum + Monotonic Queue (Deque) O(N)" },
        ],
      },
      {
        code: "V2",
        title: "Tổng khoảng cách từ mọi đỉnh trên Cây (Rerooting DP)",
        problemSlug: "cses-tree-distances-2",
        maxPoints: 7,
        subtasks: [
          { id: "v2-s1", points: 2, constraints: "N <= 2000", expectedTechnique: "Chạy BFS từ từng đỉnh trong O(N^2)" },
          { id: "v2-s2", points: 2, constraints: "Cây là đường thẳng (Line)", expectedTechnique: "Công thức toán học O(N)" },
          { id: "v2-s3", points: 3, constraints: "Cây tổng quát N <= 2×10^5", expectedTechnique: "2-Pass Rerooting DP không đệ quy O(N)" },
        ],
      },
      {
        code: "V3",
        title: "Chọn Dự án Phụ thuộc (Max Weight Closure / Min Cut)",
        problemSlug: "hsg-flow-project-selection",
        maxPoints: 7,
        subtasks: [
          { id: "v3-s1", points: 2, constraints: "N <= 20", expectedTechnique: "Bitmask duyệt 2^N tập con kiểm tra tính đóng" },
          { id: "v3-s2", points: 2, constraints: "Đồ thị ràng buộc là Cây", expectedTechnique: "Tree DP chọn tập con có chứa cha" },
          { id: "v3-s3", points: 3, constraints: "N <= 300, M <= 2000", expectedTechnique: "Mô hình hóa Project Selection Min-Cut + Dinic" },
        ],
      },
    ],
    editorialSummary:
      "**Tổng kết hậu kiểm VOI-Style Ngày 1**: Cả 3 bài đều có lộ trình Subtask rõ ràng cho phép ăn chắc tối thiểu 6–10 điểm ngay cả khi chưa giải Full. Điểm mấu chốt phân định giải Quốc gia nằm ở nhận diện Monotonic Queue (V1), Rerooting không tràn stack (V2) và chuyển bài toán tối ưu tổ hợp sang Min Cut (V3).",
  },
];
