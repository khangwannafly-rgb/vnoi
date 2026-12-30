import type { LessonDocument } from "@/types/curriculum";

export const PHASE_2_3_LESSONS: LessonDocument[] = [
  // ===================== 7. BINARY SEARCH ON ANSWER =====================
  {
    topicId: "t-2-3",
    topicSlug: "binary-search-answer",
    version: "1.0.0",
    tier: "advanced",
    intro: {
      problemSolved:
        "Nhiều bài toán tối ưu yêu cầu 'tìm giá trị NHỎ NHẤT của chi phí lớn nhất' (Min-of-Max) hoặc 'tìm khoảng cách LỚN NHẤT của cặp gần nhất' (Max-of-Min). Tìm trực tiếp đáp án rất khó, nhưng nếu giả sử trước một đáp án ứng viên $X$ và hỏi: 'Với giới hạn $X$, liệu có làm được không?' thì bài toán kiểm tra lại trở nên cực kỳ đơn giản!",
      whyLearn:
        "Chặt nhị phân trên đáp án là một trong những kỹ thuật xuất hiện dày đặc nhất trong đề thi HSG cấp Tỉnh và HSGQG, giúp giải gọn các bài toán khó mà nếu dùng Quy hoạch động sẽ bị $O(N^2)$ hoặc $O(N \\cdot K)$ quá chậm.",
      whenToUse: [
        "Đề bài có dấu hiệu 'nhỏ nhất có thể của giá trị lớn nhất' hoặc 'lớn nhất có thể của giá trị nhỏ nhất'.",
        "Hàm kiểm tra `check(X)` có tính đơn điệu: nếu đạt được với $X$ thì chắc chắn đạt được với mọi $X' > X$ (hoặc mọi $X' < X$).",
      ],
      problemPatterns: [
        "Chia mảng thành $K$ đoạn sao cho tổng lớn nhất của một đoạn là nhỏ nhất (CSES Array Division).",
        "Sản xuất $T$ sản phẩm trong thời gian ngắn nhất với $N$ máy (CSES Factory Machines).",
        "Đặt $C$ điểm trên trục số sao cho khoảng cách nhỏ nhất giữa hai điểm bất kỳ là lớn nhất.",
      ],
    },
    theory: {
      glossary: [
        {
          term: "Hàm kiểm tra tính khả thi (Feasibility Predicate `check(X)`)",
          definition: "Hàm trả về `true` nếu tồn tại một phương án hợp lệ đạt ngưỡng $X$, ngược lại trả về `false`.",
        },
        {
          term: "Không gian đáp án (Answer Space `[lo, hi]`)",
          definition: "Đoạn số nguyên (hoặc số thực) chắc chắn chứa đáp án tối ưu. Phải tính cận trên `hi` cực kỳ cẩn thận để không thiếu nghiệm và không tràn số.",
        },
      ],
      intuitionFirst:
        "Thay vì hỏi 'Cần ít nhất bao nhiêu giây để $N$ máy sản xuất đủ $T$ sản phẩm?', hãy đảo ngược câu hỏi thành: 'Nếu cho đúng $X$ giây, tất cả $N$ máy sản xuất được tổng cộng bao nhiêu sản phẩm?' Trong $X$ giây, máy thứ $i$ làm được $\\lfloor X / k_i \\rfloor$ sản phẩm — tính tổng trong $O(N)$ cực dễ! Nếu tổng $\\ge T$ thì $X$ giây là ĐỦ (và mọi thời gian $> X$ cũng đủ), ngược lại là THIẾU. Vì hàm `check(X)` đơn điệu `FFF...TTT`, ta chặt nhị phân tìm $X$ nhỏ nhất!",
      stepByStepIdea: [
        {
          heading: "1. Quy trình 4 bước giải mọi bài Binary Search on Answer",
          tier: "foundation",
          content:
            "1) **Kiểm chứng tính đơn điệu**: Chứng minh `check(X) == true` kéo theo `check(X + 1) == true` (với bài tìm Min) hoặc `check(X - 1) == true` (với bài tìm Max).\n2) **Xác định biên chặt `[lo, hi]`**: Ví dụ với Factory Machines ($T \\le 10^9, \\min k_i \\le 10^9$), `hi = (long long)min_k * T` (tối đa $10^{18}$).\n3) **Viết `check(mid)` cẩn thận chống tràn số**: Khi cộng dồn $\\lfloor \\text{mid}/k_i \\rfloor$, nếu tổng đã $\\ge T$ thì lập tức `return true` ngay để tránh tràn `long long`!\n4) **Đánh giá độ phức tạp**: $O(T_{\\text{check}} \\cdot \\log(\\text{hi} - \\text{lo}))$. Với $\\text{hi} = 10^{18}$, $\\log_2(10^{18}) \\approx 60$ lần gọi `check`.",
        },
        {
          heading: "2. Chặt nhị phân trên số thực (Real-valued Binary Search)",
          tier: "advanced",
          content:
            "Khi đáp án là số thực (sai số $10^{-6}$), **ĐỪNG** viết `while (hi - lo > 1e-9)` vì sai số biểu diễn `double` khi giá trị lớn có thể khiến vòng lặp chạy vô hạn! Hãy luôn dùng số vòng lặp cố định `for (int iter = 0; iter < 80; ++iter)` — 80 lần chia đôi thu hẹp sai số xuống $2^{-80} \\approx 8 \\times 10^{-25}$!",
        },
      ],
      concreteWorkedExample: {
        inputDescription: "3 máy có thời gian làm 1 sản phẩm là [3, 2, 5], cần làm T = 7 sản phẩm (CSES Factory Machines).",
        walkthrough:
          "• Đặt `lo = 0, hi = 2 * 7 = 14`.\n• `mid = 7`: máy làm được $\\lfloor 7/3 \\rfloor + \\lfloor 7/2 \\rfloor + \\lfloor 7/5 \\rfloor = 2 + 3 + 1 = 6 < 7$ (FALSE) $\\Rightarrow$ `lo = 8`.\n• `mid = 11`: $3 + 5 + 2 = 10 \\ge 7$ (TRUE) $\\Rightarrow$ `hi = 11`.\n• `mid = 9`: $3 + 4 + 1 = 8 \\ge 7$ (TRUE) $\\Rightarrow$ `hi = 9`.\n• `mid = 8`: $2 + 4 + 1 = 7 \\ge 7$ (TRUE) $\\Rightarrow$ `hi = 8`.\n• Dừng tại `lo = hi = 8`.",
        finalResult: "Thời gian ngắn nhất = 8 giây.",
      },
    },
    simulation: {
      visualizerType: "trace_table",
      title: "Mô phỏng Binary Search on Answer — Factory Machines ([3, 2, 5], T = 7)",
      sampleInput: "k = [3, 2, 5], T = 7",
      steps: [
        { stepIndex: 0, title: "Thử mid = 7", explanation: "Tổng sản phẩm = ⌊7/3⌋ + ⌊7/2⌋ + ⌊7/5⌋ = 2+3+1 = 6 < 7 -> Không đủ, tăng lo = 8.", variables: { lo: 0, hi: 14, mid: 7, produced: 6, check: "FALSE" } },
        { stepIndex: 1, title: "Thử mid = 11", explanation: "Tổng sản phẩm = 3+5+2 = 10 >= 7 -> Đủ, giảm hi = 11.", variables: { lo: 8, hi: 14, mid: 11, produced: 10, check: "TRUE" } },
        { stepIndex: 2, title: "Thử mid = 9", explanation: "Tổng sản phẩm = 3+4+1 = 8 >= 7 -> Đủ, giảm hi = 9.", variables: { lo: 8, hi: 11, mid: 9, produced: 8, check: "TRUE" } },
        { stepIndex: 3, title: "Thử mid = 8 -> Hội tụ!", explanation: "Tổng sản phẩm = 2+4+1 = 7 >= 7 -> Đủ, hi = 8 == lo -> Đáp án = 8.", variables: { lo: 8, hi: 9, mid: 8, produced: 7, check: "TRUE (Đáp án = 8)" } },
      ],
    },
    codeVariants: [
      {
        id: "bs-ans-factory",
        label: "CSES 1620 Factory Machines — C++17 chống tràn số tuyệt đối",
        description: "Thoát sớm trong check(mid) ngay khi đạt T để không tràn long long.",
        cpp17Code: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    long long t;
    if (!(cin >> n >> t)) return 0;

    vector<long long> k(n);
    long long minK = 1e18;
    for (int i = 0; i < n; ++i) {
        cin >> k[i];
        minK = min(minK, k[i]);
    }

    auto canProduce = [&](long long timeLimit) -> bool {
        long long total = 0;
        for (long long ki : k) {
            total += timeLimit / ki;
            if (total >= t) return true; // Thoát sớm chống tràn long long!
        }
        return false;
    };

    long long lo = 1, hi = minK * t;
    while (lo < hi) {
        long long mid = lo + (hi - lo) / 2;
        if (canProduce(mid)) hi = mid;
        else lo = mid + 1;
    }

    cout << lo << '\\n';
    return 0;
}`,
        lineAnnotations: [
          { lines: "25", explanation: "Nếu không thoát sớm, tổng 2×10^5 máy × 10^18 có thể vượt 9×10^18 gây tràn số âm và trả về sai!" },
          { lines: "30", explanation: "Cận trên chắc chắn đạt: chỉ riêng máy nhanh nhất minK làm đủ t sản phẩm tốn minK * t." },
        ],
        keyVariables: [
          { name: "canProduce", role: "Hàm kiểm tra đơn điệu O(N) trả về true nếu đủ sản phẩm trong timeLimit giây." },
        ],
        commonPitfalls: [
          {
            bug: "Đặt hi = 1e18 rồi cộng hết total += mid / ki mà không thoát sớm",
            whyWrong: "Khi n = 2×10^5 và ki = 1, total cộng tới 10^23 gây tràn long long thành số âm!",
            fix: "Luôn kiểm tra if (total >= t) return true; ngay bên trong vòng lặp cộng.",
          },
        ],
      },
      {
        id: "bs-ans-array-div",
        label: "CSES 1085 Array Division — Chia mảng thành <= K đoạn có tổng lớn nhất nhỏ nhất",
        description: "Kết hợp Binary Search on Answer + kiểm tra tham lam O(N).",
        cpp17Code: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, k;
    if (!(cin >> n >> k)) return 0;
    vector<long long> a(n);
    long long lo = 0, hi = 0;
    for (int i = 0; i < n; ++i) {
        cin >> a[i];
        lo = max(lo, a[i]); // Đáp án không thể nhỏ hơn phần tử lớn nhất
        hi += a[i];         // Đáp án không thể lớn hơn tổng cả mảng
    }

    auto canSplit = [&](long long maxSum) -> bool {
        int groups = 1;
        long long cur = 0;
        for (long long x : a) {
            if (cur + x > maxSum) {
                ++groups;
                cur = x;
            } else {
                cur += x;
            }
        }
        return groups <= k;
    };

    while (lo < hi) {
        long long mid = lo + (hi - lo) / 2;
        if (canSplit(mid)) hi = mid;
        else lo = mid + 1;
    }

    cout << lo << '\\n';
    return 0;
}`,
        lineAnnotations: [
          { lines: "16-17", explanation: "Cận dưới bắt buộc là max(a[i]) để mỗi phần tử đơn lẻ đều nằm vừa trong 1 đoạn." },
        ],
        keyVariables: [
          { name: "groups", role: "Số đoạn ít nhất cần dùng khi mỗi đoạn có tổng <= maxSum." },
        ],
        commonPitfalls: [
          {
            bug: "Đặt lo = 0 mà không kiểm tra x > maxSum trong canSplit",
            whyWrong: "Nếu maxSum < max(a[i]), một phần tử đơn lẻ đã vượt maxSum nhưng code vẫn đếm là hợp lệ!",
            fix: "Luôn đặt lo = max(a[i]).",
          },
        ],
      },
    ],
    analysis: {
      timeComplexity: "O(N · log(Range))",
      timeDerivation: "Mỗi bước gọi check tốn O(N); số lần chia đôi đoạn [lo, hi] là ⌈log2(hi - lo)⌉ <= 60.",
      spaceComplexity: "O(N)",
      spaceDerivation: "Chỉ lưu mảng đầu vào.",
      correctnessProof: "Với Array Division, chiến lược tham lam gom càng nhiều phần tử liên tiếp vào đoạn hiện tại càng tốt luôn cho số đoạn tối thiểu (chứng minh bằng quy nạp: nếu một cách chia tối ưu ngắt sớm hơn, ta luôn có thể dịch điểm ngắt sang phải mà không làm tăng số đoạn phía sau). Do đó canSplit(X) đúng ⇔ tồn tại cách chia <= K đoạn.",
      applicabilityConditions: ["Hàm check(X) đơn điệu toàn cục trên [lo, hi]."],
      limitationsAndCounterexamples: ["Nếu bài toán chỉ có tính lồi/lõm (tăng rồi giảm) thay vì đơn điệu, không dùng Binary Search — phải dùng Ternary Search hoặc kỹ thuật khác."],
    },
    comparison: [
      {
        algorithm: "Binary Search on Answer + Greedy Check",
        coreIdea: "Chặt ngưỡng tối đa X, kiểm tra tính khả thi trong O(N)",
        timeComplexity: "O(N log(ΣA))",
        spaceComplexity: "O(N)",
        pros: "Cực nhanh, chạy được với N = 2×10^5, K = 2×10^5",
        cons: "Chỉ dùng khi bài toán có tính đơn điệu",
        whenToUse: "Các bài Min-Max, Max-Min với giới hạn lớn",
      },
      {
        algorithm: "Quy hoạch động dp[k][i]",
        coreIdea: "Tính trực tiếp tổng lớn nhất nhỏ nhất cho i phần tử đầu chia k đoạn",
        timeComplexity: "O(K · N^2)",
        spaceComplexity: "O(K · N)",
        pros: "Xử lý được cả khi mảng có số âm",
        cons: "TLE khi N, K > 500",
        whenToUse: "Khi mảng có số âm (mất tính đơn điệu)",
      },
    ],
    problemSlugs: [
      "cses-factory-machines",
      "cses-array-division",
      "cf-maximum-median",
      "hsg-bsa-aggressive-cows",
      "hsg-bsa-overflow-bug",
      "hsg-bsa-rope-cutting-real",
      "hsg-bsa-kth-multiplication",
      "hsg-bsa-min-max-edge-path",
      "hsg-bs-range-count",
      "hsg-bsa-subarray-avg",
    ],
  },

  // ===================== 8. GREEDY & PROOFS =====================
  {
    topicId: "t-2-4",
    topicSlug: "greedy-proofs",
    version: "1.0.0",
    tier: "advanced",
    intro: {
      problemSolved:
        "Tại mỗi bước, ta đưa ra lựa chọn có vẻ tối ưu nhất ở thời điểm hiện tại (lựa chọn cục bộ) với hy vọng dẫn tới nghiệm tối ưu toàn cục, thường chỉ tốn $O(N \\log N)$ nhờ sắp xếp hoặc Priority Queue.",
      whyLearn:
        "Tham lam là 'con dao hai lưỡi' nguy hiểm nhất trong phòng thi HSG: khi đúng, code chỉ 20 dòng và đạt 100 điểm; khi sai, nó vượt qua hết test mẫu nhưng nhận 0 điểm test ẩn! Học Tham lam cốt lõi là học **cách chứng minh tính đúng đắn** và **cách tìm phản ví dụ để bác bỏ tham lam sai**.",
      whenToUse: [
        "Bài toán lập lịch khoảng thời gian (Interval Scheduling), tối thiểu hóa tổng trễ hạn, gộp phần tử nhỏ nhất (Huffman).",
        "Khi bạn có thể chứng minh bằng Exchange Argument (hoán đổi hai phần tử kề nhau) hoặc Stay Ahead.",
      ],
      problemPatterns: [
        "Chọn nhiều đoạn không giao nhau nhất -> Sắp xếp theo **điểm kết thúc $R$ tăng dần**.",
        "Tối ưu tổng $\\sum (d_i - f_i)$ với thời lượng $a_i$ -> Sắp xếp theo $a_i$ tăng dần (CSES Tasks and Deadlines).",
        "Sắp xếp theo tiêu chí tỉ số / biểu thức hoán đổi $a_i b_j < a_j b_i$ (Exchange Argument).",
      ],
    },
    theory: {
      glossary: [
        {
          term: "Exchange Argument (Lập luận hoán đổi)",
          definition: "Phương pháp chứng minh kinh điển cho Tham lam: giả sử tồn tại một nghiệm tối ưu $O^*$ khác với nghiệm tham lam $G$; chứng minh rằng bằng cách hoán đổi một cặp lựa chọn trong $O^*$ để tiến gần $G$ hơn, giá trị mục tiêu KHÔNG xấu đi.",
        },
        {
          term: "Stay Ahead (Luôn dẫn trước)",
          definition: "Chứng minh bằng quy nạp rằng sau $k$ bước, nghiệm tham lam $G$ luôn ở trạng thái thuận lợi hơn hoặc bằng mọi nghiệm hợp lệ khác (ví dụ kết thúc sớm hơn).",
        },
      ],
      intuitionFirst:
        "Xét bài toán **Movie Festival (CSES 1629)**: có $N$ bộ phim chiếu trong khoảng $[L_i, R_i]$, bạn muốn xem nhiều phim nhất có thể mà không trùng giờ.\n• Nếu tham lam chọn phim **bắt đầu sớm nhất**: SAI! Phản ví dụ: 1 phim dài `[1, 100]` sẽ chặn 2 phim ngắn `[2, 5]` và `[6, 10]`.\n• Nếu tham lam chọn phim **ngắn nhất**: SAI! Phản ví dụ: phim ngắn `[4, 7]` chặn cả hai phim `[1, 5]` và `[6, 10]`.\n• Nếu tham lam chọn phim **kết thúc sớm nhất ($R_i$ nhỏ nhất)**: ĐÚNG! Vì chọn phim kết thúc sớm nhất giải phóng toàn bộ quỹ thời gian còn lại lớn nhất cho các phim phía sau (Stay Ahead).",
      stepByStepIdea: [
        {
          heading: "1. Kỹ thuật Exchange Argument — Tìm tiêu chí sắp xếp bằng Đại số",
          tier: "advanced",
          content:
            "Giả sử có $N$ công việc, công việc $i$ mất thời gian $a_i$ và có hệ số phạt $w_i$ mỗi giây chờ đợi. Ta cần xếp thứ tự để tối thiểu hóa $\\sum w_i \\cdot C_i$ (với $C_i$ là thời điểm hoàn thành).\nXét 2 việc kề nhau $(i, j)$ bắt đầu ở thời điểm $T$:\n• Nếu xếp $i$ trước $j$: chi phí đóng góp là $w_i(T + a_i) + w_j(T + a_i + a_j)$.\n• Nếu xếp $j$ trước $i$: chi phí đóng góp là $w_j(T + a_j) + w_i(T + a_j + a_i)$.\nHiệu hai chi phí: $(i \\text{ trước } j) < (j \\text{ trước } i) \\iff w_j a_i < w_i a_j \\iff \\frac{a_i}{w_i} < \\frac{a_j}{w_j}$!\nChú ý: trong code C++17 viết `a.time * b.weight < b.time * a.weight` để tránh sai số số thực `double`!",
        },
        {
          heading: "2. Regret Greedy (Tham lam có hối hận bằng Priority Queue)",
          tier: "olympiad",
          content:
            "Nhiều bài Olympic không thể chốt lựa chọn vĩnh viễn ngay một lần: ta vẫn chọn tham lam khi đi từ trái sang phải, nhưng lưu các lựa chọn đã lấy vào một Max-Heap (`priority_queue`). Khi gặp bế tắc (ví dụ tổng thời gian vượt deadline), ta 'hối hận' bằng cách loại bỏ lựa chọn tốn kém nhất đã lấy trước đó!",
        },
      ],
      concreteWorkedExample: {
        inputDescription: "4 bộ phim: [3, 5], [4, 9], [5, 8], [1, 4]. Tìm số phim tối đa xem được.",
        walkthrough:
          "• Sắp xếp theo thời điểm kết thúc $R$ tăng dần: `[1, 4], [3, 5], [5, 8], [4, 9]`.\n• Chọn `[1, 4]` (`lastEnd = 4`, `cnt = 1`).\n• Xét `[3, 5]`: $3 < 4$ -> bỏ qua.\n• Xét `[5, 8]`: $5 \\ge 4$ -> chọn (`lastEnd = 8`, `cnt = 2`).\n• Xét `[4, 9]`: $4 < 8$ -> bỏ qua.",
        finalResult: "Xem được tối đa 2 bộ phim ([1, 4] và [5, 8]).",
      },
    },
    simulation: {
      visualizerType: "trace_table",
      title: "Mô phỏng Tham lam Interval Scheduling (Sắp xếp theo R tăng dần)",
      sampleInput: "Phim đã sort theo R: [1,4], [3,5], [5,8], [4,9]",
      steps: [
        { stepIndex: 0, title: "Xét phim [1, 4]", explanation: "L = 1 >= lastEnd (-∞) -> Chọn! Cập nhật lastEnd = 4.", variables: { movie: "[1, 4]", lastEnd: 4, selected: 1, action: "CHỌN" } },
        { stepIndex: 1, title: "Xét phim [3, 5]", explanation: "L = 3 < lastEnd (4) -> Bị trùng giờ với phim trước -> Bỏ qua.", variables: { movie: "[3, 5]", lastEnd: 4, selected: 1, action: "BỎ QUA" } },
        { stepIndex: 2, title: "Xét phim [5, 8]", explanation: "L = 5 >= lastEnd (4) -> Không trùng -> Chọn! Cập nhật lastEnd = 8.", variables: { movie: "[5, 8]", lastEnd: 8, selected: 2, action: "CHỌN" } },
        { stepIndex: 3, title: "Xét phim [4, 9]", explanation: "L = 4 < lastEnd (8) -> Trùng giờ -> Bỏ qua. Kết thúc: 2 phim.", variables: { movie: "[4, 9]", lastEnd: 8, selected: 2, action: "BỎ QUA" } },
      ],
    },
    codeVariants: [
      {
        id: "greedy-movie-festival",
        label: "Interval Scheduling chuẩn C++17 (CSES 1629 Movie Festival)",
        description: "Sắp xếp theo thời điểm kết thúc tăng dần trong O(N log N).",
        cpp17Code: `#include <algorithm>
#include <iostream>
#include <utility>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    if (!(cin >> n)) return 0;
    vector<pair<int, int>> movies(n);
    for (int i = 0; i < n; ++i) {
        cin >> movies[i].first >> movies[i].second; // {start, end}
    }

    sort(movies.begin(), movies.end(), [](const auto& a, const auto& b) {
        if (a.second != b.second) return a.second < b.second;
        return a.first < b.first;
    });

    int count = 0;
    int lastEnd = -1;
    for (const auto& [start, end] : movies) {
        if (start >= lastEnd) {
            ++count;
            lastEnd = end;
        }
    }

    cout << count << '\\n';
    return 0;
}`,
        lineAnnotations: [
          { lines: "18-21", explanation: "Tiêu chí cốt lõi: sắp xếp theo thời điểm kết thúc end tăng dần." },
          { lines: "25", explanation: "Dùng Structured Bindings của C++17: const auto& [start, end]." },
        ],
        keyVariables: [
          { name: "lastEnd", role: "Thời điểm kết thúc của bộ phim gần nhất đã chọn." },
        ],
        commonPitfalls: [
          {
            bug: "Sắp xếp theo thời điểm bắt đầu start hoặc độ dài (end - start)",
            whyWrong: "Cả hai đều có phản ví dụ nhỏ dễ dàng đánh bại.",
            fix: "Luôn chứng minh bằng Stay Ahead -> sắp xếp theo end tăng dần.",
          },
        ],
      },
      {
        id: "greedy-tasks-deadlines",
        label: "CSES 1630 Tasks and Deadlines — Chứng minh bằng Exchange Argument",
        description: "Tổng thưởng Σ(d_i - f_i) = Σd_i - Σf_i, tối ưu hóa bằng sắp xếp thời lượng a_i tăng dần.",
        cpp17Code: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    if (!(cin >> n)) return 0;
    vector<pair<long long, long long>> tasks(n);
    for (int i = 0; i < n; ++i) {
        cin >> tasks[i].first >> tasks[i].second; // {duration, deadline}
    }

    // Tổng thưởng = sum(deadline) - sum(finish_time), độc lập với deadline!
    sort(tasks.begin(), tasks.end());

    long long curTime = 0, totalReward = 0;
    for (const auto& [dur, dead] : tasks) {
        curTime += dur;
        totalReward += dead - curTime;
    }

    cout << totalReward << '\\n';
    return 0;
}`,
        lineAnnotations: [
          { lines: "18", explanation: "Vì sum(deadline) là hằng số bất biến, ta chỉ cần tối thiểu hóa tổng thời điểm hoàn thành -> xếp việc ngắn trước!" },
        ],
        keyVariables: [
          { name: "curTime", role: "Thời điểm hoàn thành tích lũy sau khi làm công việc hiện tại." },
        ],
        commonPitfalls: [
          {
            bug: "Bị đánh lừa bởi cột deadline rồi sắp xếp theo deadline tăng dần",
            whyWrong: "Phản ví dụ: việc A (dur=10, dead=10), việc B (dur=1, dead=12). Xếp A trước B được (10-10)+(12-11)=1; xếp B trước A được (12-1)+(10-11)=10!",
            fix: "Tách biểu thức mục tiêu Σ(d_i - f_i) = Σd_i - Σf_i để thấy deadline không ảnh hưởng thứ tự.",
          },
        ],
      },
    ],
    analysis: {
      timeComplexity: "O(N log N)",
      timeDerivation: "Chi phối bởi bước sắp xếp std::sort; vòng duyệt tham lam tốn O(N).",
      spaceComplexity: "O(N)",
      spaceDerivation: "Lưu danh sách phần tử.",
      correctnessProof: "Với Interval Scheduling: gọi g_1..g_k là các đoạn tham lam và o_1..o_m là nghiệm tối ưu bất kỳ. Quy nạp cho thấy end(g_i) <= end(o_i) với mọi i <= k. Nếu m > k thì o_{k+1} bắt đầu sau end(o_k) >= end(g_k), vô lý vì tham lam sẽ chọn thêm được ít nhất 1 đoạn nữa -> k = m.",
      applicabilityConditions: ["Bài toán có tính chất lựa chọn tham lam (Greedy Choice Property) và cấu trúc con tối ưu."],
      limitationsAndCounterexamples: ["Bài toán Đổi tiền (Coin Change) với mệnh giá {1, 3, 4}, cần đổi 6: Tham lam chọn 4+1+1 (3 đồng), nhưng tối ưu là 3+3 (2 đồng) -> PHẢI dùng Quy hoạch động!"],
    },
    comparison: [
      {
        algorithm: "Tham lam (Greedy)",
        coreIdea: "Chọn phương án cục bộ tốt nhất có chứng minh",
        timeComplexity: "O(N log N)",
        spaceComplexity: "O(N)",
        pros: "Rất nhanh, cài gọn",
        cons: "Dễ sai nếu không chứng minh chặt chẽ",
        whenToUse: "Khi chứng minh được bằng Exchange Argument / Stay Ahead",
      },
      {
        algorithm: "Quy hoạch động (DP)",
        coreIdea: "Xét mọi quyết định chuyển trạng thái và lưu tối ưu",
        timeComplexity: "Thường O(N^2) hoặc O(N·W)",
        spaceComplexity: "O(N) – O(N·W)",
        pros: "Luôn đúng ngay cả khi tham lam thất bại",
        cons: "Tốn thời gian và bộ nhớ hơn",
        whenToUse: "Khi tồn tại phản ví dụ bác bỏ tham lam (như Coin Change tổng quát, Weighted Interval Scheduling)",
      },
    ],
    problemSlugs: [
      "cses-movie-festival",
      "cses-tasks-and-deadlines",
      "hsg-greedy-coin-counterexample",
      "hsg-greedy-exchange-jobs",
      "hsg-greedy-bug-hunt",
      "hsg-greedy-regret-heap",
      "hsg-greedy-huffman-merge",
      "hsg-greedy-min-platforms",
      "hsg-greedy-stick-lengths",
      "hsg-greedy-towers-multiset",
    ],
  },

  // ===================== 9. BITMASK & MEET IN THE MIDDLE =====================
  {
    topicId: "t-2-5",
    topicSlug: "bitmask-mitm",
    version: "1.0.0",
    tier: "advanced",
    intro: {
      problemSolved:
        "Làm thế nào biểu diễn và thao tác một tập con gồm $\\le 20$ phần tử chỉ trong **1 số nguyên duy nhất** ($O(1)$)? Và khi $N = 40$ khiến vét cạn $O(2^{40}) \\approx 10^{12}$ bị TLE, làm sao giải bài toán tổng tập con trong chưa đầy 0.2 giây?",
      whyLearn:
        "Thao tác bit là nền tảng của Fenwick Tree (`i & -i`), Bitmask DP (Phase 5) và SOS DP (Phase 6). Meet in the Middle là vũ khí chuyên trị dải giới hạn kinh điển $22 < N \\le 42$ trong đề thi HSGQG.",
      whenToUse: [
        "Cần lưu trạng thái đã thăm/đã chọn của $N \\le 20$ đối tượng.",
        "Giới hạn $N \\le 40$ mà $W$ hoặc giá trị quá lớn ($10^9$) khiến Quy hoạch động Knapsack bất khả thi.",
      ],
      problemPatterns: [
        "Duyệt toàn bộ tập con bằng `for (int mask = 0; mask < (1 << n); ++mask)`.",
        "Duyệt mọi tập con `sub` của `mask` trong tổng $O(3^N)$: `for (int sub = mask; sub > 0; sub = (sub - 1) & mask)`.",
        "Meet in the Middle: tách $N$ thành $N_1 = N/2$ và $N_2 = N - N_1$, sinh hai danh sách tổng rồi ghép bằng Binary Search / Two Pointers.",
      ],
    },
    theory: {
      glossary: [
        {
          term: "Bitmask (Mặt nạ bit)",
          definition: "Số nguyên không âm mà bit thứ $i$ bằng `1` nếu phần tử $i$ thuộc tập hợp, bằng `0` nếu không thuộc.",
          example: "mask = 13 = (1101)_2 biểu diễn tập {0, 2, 3}.",
        },
        {
          term: "Meet in the Middle (Gặp nhau ở giữa)",
          definition: "Kỹ thuật chia không gian tìm kiếm mũ $2^N$ thành hai nửa kích thước $2^{N/2}$, giải độc lập hai nửa rồi ghép kết quả.",
        },
      ],
      intuitionFirst:
        "Với $N = 40$, số tập con là $2^{40} \\approx 1.1 \\times 10^{12}$ — máy tính chạy mất hàng giờ. Nhưng nếu cắt đôi mảng thành nửa trái 20 phần tử và nửa phải 20 phần tử, mỗi nửa chỉ có $2^{20} \\approx 10^6$ tập con! Ta tính hết mọi tổng $S_L$ của nửa trái và mọi tổng $S_R$ của nửa phải, sắp xếp $S_R$, rồi với mỗi $s \\in S_L$ chỉ cần đếm số lần xuất hiện của $X - s$ trong $S_R$ bằng `equal_range` hoặc Two Pointers!",
      stepByStepIdea: [
        {
          heading: "1. Bộ 6 phép toán Bit bắt buộc thuộc nằm lòng",
          tier: "foundation",
          content:
            "• Kiểm tra bit $i$ có bật không: `(mask >> i) & 1`\n• Bật bit $i$: `mask | (1LL << i)`\n• Tắt bit $i$: `mask & ~(1LL << i)`\n• Đảo bit $i$: `mask ^ (1LL << i)`\n• Bit 1 thấp nhất (lowbit): `mask & (-mask)`\n• Đếm số bit 1 trong GCC C++17: `__builtin_popcount(mask)` (32-bit) / `__builtin_popcountll(mask)` (64-bit).",
        },
        {
          heading: "2. Bẫy ưu tiên toán tử & Tràn dịch bit 1 << 31",
          tier: "foundation",
          content:
            "• Toán tử bit `&`, `|`, `^` có độ ưu tiên THẤP HƠN `==` và `!=`! Viết `if (mask & 1 == 0)` bị hiểu là `mask & (1 == 0)` = 0! **Luôn bọc ngoặc**: `if ((mask & 1) == 0)`.\n• `1 << 31` là Undefined Behavior với `int` 32-bit có dấu -> luôn dùng `1LL << i` khi $i \\ge 30$.",
        },
        {
          heading: "3. Thuật toán Meet in the Middle cho CSES 1628",
          tier: "advanced",
          content:
            "1) Chia mảng $A[0..N-1]$ thành nửa trái $L$ ($m = N/2$ phần tử) và nửa phải $R$ ($N - m$ phần tử).\n2) Sinh mảng tổng `sumL` (kích thước $2^m$) và `sumR` (kích thước $2^{N-m}$).\n3) Sắp xếp `sumR` tăng dần (hoặc tối ưu hơn: dùng merge-sort từng bước khi sinh tập con để mảng đã có thứ tự sẵn trong $O(2^{N/2})$!).\n4) Với mỗi $v \\in \\text{sumL}$, cộng thêm số lượng phần tử bằng $X - v$ trong `sumR`.",
        },
      ],
      concreteWorkedExample: {
        inputDescription: "A = [1, 2, 3, 2], X = 5. Đếm số tập con có tổng = 5 bằng Meet in the Middle.",
        walkthrough:
          "• Nửa trái [1, 2] -> `sumL = [0, 1, 2, 3]`.\n• Nửa phải [3, 2] -> `sumR = [0, 2, 3, 5]` (đã sắp xếp).\n• Ghép từng phần tử $v \\in \\text{sumL}$ tìm $5 - v$ trong `sumR`:\n  - $v=0$: tìm $5$ (1 cách)\n  - $v=1$: tìm $4$ (0 cách)\n  - $v=2$: tìm $3$ (1 cách)\n  - $v=3$: tìm $2$ (1 cách)\n• Tổng cộng: $1 + 0 + 1 + 1 = 3$ tập con (`{3,2}`, `{2,3}`, `{1,2,2}`).",
        finalResult: "3 tập con có tổng bằng 5.",
      },
    },
    simulation: {
      visualizerType: "trace_table",
      title: "Mô phỏng Meet in the Middle trên A = [1, 2, 3, 2], X = 5",
      sampleInput: "Left=[1,2], Right=[3,2], Target X=5",
      steps: [
        { stepIndex: 0, title: "Sinh tổng nửa trái & nửa phải", explanation: "sumL = [0, 1, 2, 3], sumR = [0, 2, 3, 5].", variables: { sumL: "[0, 1, 2, 3]", sumR: "[0, 2, 3, 5]", ans: 0 } },
        { stepIndex: 1, title: "Ghép v = 0 -> tìm 5 trong sumR", explanation: "Tìm thấy 1 lần xuất hiện của 5 -> ans = 1.", variables: { v: 0, need: 5, matchesInR: 1, ans: 1 } },
        { stepIndex: 2, title: "Ghép v = 2 -> tìm 3 trong sumR", explanation: "Tìm thấy 1 lần xuất hiện của 3 -> ans = 2.", variables: { v: 2, need: 3, matchesInR: 1, ans: 2 } },
        { stepIndex: 3, title: "Ghép v = 3 -> tìm 2 trong sumR -> Hoàn tất", explanation: "Tìm thấy 1 lần xuất hiện của 2 -> ans = 3.", variables: { v: 3, need: 2, matchesInR: 1, ans: 3 } },
      ],
    },
    codeVariants: [
      {
        id: "mitm-cses",
        label: "Meet in the Middle chuẩn C++17 (CSES 1628)",
        description: "Sinh tổng 2 nửa, sort + Two Pointers ghép trong O(2^(N/2) · N).",
        cpp17Code: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

void genSums(int idx, int endIdx, long long cur, long long limit,
             const vector<long long>& a, vector<long long>& out) {
    if (cur > limit) return;
    if (idx == endIdx) {
        out.push_back(cur);
        return;
    }
    genSums(idx + 1, endIdx, cur, limit, a, out);
    genSums(idx + 1, endIdx, cur + a[idx], limit, a, out);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    long long target;
    if (!(cin >> n >> target)) return 0;

    vector<long long> a(n);
    for (int i = 0; i < n; ++i) cin >> a[i];

    int mid = n / 2;
    vector<long long> leftSums, rightSums;
    leftSums.reserve(1 << mid);
    rightSums.reserve(1 << (n - mid));

    genSums(0, mid, 0, target, a, leftSums);
    genSums(mid, n, 0, target, a, rightSums);

    sort(rightSums.begin(), rightSums.end());

    long long ans = 0;
    for (long long v : leftSums) {
        long long need = target - v;
        auto range = equal_range(rightSums.begin(), rightSums.end(), need);
        ans += (range.second - range.first);
    }

    cout << ans << '\\n';
    return 0;
}`,
        lineAnnotations: [
          { lines: "30-31", explanation: "reserve() cấp phát sẵn bộ nhớ cho 2^(N/2) phần tử, tránh cấp phát lại nhiều lần." },
          { lines: "41-42", explanation: "equal_range trả về cặp [lower_bound, upper_bound] đếm chính xác số lần xuất hiện của need." },
        ],
        keyVariables: [
          { name: "leftSums, rightSums", role: "Danh sách mọi tổng tập con <= target của nửa trái và nửa phải." },
        ],
        commonPitfalls: [
          {
            bug: "Dùng unordered_map<long long, int> lưu rightSums",
            whyWrong: "Hash map với 10^6 phần tử tốn rất nhiều RAM, hằng số chậm gấp 5–10 lần vector + sort và dễ bị TLE/MLE.",
            fix: "Ưu tiên vector + sort + equal_range (hoặc Two Pointers trên cả 2 vector đã sắp xếp).",
          },
        ],
      },
      {
        id: "bitmask-submasks",
        label: "Kỹ thuật duyệt mọi tập con của mọi mask trong O(3^N)",
        description: "Template cốt lõi cho nhiều bài Bitmask & SOS DP.",
        cpp17Code: `#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    if (!(cin >> n)) return 0;

    long long totalPairs = 0;
    for (int mask = 0; mask < (1 << n); ++mask) {
        for (int sub = mask; ; sub = (sub - 1) & mask) {
            ++totalPairs; // Đếm cặp (sub, mask) thỏa sub ⊆ mask -> luôn bằng 3^n
            if (sub == 0) break;
        }
    }

    cout << totalPairs << '\\n';
    return 0;
}`,
        lineAnnotations: [
          { lines: "13-16", explanation: "Phép (sub - 1) & mask nhảy trực tiếp sang tập con nhỏ hơn kế tiếp của mask trong O(1)." },
        ],
        keyVariables: [
          { name: "sub", role: "Tập con thực sự đang duyệt bên trong mask." },
        ],
        commonPitfalls: [
          {
            bug: "Viết for (int sub = mask; sub >= 0; sub = (sub - 1) & mask)",
            whyWrong: "Khi sub == 0, (0 - 1) & mask = (-1) & mask = mask -> lặp vô hạn!",
            fix: "Dừng vòng lặp bằng if (sub == 0) break; ngay sau khi xử lý sub == 0.",
          },
        ],
      },
    ],
    analysis: {
      timeComplexity: "O(N · 2^(N/2)) cho Meet in the Middle; O(3^N) cho duyệt mọi submask",
      timeDerivation: "Mỗi nửa có tối đa M = 2^(N/2) phần tử; sắp xếp và tìm kiếm tốn O(M log M) = O(N · 2^(N/2)). Với submask: mỗi phần tử trong N phần tử có 3 trạng thái (không thuộc mask, thuộc mask không thuộc sub, thuộc cả hai) => tổng chính xác 3^N.",
      spaceComplexity: "O(2^(N/2))",
      spaceDerivation: "2^20 × 8 byte ≈ 8 MB cho mỗi nửa — hoàn toàn thoải mái dưới 256 MB.",
      correctnessProof: "Mọi tập con S của {0..N-1} phân hoạch duy nhất thành S_L ∪ S_R với S_L ⊆ Left và S_R ⊆ Right, và sum(S) = sum(S_L) + sum(S_R).",
      applicabilityConditions: ["20 < N <= 40..44 và bài toán có thể tách thành hai nửa độc lập ghép lại được."],
      limitationsAndCounterexamples: ["Khi N = 60, 2^30 ≈ 10^9 vẫn quá lớn cho Meet in the Middle."],
    },
    comparison: [
      {
        algorithm: "Quay lui thuần",
        coreIdea: "Duyệt toàn bộ 2^N tập con",
        timeComplexity: "O(2^N)",
        spaceComplexity: "O(N)",
        pros: "Bộ nhớ cực nhỏ",
        cons: "Chỉ chạy được N <= 22",
        whenToUse: "N <= 20",
      },
      {
        algorithm: "Meet in the Middle",
        coreIdea: "Chia đôi N thành hai nửa N/2 rồi ghép",
        timeComplexity: "O(N · 2^(N/2))",
        spaceComplexity: "O(2^(N/2))",
        pros: "Giải mượt N <= 40 bất kể giá trị A[i] lên đến 10^9",
        cons: "Tốn RAM O(2^(N/2))",
        whenToUse: "20 < N <= 42 và tổng mục tiêu quá lớn cho DP Knapsack",
      },
    ],
    problemSlugs: [
      "cses-meet-in-the-middle",
      "hsg-bitmask-operator-bug",
      "hsg-bitmask-subset-xor",
      "hsg-mitm-max-sum-mod-m",
      "hsg-bit-popcount-pairs",
      "hsg-mitm-4sum-zero",
      "hsg-submask-count-3n",
      "hsg-bitmask-lights-toggle",
      "hsg-mitm-knapsack-big-w",
      "hsg-bit-single-number-xor",
    ],
  },

  // ===================== 10. DSU =====================
  {
    topicId: "t-3-2",
    topicSlug: "dsu",
    version: "1.0.0",
    tier: "advanced",
    intro: {
      problemSolved:
        "Quản lý một tập hợp các phần tử được chia thành nhiều nhóm rời nhau (Connected Components) và hỗ trợ hai thao tác cực nhanh: **hợp nhất hai nhóm** (`unite(u, v)`) và **kiểm tra hai phần tử có cùng nhóm không** (`find(u) == find(v)`).",
      whyLearn:
        "DSU chỉ dài khoảng 20 dòng code nhưng chạy gần như $O(1)$ mỗi thao tác ($O(\\alpha(N))$), là xương sống của thuật toán Kruskal tìm Cây khung nhỏ nhất (Phase 4) và vô số bài toán truy vấn đồ thị động ngoại tuyến.",
      whenToUse: [
        "Thêm cạnh dần dần vào đồ thị vô hướng và hỏi liên thông / số thành phần liên thông / kích thước thành phần lớn nhất.",
        "Thuật toán Kruskal (MST).",
        "Bài toán **xóa cạnh** offline: đảo ngược thứ tự truy vấn thành **thêm cạnh**!",
      ],
      problemPatterns: [
        "Đếm số thành phần liên thông và kích thước lớn nhất sau mỗi lần thêm cạnh (CSES Road Construction).",
        "Phát hiện chu trình trên đồ thị vô hướng khi thêm cạnh.",
        "DSU đảo ngược thời gian (Offline edge deletion) và DSU có trọng số / 2-coloring (Bipartite DSU).",
      ],
    },
    theory: {
      glossary: [
        {
          term: "Path Compression (Nén đường đi)",
          definition: "Khi tìm gốc `root` của nút $u$, ta gán trực tiếp cha của mọi nút dọc đường đi thành `root`, làm cây phẳng xuống độ cao gần như 1.",
        },
        {
          term: "Union by Size / Rank (Gộp theo kích thước)",
          definition: "Luôn gắn gốc của cây NHỎ HƠN vào dưới gốc của cây LỚN HƠN để chiều cao cây không vượt quá $\\log_2 N$.",
        },
        {
          term: "Hàm ngược Ackermann $\\alpha(N)$",
          definition: "Hàm tăng cực kỳ chậm: với mọi $N \\le 10^{80}$ (số nguyên tử trong vũ trụ), $\\alpha(N) \\le 4$.",
        },
      ],
      intuitionFirst:
        "Mỗi nhóm giống như một câu lạc bộ có đúng một đội trưởng (gốc đại diện — root). Muốn biết An và Bình có cùng câu lạc bộ không, ta chỉ cần hỏi 'đội trưởng của An là ai?' và 'đội trưởng của Bình là ai?'. Khi sáp nhập hai câu lạc bộ, câu lạc bộ ít người hơn nhận đội trưởng của câu lạc bộ đông người hơn làm đội trưởng mới; đồng thời mỗi lần ai đó hỏi thăm lên tới đội trưởng, họ nhớ luôn số điện thoại trực tiếp của đội trưởng để lần sau hỏi chỉ tốn đúng 1 bước!",
      stepByStepIdea: [
        {
          heading: "1. Biểu diễn cực gọn bằng 1 mảng duy nhất `parent` (hoặc 2 mảng `parent`, `sz`)",
          tier: "foundation",
          content:
            "Khởi tạo mỗi đỉnh $i$ là một tập riêng: `parent[i] = i`, `sz[i] = 1`.\n• `find(u)`: nếu `parent[u] == u` trả về `u`; ngược lại `return parent[u] = find(parent[u])` (nén đường).\n• `unite(u, v)`: tìm `u = find(u)`, `v = find(v)`. Nếu `u == v` thì đã cùng nhóm (`return false`). Nếu `sz[u] < sz[v]` thì `swap(u, v)`. Gán `parent[v] = u`, `sz[u] += sz[v]`, `return true`.",
        },
        {
          heading: "2. Kỹ thuật đảo ngược thời gian cho truy vấn xóa cạnh",
          tier: "olympiad",
          content:
            "DSU thuần không thể tách nhóm (xóa cạnh) nhanh. Nhưng nếu đề bài cho trước toàn bộ danh sách các cạnh sẽ bị phá hủy theo thứ tự $e_1, e_2, \\dots, e_q$, hãy xây DSU từ trạng thái CUỐI CÙNG (các cạnh không bao giờ bị xóa), rồi duyệt ngược từ $e_q$ về $e_1$ để **thêm từng cạnh lại**!",
        },
      ],
      concreteWorkedExample: {
        inputDescription: "5 thành phố, lần lượt xây 3 con đường: (1, 2), (1, 3), (4, 5) (CSES Road Construction).",
        walkthrough:
          "• Ban đầu: 5 thành phần, maxSize = 1.\n• Thêm (1, 2): gộp {1} và {2} -> còn 4 thành phần, maxSize = 2.\n• Thêm (1, 3): find(1)=1, find(3)=3 -> gộp {1,2} và {3} -> còn 3 thành phần, maxSize = 3.\n• Thêm (4, 5): gộp {4} và {5} -> còn 2 thành phần, maxSize = 3.",
        finalResult: "(4, 2), (3, 3), (2, 3).",
      },
    },
    simulation: {
      visualizerType: "trace_table",
      title: "Mô phỏng DSU (Union by Size + Path Compression) trên 5 đỉnh",
      sampleInput: "N = 5, edges = [(1,2), (1,3), (4,5), (3,5)]",
      steps: [
        { stepIndex: 0, title: "Khởi tạo 5 tập rời nhau", explanation: "Mỗi đỉnh là gốc của chính nó, sz[i] = 1.", variables: { parent: "[1,2,3,4,5]", size: "[1,1,1,1,1]", components: 5, maxSz: 1 } },
        { stepIndex: 1, title: "unite(1, 2)", explanation: "Gắn 2 dưới 1 -> sz[1] = 2, giảm số thành phần còn 4.", variables: { parent: "[1,1,3,4,5]", size: "[2,1,1,1,1]", components: 4, maxSz: 2 } },
        { stepIndex: 2, title: "unite(1, 3)", explanation: "sz[1]=2 >= sz[3]=1 -> gắn 3 dưới 1 -> sz[1]=3, còn 3 thành phần.", variables: { parent: "[1,1,1,4,5]", size: "[3,1,1,1,1]", components: 3, maxSz: 3 } },
        { stepIndex: 3, title: "unite(4, 5)", explanation: "Gắn 5 dưới 4 -> sz[4]=2, còn 2 thành phần.", variables: { parent: "[1,1,1,4,4]", size: "[3,1,1,2,1]", components: 2, maxSz: 3 } },
        { stepIndex: 4, title: "unite(3, 5)", explanation: "find(3)=1 (sz=3), find(5)=4 (sz=2) -> gắn 4 dưới 1 -> sz[1]=5, còn 1 thành phần!", variables: { parent: "[1,1,1,1,4]", size: "[5,1,1,2,1]", components: 1, maxSz: 5 } },
      ],
    },
    codeVariants: [
      {
        id: "dsu-road-construction",
        label: "DSU chuẩn C++17 (CSES 1676 Road Construction)",
        description: "Struct DSU đóng gói sạch, kết hợp Path Compression + Union by Size.",
        cpp17Code: `#include <algorithm>
#include <iostream>
#include <numeric>
#include <utility>
#include <vector>
using namespace std;

struct DSU {
    vector<int> parent, sz;
    int components;
    int maxSize;

    explicit DSU(int n) : parent(n + 1), sz(n + 1, 1), components(n), maxSize(1) {
        iota(parent.begin(), parent.end(), 0);
    }

    int find(int u) {
        return parent[u] == u ? u : parent[u] = find(parent[u]);
    }

    bool unite(int u, int v) {
        u = find(u);
        v = find(v);
        if (u == v) return false;
        if (sz[u] < sz[v]) swap(u, v);
        parent[v] = u;
        sz[u] += sz[v];
        --components;
        maxSize = max(maxSize, sz[u]);
        return true;
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m;
    if (!(cin >> n >> m)) return 0;

    DSU dsu(n);
    for (int i = 0; i < m; ++i) {
        int u, v;
        cin >> u >> v;
        dsu.unite(u, v);
        cout << dsu.components << ' ' << dsu.maxSize << '\\n';
    }
    return 0;
}`,
        lineAnnotations: [
          { lines: "14", explanation: "std::iota gán nhanh parent[i] = i cho toàn bộ vector." },
          { lines: "24", explanation: "Kiểm tra u == v rất quan trọng: nếu bỏ qua, sz[u] sẽ bị nhân đôi sai và components giảm oan!" },
        ],
        keyVariables: [
          { name: "parent[u]", role: "Cha trực tiếp của u trong cây đại diện." },
          { name: "sz[u]", role: "Kích thước thành phần liên thông (chính xác tại các nút gốc)." },
        ],
        commonPitfalls: [
          {
            bug: "Quên kiểm tra if (u == v) return false; trước khi cộng sz[u] += sz[v]",
            whyWrong: "Khi hợp nhất 2 đỉnh đã cùng nhóm, parent[u] = u không hỏng cấu trúc nhưng sz[u] tăng gấp đôi và components giảm sai!",
            fix: "Luôn đặt if (u == v) return false; ngay sau khi gọi find(u), find(v).",
          },
        ],
      },
      {
        id: "dsu-rollback-info",
        label: "DSU hỗ trợ Hoàn tác (Rollback DSU — không nén đường)",
        description: "Dùng Union by Size + stack lịch sử để hoàn tác phép unite trong O(log N) cho các bài Olympic.",
        cpp17Code: `#include <iostream>
#include <numeric>
#include <utility>
#include <vector>
using namespace std;

struct RollbackDSU {
    vector<int> parent, sz;
    vector<pair<int, int>> history; // Lưu {child, old_parent_size}
    int components;

    explicit RollbackDSU(int n) : parent(n + 1), sz(n + 1, 1), components(n) {
        iota(parent.begin(), parent.end(), 0);
    }

    int find(int u) const {
        while (parent[u] != u) u = parent[u]; // Không nén đường để rollback được
        return u;
    }

    bool unite(int u, int v) {
        u = find(u);
        v = find(v);
        if (u == v) {
            history.push_back({-1, -1});
            return false;
        }
        if (sz[u] < sz[v]) swap(u, v);
        history.push_back({v, sz[u]});
        parent[v] = u;
        sz[u] += sz[v];
        --components;
        return true;
    }

    void rollback() {
        auto [v, oldSize] = history.back();
        history.pop_back();
        if (v == -1) return;
        int u = parent[v];
        parent[v] = v;
        sz[u] = oldSize;
        ++components;
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    RollbackDSU dsu(4);
    dsu.unite(1, 2);
    dsu.unite(2, 3);
    cout << dsu.components << ' ';
    dsu.rollback();
    cout << dsu.components << '\\n';
    return 0;
}`,
        lineAnnotations: [
          { lines: "16-19", explanation: "Bỏ nén đường để giữ nguyên cây khi cần quay lui; độ sâu vẫn đảm bảo <= log2(N) nhờ Union by Size." },
        ],
        keyVariables: [
          { name: "history", role: "Ngăn xếp lưu thay đổi của mỗi thao tác unite để hoàn tác O(1)." },
        ],
        commonPitfalls: [
          {
            bug: "Vừa nén đường vừa dùng RollbackDSU",
            whyWrong: "Nén đường sửa nhiều nút cha khiến không khôi phục được chỉ bằng 1 mục history.",
            fix: "RollbackDSU chỉ dùng Union by Size (O(log N) mỗi thao tác).",
          },
        ],
      },
    ],
    analysis: {
      timeComplexity: "O(α(N)) amortized mỗi thao tác find/unite (gần như O(1))",
      timeDerivation: "Tarjan (1975) chứng minh kết hợp Path Compression + Union by Size cho M thao tác trên N phần tử tốn O(M · α(N)).",
      spaceComplexity: "O(N)",
      spaceDerivation: "Hai mảng nguyên kích thước N+1.",
      correctnessProof: "Mỗi tập rời nhau được biểu diễn bởi một cây có gốc duy nhất. Mọi phép nén đường giữ nguyên gốc đại diện; phép unite nối 2 gốc khác nhau thành 1 cây duy nhất.",
      applicabilityConditions: ["Quan hệ tương đương (phản xạ, đối xứng, bắc cầu), thêm cạnh không xóa online."],
      limitationsAndCounterexamples: ["Không trả lời trực tiếp được truy vấn xóa cạnh online (nếu cần xóa cạnh online thực sự, phải dùng Link-Cut Tree hoặc Offline Dynamic Connectivity với Segment Tree theo thời gian + Rollback DSU)."],
    },
    comparison: [
      {
        algorithm: "DSU",
        coreIdea: "Cây đại diện + nén đường + gộp theo kích thước",
        timeComplexity: "O(α(N))",
        spaceComplexity: "O(N)",
        pros: "Nhanh nhất cho liên thông động chỉ thêm cạnh",
        cons: "Không hỗ trợ tìm đường đi cụ thể giữa u và v",
        whenToUse: "Kruskal, đếm thành phần liên thông khi thêm cạnh, offline xóa cạnh",
      },
      {
        algorithm: "DFS / BFS",
        coreIdea: "Duyệt toàn đồ thị từ đầu",
        timeComplexity: "O(V + E) mỗi lần duyệt",
        spaceComplexity: "O(V + E)",
        pros: "Tìm được đường đi thực sự giữa u và v",
        cons: "Quá chậm nếu đồ thị thay đổi sau mỗi truy vấn",
        whenToUse: "Đồ thị tĩnh cần tìm đường đi hoặc cây DFS",
      },
    ],
    problemSlugs: [
      "cses-road-construction",
      "cses-road-reparation",
      "cf-roads-not-only-in-berland",
      "hsg-dsu-offline-delete",
      "hsg-dsu-bug-hunt-size",
      "hsg-dsu-bipartite-check",
      "hsg-dsu-next-unpainted",
      "hsg-dsu-weighted-diff",
      "hsg-dsu-grid-islands",
      "hsg-dsu-minimum-max-edge",
    ],
  },

  // ===================== 11. FENWICK TREE (BIT) =====================
  {
    topicId: "t-3-4",
    topicSlug: "fenwick-tree",
    version: "1.0.0",
    tier: "advanced",
    intro: {
      problemSolved:
        "Khi mảng vừa có thao tác **cập nhật giá trị tại một vị trí $A[i] \\mathrel{+}= \\Delta$**, vừa có thao tác **truy vấn tổng đoạn $[L, R]$** xen kẽ nhau, Prefix Sum tốn $O(N)$ mỗi lần cập nhật. Fenwick Tree (Binary Indexed Tree — BIT) thực hiện CẢ HAI thao tác trong chỉ **$O(\\log N)$** với đúng 10 dòng code!",
      whyLearn:
        "BIT là cấu trúc dữ liệu được yêu thích nhất trong phòng thi HSGQG khi bài toán chỉ cần tổng tiền tố / đếm nghịch thế / tối ưu LIS: tốc độ thực tế nhanh gấp 3–4 lần Segment Tree, bộ nhớ đúng $N$ ô và gần như không thể viết sai.",
      whenToUse: [
        "Cập nhật điểm (Point Update) + Truy vấn tổng đoạn (Range Sum Query).",
        "Đếm số cặp nghịch thế (Inversion Count) kết hợp Rời rạc hóa.",
        "Tìm phần tử nhỏ thứ $K$ trong tập động (Walk on BIT / Binary Lifting trên BIT trong $O(\\log N)$).",
      ],
      problemPatterns: [
        "Dynamic Range Sum Queries (CSES 1648).",
        "Đếm số cặp $(i < j)$ có $A[i] > A[j]$.",
        "Euler Tour + BIT cho truy vấn cây con.",
      ],
    },
    theory: {
      glossary: [
        {
          term: "lowbit(i) = i & (-i)",
          definition: "Giá trị của bit `1` thấp nhất trong biểu diễn nhị phân của số nguyên dương $i$ (dựa trên biểu diễn số bù 2 trong C++).",
          example: "12 = (1100)_2 -> lowbit(12) = (0100)_2 = 4.",
        },
        {
          term: "Trách nhiệm của nút bit[i]",
          definition: "Ô `bit[i]` lưu tổng của đúng `lowbit(i)` phần tử kết thúc tại $i$: $\\text{bit}[i] = \\sum_{k = i - \\text{lowbit}(i) + 1}^{i} A[k]$.",
        },
      ],
      intuitionFirst:
        "Mọi số nguyên dương $i$ đều tách được duy nhất thành tổng các lũy thừa của 2. Ví dụ $13 = 8 + 4 + 1$: do đó tổng tiền tố $[1..13]$ được ghép từ đúng **3 đoạn rời nhau**: $[1..8]$ (lưu tại `bit[8]`), $[9..12]$ (lưu tại `bit[12]`) và $[13..13]$ (lưu tại `bit[13]`). Để đi từ `13` về `0`, ta chỉ việc bóc dần bit 1 thấp nhất: $13 \\to 12 \\to 8 \\to 0$ (tối đa $\\log_2 N$ bước)! Ngược lại, khi cập nhật vị trí $i$, ta cộng dần `lowbit(i)` để cập nhật mọi đoạn cấp trên chứa $i$: $5 \\to 6 \\to 8 \\to 16 \\dots$",
      stepByStepIdea: [
        {
          heading: "1. Quy tắc 1-based BẮT BUỘC",
          tier: "foundation",
          content:
            "Fenwick Tree **BẮT BUỘC đánh chỉ số từ 1 đến $N$**! Nếu gọi `add(0, val)` thì `0 & (-0) == 0`, vòng lặp `for (int i = idx; i <= n; i += i & -i)` sẽ **lặp vô hạn**!",
        },
        {
          heading: "2. Hai hàm cốt lõi chỉ 6 dòng",
          tier: "foundation",
          content:
            "• `add(idx, delta)`: `for (; idx <= n; idx += idx & -idx) bit[idx] += delta;`\n• `prefixSum(idx)`: `for (; idx > 0; idx -= idx & -idx) sum += bit[idx];`\n• `rangeSum(l, r) = prefixSum(r) - prefixSum(l - 1)`.",
        },
        {
          heading: "3. Binary Lifting (Walk on BIT) tìm vị trí nhỏ nhất có tổng >= K trong O(log N)",
          tier: "olympiad",
          content:
            "Thay vì chặt nhị phân bên ngoài gọi `prefixSum` tốn $O(\\log^2 N)$, ta nhảy trực tiếp từ bit cao nhất $2^{\\lfloor \\log_2 N \\rfloor}$ xuống $2^0$: nếu `pos + step <= n` và `bit[pos + step] < K` thì tiến sang phải `pos += step; K -= bit[pos];`. Tổng thời gian chỉ $O(\\log N)$!",
        },
      ],
      concreteWorkedExample: {
        inputDescription: "Mảng A = [3, 2, 4, 5, 1, 1, 5, 3] (1-based). Tính tổng tiền tố đến vị trí 7.",
        walkthrough:
          "• `7 = (111)_2`: cộng `bit[7]` (đoạn [7..7] = 5), nhảy $7 - 1 = 6$.\n• `6 = (110)_2`: cộng `bit[6]` (đoạn [5..6] = 2), nhảy $6 - 2 = 4$.\n• `4 = (100)_2`: cộng `bit[4]` (đoạn [1..4] = 14), nhảy $4 - 4 = 0$ -> Dừng.\n• Kết quả: $5 + 2 + 14 = 21$.",
        finalResult: "prefixSum(7) = 21 chỉ sau 3 bước nhảy.",
      },
    },
    simulation: {
      visualizerType: "trace_table",
      title: "Mô phỏng truy vấn prefixSum(7) và cập nhật add(5, +3) trên Fenwick Tree (N = 8)",
      sampleInput: "N = 8, Query prefixSum(7) & Update add(5, +3)",
      steps: [
        { stepIndex: 0, title: "prefixSum(7): Đứng tại i = 7 (111_2)", explanation: "lowbit(7)=1 -> lấy bit[7] (đoạn [7..7]), nhảy sang i = 7 - 1 = 6.", variables: { op: "QUERY", i: 7, binary: "111", lowbit: 1, segment: "[7..7]" } },
        { stepIndex: 1, title: "prefixSum(7): Nhảy tới i = 6 (110_2)", explanation: "lowbit(6)=2 -> lấy bit[6] (đoạn [5..6]), nhảy sang i = 6 - 2 = 4.", variables: { op: "QUERY", i: 6, binary: "110", lowbit: 2, segment: "[5..6]" } },
        { stepIndex: 2, title: "prefixSum(7): Nhảy tới i = 4 (100_2) -> i = 0", explanation: "lowbit(4)=4 -> lấy bit[4] (đoạn [1..4]), i = 0 kết thúc!", variables: { op: "QUERY", i: 4, binary: "100", lowbit: 4, segment: "[1..4]" } },
        { stepIndex: 3, title: "add(5, +3): Cập nhật chuỗi cha chứa 5", explanation: "5 (101) -> +1 thành 6 (110) -> +2 thành 8 (1000) -> dừng vì 8+8 > 8.", variables: { op: "UPDATE", path: "5 -> 6 -> 8", delta: "+3", nodesTouched: 3 } },
      ],
    },
    codeVariants: [
      {
        id: "bit-dynamic-range-sum",
        label: "Fenwick Tree chuẩn C++17 (CSES 1648 Dynamic Range Sum Queries)",
        description: "Hỗ trợ gán giá trị mới A[k] = u và tính tổng đoạn [a, b] trong O(log N).",
        cpp17Code: `#include <iostream>
#include <vector>
using namespace std;

struct Fenwick {
    int n;
    vector<long long> bit;

    explicit Fenwick(int n) : n(n), bit(n + 1, 0) {}

    void add(int idx, long long delta) {
        for (; idx <= n; idx += idx & -idx) {
            bit[idx] += delta;
        }
    }

    long long prefixSum(int idx) const {
        long long res = 0;
        for (; idx > 0; idx -= idx & -idx) {
            res += bit[idx];
        }
        return res;
    }

    long long rangeSum(int l, int r) const {
        return prefixSum(r) - prefixSum(l - 1);
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, q;
    if (!(cin >> n >> q)) return 0;

    vector<long long> a(n + 1);
    Fenwick fw(n);
    for (int i = 1; i <= n; ++i) {
        cin >> a[i];
        fw.add(i, a[i]);
    }

    while (q--) {
        int type;
        cin >> type;
        if (type == 1) {
            int k;
            long long u;
            cin >> k >> u;
            fw.add(k, u - a[k]); // Chuyển gán mới thành cộng hiệu delta
            a[k] = u;
        } else {
            int l, r;
            cin >> l >> r;
            cout << fw.rangeSum(l, r) << '\\n';
        }
    }
    return 0;
}`,
        lineAnnotations: [
          { lines: "51-52", explanation: "Để gán A[k] = u trên BIT, phải truyền độ chênh lệch delta = u - a[k] và cập nhật lại a[k] = u." },
        ],
        keyVariables: [
          { name: "bit", role: "Mảng cây chỉ số nhị phân 1-based kích thước n + 1." },
        ],
        commonPitfalls: [
          {
            bug: "Gọi fw.add(0, delta) do nhầm mảng 0-based",
            whyWrong: "0 & (-0) == 0 dẫn đến vòng lặp vô hạn (TLE)!",
            fix: "Luôn dịch chỉ số sang 1-based (idx >= 1).",
          },
          {
            bug: "Truyền trực tiếp u thay vì u - a[k] khi đề yêu cầu gán A[k] = u",
            whyWrong: "BIT cộng dồn thêm u vào giá trị cũ thay vì thay thế.",
            fix: "Lưu kèm mảng a[] hiện tại và cộng hiệu u - a[k].",
          },
        ],
      },
      {
        id: "bit-inversions",
        label: "Ứng dụng BIT + Rời rạc hóa: Đếm số cặp nghịch thế trong O(N log N)",
        description: "Nén giá trị tới 10^9 về [1..N] rồi đếm số phần tử đứng trước lớn hơn A[i].",
        cpp17Code: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    if (!(cin >> n)) return 0;
    vector<int> a(n);
    for (int i = 0; i < n; ++i) cin >> a[i];

    vector<int> comp = a;
    sort(comp.begin(), comp.end());
    comp.erase(unique(comp.begin(), comp.end()), comp.end());

    int m = static_cast<int>(comp.size());
    vector<int> bit(m + 1, 0);
    auto add = [&](int idx, int delta) {
        for (; idx <= m; idx += idx & -idx) bit[idx] += delta;
    };
    auto query = [&](int idx) {
        int s = 0;
        for (; idx > 0; idx -= idx & -idx) s += bit[idx];
        return s;
    };

    long long inversions = 0;
    for (int i = 0; i < n; ++i) {
        int id = static_cast<int>(lower_bound(comp.begin(), comp.end(), a[i]) - comp.begin()) + 1;
        // Số phần tử đã xuất hiện có giá trị > a[i] = tổng đã chèn (i) - số <= a[i]
        inversions += i - query(id);
        add(id, 1);
    }

    cout << inversions << '\\n';
    return 0;
}`,
        lineAnnotations: [
          { lines: "15-17", explanation: "Rời rạc hóa mảng a về miền [1..m] để dùng làm chỉ số BIT." },
          { lines: "34", explanation: "Ở bước i (đã có i phần tử trước đó), query(id) đếm số phần tử <= a[i]; lấy i - query(id) ra số phần tử > a[i]." },
        ],
        keyVariables: [
          { name: "inversions", role: "Số cặp nghịch thế (có thể tới N*(N-1)/2 -> bắt buộc dùng long long!)." },
        ],
        commonPitfalls: [
          {
            bug: "Dùng int cho biến inversions",
            whyWrong: "Khi mảng giảm dần với N = 2×10^5, số nghịch thế là ~2×10^10 > 2^31.",
            fix: "Luôn dùng long long cho kết quả đếm cặp.",
          },
        ],
      },
    ],
    analysis: {
      timeComplexity: "O(log N) cho add & query; O(N log N) xây dựng (hoặc O(N) build tuyến tính)",
      timeDerivation: "Mỗi bước query tắt ít nhất 1 bit 1; mỗi bước add đẩy bit 1 lên vị trí cao hơn -> tối đa ⌊log2 N⌋ + 1 bước.",
      spaceComplexity: "O(N)",
      spaceDerivation: "Chính xác N + 1 phần tử — gọn hơn 4 lần so với Segment Tree.",
      correctnessProof: "Với mọi j và mọi x ∈ (j - lowbit(j), j], quá trình x -> x + lowbit(x) chắc chắn đi qua j (vì cộng lowbit(x) không bao giờ vượt qua bit 1 cao hơn tại vị trí lowbit(j) mà chỉ có thể chạm đúng nó).",
      applicabilityConditions: ["Phép toán kết hợp và có phần tử nghịch đảo (cộng/trừ, XOR) cho truy vấn [L, R]."],
      limitationsAndCounterexamples: ["Không hỗ trợ truy vấn Min/Max trên đoạn [L, R] tùy ý (chỉ làm được Min/Max tiền tố [1, R] khi cập nhật chỉ giảm/chỉ tăng). Với RMQ động tổng quát, dùng Segment Tree!"],
    },
    comparison: [
      {
        algorithm: "Fenwick Tree (BIT)",
        coreIdea: "Phân rã tiền tố theo bit thấp nhất lowbit",
        timeComplexity: "O(log N) (hằng số cực nhỏ)",
        spaceComplexity: "O(N)",
        pros: "Code 10 dòng, nhanh nhất, tốn ít RAM nhất",
        cons: "Khó mở rộng sang phép toán không có nghịch đảo (RMQ, Max Subarray Sum)",
        whenToUse: "Range Sum, Inversion Count, LIS, Euler Tour Sum",
      },
      {
        algorithm: "Segment Tree",
        coreIdea: "Cây nhị phân phân đoạn tổng quát",
        timeComplexity: "O(log N) (hằng số ~3x BIT)",
        spaceComplexity: "O(4N)",
        pros: "Xử lý mọi phép toán kết hợp và Lazy Propagation phức tạp",
        cons: "Code dài hơn, tốn 4N bộ nhớ",
        whenToUse: "RMQ động, Range Assign + Add, Max Subarray Sum trên đoạn",
      },
    ],
    problemSlugs: [
      "cses-dynamic-range-sum",
      "cses-range-update-queries",
      "hsg-bit-inversion-count",
      "hsg-bit-zero-index-bug",
      "hsg-bit-kth-order-walk",
      "cses-subtree-queries",
      "hsg-bit-2d-sum",
      "hsg-bit-range-add-range-sum",
      "hsg-bit-lis-count",
      "hsg-bit-offline-distinct",
    ],
  },

  // ===================== 12. SEGMENT TREE & LAZY PROPAGATION =====================
  {
    topicId: "t-3-6",
    topicSlug: "segment-tree-lazy",
    version: "1.0.0",
    tier: "advanced",
    intro: {
      problemSolved:
        "Khi bài toán yêu cầu vừa **cập nhật cả một đoạn dài $[L, R]$** (ví dụ: cộng thêm $X$ vào mọi phần tử trong $[L, R]$, hoặc gán toàn đoạn bằng $X$), vừa **truy vấn trên đoạn $[U, V]$** (tổng, min, max) xen kẽ nhau với $N, Q \\le 2 \\times 10^5$, việc cập nhật từng lá tốn $O(N \\log N)$ mỗi lệnh là quá chậm. **Lazy Propagation (Cập nhật lười)** giải quyết cả hai trong $O(\\log N)$!",
      whyLearn:
        "Segment Tree + Lazy Propagation là cấu trúc dữ liệu 'vạn năng' số 1 trong kỳ thi HSGQG: làm nền trực tiếp cho Heavy-Light Decomposition (Phase 6), tối ưu Quy hoạch động (Phase 5) và Sweep Line tính diện tích hình chữ nhật.",
      whenToUse: [
        "Cập nhật đoạn (Range Add / Range Set) kết hợp Truy vấn đoạn (Range Sum / Min / Max).",
        "Cần ghép thông tin phức tạp giữa hai nửa (ví dụ: tổng đoạn con liên tiếp lớn nhất trong $[L, R]$).",
        "Tìm vị trí đầu tiên trên cây thỏa điều kiện (Walk on Segment Tree) trong $O(\\log N)$.",
      ],
      problemPatterns: [
        "Range Add + Range Sum / Range Min.",
        "Range Assign + Range Add + Range Sum (CSES 1735 Range Updates and Sums).",
        "Walk on Segment Tree (Tìm phần tử đầu tiên $\\ge X$ trong đoạn $[L, R]$).",
      ],
    },
    theory: {
      glossary: [
        {
          term: "Nút cây phân đoạn (Segment Node)",
          definition: "Mỗi nút `id` quản lý một đoạn $[l, r]$. Nếu $l < r$, nó chia thành con trái `2*id` quản lý $[l, mid]$ và con phải `2*id+1` quản lý $[mid+1, r]$.",
        },
        {
          term: "Nhãn lười (Lazy Tag)",
          definition: "Thông tin cập nhật đã áp dụng xong cho giá trị tổng hợp của nút `id`, nhưng CHƯA truyền xuống các nút con bên dưới nó.",
        },
        {
          term: "Push Down (Đẩy lười)",
          definition: "Thao tác chuyển nhãn lười từ nút cha `id` xuống 2 con `2*id` và `2*id+1` ngay trước khi ta đi sâu xuống con, rồi xóa sạch nhãn lười ở cha.",
        },
      ],
      intuitionFirst:
        "Hãy tưởng tượng bạn là hiệu trưởng muốn thưởng cho toàn bộ khối 11 mỗi học sinh 10 điểm. Thay vì gõ cửa từng em trong 500 học sinh, bạn chỉ ghi lên bảng thông báo của **Khối 11**: '+10 điểm' (gắn Lazy Tag) và cập nhật tổng điểm của Khối 11 tăng thêm `500 × 10`. Chỉ khi nào có ai hỏi cụ thể điểm của lớp 11A1, trưởng khối mới đọc thông báo '+10' đó chuyển xuống cho 11A1 và 11A2 rồi xóa thông báo ở cấp khối! Nhờ vậy mọi cập nhật chỉ chạm tối đa $O(\\log N)$ nút trên cây.",
      stepByStepIdea: [
        {
          heading: "1. Bất biến quan trọng nhất của Lazy Propagation",
          tier: "foundation",
          content:
            "Tại mọi thời điểm: `tree[id]` PHẢI LUÔN lưu giá trị ĐÚNG của đoạn `[l, r]` (đã tính cả `lazy[id]`), còn `lazy[id]` là phần nợ chưa báo cho 2 con.\nKhi một hàm `apply(id, l, r, val)` cập nhật trực tiếp lên nút `id`: nó vừa cập nhật `tree[id] += val * (r - l + 1)` vừa cộng dồn `lazy[id] += val`. Nhờ vậy ta chỉ cần gọi `push(id, l, r)` trước khi rẽ nhánh xuống con trái/con phải!",
        },
        {
          heading: "2. Kết hợp hai phép cập nhật: Range Assign + Range Add (CSES 1735)",
          tier: "olympiad",
          content:
            "Đặt hai nhãn `lazySet` (kèm cờ `hasSet`) và `lazyAdd`. Quy tắc thứ tự áp dụng lên một nút:\n• Khi nhận lệnh **SET = v**: ghi đè toàn bộ quá khứ -> `hasSet = true; lazySet = v; lazyAdd = 0;` và `tree[id] = v * len`.\n• Khi nhận lệnh **ADD = v**: nếu đang có `hasSet`, có thể cộng trực tiếp vào `lazySet += v` (hoặc giữ riêng `lazyAdd += v`, khi `push` thì đẩy `SET` trước rồi đẩy `ADD` sau!). Nguyên tắc: luôn viết 1 hàm `applySet` và `applyAdd` duy nhất để không bao giờ nhầm thứ tự.",
        },
      ],
      concreteWorkedExample: {
        inputDescription: "Mảng A = [2, 3, 1, 1, 5, 3] (1-based). Cộng +2 vào đoạn [2, 5], sau đó hỏi tổng [3, 6].",
        walkthrough:
          "• Cập nhật +2 trên [2, 5]: gốc [1..6] tách xuống [1..3] (cập nhật nút [2..2] và [3..3]) và [4..6] (cập nhật nút [4..5] — gắn `lazy = +2`, `tree += 2*2 = +4`, KHÔNG đi sâu xuống lá 4 và 5!).\n• Truy vấn [3, 6]: khi đi qua nút [4..5] khớp trọn trong [3, 6], trả thẳng `tree[4..5]` mà vẫn chưa cần push! Kết quả: `(1+2) + (1+2) + (5+2) + 3 = 16`.",
        finalResult: "Tổng đoạn [3, 6] sau cập nhật = 16.",
      },
    },
    simulation: {
      visualizerType: "segment_tree",
      title: "Mô phỏng Segment Tree + Lazy Propagation trên mảng [2, 3, 1, 5]",
      sampleInput: "A = [2, 3, 1, 5], Update Add([1..2], +4), Query Sum([2..3])",
      steps: [
        {
          stepIndex: 0,
          title: "Khởi tạo cây Segment Tree",
          explanation: "Nút gốc [1..4]=11; con trái [1..2]=5; con phải [3..4]=6; lá = [2, 3, 1, 5].",
          variables: { "node[1..4]": "sum=11, lazy=0", "node[1..2]": "sum=5, lazy=0", "node[3..4]": "sum=6, lazy=0" },
          arrayState: [
            { index: 1, value: 2, highlight: "default" },
            { index: 2, value: 3, highlight: "default" },
            { index: 3, value: 1, highlight: "default" },
            { index: 4, value: 5, highlight: "default" },
          ],
        },
        {
          stepIndex: 1,
          title: "Update Add([1..2], +4) -> Dừng ngay tại nút [1..2]!",
          explanation: "Đoạn [1..2] nằm trọn trong truy vấn: cập nhật sum[1..2] += 4*2 = 13, gắn lazy[1..2] = +4, KHÔNG xuống lá 1, 2! Kéo lên sum[1..4] = 19.",
          variables: { "node[1..4]": "sum=19, lazy=0", "node[1..2]": "sum=13, lazy=+4", "leaves[1,2]": "chưa đổi (2, 3)" },
          arrayState: [
            { index: 1, value: "2 (+4 lazy)", highlight: "window" },
            { index: 2, value: "3 (+4 lazy)", highlight: "window" },
            { index: 3, value: 1, highlight: "default" },
            { index: 4, value: 5, highlight: "default" },
          ],
        },
        {
          stepIndex: 2,
          title: "Query Sum([2..3]) -> Push Down từ [1..2] xuống lá!",
          explanation: "Vì cần truy vấn đúng lá 2, nút [1..2] đẩy lazy=+4 xuống lá 1 (2→6) và lá 2 (3→7), xóa lazy[1..2]=0.",
          variables: { "pushDown": "[1..2] -> lá 1 (=6) & lá 2 (=7)", "lazy[1..2]": 0, "Sum[2..3]": "7 + 1 = 8" },
          arrayState: [
            { index: 1, value: 6, highlight: "sorted" },
            { index: 2, value: 7, highlight: "found" },
            { index: 3, value: 1, highlight: "found" },
            { index: 4, value: 5, highlight: "default" },
          ],
        },
      ],
    },
    codeVariants: [
      {
        id: "segtree-lazy-add-set",
        label: "Segment Tree Lazy: Range Add + Range Assign + Range Sum (CSES 1735)",
        description: "Template đầy đủ, an toàn tuyệt đối cho cả cộng đoạn lẫn gán đoạn.",
        cpp17Code: `#include <iostream>
#include <vector>
using namespace std;

struct LazySegTree {
    int n;
    vector<long long> tree, lazyAdd, lazySet;
    vector<bool> hasSet;

    explicit LazySegTree(const vector<long long>& a) : n(static_cast<int>(a.size()) - 1) {
        tree.assign(4 * n + 5, 0);
        lazyAdd.assign(4 * n + 5, 0);
        lazySet.assign(4 * n + 5, 0);
        hasSet.assign(4 * n + 5, false);
        build(1, 1, n, a);
    }

    void build(int id, int l, int r, const vector<long long>& a) {
        if (l == r) {
            tree[id] = a[l];
            return;
        }
        int mid = (l + r) / 2;
        build(id * 2, l, mid, a);
        build(id * 2 + 1, mid + 1, r, a);
        tree[id] = tree[id * 2] + tree[id * 2 + 1];
    }

    void applySet(int id, int l, int r, long long val) {
        tree[id] = val * (r - l + 1);
        hasSet[id] = true;
        lazySet[id] = val;
        lazyAdd[id] = 0; // Gán đoạn xóa sạch mọi lệnh cộng trước đó
    }

    void applyAdd(int id, int l, int r, long long val) {
        tree[id] += val * (r - l + 1);
        if (hasSet[id]) lazySet[id] += val;
        else lazyAdd[id] += val;
    }

    void push(int id, int l, int r) {
        int mid = (l + r) / 2;
        if (hasSet[id]) {
            applySet(id * 2, l, mid, lazySet[id]);
            applySet(id * 2 + 1, mid + 1, r, lazySet[id]);
            hasSet[id] = false;
        }
        if (lazyAdd[id] != 0) {
            applyAdd(id * 2, l, mid, lazyAdd[id]);
            applyAdd(id * 2 + 1, mid + 1, r, lazyAdd[id]);
            lazyAdd[id] = 0;
        }
    }

    void updateAdd(int id, int l, int r, int ql, int qr, long long val) {
        if (qr < l || r < ql) return;
        if (ql <= l && r <= qr) {
            applyAdd(id, l, r, val);
            return;
        }
        push(id, l, r);
        int mid = (l + r) / 2;
        updateAdd(id * 2, l, mid, ql, qr, val);
        updateAdd(id * 2 + 1, mid + 1, r, ql, qr, val);
        tree[id] = tree[id * 2] + tree[id * 2 + 1];
    }

    void updateSet(int id, int l, int r, int ql, int qr, long long val) {
        if (qr < l || r < ql) return;
        if (ql <= l && r <= qr) {
            applySet(id, l, r, val);
            return;
        }
        push(id, l, r);
        int mid = (l + r) / 2;
        updateSet(id * 2, l, mid, ql, qr, val);
        updateSet(id * 2 + 1, mid + 1, r, ql, qr, val);
        tree[id] = tree[id * 2] + tree[id * 2 + 1];
    }

    long long query(int id, int l, int r, int ql, int qr) {
        if (qr < l || r < ql) return 0;
        if (ql <= l && r <= qr) return tree[id];
        push(id, l, r);
        int mid = (l + r) / 2;
        return query(id * 2, l, mid, ql, qr) + query(id * 2 + 1, mid + 1, r, ql, qr);
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, q;
    if (!(cin >> n >> q)) return 0;
    vector<long long> a(n + 1);
    for (int i = 1; i <= n; ++i) cin >> a[i];

    LazySegTree st(a);
    while (q--) {
        int type, l, r;
        cin >> type >> l >> r;
        if (type == 1) {
            long long x; cin >> x;
            st.updateAdd(1, 1, n, l, r, x);
        } else if (type == 2) {
            long long x; cin >> x;
            st.updateSet(1, 1, n, l, r, x);
        } else {
            cout << st.query(1, 1, n, l, r) << '\\n';
        }
    }
    return 0;
}`,
        lineAnnotations: [
          { lines: "29-40", explanation: "Tách riêng applySet và applyAdd giúp không bao giờ nhầm lẫn tương tác giữa gán đoạn và cộng đoạn." },
          { lines: "66, 78", explanation: "Sau khi cập nhật 2 con, luôn kéo lại tree[id] = tree[2*id] + tree[2*id+1]." },
        ],
        keyVariables: [
          { name: "tree[id]", role: "Tổng hiện tại chính xác của đoạn [l, r]." },
          { name: "hasSet[id], lazySet[id], lazyAdd[id]", role: "Trạng thái nhãn lười chưa đẩy xuống con." },
        ],
        commonPitfalls: [
          {
            bug: "Quên gọi push(id, l, r) bên trong hàm query()",
            whyWrong: "Khi truy vấn đi sâu vào con của nút đang giữ nhãn lười, giá trị con chưa được cập nhật -> trả về sai!",
            fix: "Luôn gọi push(id, l, r) ở cả update lẫn query trước khi rẽ nhánh xuống con.",
          },
          {
            bug: "Khai báo mảng tree kích thước 2*n thay vì 4*n",
            whyWrong: "Cây đệ quy có chỉ số nút lá tối đa có thể đạt ~4*n khi n không phải lũy thừa của 2 -> Out-of-bounds crash!",
            fix: "Luôn cấp phát 4 * n + 5 cho Segment Tree đệ quy.",
          },
        ],
      },
      {
        id: "segtree-iterative-rmq",
        label: "Segment Tree lặp cực nhẹ (Point Update + Range Min — CSES 1647/1649)",
        description: "Không đệ quy, bộ nhớ chỉ 2*N, hằng số nhanh gần ngang BIT.",
        cpp17Code: `#include <algorithm>
#include <iostream>
#include <limits>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, q;
    if (!(cin >> n >> q)) return 0;

    constexpr long long INF = numeric_limits<long long>::max() / 4;
    vector<long long> seg(2 * n, INF);
    for (int i = 0; i < n; ++i) cin >> seg[n + i];
    for (int i = n - 1; i >= 1; --i) seg[i] = min(seg[i << 1], seg[i << 1 | 1]);

    auto update = [&](int pos, long long val) {
        for (seg[pos += n] = val; pos > 1; pos >>= 1) {
            seg[pos >> 1] = min(seg[pos], seg[pos ^ 1]);
        }
    };

    auto queryMin = [&](int l, int r) { // [l, r) 0-based
        long long res = INF;
        for (l += n, r += n; l < r; l >>= 1, r >>= 1) {
            if (l & 1) res = min(res, seg[l++]);
            if (r & 1) res = min(res, seg[--r]);
        }
        return res;
    };

    while (q--) {
        int type, a, b;
        cin >> type >> a >> b;
        if (type == 1) update(a - 1, b);
        else cout << queryMin(a - 1, b) << '\\n';
    }
    return 0;
}`,
        lineAnnotations: [
          { lines: "15-17", explanation: "Segment Tree Bottom-Up: lá nằm ở [n..2n-1], nút cha của i là i>>1." },
        ],
        keyVariables: [
          { name: "seg", role: "Mảng cây kích thước 2*n." },
        ],
        commonPitfalls: [
          {
            bug: "Dùng nửa khoảng [l, r) nhưng quên truyền b thay vì b-1 ở biên phải",
            whyWrong: "Truy vấn 1-based [a, b] tương đương 0-based nửa khoảng [a - 1, b).",
            fix: "Ghi rõ chú thích [l, r) ngay đầu hàm query.",
          },
        ],
      },
    ],
    analysis: {
      timeComplexity: "Build O(N); Update & Query O(log N)",
      timeDerivation: "Mỗi tầng cây phân đoạn chỉ có tối đa 2 nút bị cắt dở dang (nút biên trái và biên phải của [ql, qr]), nên tổng số nút đi qua tối đa là 4 · log2(N) = O(log N).",
      spaceComplexity: "O(4N) cho đệ quy; O(2N) cho lặp",
      spaceDerivation: "Chiều cao cây ⌈log2 N⌉ + 1 dẫn tới chỉ số nút lớn nhất < 4N.",
      correctnessProof: "Mỗi đoạn [ql, qr] phân hoạch thành hợp rời các nút chuẩn trên cây. Nhờ bất biến tree[id] luôn phản ánh đầy đủ cả lazy[id] và push() được gọi trước mọi lần đi xuống, kết quả ghép từ các nút chuẩn luôn bằng giá trị thật trên mảng.",
      applicabilityConditions: ["Phép toán truy vấn có tính kết hợp (associative) và phép cập nhật đoạn phân phối hợp lệ lên giá trị tổng hợp nút."],
      limitationsAndCounterexamples: ["Cập nhật 'gán A[i] = A[i] % X' hoặc 'căn bậc 2 từng phần tử' không đẩy lười tuyến tính đơn giản được -> phải dùng Segment Tree Beats hoặc dừng khi max(node) <= 1."],
    },
    comparison: [
      {
        algorithm: "Segment Tree + Lazy",
        coreIdea: "Chia đoạn nhị phân + trì hoãn đẩy cập nhật",
        timeComplexity: "O(log N) cho cả Range Update & Range Query",
        spaceComplexity: "O(4N)",
        pros: "Đa năng nhất, giải quyết gần như mọi bài truy vấn đoạn",
        cons: "Code dài (~70 dòng), dễ lỗi ở hàm push nếu không theo chuẩn",
        whenToUse: "Range Set/Add + Range Min/Max/Sum, HLD, Walk on Tree",
      },
      {
        algorithm: "Sparse Table",
        coreIdea: "Tiền xử lý lũy thừa 2^k",
        timeComplexity: "Build O(N log N), Query O(1)",
        spaceComplexity: "O(N log N)",
        pros: "Query O(1) cực nhanh cho Min/Max/GCD",
        cons: "Không hỗ trợ cập nhật",
        whenToUse: "RMQ hoàn toàn tĩnh với Q rất lớn (> 10^6)",
      },
    ],
    problemSlugs: [
      "cses-range-updates-sums",
      "cses-static-range-min",
      "cf-xenia-bit-operations",
      "hsg-segtree-max-subarray",
      "hsg-segtree-lazy-bug-hunt",
      "hsg-segtree-walk-first-ge",
      "hsg-segtree-range-min-add",
      "hsg-segtree-brackets-query",
      "hsg-segtree-sweep-area",
      "cses-range-update-queries",
    ],
  },
];
