import type { AssessmentDefinition } from "@/types/curriculum";

export const PLACEMENT_ASSESSMENT: AssessmentDefinition = {
  id: "placement-diagnostic",
  kind: "placement",
  title: "Bài kiểm tra Đánh giá Năng lực Đầu vào (Diagnostic Placement)",
  subtitle:
    "12 câu hỏi chuẩn hóa trải từ Phase 0 đến Phase 6 — xác định chính xác trình độ (Beginner → Olympiad Level), phát hiện lỗ hổng kiến thức tiên quyết và đề xuất lộ trình học cá nhân hóa.",
  durationMinutes: 25,
  passingPercent: 60,
  questions: [
    {
      id: "pl-1",
      kind: "bug_fix",
      topicSlug: "cpp-big-o",
      phaseId: "phase-0",
      difficultyWeight: 1,
      prompt:
        "Cho `int n = 200000;` và đoạn code `long long pairs = n * (n - 1) / 2;`. Kết quả in ra sẽ gặp vấn đề gì trong C++17?",
      codeSnippet: `int n = 200000;
long long pairs = n * (n - 1) / 2;`,
      options: [
        "Không có lỗi vì biến pairs đã khai báo kiểu long long.",
        "Tràn số nguyên 32-bit (Integer Overflow) vì phép nhân n * (n - 1) được tính bằng int TRƯỚC khi gán sang long long.",
        "Lỗi biên dịch (Compile Error) do khác kiểu dữ liệu giữa vế trái và vế phải.",
        "Chạy quá thời gian (TLE).",
      ],
      correctIndex: 1,
      explanation:
        "C++ thực hiện biểu thức bên phải bằng kiểu của các toán hạng (`int * int`). Với $n = 2 \\times 10^5$, tích $n(n-1) \\approx 4 \\times 10^{10} > 2^{31}-1$ nên bị tràn số trước khi ép sang `long long`. Phải viết `1LL * n * (n - 1) / 2`.",
    },
    {
      id: "pl-2",
      kind: "complexity",
      topicSlug: "cpp-big-o",
      phaseId: "phase-0",
      difficultyWeight: 1,
      prompt:
        "Độ phức tạp thời gian chính xác nhất của đoạn vòng lặp lồng nhau sau đây với $N = 10^6$ là bao nhiêu?",
      codeSnippet: `long long total = 0;
for (int i = 1; i <= n; ++i) {
    for (int j = i; j <= n; j += i) {
        total += 1;
    }
}`,
      options: ["O(N^2)", "O(N √N)", "O(N log N)", "O(N)"],
      correctIndex: 2,
      explanation:
        "Tổng số lần lặp là $\\sum_{i=1}^N \\lfloor N/i \\rfloor \\approx N \\ln N = O(N \\log N)$ theo chuỗi điều hòa (Harmonic Sum).",
    },
    {
      id: "pl-3",
      kind: "mcq",
      topicSlug: "prefix-sum-diff",
      phaseId: "phase-1",
      difficultyWeight: 1,
      prompt:
        "Khi nào bạn KHÔNG THỂ dùng mảng cộng dồn (Prefix Sum) đơn thuần để trả lời truy vấn đoạn $[L, R]$ trong $O(1)$?",
      options: [
        "Tính tổng đoạn [L, R] trên mảng tĩnh có số âm.",
        "Tính XOR của đoạn [L, R] trên mảng tĩnh.",
        "Tìm giá trị nhỏ nhất (Min) của đoạn [L, R] trên mảng tĩnh.",
        "Tính tổng hình chữ nhật con 2D trên ma trận tĩnh.",
      ],
      correctIndex: 2,
      explanation:
        "Phép toán `min` không có phép toán nghịch đảo nên không thể suy ra `min(L..R)` từ `min(1..R)` và `min(1..L-1)`. Với RMQ tĩnh, phải dùng Sparse Table.",
    },
    {
      id: "pl-4",
      kind: "bug_fix",
      topicSlug: "binary-search",
      phaseId: "phase-1",
      difficultyWeight: 2,
      prompt:
        "Đoạn Binary Search dưới đây tìm chỉ số LỚN NHẤT thỏa `check(mid) == true`. Điều gì xảy ra khi `lo = 4, hi = 5` và `check(4) == true`?",
      codeSnippet: `while (lo < hi) {
    int mid = lo + (hi - lo) / 2;
    if (check(mid)) lo = mid;
    else hi = mid - 1;
}`,
      options: [
        "Thuật toán dừng ngay tại lo = 5.",
        "Vòng lặp chạy VÔ HẠN (TLE) vì mid == 4 nên lo = mid giữ nguyên [4, 5].",
        "Trả về sai lệch đúng 1 đơn vị.",
        "Truy cập ngoài biên mảng.",
      ],
      correctIndex: 1,
      explanation:
        "Khi nhánh đúng gán `lo = mid`, bắt buộc phải làm tròn LÊN `mid = lo + (hi - lo + 1) / 2` để đảm bảo khoảng `[lo, hi]` thu hẹp nghiêm ngặt.",
    },
    {
      id: "pl-5",
      kind: "coding_reasoning",
      topicSlug: "two-pointers-sliding-window",
      phaseId: "phase-1",
      difficultyWeight: 2,
      prompt:
        "Cho mảng $N = 2 \\times 10^5$ số nguyên **có thể chứa số âm**, cần đếm số đoạn con liên tiếp có tổng đúng bằng $K$. Cách giải tối ưu đúng là gì?",
      options: [
        "Sliding Window (Hai con trỏ mở rộng R, co L khi sum > K) — O(N).",
        "Prefix Sum kết hợp Map / Hash Map đếm tần suất (pref - K) — O(N log N) hoặc O(N).",
        "Sắp xếp mảng rồi dùng Two Pointers ngược chiều — O(N log N).",
        "Binary Search trực tiếp trên mảng Prefix Sum — O(N log N).",
      ],
      correctIndex: 1,
      explanation:
        "Khi mảng có số âm, tổng đoạn mất tính đơn điệu nên Sliding Window và Binary Search trên Prefix Sum đều SAI. Phải dùng Prefix Sum + Map/Hash Map.",
    },
    {
      id: "pl-6",
      kind: "mcq",
      topicSlug: "greedy-proofs",
      phaseId: "phase-2",
      difficultyWeight: 2,
      prompt:
        "Trong bài toán Chọn nhiều bộ phim nhất không trùng giờ ($[L_i, R_i]$), tiêu chí sắp xếp tham lam nào ĐÚNG TUYỆT ĐỐI?",
      options: [
        "Sắp xếp theo thời điểm bắt đầu L_i tăng dần.",
        "Sắp xếp theo độ dài phim (R_i - L_i) tăng dần.",
        "Sắp xếp theo thời điểm kết thúc R_i tăng dần.",
        "Sắp xếp theo số phim bị giao cắt với nó tăng dần.",
      ],
      correctIndex: 2,
      explanation:
        "Sắp xếp theo điểm kết thúc $R_i$ tăng dần luôn giải phóng thời gian còn lại lớn nhất (chứng minh Stay Ahead).",
    },
    {
      id: "pl-7",
      kind: "bug_fix",
      topicSlug: "fenwick-tree",
      phaseId: "phase-3",
      difficultyWeight: 3,
      prompt:
        "Điều gì xảy ra nếu ta gọi hàm cập nhật `add(0, 5)` trên một Fenwick Tree cài đặt chuẩn `for (; i <= n; i += i & -i)`?",
      options: [
        "Cập nhật hợp lệ vào ô bit[0].",
        "Vòng lặp chạy VÔ HẠN vì (0 & -0) == 0.",
        "Chỉ cộng 5 vào bit[1].",
        "Bị Segmentation Fault ngay lập tức.",
      ],
      correctIndex: 1,
      explanation:
        "`lowbit(0) = 0 & (-0) = 0` nên `i` không bao giờ tăng. Fenwick Tree bắt buộc dùng chỉ số 1-based (`i >= 1`).",
    },
    {
      id: "pl-8",
      kind: "mcq",
      topicSlug: "segment-tree-lazy",
      phaseId: "phase-3",
      difficultyWeight: 3,
      prompt:
        "Trong Segment Tree hỗ trợ đồng thời Range Assign (gán đoạn bằng `v`) và Range Add (cộng đoạn thêm `x`), khi áp dụng lệnh **Range Assign = v** lên một nút đang giữ nhãn `lazyAdd = 10`, ta phải làm gì với `lazyAdd`?",
      options: [
        "Giữ nguyên lazyAdd = 10.",
        "Cộng thêm v vào lazyAdd.",
        "Xóa sạch lazyAdd về 0 vì lệnh gán mới ghi đè hoàn toàn mọi phép cộng trước đó.",
        "Đẩy ngay xuống tất cả các lá của nút đó.",
      ],
      correctIndex: 2,
      explanation:
        "Lệnh gán toàn đoạn xóa bỏ toàn bộ hiệu ứng của các phép cộng xảy ra trước nó, nên `lazyAdd` của nút đó phải được reset về `0`.",
    },
    {
      id: "pl-9",
      kind: "coding_reasoning",
      topicSlug: "dijkstra-shortest-path",
      phaseId: "phase-4",
      difficultyWeight: 3,
      prompt:
        "Tại sao trong Dijkstra sử dụng `std::priority_queue`, việc bỏ quên câu lệnh `if (d > dist[u]) continue;` có thể gây TLE trên đồ thị dày?",
      options: [
        "Vì priority_queue trả ra kết quả sai.",
        "Vì cùng một đỉnh u có thể bị đẩy nhiều lần vào heap; nếu không bỏ bản ghi cũ, ta duyệt lại toàn bộ danh sách kề adj[u] nhiều lần khiến tổng độ phức tạp bị kéo lên O(E^2).",
        "Vì bộ nhớ heap bị tràn ngay lập tức.",
        "Thực ra không ảnh hưởng tốc độ, chỉ là thói quen viết code.",
      ],
      correctIndex: 1,
      explanation:
        "Lazy Deletion (`if (d > dist[u]) continue;`) đảm bảo mỗi đỉnh chỉ duyệt qua danh sách kề `adj[u]` đúng 1 lần duy nhất.",
    },
    {
      id: "pl-10",
      kind: "trace",
      topicSlug: "dp-knapsack-2d",
      phaseId: "phase-5",
      difficultyWeight: 3,
      prompt:
        "Trong 0/1 Knapsack nén xuống mảng 1 chiều `dp[0..W]`, nếu bạn lỡ viết vòng lặp `for (int w = weight[i]; w <= W; ++w)` (tăng dần), thuật toán sẽ giải nhầm sang bài toán nào?",
      options: [
        "Vẫn giải đúng 0/1 Knapsack nhưng chậm hơn.",
        "Giải sang Unbounded Knapsack (mỗi đồ vật được chọn lặp lại vô hạn lần).",
        "Luôn trả về 0.",
        "Giải sang Subset Sum.",
      ],
      correctIndex: 1,
      explanation:
        "Duyệt tăng dần khiến `dp[w - weight[i]]` đã chứa đồ vật `i` ở vòng hiện tại -> đồ vật `i` được cộng lặp lại nhiều lần.",
    },
    {
      id: "pl-11",
      kind: "coding_reasoning",
      topicSlug: "dp-tree-bitmask",
      phaseId: "phase-5",
      difficultyWeight: 4,
      prompt:
        "Trong bài Tree Distances II (tính tổng khoảng cách từ MỌI đỉnh trên cây $N$ đỉnh tới tất cả đỉnh còn lại), khi dời gốc từ cha `p` xuống con trực tiếp `u` (cây con gốc `u` có kích thước `sz[u]`), công thức đổi gốc $O(1)$ là gì?",
      options: [
        "ans[u] = ans[p] + sz[u] - (N - sz[u])",
        "ans[u] = ans[p] + (N - sz[u]) - sz[u] = ans[p] + N - 2 * sz[u]",
        "ans[u] = ans[p] + 1",
        "ans[u] = ans[p] - sz[u]",
      ],
      correctIndex: 1,
      explanation:
        "`sz[u]` đỉnh trong cây con `u` gần hơn 1 bước (`-sz[u]`), còn `N - sz[u]` đỉnh ngoài cây con `u` xa hơn 1 bước (`+(N - sz[u])`).",
    },
    {
      id: "pl-12",
      kind: "mcq",
      topicSlug: "max-flow-dinic",
      phaseId: "phase-6",
      difficultyWeight: 4,
      prompt:
        "Theo Định lý Max-Flow Min-Cut, sau khi thuật toán Dinic kết thúc (BFS trên đồ thị thặng dư không còn đường từ $S$ tới $T$), tập cạnh nào tạo nên một Lát cắt nhỏ nhất (Min Cut)?",
      options: [
        "Tất cả các cạnh có luồng đi qua bằng 0.",
        "Tất cả các cạnh có dung lượng ban đầu nhỏ nhất.",
        "Tất cả các cạnh gốc (u -> v) mà u VẪN TỚI ĐƯỢC từ S trên đồ thị thặng dư còn v KHÔNG TỚI ĐƯỢC từ S.",
        "Tất cả các cạnh nối trực tiếp với S.",
      ],
      correctIndex: 2,
      explanation:
        "Tập $A = \\{u : \\text{level}[u] \\ne -1\\}$ và $B = V \\setminus A$ tạo nên lát cắt bão hòa hoàn toàn có tổng dung lượng bằng đúng Max Flow.",
    },
  ],
};

export const CHAPTER_EXAMS: AssessmentDefinition[] = [
  {
    id: "exam-phase-1",
    kind: "chapter_exam",
    phaseId: "phase-1",
    title: "Kiểm tra Cuối Chặng 1 (Phase 0–1: Foundation & Fundamental Algorithms)",
    subtitle: "Đánh giá năng lực Big O, Đệ quy/STL, Prefix Sum, Binary Search, Two Pointers & Số học Modulo.",
    durationMinutes: 20,
    passingPercent: 80,
    questions: [
      PLACEMENT_ASSESSMENT.questions[0],
      PLACEMENT_ASSESSMENT.questions[1],
      PLACEMENT_ASSESSMENT.questions[2],
      PLACEMENT_ASSESSMENT.questions[3],
      {
        id: "ex1-5",
        kind: "trace",
        topicSlug: "number-theory-mod",
        phaseId: "phase-1",
        difficultyWeight: 2,
        prompt:
          "Để tính $a^{b^c} \\bmod p$ với $p = 10^9 + 7$ nguyên tố (và $p \\nmid a$), ta phải rút gọn số mũ $e = b^c$ theo modulo nào trước khi tính $a^e \\bmod p$?",
        options: ["p", "p - 1", "p - 2", "p + 1"],
        correctIndex: 1,
        explanation:
          "Theo Định lý Fermat nhỏ, $a^{p-1} \\equiv 1 \\pmod p$, nên chu kỳ số mũ là $p - 1$.",
      },
    ],
  },
  {
    id: "exam-phase-3",
    kind: "chapter_exam",
    phaseId: "phase-3",
    title: "Kiểm tra Cuối Chặng 2 (Phase 2–3: Intermediate & Data Structures)",
    subtitle: "Kiểm tra Tham lam, Binary Search on Answer, Bitmask/MITM, DSU, Fenwick Tree & Segment Tree Lazy.",
    durationMinutes: 20,
    passingPercent: 75,
    questions: [
      PLACEMENT_ASSESSMENT.questions[5],
      PLACEMENT_ASSESSMENT.questions[6],
      PLACEMENT_ASSESSMENT.questions[7],
      {
        id: "ex3-4",
        kind: "complexity",
        topicSlug: "bitmask-mitm",
        phaseId: "phase-2",
        difficultyWeight: 3,
        prompt:
          "Độ phức tạp của vòng lặp duyệt toàn bộ tập con `sub` của mọi `mask` kích thước $N$ (`for (sub = mask; sub; sub = (sub-1)&mask)`) là bao nhiêu?",
        options: ["O(4^N)", "O(3^N)", "O(N · 2^N)", "O(2^N)"],
        correctIndex: 1,
        explanation:
          "Mỗi phần tử có đúng 3 trạng thái: (0,0), (1,0), (1,1) tương ứng với cặp (mask, sub) nên tổng chính xác là $3^N$.",
      },
      {
        id: "ex3-5",
        kind: "bug_fix",
        topicSlug: "dsu",
        phaseId: "phase-3",
        difficultyWeight: 3,
        prompt:
          "Trong DSU có lưu kích thước `sz[u]` và đếm `components`, điều gì xảy ra nếu ta quên `if (u == v) return false;` trước khi cộng `sz[u] += sz[v]; --components;`?",
        options: [
          "Không ảnh hưởng gì vì parent[u] = u không đổi.",
          "Khi gặp cạnh nối 2 đỉnh ĐÃ cùng thành phần, sz[u] bị nhân đôi sai và components giảm oan 1.",
          "Gây lỗi biên dịch.",
          "Chỉ sai khi đồ thị là cây.",
        ],
        correctIndex: 1,
        explanation:
          "Luôn kiểm tra `u == v` ngay sau `find(u), find(v)` để bỏ qua cạnh nội bộ tạo chu trình.",
      },
    ],
  },
  {
    id: "exam-phase-5",
    kind: "chapter_exam",
    phaseId: "phase-5",
    title: "Kiểm tra Cuối Chặng 3 (Phase 4–5: Graph Theory & Dynamic Programming)",
    subtitle: "Đánh giá DFS/BFS, Binary Lifting LCA, Dijkstra/Floyd, LIS O(N log N), Knapsack & Tree/Bitmask DP.",
    durationMinutes: 25,
    passingPercent: 75,
    questions: [
      PLACEMENT_ASSESSMENT.questions[8],
      PLACEMENT_ASSESSMENT.questions[9],
      PLACEMENT_ASSESSMENT.questions[10],
      {
        id: "ex5-4",
        kind: "mcq",
        topicSlug: "lca-binary-lifting",
        phaseId: "phase-4",
        difficultyWeight: 3,
        prompt:
          "Trên cây có trọng số, công thức tính khoảng cách giữa 2 đỉnh $u$ và $v$ thông qua $d[x]$ (khoảng cách từ gốc đến $x$) và $c = \\text{LCA}(u, v)$ là gì?",
        options: [
          "d[u] + d[v] - d[c]",
          "d[u] + d[v] - 2 * d[c]",
          "|d[u] - d[v]| + d[c]",
          "d[u] + d[v] + 2 * d[c]",
        ],
        correctIndex: 1,
        explanation:
          "Đoạn đường từ gốc tới $c = \\text{LCA}(u, v)$ bị tính trùng 2 lần trong $d[u] + d[v]$, nên phải trừ đi $2 \\cdot d[c]$.",
      },
      {
        id: "ex5-5",
        kind: "bug_fix",
        topicSlug: "dp-foundation-lis",
        phaseId: "phase-5",
        difficultyWeight: 3,
        prompt:
          "Thuật toán LIS $O(N \\log N)$ duy trì mảng `tails[]`. Với dãy `A = [3, 5, 6, 2]`, mảng `tails` cuối cùng là `[2, 5, 6]`. Nhận xét nào sau đây ĐÚNG?",
        options: [
          "[2, 5, 6] chính là dãy con tăng dài nhất của A.",
          "Độ dài tails.size() = 3 là độ dài LIS đúng, nhưng [2, 5, 6] KHÔNG phải dãy con hợp lệ của A; muốn in dãy thật phải truy vết bằng mảng prevIdx[].",
          "Thuật toán bị sai vì tails phải là [3, 5, 6].",
          "Phải dùng upper_bound thay cho lower_bound mới ra [3, 5, 6].",
        ],
        correctIndex: 1,
        explanation:
          "`tails[]` chỉ đảm bảo độ dài chính xác; số 2 đứng sau 5, 6 trong mảng gốc nên muốn truy vết dãy thật phải lưu `tailIdx[]` và `prevIdx[]`.",
      },
    ],
  },
  {
    id: "exam-phase-6",
    kind: "chapter_exam",
    phaseId: "phase-6",
    title: "Kiểm tra Cuối Chặng 4 (Phase 6: Advanced Olympiad Algorithms)",
    subtitle: "String Hashing, KMP, Max Flow Dinic & Mô hình hóa bài toán Olympic.",
    durationMinutes: 20,
    passingPercent: 75,
    questions: [
      PLACEMENT_ASSESSMENT.questions[11],
      {
        id: "ex6-2",
        kind: "mcq",
        topicSlug: "string-hashing-kmp",
        phaseId: "phase-6",
        difficultyWeight: 4,
        prompt:
          "Tại sao trong thi đấu lập trình nên dùng Double Hash (2 modulo nguyên tố lớn khác nhau) thay vì Single Hash modulo $10^9 + 7$?",
        options: [
          "Vì Single Hash chạy chậm hơn.",
          "Vì theo Nghịch lý Ngày sinh (Birthday Paradox), khi so sánh ~10^5 xâu con, xác suất va chạm (collision) với 1 modulo 10^9 có thể lên tới ~99% hoặc bị hack cố tình.",
          "Vì Single Hash không tính được trên xâu dài quá 1000 ký tự.",
          "Vì C++17 không hỗ trợ 1 modulo.",
        ],
        correctIndex: 1,
        explanation:
          "Với không gian băm $10^9$, chỉ cần khoảng $\\sqrt{10^9} \\approx 31\\,622$ xâu đã có xác suất va chạm $> 50\\%$. Double Hash nâng không gian băm lên $10^{18}$.",
      },
      {
        id: "ex6-3",
        kind: "mcq",
        topicSlug: "string-hashing-kmp",
        phaseId: "phase-6",
        difficultyWeight: 3,
        prompt:
          "Cho xâu $S$ độ dài $N$ có mảng hàm tiền tố KMP là $\\pi[0..N-1]$. Độ dài chu kỳ nhỏ nhất của $S$ bằng bao nhiêu?",
        options: ["π[N - 1]", "N - π[N - 1]", "N / 2", "N - 2 * π[N - 1]"],
        correctIndex: 1,
        explanation:
          "Mọi chu kỳ $p$ tương ứng 1-1 với một border độ dài $N - p$, nên chu kỳ nhỏ nhất là $N - \\pi[N - 1]$.",
      },
    ],
  },
  {
    id: "exam-phase-7",
    kind: "chapter_exam",
    phaseId: "phase-7",
    title: "Kiểm tra Cuối Chặng 5 (Phase 7: VOI Strategy & Stress Testing)",
    subtitle: "Chiến thuật phân bổ 180 phút, Partial Scoring, Stress Testing và kiểm tra giới hạn bộ nhớ.",
    durationMinutes: 15,
    passingPercent: 80,
    questions: [
      {
        id: "ex7-1",
        kind: "mcq",
        topicSlug: "hsgqg-strategy-partial",
        phaseId: "phase-7",
        difficultyWeight: 4,
        prompt:
          "Khi viết bộ sinh test ngẫu nhiên cho Stress Testing để tìm bug logic trong thuật toán tối ưu `sol()`, bạn nên chọn kích thước test như thế nào?",
        options: [
          "Sinh N = 200,000 và A[i] ∈ [1..10^9] ngay từ đầu.",
          "Sinh N nhỏ (N ∈ [1..10]) và miền giá trị hẹp có cả số âm, số 0 và giá trị trùng lặp (ví dụ [-5..5]) để phản ví dụ dễ xuất hiện và cực dễ debug bằng tay.",
          "Chỉ chạy lại đúng 2 test ví dụ trong đề.",
          "Không cần viết brute(), chỉ cần nhìn output của sol().",
        ],
        correctIndex: 1,
        explanation:
          "Test nhỏ (N <= 10) giúp chạy hàng nghìn test mỗi giây và khi phát hiện sai khác bạn có ngay phản ví dụ nhỏ nhất để truy vết tay trong 30 giây!",
      },
      {
        id: "ex7-2",
        kind: "mcq",
        topicSlug: "hsgqg-strategy-partial",
        phaseId: "phase-7",
        difficultyWeight: 4,
        prompt:
          "Stress Testing với $N \\le 10$ chạy 10,000 test đều PASS. Loại lỗi nào sau đây VẪN CÓ THỂ xảy ra khi chấm thật?",
        options: [
          "Lỗi logic thuật toán cơ bản.",
          "Lỗi tràn số int/long long (khi A[i] = 10^9), TLE hoặc MLE trên giới hạn cực đại N = 2×10^5.",
          "Lỗi sai dấu so sánh < và >.",
          "Không bao giờ còn lỗi nào nữa.",
        ],
        correctIndex: 1,
        explanation:
          "Vì vậy sau Stress Test N nhỏ, quy trình phòng thi chuẩn luôn có bước chạy 1 **Max-Test** ($N = N_{\\max}, A_i = A_{\\max}$) để kiểm tra thời gian chạy, RAM và tràn số!",
      },
    ],
  },
];

export const ALL_ASSESSMENTS: AssessmentDefinition[] = [
  PLACEMENT_ASSESSMENT,
  ...CHAPTER_EXAMS,
];

export function getAssessmentById(id: string): AssessmentDefinition | undefined {
  return ALL_ASSESSMENTS.find((a) => a.id === id);
}
