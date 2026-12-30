import type { LessonDocument } from "@/types/curriculum";

export const PHASE_0_1_LESSONS: LessonDocument[] = [
  // ===================== 1. BIG O =====================
  {
    topicId: "t-0-5",
    topicSlug: "cpp-big-o",
    version: "1.0.0",
    tier: "foundation",
    intro: {
      problemSolved:
        "Trước khi viết bất kỳ dòng code nào trong phòng thi HSG, bạn cần biết thuật toán của mình chạy trong 0.05 giây hay 50 năm, tốn 4 MB hay 2 GB RAM. Độ phức tạp thuật toán (Big O) là thước đo toán học giúp dự đoán chính xác tốc độ và bộ nhớ chương trình theo kích thước dữ liệu đầu vào $N$.",
      whyLearn:
        "Cùng một bài toán, lời giải $O(N^2)$ chỉ chạy được với $N \\le 10^4$, trong khi lời giải $O(N \\log N)$ xử lý mượt $N = 2 \\times 10^5$ và $O(N)$ chạy được tới $N = 10^7$. Hiểu Big O giúp bạn đọc giới hạn $N$ trong đề bài để khoanh vùng ngay thuật toán cần thiết, tránh mất 45 phút code một thuật toán chắc chắn bị Time Limit Exceeded (TLE).",
      whenToUse: [
        "Ngay sau khi đọc xong phần giới hạn (Constraints) của mọi bài toán Tin học.",
        "Khi so sánh 2 hướng tiếp cận thuật toán khác nhau trước khi bắt tay cài đặt.",
        "Khi tính dung lượng mảng cần khai báo để không vượt quá Memory Limit (thường 256 MB hoặc 512 MB).",
      ],
      problemPatterns: [
        "Dự đoán thuật toán từ giới hạn $N$ ($N \\le 20 \\Rightarrow O(2^N)$, $N \\le 500 \\Rightarrow O(N^3)$, $N \\le 5000 \\Rightarrow O(N^2)$, $N \\le 2 \\cdot 10^5 \\Rightarrow O(N \\log N)$, $N \\le 10^{18} \\Rightarrow O(\\log N)$).",
        "Tối ưu vòng lặp lồng nhau từ $O(N^2)$ xuống $O(N)$ hoặc $O(N \\log N)$.",
        "Kiểm soát độ phức tạp bộ nhớ (Space Complexity) tránh tràn RAM / Stack Overflow.",
      ],
    },
    theory: {
      glossary: [
        {
          term: "Phép toán sơ cấp (Elementary Operation)",
          definition:
            "Một thao tác cơ bản mà CPU thực hiện trong thời gian hằng số không phụ thuộc vào $N$, chẳng hạn phép cộng, so sánh hai số, gán biến hoặc truy cập phần tử mảng a[i].",
          example: "a[i] + b[i], if (x < y), cnt++",
        },
        {
          term: "Ký hiệu $O(f(N))$ (Big O)",
          definition:
            "Chặn trên tiệm cận của tốc độ tăng số phép toán khi $N$ lớn dần. Ta viết $T(N) = O(f(N))$ nếu tồn tại hằng số $c > 0$ và $N_0$ sao cho $T(N) \\le c \\cdot f(N)$ với mọi $N \\ge N_0$.",
          example: "3N^2 + 10N + 50 = O(N^2)",
        },
        {
          term: "Amortized Complexity (Độ phức tạp trừ dần / khấu hao)",
          definition:
            "Chi phí trung bình của một thao tác xét trên toàn bộ chuỗi thao tác, ngay cả khi có vài thao tác đơn lẻ tốn nhiều thời gian hơn.",
          example: "vector::push_back có lúc phải cấp phát lại mảng tốn O(N), nhưng tổng M lần push_back chỉ tốn O(M) nên chi phí khấu hao là O(1).",
        },
        {
          term: "TLE (Time Limit Exceeded) & MLE (Memory Limit Exceeded)",
          definition:
            "TLE xảy ra khi chương trình chạy vượt thời gian cho phép (thường 1–2 giây). MLE xảy ra khi tổng RAM sử dụng vượt giới hạn (thường 256 MB).",
        },
      ],
      intuitionFirst:
        "Hãy tưởng tượng bạn cần tìm tên một học sinh trong danh bạ $N = 1\\,000\\,000$ dòng. Nếu đọc lần lượt từng dòng từ đầu đến cuối, trường hợp xấu nhất bạn phải đọc $1\\,000\\,000$ dòng ($O(N)$). Nếu danh bạ đã sắp xếp theo bảng chữ cái và bạn luôn mở chính giữa để loại bỏ một nửa, bạn chỉ cần tối đa $\\lceil \\log_2(1\\,000\\,000) \\rceil = 20$ lần mở sách ($O(\\log N)$). Big O không đo chính xác từng mili-giây trên máy cụ thể, mà đo xem khi $N$ tăng gấp 10 lần thì khối lượng công việc tăng gấp 10 lần, 100 lần hay chỉ thêm vài bước.",
      stepByStepIdea: [
        {
          heading: "1. Quy tắc tính Big O từ cấu trúc vòng lặp",
          tier: "foundation",
          content:
            "• Hai đoạn lệnh nối tiếp có độ phức tạp $O(A)$ và $O(B)$ thì tổng là $O(A + B) = O(\\max(A, B))$.\n• Vòng lặp chạy $A$ lần, bên trong chứa đoạn lệnh $O(B)$ thì tổng là $O(A \\cdot B)$.\n• Luôn bỏ hệ số hằng và số hạng bậc thấp hơn: $5N^2 + 100N + 999 \\to O(N^2)$.\n• Chú ý vòng lặp biến đổi theo lũy thừa (`for (int i = 1; i <= n; i *= 2)`) chỉ chạy $\\lfloor \\log_2 N \\rfloor + 1 = O(\\log N)$ lần.",
        },
        {
          heading: "2. Quy tắc vàng 10^8 phép toán/giây trong C++17",
          tier: "foundation",
          content:
            "Trên các hệ thống chấm bài HSGQG / Codeforces / CSES hiện đại, C++17 biên dịch với `-O2` thực hiện an toàn khoảng **$10^7$ đến $10^8$ phép toán sơ cấp mỗi giây** (tùy hệ số hằng: phép cộng/bit nhanh hơn phép chia `%` và cấp phát bộ nhớ động).\n• $N \\le 10$: $O(N!)$\n• $N \\le 20$: $O(2^N \\cdot N)$\n• $N \\le 500$: $O(N^3)$\n• $N \\le 5\\,000$: $O(N^2)$\n• $N \\le 2 \\cdot 10^5$: $O(N \\log N)$ hoặc $O(N \\sqrt{N})$ với hằng số nhỏ\n• $N \\le 10^7$: $O(N)$\n• $N \\le 10^{18}$: $O(\\log N)$ hoặc $O(1)$.",
        },
        {
          heading: "3. Ước lượng Bộ nhớ (Space Complexity) & Bẫy ẩn",
          tier: "advanced",
          content:
            "1 byte = 8 bit; $1\\text{ MB} \\approx 10^6\\text{ byte}$.\n• `bool` / `char`: 1 byte ($10^6$ phần tử $\\approx 1\\text{ MB}$).\n• `int`: 4 byte ($10^6$ phần tử $\\approx 4\\text{ MB}$).\n• `long long` / `double`: 8 byte ($10^6$ phần tử $\\approx 8\\text{ MB}$).\n**Cảnh báo Olympic**: Một mảng 2 chiều `long long dp[5005][5005]` tốn $25 \\cdot 10^6 \\times 8 \\approx 200\\text{ MB}$ — rất sát ngưỡng 256 MB! Nếu khai báo `dp[10005][10005]` sẽ lập tức bị MLE (~800 MB).",
        },
        {
          heading: "4. Định lý Harmonic Sum — Bẫy nhìn như O(N^2) nhưng thực chất O(N log N)",
          tier: "olympiad",
          content:
            "Xét vòng lặp lồng nhau:\n`for (int i = 1; i <= n; ++i) for (int j = i; j <= n; j += i) ...`\nSố lần chạy chính xác là $\\sum_{i=1}^{N} \\lfloor N/i \\rfloor \\approx N (1 + \\frac{1}{2} + \\frac{1}{3} + \\dots + \\frac{1}{N}) = N \\cdot H_N \\approx N \\ln N = O(N \\log N)$. Đây là lý do vòng lặp duyệt bội chạy mượt với $N = 10^6$!",
        },
      ],
      concreteWorkedExample: {
        inputDescription:
          "Cho mảng $A$ gồm $N = 2 \\times 10^5$ số nguyên. Đếm số cặp $(i, j)$ với $1 \\le i < j \\le N$ sao cho $A[i] + A[j]$ là số chẵn.",
        walkthrough:
          "• **Cách 1 (Ngây thơ)**: Duyệt 2 vòng `for` kiểm tra mọi cặp $(i, j)$. Số phép toán là $\\frac{N(N-1)}{2} \\approx 2 \\times 10^{10}$ phép toán $\\Rightarrow$ mất ~200 giây $\\Rightarrow$ **chắc chắn TLE**.\n• **Cách 2 (Phân tích bản chất toán học)**: Tổng hai số chẵn khi và chỉ khi cả hai cùng chẵn hoặc cả hai cùng lẻ. Đếm số phần tử chẵn $E$ và lẻ $O$ trong 1 vòng lặp duy nhất.\n• Đáp án chính xác bằng $\\frac{E(E-1)}{2} + \\frac{O(O-1)}{2}$. Chỉ cần $N = 2 \\times 10^5$ phép toán ($O(N)$), chạy trong **0.01 giây**!",
        finalResult: "Giảm từ O(N^2) (~200 giây) xuống O(N) (~0.01 giây) và bộ nhớ O(1).",
      },
    },
    simulation: {
      visualizerType: "trace_table",
      title: "So sánh số phép toán thực tế giữa O(N^2) và O(N) khi N tăng",
      sampleInput: "N ∈ {10, 100, 1000, 10000, 200000}",
      steps: [
        {
          stepIndex: 0,
          title: "N = 10 — Cả hai đều tức thì",
          explanation: "Với N rất nhỏ, sự khác biệt giữa O(N^2) và O(N) hầu như không nhận thấy.",
          variables: { N: 10, "O(N) ops": 10, "O(N log N) ops": 33, "O(N^2) ops": 100, Verdict: "AC cả hai" },
        },
        {
          stepIndex: 1,
          title: "N = 1,000 — Ngưỡng an toàn của O(N^2)",
          explanation: "N^2 = 10^6 phép toán, chạy hết khoảng 0.005 giây trên C++17.",
          variables: { N: 1000, "O(N) ops": 1000, "O(N log N) ops": 10000, "O(N^2) ops": "1,000,000", Verdict: "AC cả hai" },
        },
        {
          stepIndex: 2,
          title: "N = 10,000 — Vùng ranh giới O(N^2)",
          explanation: "N^2 = 10^8 phép toán — rất sát ngưỡng 1 giây, phụ thuộc hệ số hằng.",
          variables: { N: 10000, "O(N) ops": 10000, "O(N log N) ops": "133,000", "O(N^2) ops": "100,000,000", Verdict: "O(N^2) sát TLE" },
        },
        {
          stepIndex: 3,
          title: "N = 200,000 — Chuẩn bài HSG Tỉnh/Quốc gia",
          explanation: "N^2 = 4×10^10 phép toán (chắc chắn TLE ~400 giây), trong khi O(N log N) chỉ ~3.5×10^6 phép toán (<0.05 giây).",
          variables: { N: 200000, "O(N) ops": "200,000", "O(N log N) ops": "3,520,000", "O(N^2) ops": "40,000,000,000", Verdict: "O(N^2) TLE nặng" },
        },
      ],
    },
    codeVariants: [
      {
        id: "big-o-even-pairs",
        label: "Phiên bản chuẩn O(N) Time, O(1) Space — Đếm cặp tổng chẵn",
        description: "Đọc trực tiếp từng phần tử, không cần lưu mảng, dùng long long chống tràn số.",
        cpp17Code: `#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    if (!(cin >> n)) return 0;

    long long evenCnt = 0, oddCnt = 0;
    for (int i = 0; i < n; ++i) {
        long long x;
        cin >> x;
        if (x % 2 == 0) ++evenCnt;
        else ++oddCnt;
    }

    long long ans = evenCnt * (evenCnt - 1) / 2 + oddCnt * (oddCnt - 1) / 2;
    cout << ans << '\\n';
    return 0;
}`,
        lineAnnotations: [
          { lines: "5-6", explanation: "Tắt đồng bộ giữa cin/cout và stdio để đạt tốc độ đọc ~10^6 số trong <0.1s." },
          { lines: "11", explanation: "Dùng long long cho biến đếm để tích evenCnt * (evenCnt - 1) không tràn int khi N = 2×10^5 (tích lên tới 4×10^10)." },
          { lines: "15", explanation: "Trong C++, với số âm lẻ (như -3), (-3) % 2 == -1 != 0, nên viết x % 2 == 0 là an toàn cho cả số âm!" },
        ],
        keyVariables: [
          { name: "evenCnt / oddCnt", role: "Số lượng phần tử chẵn và lẻ trong dãy." },
          { name: "ans", role: "Tổng số cặp (i, j) có tổng chẵn, lưu bằng long long." },
        ],
        commonPitfalls: [
          {
            bug: "Viết if (x % 2 == 1) để kiểm tra số lẻ",
            whyWrong: "Trong C++, phép chia dư số âm giữ dấu tử số: (-5) % 2 == -1, nên điều kiện == 1 sẽ bị sai với số lẻ âm!",
            fix: "Luôn viết if (x % 2 != 0) hoặc kiểm tra bit cuối (x & 1).",
          },
          {
            bug: "Khai báo int evenCnt rồi tính long long ans = evenCnt * (evenCnt - 1) / 2;",
            whyWrong: "Phép nhân giữa hai biến int được tính theo kiểu int TRƯỚC khi ép sang long long -> tràn số (integer overflow).",
            fix: "Khai báo trực tiếp evenCnt là long long hoặc ép kiểu 1LL * evenCnt * (evenCnt - 1) / 2.",
          },
        ],
      },
      {
        id: "big-o-harmonic",
        label: "Minh họa Harmonic Sum O(N log N) — Đếm số ước của mọi số từ 1 đến N",
        description: "Thay vì kiểm tra √i cho mỗi số tốn O(N√N), duyệt bội chạy trong O(N log N).",
        cpp17Code: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    if (!(cin >> n)) return 0;

    vector<int> divCount(n + 1, 0);
    for (int i = 1; i <= n; ++i) {
        for (int j = i; j <= n; j += i) {
            ++divCount[j];
        }
    }

    long long totalDivisors = 0;
    for (int i = 1; i <= n; ++i) totalDivisors += divCount[i];
    cout << totalDivisors << '\\n';
    return 0;
}`,
        lineAnnotations: [
          { lines: "13-17", explanation: "Mỗi số i cộng 1 vào tất cả bội số của nó (i, 2i, 3i, ...). Tổng số bước là N/1 + N/2 + ... + N/N = O(N log N)." },
        ],
        keyVariables: [
          { name: "divCount[j]", role: "Lưu số lượng ước nguyên dương của j." },
        ],
        commonPitfalls: [
          {
            bug: "Nhầm vòng lặp 2 tầng luôn là O(N^2)",
            whyWrong: "Bước nhảy j += i tăng theo i nên số vòng lặp trong giảm nhanh theo 1/i.",
            fix: "Luôn tính tổng số lần thực hiện phần thân trong cùng thay vì chỉ đếm số chữ for.",
          },
        ],
      },
    ],
    analysis: {
      timeComplexity: "O(N) cho đếm cặp chẵn; O(N log N) cho Harmonic Sum",
      timeDerivation: "Mỗi phần tử đọc đúng 1 lần trong O(1). Với Harmonic Sum: ∑_{i=1}^N ⌊N/i⌋ ≤ N(1 + ln N) = O(N log N).",
      spaceComplexity: "O(1) cho đếm cặp; O(N) cho mảng divCount",
      spaceDerivation: "Không lưu mảng đầu vào khi chỉ cần thống kê chẵn/lẻ.",
      correctnessProof: "Với mọi cặp số nguyên (a, b), a + b chẵn ⇔ a ≡ b (mod 2). Do đó tập cặp tổng chẵn là hợp rời của tập cặp (chẵn, chẵn) có C(E, 2) phần tử và tập cặp (lẻ, lẻ) có C(O, 2) phần tử.",
      applicabilityConditions: ["Áp dụng phân tích Big O cho mọi thuật toán trước khi lập trình."],
      limitationsAndCounterexamples: [
        "Big O bỏ qua hằng số (constant factor): một thuật toán O(N log N) với hằng số 50 (như nhiều cấp phát map/set lồng nhau) đôi khi có thể chậm hơn O(N√N) với phép toán bit cực nhẹ khi N = 10^5.",
        "Luôn kiểm tra worst-case (trường hợp xấu nhất), không chỉ average-case (ví dụ unordered_map có thể bị hack từ O(1) lên O(N)).",
      ],
    },
    comparison: [
      {
        algorithm: "Vét cạn 2 vòng for",
        coreIdea: "Kiểm tra trực tiếp mọi cặp (i, j)",
        timeComplexity: "O(N^2)",
        spaceComplexity: "O(N)",
        pros: "Dễ nghĩ, ít sai sót, dùng tốt làm Brute Checker",
        cons: "TLE khi N > 10^4",
        whenToUse: "Subtask 1 (N <= 5000) hoặc viết trình kiểm tra Stress Test",
      },
      {
        algorithm: "Phân loại theo đồng dư (Counting)",
        coreIdea: "Đếm số phần tử cùng tính chẵn/lẻ rồi dùng công thức tổ hợp",
        timeComplexity: "O(N)",
        spaceComplexity: "O(1)",
        pros: "Tối ưu tuyệt đối cả thời gian lẫn bộ nhớ",
        cons: "Đòi hỏi nhận xét toán học trước khi code",
        whenToUse: "Full subtask với N lên đến 10^7",
      },
    ],
    problemSlugs: [
      "cses-weird-algorithm",
      "cses-missing-number",
      "cses-repetitions",
      "cses-increasing-array",
      "hsg-even-pairs-overflow",
      "hsg-divisor-sum-harmonic",
      "hsg-bigo-bug-hunt-1",
      "hsg-submatrix-memory-limit",
      "hsg-triple-sum-reduction",
      "hsg-olympiad-constant-opt",
    ],
  },

  // ===================== 2. RECURSION & STL =====================
  {
    topicId: "t-0-6",
    topicSlug: "cpp-recursion-stl",
    version: "1.0.0",
    tier: "foundation",
    intro: {
      problemSolved:
        "Nhiều bài toán phức tạp (sinh cấu hình, chia để trị, duyệt cây, quy hoạch động) có cấu trúc tự đồng dạng: bài toán lớn được giải thông qua các bài toán con nhỏ hơn có cùng bản chất. Đệ quy diễn đạt tự nhiên tư duy đó, trong khi STL C++17 cung cấp sẵn các công cụ tối ưu (`vector`, `pair`, `sort`) giúp cài đặt sạch và an toàn.",
      whyLearn:
        "Không nắm vững đệ quy và ngăn xếp lời gọi hàm (Call Stack), học sinh sẽ gặp bế tắc ngay khi học DFS trên đồ thị, Segment Tree và Quy hoạch động có nhớ (Memoization).",
      whenToUse: [
        "Khi bài toán có thể tách thành các bài toán con cùng dạng (sinh tập con, Tháp Hà Nội, chia để trị).",
        "Khi cần lưu mảng kích thước động (`vector`), ghép cặp khóa-giá trị (`pair`) hoặc sắp xếp O(N log N) (`std::sort`).",
      ],
      problemPatterns: [
        "Sinh toàn bộ tập con / tổ hợp / hoán vị bằng quay lui đệ quy.",
        "Chia để trị (Divide and Conquer) xử lý hai nửa bài toán.",
        "Sắp xếp đối tượng phức tạp theo nhiều tiêu chí bằng `std::sort` và lambda comparator.",
      ],
    },
    theory: {
      glossary: [
        {
          term: "Trường hợp cơ sở (Base Case)",
          definition: "Điều kiện dừng của hàm đệ quy khi bài toán đủ nhỏ để trả về đáp án trực tiếp mà không gọi lại chính nó.",
        },
        {
          term: "Ngăn xếp lời gọi (Call Stack)",
          definition: "Vùng bộ nhớ lưu trạng thái các biến cục bộ và địa chỉ trở về của từng lời gọi hàm đang chờ hoàn tất. Đệ quy quá sâu (thường > 10^5 tầng) có thể gây Stack Overflow.",
        },
        {
          term: "Strict Weak Ordering",
          definition: "Tính chất bắt buộc của hàm so sánh `cmp(a, b)` truyền vào `std::sort`: `cmp(a, a)` phải luôn là `false`, và nếu `cmp(a, b)` đúng thì `cmp(b, a)` phải sai.",
        },
      ],
      intuitionFirst:
        "Đệ quy giống như nguyên lý quy nạp toán học: để chứng minh mệnh đề đúng với mọi $N$, bạn chỉ cần chứng minh nó đúng với $N = 0$ (base case) và giả sử đã giải được cho $N - 1$, hãy chỉ ra cách xây dựng đáp án cho $N$. Bạn không cần tự mô phỏng trong đầu hàng nghìn tầng gọi hàm cùng lúc — hãy tin vào giả thiết quy nạp ở mức $N - 1$!",
      stepByStepIdea: [
        {
          heading: "1. Ba bước thiết kế một hàm đệ quy không bao giờ lỗi",
          tier: "foundation",
          content:
            "1) **Định nghĩa rõ ý nghĩa hàm**: Ví dụ `gen(idx, currentSum)` nghĩa là 'đã quyết định xong các phần tử $0..idx-1$ với tổng `currentSum`, hãy tiếp tục xét từ vị trí `idx`'.\n2) **Viết Base Case đầu tiên**: Khi `idx == n`, cập nhật kết quả và `return`.\n3) **Chuyển trạng thái & Khôi phục (Backtrack)**: Thử chọn phần tử `idx` (gọi `gen(idx+1, ...)`), rồi bỏ chọn phần tử `idx` (gọi `gen(idx+1, ...)`).",
        },
        {
          heading: "2. STL C++17 cốt lõi: vector, pair, tuple và std::sort",
          tier: "foundation",
          content:
            "• `std::vector<int> a(n)`: mảng động cấp phát trên Heap (không lo tràn Stack), hỗ trợ `push_back` O(1) amortized, `size()`, `empty()`.\n• `std::pair<int, int>`: lưu cặp `(first, second)`, mặc định so sánh theo `first` trước rồi đến `second`.\n• `std::sort(a.begin(), a.end(), cmp)`: cài đặt bằng Introsort đảm bảo worst-case $O(N \\log N)$ (khác QuickSort thuần có worst-case $O(N^2)$).",
        },
        {
          heading: "3. Cảnh báo hiệu năng khi dùng đệ quy và STL",
          tier: "advanced",
          content:
            "• Luôn truyền `const vector<int>&` vào hàm đệ quy (KHÔNG truyền theo giá trị `vector<int>` vì mỗi lần gọi sẽ sao chép toàn bộ mảng tốn $O(N)$!).\n• Nếu không lưu kết quả trùng lặp, đệ quy Fibonacci $F(n) = F(n-1) + F(n-2)$ tốn $O(\\phi^n) \\approx O(1.618^n)$ — đây là cầu nối tự nhiên sang Quy hoạch động ở Phase 5.",
        },
      ],
      concreteWorkedExample: {
        inputDescription: "Cho mảng A = [2, 3, 5] và mục tiêu S = 5. Đếm số tập con có tổng bằng S bằng đệ quy quay lui.",
        walkthrough:
          "• Bắt đầu `dfs(idx=0, sum=0)`.\n• Nhánh 1 (chọn 2): `dfs(1, 2)` -> chọn 3: `dfs(2, 5)` -> bỏ 5: `dfs(3, 5)` => **đạt S=5 (+1)**; chọn 5: `dfs(3, 10)` (vượt).\n• Nhánh 2 (bỏ 2): `dfs(1, 0)` -> bỏ 3: `dfs(2, 0)` -> chọn 5: `dfs(3, 5)` => **đạt S=5 (+1)**.\n• Tổng cộng có 2 tập con thỏa mãn: `{2, 3}` và `{5}`.",
        finalResult: "2 tập con ({2, 3} và {5}).",
      },
    },
    simulation: {
      visualizerType: "trace_table",
      title: "Mô phỏng ngăn xếp lời gọi (Call Stack) đệ quy sinh tập con tổng = 5 trên [2, 3, 5]",
      sampleInput: "A = [2, 3, 5], S = 5",
      steps: [
        { stepIndex: 0, title: "Gọi gốc dfs(0, 0)", explanation: "Đứng tại chỉ số 0 (giá trị 2), tổng hiện tại = 0.", variables: { idx: 0, sum: 0, subset: "{}", found: 0 } },
        { stepIndex: 1, title: "Chọn A[0]=2 → dfs(1, 2)", explanation: "Đẩy nhánh chọn 2 vào call stack.", variables: { idx: 1, sum: 2, subset: "{2}", found: 0 } },
        { stepIndex: 2, title: "Chọn A[1]=3 → dfs(2, 5)", explanation: "Tổng đạt 5, tiếp tục xét A[2].", variables: { idx: 2, sum: 5, subset: "{2,3}", found: 0 } },
        { stepIndex: 3, title: "Bỏ A[2]=5 → dfs(3, 5) [Base Case]", explanation: "idx == 3 và sum == 5 -> Tăng biến đếm found lên 1!", variables: { idx: 3, sum: 5, subset: "{2,3}", found: 1 } },
        { stepIndex: 4, title: "Quay lui nhánh bỏ 2, bỏ 3, chọn 5 → dfs(3, 5)", explanation: "Tìm thấy tập con thứ hai {5} -> found = 2.", variables: { idx: 3, sum: 5, subset: "{5}", found: 2 } },
      ],
    },
    codeVariants: [
      {
        id: "rec-subset-sum",
        label: "Đệ quy quay lui đếm tập con tổng S (C++17)",
        description: "Minh họa truyền const reference, cắt nhánh sớm khi mảng không âm.",
        cpp17Code: `#include <iostream>
#include <vector>
using namespace std;

long long countSubsets(int idx, long long curSum, long long target, const vector<long long>& a) {
    if (curSum > target) return 0; // Cắt nhánh khi mọi a[i] >= 0
    if (idx == static_cast<int>(a.size())) {
        return curSum == target ? 1 : 0;
    }
    // Nhánh 1: Không chọn a[idx], Nhánh 2: Chọn a[idx]
    return countSubsets(idx + 1, curSum, target, a)
         + countSubsets(idx + 1, curSum + a[idx], target, a);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    long long target;
    if (!(cin >> n >> target)) return 0;
    vector<long long> a(n);
    for (int i = 0; i < n; ++i) cin >> a[i];

    cout << countSubsets(0, 0, target, a) << '\\n';
    return 0;
}`,
        lineAnnotations: [
          { lines: "5", explanation: "Truyền const vector<long long>& a tránh copy mảng ở mỗi lời gọi đệ quy." },
          { lines: "6", explanation: "Cắt nhánh sớm (pruning): chỉ đúng khi các phần tử trong mảng đều >= 0!" },
        ],
        keyVariables: [
          { name: "idx", role: "Vị trí phần tử đang xét trong mảng a." },
          { name: "curSum", role: "Tổng các phần tử đã chọn trên nhánh hiện tại." },
        ],
        commonPitfalls: [
          {
            bug: "Quên dấu & trong vector<long long> a ở tham số hàm đệ quy",
            whyWrong: "Mỗi trong số 2^N lời gọi đều sao chép toàn bộ N phần tử -> độ phức tạp tăng vọt lên O(N · 2^N) và có thể MLE.",
            fix: "Luôn dùng const vector<long long>& a.",
          },
          {
            bug: "Dùng cắt nhánh if (curSum > target) khi mảng có số âm",
            whyWrong: "Phần tử phía sau có thể âm làm giảm curSum trở lại đúng target -> mất nghiệm đúng!",
            fix: "Chỉ cắt nhánh kiểu này khi đề bài đảm bảo mọi a[i] >= 0.",
          },
        ],
      },
      {
        id: "stl-custom-sort",
        label: "STL std::sort với struct & lambda Strict Weak Ordering (C++17)",
        description: "Sắp xếp danh sách thí sinh theo điểm giảm dần, nếu bằng điểm thì theo tên tăng dần.",
        cpp17Code: `#include <algorithm>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

struct Student {
    string name;
    int score;
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    if (!(cin >> n)) return 0;
    vector<Student> list(n);
    for (int i = 0; i < n; ++i) {
        cin >> list[i].name >> list[i].score;
    }

    sort(list.begin(), list.end(), [](const Student& a, const Student& b) {
        if (a.score != b.score) return a.score > b.score; // Điểm cao hơn đứng trước
        return a.name < b.name;                           // Bằng điểm: tên từ điển nhỏ hơn đứng trước
    });

    for (const auto& st : list) {
        cout << st.name << ' ' << st.score << '\\n';
    }
    return 0;
}`,
        lineAnnotations: [
          { lines: "23-26", explanation: "Comparator dùng > và < chặt để thỏa mãn Strict Weak Ordering." },
        ],
        keyVariables: [
          { name: "list", role: "Vector lưu danh sách struct Student." },
        ],
        commonPitfalls: [
          {
            bug: "Viết return a.score >= b.score; trong comparator của std::sort",
            whyWrong: "Vi phạm Strict Weak Ordering (comp(x, x) trả về true), gây lỗi truy cập bộ nhớ ngoài mảng (Segmentation Fault) trên GCC!",
            fix: "Luôn dùng phép so sánh chặt < hoặc >.",
          },
        ],
      },
    ],
    analysis: {
      timeComplexity: "Đệ quy sinh tập con: O(2^N); std::sort: O(N log N)",
      timeDerivation: "Mỗi phần tử có 2 lựa chọn (chọn/bỏ) tạo cây nhị phân độ sâu N với tối đa 2^(N+1)-1 nút.",
      spaceComplexity: "O(N) cho Call Stack đệ quy; O(log N) phụ trợ cho std::sort",
      spaceDerivation: "Chiều sâu tối đa của ngăn xếp lời gọi bằng N.",
      correctnessProof: "Mỗi tập con của {0..N-1} tương ứng 1-1 với một dãy nhị phân độ dài N (chọn/bỏ tại từng vị trí), nên cây đệ quy duyệt đủ và không lặp mọi tập con.",
      applicabilityConditions: ["Đệ quy sinh tập con áp dụng khi N <= 20..22.", "std::sort áp dụng cho N <= 10^6."],
      limitationsAndCounterexamples: ["Khi N = 40, O(2^40) không thể chạy trực tiếp -> phải nâng cấp lên Meet in the Middle (Phase 2) hoặc Quy hoạch động Knapsack (Phase 5)."],
    },
    comparison: [
      {
        algorithm: "Đệ quy quay lui",
        coreIdea: "Thử mọi tổ hợp lựa chọn",
        timeComplexity: "O(2^N)",
        spaceComplexity: "O(N)",
        pros: "Cài ngắn, dễ cắt nhánh, tìm được mọi cấu hình",
        cons: "Bùng nổ hàm mũ khi N > 22",
        whenToUse: "N <= 20 hoặc ăn Subtask 1",
      },
      {
        algorithm: "Sinh tập con bằng Bitmask (vòng lặp)",
        coreIdea: "Duyệt mask từ 0 đến (1<<N)-1",
        timeComplexity: "O(N · 2^N)",
        spaceComplexity: "O(1)",
        pros: "Không tốn Call Stack, dễ chuyển thành Bitmask DP",
        cons: "Khó cắt nhánh sớm giữa chừng như quay lui",
        whenToUse: "Khi không cần cắt nhánh hoặc chuẩn bị sang Meet in the Middle",
      },
    ],
    problemSlugs: [
      "cses-weird-algorithm",
      "hsg-subset-sum-backtrack",
      "hsg-sort-comparator-bug",
      "hsg-hanoi-moves",
      "hsg-permutation-lex",
      "hsg-even-pairs-overflow",
      "cses-missing-number",
      "hsg-n-queens-count",
      "hsg-recursion-stack-trace",
      "hsg-meet-preview-n20",
    ],
  },

  // ===================== 3. PREFIX SUM & DIFFERENCE ARRAY =====================
  {
    topicId: "t-1-3",
    topicSlug: "prefix-sum-diff",
    version: "1.0.0",
    tier: "foundation",
    intro: {
      problemSolved:
        "Cho mảng $N$ phần tử và $Q$ truy vấn yêu cầu tính tổng các phần tử trên đoạn $[L, R]$ (hoặc cộng thêm giá trị $V$ vào mọi phần tử trên đoạn $[L, R]$). Nếu mỗi truy vấn ta chạy vòng lặp từ $L$ đến $R$, tổng chi phí là $O(N \\cdot Q)$ — quá chậm khi $N, Q = 2 \\times 10^5$.",
      whyLearn:
        "Prefix Sum (Mảng cộng dồn) và Difference Array (Mảng hiệu) là hai kỹ thuật tiền xử lý nền tảng nhất trong lập trình thi đấu, xuất hiện trực tiếp hoặc gián tiếp trong hàng trăm bài HSG (từ xử lý mảng 1D/2D đến tối ưu Quy hoạch động).",
      whenToUse: [
        "Mảng tĩnh (không thay đổi giá trị xen kẽ truy vấn) và cần tính tổng / XOR trên nhiều đoạn $[L, R]$ hoặc hình chữ nhật con 2D.",
        "Có nhiều thao tác cộng một lượng $V$ vào cả đoạn $[L, R]$, và chỉ cần biết giá trị mảng sau khi thực hiện xong tất cả cập nhật.",
      ],
      problemPatterns: [
        "Static Range Sum Queries 1D & 2D.",
        "Cập nhật cộng nhiều đoạn $[L, R]$ rồi tìm giá trị lớn nhất của mảng cuối (ví dụ: đếm số sự kiện đang diễn ra đồng thời).",
        "Kết hợp Prefix Sum với Binary Search, Two Pointers hoặc Hash Map.",
      ],
    },
    theory: {
      glossary: [
        {
          term: "Mảng cộng dồn (Prefix Sum Array)",
          definition: "Mảng $P$ trong đó $P[i] = A[1] + A[2] + \\dots + A[i]$ (quy ước $P[0] = 0$).",
          example: "Với A = [3, 2, 4, 5, 1] thì P = [0, 3, 5, 9, 14, 15].",
        },
        {
          term: "Mảng hiệu (Difference Array)",
          definition: "Mảng $D$ định nghĩa bởi $D[i] = A[i] - A[i-1]$ (với $A[0] = 0$). Tính chất cốt lõi: tổng tiền tố của $D$ chính là mảng $A$ gốc!",
        },
        {
          term: "Nguyên lý Bao hàm - Loại trừ (Inclusion-Exclusion)",
          definition: "Cách tính tổng vùng giao/hợp bằng cộng các vùng lớn rồi trừ phần bị cộng trùng hai lần.",
        },
      ],
      intuitionFirst:
        "Hãy tưởng tượng bạn đi dọc quốc lộ có các cột mốc ghi tổng quãng đường tính từ Km 0. Để biết khoảng cách từ thị trấn $L$ đến thị trấn $R$, bạn không cần đo lại từng mét từ $L$ đến $R$ — bạn chỉ lấy số km ở mốc $R$ trừ đi số km ở mốc $L-1$! Đó chính là Prefix Sum: chỉ 1 phép trừ duy nhất ($O(1)$).",
      stepByStepIdea: [
        {
          heading: "1. Prefix Sum 1 chiều (1-based indexing)",
          tier: "foundation",
          content:
            "Quy ước đánh số mảng từ $1$ đến $N$ và đặt $P[0] = 0$ để không bao giờ phải viết `if (L == 0)`:\n• Xây dựng trong $O(N)$: $P[i] = P[i - 1] + A[i]$.\n• Truy vấn tổng đoạn $[L, R]$ trong $O(1)$: $\\text{Sum}(L, R) = P[R] - P[L - 1]$.",
        },
        {
          heading: "2. Difference Array — Cộng toàn đoạn [L, R] trong O(1)",
          tier: "foundation",
          content:
            "Khi muốn cộng thêm $V$ vào mọi phần tử $A[L], A[L+1], \\dots, A[R]$, hãy nhìn sự thay đổi trên mảng hiệu $D[i] = A[i] - A[i-1]$:\n• Tại vị trí $L$: $A[L]$ tăng $V$, $A[L-1]$ giữ nguyên $\\Rightarrow D[L] \\mathrel{+}= V$.\n• Từ $L+1$ đến $R$: cả $A[i]$ và $A[i-1]$ đều tăng $V$ nên hiệu $D[i]$ **không đổi**!\n• Tại vị trí $R+1$: $A[R+1]$ giữ nguyên, $A[R]$ tăng $V$ $\\Rightarrow D[R+1] \\mathrel{-}= V$.\nSau $Q$ thao tác ($O(Q)$), chỉ cần tính Prefix Sum của $D$ một lần duy nhất ($O(N)$) để thu được toàn bộ mảng $A$ mới!",
        },
        {
          heading: "3. Prefix Sum 2 chiều trên bảng M × N",
          tier: "advanced",
          content:
            "Đặt $P[r][c]$ là tổng hình chữ nhật từ góc $(1, 1)$ đến $(r, c)$:\n• Công thức xây dựng: $P[r][c] = A[r][c] + P[r-1][c] + P[r][c-1] - P[r-1][c-1]$.\n• Truy vấn hình chữ nhật $(r_1, c_1) \\to (r_2, c_2)$:\n$$\\text{Sum} = P[r_2][c_2] - P[r_1-1][c_2] - P[r_2][c_1-1] + P[r_1-1][c_1-1]$$",
        },
      ],
      concreteWorkedExample: {
        inputDescription: "A = [3, 2, 4, 5, 1, 1, 5, 3] (1-based). Tính tổng đoạn [2, 4] và [5, 6].",
        walkthrough:
          "• Xây mảng cộng dồn $P = [0, 3, 5, 9, 14, 15, 16, 21, 24]$.\n• Tổng đoạn $[2, 4] = P[4] - P[1] = 14 - 3 = 11$ (kiểm tra: $2 + 4 + 5 = 11$).\n• Tổng đoạn $[5, 6] = P[6] - P[4] = 16 - 14 = 2$ (kiểm tra: $1 + 1 = 2$).",
        finalResult: "Sum(2, 4) = 11; Sum(5, 6) = 2.",
      },
    },
    simulation: {
      visualizerType: "prefix_sum",
      title: "Mô phỏng xây dựng Prefix Sum và truy vấn đoạn [2, 4]",
      sampleInput: "A = [3, 2, 4, 5, 1], Query [L=2, R=4]",
      steps: [
        {
          stepIndex: 0,
          title: "Khởi tạo P[0] = 0",
          explanation: "Đặt phần tử canh lề P[0] = 0 để công thức P[R] - P[L-1] hoạt động cả khi L = 1.",
          variables: { i: 0, "P[0]": 0 },
          arrayState: [
            { index: 1, value: 3, highlight: "default" },
            { index: 2, value: 2, highlight: "default" },
            { index: 3, value: 4, highlight: "default" },
            { index: 4, value: 5, highlight: "default" },
            { index: 5, value: 1, highlight: "default" },
          ],
          secondaryArray: {
            name: "Prefix P",
            cells: [
              { index: 0, value: 0, highlight: "active" },
              { index: 1, value: "?", highlight: "default" },
              { index: 2, value: "?", highlight: "default" },
              { index: 3, value: "?", highlight: "default" },
              { index: 4, value: "?", highlight: "default" },
              { index: 5, value: "?", highlight: "default" },
            ],
          },
        },
        {
          stepIndex: 1,
          title: "Tính P[1] = P[0] + A[1] = 3",
          explanation: "Cộng phần tử A[1] vào tổng tiền tố trước đó.",
          variables: { i: 1, "A[1]": 3, "P[1]": 3 },
          arrayState: [
            { index: 1, value: 3, highlight: "active" },
            { index: 2, value: 2, highlight: "default" },
            { index: 3, value: 4, highlight: "default" },
            { index: 4, value: 5, highlight: "default" },
            { index: 5, value: 1, highlight: "default" },
          ],
          secondaryArray: {
            name: "Prefix P",
            cells: [
              { index: 0, value: 0, highlight: "sorted" },
              { index: 1, value: 3, highlight: "active" },
              { index: 2, value: "?", highlight: "default" },
              { index: 3, value: "?", highlight: "default" },
              { index: 4, value: "?", highlight: "default" },
              { index: 5, value: "?", highlight: "default" },
            ],
          },
        },
        {
          stepIndex: 2,
          title: "Hoàn thiện P[2..5] = [5, 9, 14, 15]",
          explanation: "Mỗi bước chỉ tốn 1 phép cộng P[i] = P[i-1] + A[i].",
          variables: { "P[2]": 5, "P[3]": 9, "P[4]": 14, "P[5]": 15 },
          arrayState: [
            { index: 1, value: 3, highlight: "sorted" },
            { index: 2, value: 2, highlight: "sorted" },
            { index: 3, value: 4, highlight: "sorted" },
            { index: 4, value: 5, highlight: "sorted" },
            { index: 5, value: 1, highlight: "sorted" },
          ],
          secondaryArray: {
            name: "Prefix P",
            cells: [
              { index: 0, value: 0, highlight: "sorted" },
              { index: 1, value: 3, highlight: "sorted" },
              { index: 2, value: 5, highlight: "sorted" },
              { index: 3, value: 9, highlight: "sorted" },
              { index: 4, value: 14, highlight: "sorted" },
              { index: 5, value: 15, highlight: "sorted" },
            ],
          },
        },
        {
          stepIndex: 3,
          title: "Truy vấn Sum(2, 4) = P[4] - P[1] = 14 - 3 = 11",
          explanation: "Lấy tổng 4 phần tử đầu trừ tổng 1 phần tử đầu, thu được chính xác tổng đoạn [2, 4] trong O(1)!",
          variables: { L: 2, R: 4, "P[R]": 14, "P[L-1]": 3, Answer: 11 },
          arrayState: [
            { index: 1, value: 3, highlight: "eliminated" },
            { index: 2, value: 2, highlight: "window" },
            { index: 3, value: 4, highlight: "window" },
            { index: 4, value: 5, highlight: "window" },
            { index: 5, value: 1, highlight: "default" },
          ],
          secondaryArray: {
            name: "Prefix P",
            cells: [
              { index: 0, value: 0, highlight: "default" },
              { index: 1, value: 3, highlight: "pivot" },
              { index: 2, value: 5, highlight: "default" },
              { index: 3, value: 9, highlight: "default" },
              { index: 4, value: 14, highlight: "found" },
              { index: 5, value: 15, highlight: "default" },
            ],
          },
        },
      ],
    },
    codeVariants: [
      {
        id: "prefix-sum-1d",
        label: "Prefix Sum 1D chuẩn C++17 (CSES Static Range Sum Queries)",
        description: "Đánh chỉ số 1-based, dùng long long chống tràn số khi tổng đạt 2×10^14.",
        cpp17Code: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, q;
    if (!(cin >> n >> q)) return 0;

    vector<long long> pref(n + 1, 0);
    for (int i = 1; i <= n; ++i) {
        long long x;
        cin >> x;
        pref[i] = pref[i - 1] + x;
    }

    while (q--) {
        int l, r;
        cin >> l >> r;
        cout << pref[r] - pref[l - 1] << '\\n';
    }
    return 0;
}`,
        lineAnnotations: [
          { lines: "12", explanation: "Khai báo pref kích thước n + 1 và gán sẵn 0 để pref[0] = 0." },
          { lines: "22", explanation: "Mỗi truy vấn chỉ tốn đúng 1 phép trừ O(1)." },
        ],
        keyVariables: [
          { name: "pref[i]", role: "Tổng A[1] + ... + A[i] (kiểu long long)." },
        ],
        commonPitfalls: [
          {
            bug: "Dùng vector<int> pref thay vì vector<long long> pref",
            whyWrong: "Khi N = 2×10^5 và A[i] = 10^9, tổng đạt 2×10^14 vượt xa giới hạn int (2.1×10^9).",
            fix: "Luôn khai báo mảng cộng dồn bằng long long.",
          },
          {
            bug: "Cố dùng Prefix Sum để truy vấn Giá trị nhỏ nhất (Min) trên đoạn [L, R]",
            whyWrong: "Phép toán min không có phép ngược (không thể lấy min(1..R) 'trừ' min(1..L-1)).",
            fix: "Với Min/Max đoạn tĩnh, dùng Sparse Table (Phase 3) hoặc Segment Tree.",
          },
        ],
      },
      {
        id: "diff-array-1d",
        label: "Difference Array — Q thao tác cộng đoạn [L, R] thêm V",
        description: "Cập nhật đoạn O(1), tái tạo mảng cuối trong O(N).",
        cpp17Code: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, q;
    if (!(cin >> n >> q)) return 0;

    vector<long long> diff(n + 2, 0);
    for (int i = 0; i < q; ++i) {
        int l, r;
        long long val;
        cin >> l >> r >> val;
        diff[l] += val;
        diff[r + 1] -= val; // An toàn nhờ kích thước n + 2
    }

    long long cur = 0;
    for (int i = 1; i <= n; ++i) {
        cur += diff[i];
        cout << cur << (i == n ? '\\n' : ' ');
    }
    return 0;
}`,
        lineAnnotations: [
          { lines: "12", explanation: "Cấp phát n + 2 phần tử để diff[r + 1] luôn hợp lệ ngay cả khi r == n." },
          { lines: "17-18", explanation: "Đánh dấu bắt đầu tăng +val tại l và kết thúc (giảm -val) tại r + 1." },
        ],
        keyVariables: [
          { name: "diff", role: "Mảng hiệu lưu độ chênh lệch tại hai đầu mỗi đoạn cập nhật." },
        ],
        commonPitfalls: [
          {
            bug: "Khai báo diff(n + 1) rồi truy cập diff[r + 1] khi r == n",
            whyWrong: "Truy cập ngoài biên mảng (Out-of-bounds / Undefined Behavior).",
            fix: "Luôn cấp phát kích thước n + 2 cho mảng hiệu 1-based.",
          },
        ],
      },
    ],
    analysis: {
      timeComplexity: "Tiền xử lý O(N), mỗi truy vấn O(1) -> Tổng O(N + Q)",
      timeDerivation: "1 vòng lặp xây dựng dài N + Q truy vấn hằng số.",
      spaceComplexity: "O(N) cho 1D; O(M · N) cho 2D",
      spaceDerivation: "Chỉ lưu mảng pref kích thước N+1 (hoặc (M+1)×(N+1)).",
      correctnessProof: "Theo tính chất rút gọn chuỗi (telescoping sum): P[R] - P[L-1] = (A[1]+...+A[R]) - (A[1]+...+A[L-1]) = A[L]+...+A[R].",
      applicabilityConditions: [
        "Phép toán phải có phần tử nghịch đảo (Cộng/Trừ, XOR, Nhân modulo khi mọi phần tử nguyên tố cùng nhau với M).",
        "Không có cập nhật xen kẽ truy vấn (nếu có xen kẽ, dùng Fenwick Tree hoặc Segment Tree).",
      ],
      limitationsAndCounterexamples: [
        "Không dùng được cho RMQ (Min/Max) trên đoạn bất kỳ.",
        "Nếu vừa cập nhật A[i] vừa hỏi tổng [L, R] xen kẽ nhau, mỗi lần cập nhật phải xây lại Prefix Sum tốn O(N) -> nâng cấp lên BIT (Phase 3).",
      ],
    },
    comparison: [
      {
        algorithm: "Prefix Sum",
        coreIdea: "Lưu tổng tiền tố P[i]",
        timeComplexity: "Build O(N), Query O(1), Update O(N)",
        spaceComplexity: "O(N)",
        pros: "Nhanh nhất có thể cho truy vấn tĩnh, code 5 dòng",
        cons: "Không hỗ trợ cập nhật online",
        whenToUse: "Mảng tĩnh hoặc chỉ cập nhật 1 đợt bằng Difference Array",
      },
      {
        algorithm: "Fenwick Tree (BIT)",
        coreIdea: "Lưu tổng tiền tố phân cấp theo bit",
        timeComplexity: "Build O(N), Query O(log N), Update O(log N)",
        spaceComplexity: "O(N)",
        pros: "Hỗ trợ cập nhật và truy vấn xen kẽ",
        cons: "Chậm hơn O(1) một nhân tử log N",
        whenToUse: "Khi có cả cập nhật lẫn truy vấn xen kẽ nhau",
      },
    ],
    problemSlugs: [
      "cses-static-range-sum",
      "cses-maximum-subarray-sum",
      "cses-subarray-sums-2",
      "hsg-diff-array-lights",
      "hsg-prefix-2d-forest",
      "hsg-prefix-bug-hunt",
      "hsg-subarray-divisible-k",
      "hsg-max-overlap-events",
      "hsg-prefix-xor-queries",
      "hsg-2d-diff-submatrix",
    ],
  },

  // ===================== 4. BINARY SEARCH =====================
  {
    topicId: "t-1-4",
    topicSlug: "binary-search",
    version: "1.0.0",
    tier: "foundation",
    intro: {
      problemSolved:
        "Tìm kiếm vị trí một phần tử (hoặc phần tử đầu tiên $\\ge X$) trong một dãy đã sắp xếp gồm $N$ phần tử. Duyệt tuần tự tốn $O(N)$, nhưng khai thác tính đơn điệu giúp giảm xuống chỉ còn $O(\\log N)$ bước.",
      whyLearn:
        "Binary Search là kỹ thuật bắt buộc phải nắm đến mức phản xạ: nó xuất hiện trong rời rạc hóa, LIS $O(N \\log N)$, Meet in the Middle, và đặc biệt là nhánh bài cực phổ biến ở HSG: **Chặt nhị phân trên đáp án (Phase 2)**.",
      whenToUse: [
        "Dữ liệu có thứ tự tăng dần hoặc giảm dần (tính đơn điệu).",
        "Cần đếm số phần tử nằm trong khoảng giá trị $[L, R]$ của một mảng tĩnh bằng `upper_bound - lower_bound`.",
      ],
      problemPatterns: [
        "Tìm vị trí đầu tiên thỏa mãn điều kiện $P(x) = \\text{true}$ trong mảng đơn điệu `FFF...FTTT...T`.",
        "Tìm vị trí cuối cùng thỏa mãn điều kiện $P(x) = \\text{true}$ trong mảng `TTT...TFFF...F`.",
        "Đếm số phần tử trong đoạn giá trị $[A, B]$ sau khi sắp xếp.",
      ],
    },
    theory: {
      glossary: [
        {
          term: "Tính đơn điệu (Monotonicity)",
          definition: "Tính chất hàm kiểm tra $P(i)$ chỉ chuyển trạng thái đúng/sai tối đa 1 lần dọc theo dãy (ví dụ `False, False, ..., True, True`).",
        },
        {
          term: "lower_bound(x)",
          definition: "Vị trí ĐẦU TIÊN trong dãy tăng dần có giá trị $\\ge x$ (nếu không có thì trả về `end()`).",
        },
        {
          term: "upper_bound(x)",
          definition: "Vị trí ĐẦU TIÊN trong dãy tăng dần có giá trị $> x$. Số lượng phần tử đúng bằng $x$ là `upper_bound(x) - lower_bound(x)`.",
        },
      ],
      intuitionFirst:
        "Thay vì nhớ máy móc hàng loạt biến thể `lo <= hi`, `lo < hi`, `mid + 1`, `mid - 1` rồi dễ mắc lỗi lặp vô hạn, hãy luôn quy mọi bài tìm kiếm nhị phân về **một mô hình bất biến duy nhất**: đặt hai con trỏ sao cho `lo` luôn thuộc vùng FALSE (hoặc ứng viên trái), `hi` luôn thuộc vùng TRUE (đáp án hợp lệ). Mỗi bước kiểm tra điểm giữa `mid`, co đoạn `[lo, hi]` lại một nửa mà vẫn giữ nguyên bất biến!",
      stepByStepIdea: [
        {
          heading: "1. Khuôn mẫu chuẩn chống lặp vô hạn (Tìm phần tử đầu tiên >= X)",
          tier: "foundation",
          content:
            "Đặt `lo = 0, hi = n` (lưu ý `hi = n` là phần tử giả định thỏa mãn ngoài biên phải). Bất biến: đáp án luôn nằm trong `[lo, hi]`.\n• Khi `lo < hi`: tính `mid = lo + (hi - lo) / 2` (làm tròn XUỐNG, nên luôn có `mid < hi`).\n• Nếu `a[mid] >= x`: `mid` có thể là đáp án, loại bỏ phần bên phải `mid` $\\Rightarrow$ `hi = mid`.\n• Ngược lại (`a[mid] < x`): `mid` chắc chắn sai $\\Rightarrow$ `lo = mid + 1`.\n• Khi vòng lặp dừng (`lo == hi`), `lo` là vị trí đầu tiên thỏa `a[lo] >= x` (nếu `lo == n` nghĩa là không có).",
        },
        {
          heading: "2. Tại sao phải dùng lo + (hi - lo) / 2?",
          tier: "foundation",
          content:
            "Nếu `lo = 1.5e9` và `hi = 2e9` (kiểu `int`), phép cộng `lo + hi = 3.5e9` bị **tràn số int** thành số âm! Công thức `lo + (hi - lo) / 2` tính hiệu trước nên không bao giờ tràn số và còn làm tròn chính xác về phía `lo` ngay cả khi `lo` âm.",
        },
        {
          heading: "3. Sử dụng STL std::lower_bound và std::upper_bound",
          tier: "advanced",
          content:
            "Trong C++17, số phần tử thuộc đoạn giá trị $[L, R]$ trên vector đã sắp xếp `a` viết gọn 1 dòng:\n`int cnt = upper_bound(a.begin(), a.end(), R) - lower_bound(a.begin(), a.end(), L);`\nChú ý: KHÔNG dùng `std::lower_bound(s.begin(), s.end(), x)` cho `std::set` vì iterator của `set` không hỗ trợ nhảy ngẫu nhiên (sẽ chậm $O(N)$) — với `set` phải gọi hàm thành viên `s.lower_bound(x)` để đạt $O(\\log N)$!",
        },
      ],
      concreteWorkedExample: {
        inputDescription: "A = [2, 5, 8, 12, 16, 23, 38, 56], tìm vị trí đầu tiên có A[i] >= 16.",
        walkthrough:
          "• Khởi tạo `lo = 0, hi = 8`.\n• Bước 1: `mid = 4`, `A[4] = 16 >= 16` -> `hi = 4`.\n• Bước 2: `mid = 2`, `A[2] = 8 < 16` -> `lo = 3`.\n• Bước 3: `mid = 3`, `A[3] = 12 < 16` -> `lo = 4`.\n• Dừng vì `lo == hi == 4`. Kết quả: chỉ số 4 (giá trị 16).",
        finalResult: "Chỉ số 4 (chỉ sau 3 phép so sánh thay vì 5).",
      },
    },
    simulation: {
      visualizerType: "binary_search",
      title: "Mô phỏng Binary Search tìm lower_bound(16) trên mảng tăng dần",
      sampleInput: "A = [2, 5, 8, 12, 16, 23, 38, 56], X = 16",
      steps: [
        {
          stepIndex: 0,
          title: "Khởi tạo [lo=0, hi=8], mid=4",
          explanation: "A[4] = 16 >= 16 (TRUE) -> Giữ lại nửa trái [0..4] bằng cách gán hi = 4.",
          variables: { lo: 0, hi: 8, mid: 4, "A[mid]": 16, Condition: "16 >= 16 (TRUE)" },
          arrayState: [
            { index: 0, value: 2, highlight: "window" },
            { index: 1, value: 5, highlight: "window" },
            { index: 2, value: 8, highlight: "window" },
            { index: 3, value: 12, highlight: "window" },
            { index: 4, value: 16, highlight: "pivot" },
            { index: 5, value: 23, highlight: "window" },
            { index: 6, value: 38, highlight: "window" },
            { index: 7, value: 56, highlight: "window" },
          ],
        },
        {
          stepIndex: 1,
          title: "Thu hẹp [lo=0, hi=4], mid=2",
          explanation: "A[2] = 8 < 16 (FALSE) -> Loại bỏ [0..2], đặt lo = mid + 1 = 3.",
          variables: { lo: 0, hi: 4, mid: 2, "A[mid]": 8, Condition: "8 < 16 (FALSE)" },
          arrayState: [
            { index: 0, value: 2, highlight: "window" },
            { index: 1, value: 5, highlight: "window" },
            { index: 2, value: 8, highlight: "pivot" },
            { index: 3, value: 12, highlight: "window" },
            { index: 4, value: 16, highlight: "window" },
            { index: 5, value: 23, highlight: "eliminated" },
            { index: 6, value: 38, highlight: "eliminated" },
            { index: 7, value: 56, highlight: "eliminated" },
          ],
        },
        {
          stepIndex: 2,
          title: "Thu hẹp [lo=3, hi=4], mid=3",
          explanation: "A[3] = 12 < 16 (FALSE) -> Loại bỏ vị trí 3, đặt lo = 4.",
          variables: { lo: 3, hi: 4, mid: 3, "A[mid]": 12, Condition: "12 < 16 (FALSE)" },
          arrayState: [
            { index: 0, value: 2, highlight: "eliminated" },
            { index: 1, value: 5, highlight: "eliminated" },
            { index: 2, value: 8, highlight: "eliminated" },
            { index: 3, value: 12, highlight: "pivot" },
            { index: 4, value: 16, highlight: "window" },
            { index: 5, value: 23, highlight: "eliminated" },
            { index: 6, value: 38, highlight: "eliminated" },
            { index: 7, value: 56, highlight: "eliminated" },
          ],
        },
        {
          stepIndex: 3,
          title: "Hội tụ lo == hi == 4 -> Tìm thấy!",
          explanation: "Vòng lặp dừng, chỉ số đầu tiên có A[i] >= 16 là i = 4.",
          variables: { lo: 4, hi: 4, Answer: "index 4 (val = 16)" },
          arrayState: [
            { index: 0, value: 2, highlight: "eliminated" },
            { index: 1, value: 5, highlight: "eliminated" },
            { index: 2, value: 8, highlight: "eliminated" },
            { index: 3, value: 12, highlight: "eliminated" },
            { index: 4, value: 16, highlight: "found" },
            { index: 5, value: 23, highlight: "eliminated" },
            { index: 6, value: 38, highlight: "eliminated" },
            { index: 7, value: 56, highlight: "eliminated" },
          ],
        },
      ],
    },
    codeVariants: [
      {
        id: "bs-manual",
        label: "Binary Search cài tay chuẩn bất biến [lo, hi] (C++17)",
        description: "Tìm vị trí đầu tiên >= x (lower_bound) không bao giờ lặp vô hạn.",
        cpp17Code: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int firstGreaterOrEqual(const vector<int>& a, int x) {
    int lo = 0, hi = static_cast<int>(a.size());
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] >= x) {
            hi = mid;
        } else {
            lo = mid + 1;
        }
    }
    return lo; // Trả về a.size() nếu không có phần tử >= x
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, q;
    if (!(cin >> n >> q)) return 0;
    vector<int> a(n);
    for (int i = 0; i < n; ++i) cin >> a[i];
    sort(a.begin(), a.end());

    while (q--) {
        int x;
        cin >> x;
        int pos = firstGreaterOrEqual(a, x);
        if (pos < n) cout << pos << ' ' << a[pos] << '\\n';
        else cout << "-1\\n";
    }
    return 0;
}`,
        lineAnnotations: [
          { lines: "7", explanation: "hi = a.size() (không phải size - 1) để biểu diễn trường hợp không tìm thấy." },
          { lines: "9", explanation: "lo + (hi - lo) / 2 đảm bảo an toàn tràn số và luôn thỏa mid < hi khi lo < hi." },
        ],
        keyVariables: [
          { name: "lo, hi", role: "Hai đầu khoảng ứng viên chứa đáp án [lo, hi]." },
          { name: "mid", role: "Điểm chia đôi khoảng tìm kiếm." },
        ],
        commonPitfalls: [
          {
            bug: "Khi tìm giá trị LỚN NHẤT thỏa mãn (TTT...TFFF), vẫn dùng mid = lo + (hi - lo) / 2 với lo = mid",
            whyWrong: "Khi hi = lo + 1, mid == lo. Nếu điều kiện đúng và gán lo = mid thì lo không đổi -> lặp vô hạn (TLE)!",
            fix: "Khi nhánh đúng gán lo = mid, bắt buộc làm tròn LÊN: mid = lo + (hi - lo + 1) / 2.",
          },
        ],
      },
      {
        id: "bs-stl",
        label: "Phiên bản STL — Đếm phần tử trong đoạn [L, R]",
        description: "Kết hợp sort + lower_bound + upper_bound cực gọn.",
        cpp17Code: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, q;
    if (!(cin >> n >> q)) return 0;
    vector<int> a(n);
    for (int i = 0; i < n; ++i) cin >> a[i];
    sort(a.begin(), a.end());

    while (q--) {
        int l, r;
        cin >> l >> r;
        auto itL = lower_bound(a.begin(), a.end(), l);
        auto itR = upper_bound(a.begin(), a.end(), r);
        cout << (itR - itL) << '\\n';
    }
    return 0;
}`,
        lineAnnotations: [
          { lines: "19-21", explanation: "itL trỏ phần tử đầu >= l, itR trỏ phần tử đầu > r. Hiệu 2 random-access iterator chạy trong O(1)." },
        ],
        keyVariables: [
          { name: "itL, itR", role: "Iterator đánh dấu biên trái và biên phải của đoạn giá trị [l, r]." },
        ],
        commonPitfalls: [
          {
            bug: "Quên sort(a.begin(), a.end()) trước khi gọi lower_bound",
            whyWrong: "lower_bound giả định dãy đã sắp xếp; nếu chưa sắp xếp kết quả sẽ sai hoàn toàn mà không báo lỗi.",
            fix: "Luôn đảm bảo mảng có tính đơn điệu trước khi chặt nhị phân.",
          },
        ],
      },
    ],
    analysis: {
      timeComplexity: "O(log N) mỗi truy vấn (cộng O(N log N) nếu cần sắp xếp trước)",
      timeDerivation: "Sau k bước, độ dài đoạn tìm kiếm là N / 2^k. Dừng khi N / 2^k <= 1 ⇔ k = ⌈log2 N⌉.",
      spaceComplexity: "O(1) bộ nhớ phụ",
      spaceDerivation: "Chỉ dùng 3 biến nguyên lo, hi, mid.",
      correctnessProof: "Bất biến vòng lặp: mọi chỉ số < lo đều có A[i] < x, và nếu tồn tại đáp án thì nó nằm trong [lo, hi]. Độ dài hi - lo giảm nghiêm ngặt mỗi bước (vì lo <= mid < hi), nên thuật toán chắc chắn dừng tại lo == hi là đáp án nhỏ nhất >= x.",
      applicabilityConditions: ["Dãy hoặc hàm đánh giá có tính đơn điệu.", "Cấu trúc lưu trữ cho phép truy cập ngẫu nhiên O(1) (mảng, vector)."],
      limitationsAndCounterexamples: ["Không dùng được trên danh sách liên kết (linked list) do không truy cập phần tử giữa trong O(1)."],
    },
    comparison: [
      {
        algorithm: "Linear Search",
        coreIdea: "Duyệt tuần tự từ đầu đến cuối",
        timeComplexity: "O(N)",
        spaceComplexity: "O(1)",
        pros: "Không cần mảng đã sắp xếp",
        cons: "Quá chậm nếu có nhiều truy vấn Q",
        whenToUse: "Chỉ tìm 1 lần duy nhất trên mảng chưa sắp xếp",
      },
      {
        algorithm: "Binary Search",
        coreIdea: "Chia đôi khoảng tìm kiếm dựa trên tính đơn điệu",
        timeComplexity: "O(log N)",
        spaceComplexity: "O(1)",
        pros: "Cực nhanh (~20 bước cho N = 10^6), bộ nhớ O(1)",
        cons: "Đòi hỏi tính đơn điệu",
        whenToUse: "Mảng tĩnh có Q truy vấn, hoặc chặt trên không gian đáp án",
      },
      {
        algorithm: "Hash Map (unordered_map)",
        coreIdea: "Băm giá trị vào bảng băm",
        timeComplexity: "O(1) trung bình, O(N) worst-case",
        spaceComplexity: "O(N)",
        pros: "Tra cứu sự tồn tại chính xác rất nhanh",
        cons: "Không trả lời được truy vấn >= x hoặc đếm trong đoạn [L, R]",
        whenToUse: "Chỉ cần kiểm tra bằng nhau tuyệt đối",
      },
    ],
    problemSlugs: [
      "cf-worms-binary-search",
      "cf-interesting-drink",
      "hsg-bs-range-count",
      "hsg-bs-infinite-loop-bug",
      "cses-factory-machines",
      "cses-array-division",
      "cf-maximum-median",
      "hsg-bs-sqrt-precision",
      "hsg-bs-rotated-array",
      "hsg-bs-kth-pair-sum",
    ],
  },

  // ===================== 5. TWO POINTERS & SLIDING WINDOW =====================
  {
    topicId: "t-1-5",
    topicSlug: "two-pointers-sliding-window",
    version: "1.0.0",
    tier: "foundation",
    intro: {
      problemSolved:
        "Tìm cặp phần tử thỏa điều kiện tổng hoặc tìm đoạn con liên tiếp ngắn nhất/dài nhất thỏa điều kiện (như tổng $\\le S$, có tối đa $K$ giá trị phân biệt) trong thời gian tuyến tính $O(N)$ thay vì $O(N^2)$ hay $O(N \\log N)$.",
      whyLearn:
        "Hai con trỏ và Cửa sổ trượt khai thác trực tiếp tính đơn điệu của đoạn con để loại bỏ các phép kiểm tra dư thừa. Đây là kỹ thuật chủ lực trong đề HSG Tỉnh và là tiền đề cho Monotonic Queue (Phase 3) và Mo's Algorithm (Phase 6).",
      whenToUse: [
        "Tìm cặp $(i, j)$ trong mảng đã sắp xếp có $A[i] + A[j] = X$ (hai con trỏ ngược chiều).",
        "Tìm đoạn con liên tiếp $[L, R]$ trên mảng số dương có tổng $\\le S$ hoặc $\\ge S$ (cửa sổ trượt cùng chiều).",
        "Gộp hai mảng đã sắp xếp trong $O(N + M)$.",
      ],
      problemPatterns: [
        "Opposite-direction Two Pointers (2Sum, 3Sum trên mảng đã sắp xếp).",
        "Variable-size Sliding Window (đoạn dài nhất có tổng $\\le T$, tối đa $K$ phần tử khác nhau).",
        "Fixed-size Sliding Window (cửa sổ độ dài đúng $K$).",
      ],
    },
    theory: {
      glossary: [
        {
          term: "Cửa sổ trượt (Sliding Window)",
          definition: "Đoạn con liên tiếp $[L, R]$ được mở rộng bằng cách tăng $R$ và thu hẹp bằng cách tăng $L$, cập nhật trạng thái gia tăng trong $O(1)$ mỗi lần dịch chuyển.",
        },
        {
          term: "Tính đơn điệu của đoạn (Segment Monotonicity)",
          definition: "Khi mở rộng đoạn $[L, R] \\to [L, R+1]$, đại lượng cần xét chỉ thay đổi theo một chiều (ví dụ tổng luôn tăng khi các phần tử dương).",
        },
      ],
      intuitionFirst:
        "Giả sử bạn đọc một dãy sách có thời gian đọc từng cuốn là $a_1, a_2, \\dots, a_N > 0$ và bạn có tối đa $T$ phút (bài Codeforces 279B — Books). Nếu bắt đầu từ cuốn $L = 1$ bạn đọc được xa nhất tới cuốn $R = 5$, thì khi chuyển sang bắt đầu từ cuốn $L = 2$, tổng thời gian đoạn $[2, 5]$ CHẮC CHẮN nhỏ hơn đoạn $[1, 5]$, nên bạn KHÔNG BAO GIỜ phải kéo $R$ lùi lại nhỏ hơn $5$! Do $L$ và $R$ chỉ tiến về phía trước, tổng số bước dịch chuyển tối đa là $2N = O(N)$.",
      stepByStepIdea: [
        {
          heading: "1. Mô hình Cửa sổ trượt chuẩn (Mở rộng R, co L)",
          tier: "foundation",
          content:
            "Đặt `L = 0, curSum = 0, best = 0`. Cho `R` chạy từ `0` đến `n - 1`:\n1) Thêm `a[R]` vào cửa sổ (`curSum += a[R]`).\n2) Trong khi cửa sổ bị vi phạm (`curSum > T`), loại `a[L]` và tăng `L` (`curSum -= a[L]; ++L;`).\n3) Cập nhật đáp án `best = max(best, R - L + 1)`.",
        },
        {
          heading: "2. Hai con trỏ ngược chiều (2Sum trên mảng đã sắp xếp)",
          tier: "foundation",
          content:
            "Sắp xếp các cặp `(giá trị, chỉ số gốc)` tăng dần. Đặt `L = 0, R = n - 1`:\n• Nếu `a[L] + a[R] == X`: tìm thấy!\n• Nếu `a[L] + a[R] < X`: tổng quá nhỏ, vì `a[R]` đã lớn nhất có thể nên `a[L]` không thể ghép với bất kỳ phần tử nào trong `[L+1..R]` $\\Rightarrow$ loại `L` (`++L`).\n• Ngược lại (`> X`): loại `R` (`--R`).",
        },
        {
          heading: "3. Cảnh báo sống còn: Khi nào Sliding Window SAI?",
          tier: "advanced",
          content:
            "Nếu mảng **chứa số âm**, khi `curSum > T`, mở rộng thêm `R` về phía sau CÓ THỂ gặp số âm làm tổng giảm xuống $\\le T$ trở lại! Vì mất tính đơn điệu, Sliding Window sẽ bỏ sót nghiệm đúng. Khi có số âm và hỏi tổng bằng $K$, hãy chuyển sang **Prefix Sum + Hash Map (Phase 2)**.",
        },
      ],
      concreteWorkedExample: {
        inputDescription: "A = [3, 1, 2, 1], T = 5. Tìm độ dài đoạn con liên tiếp dài nhất có tổng <= 5.",
        walkthrough:
          "• R=0 (val 3): [3], sum=3 <= 5, best=1.\n• R=1 (val 1): [3,1], sum=4 <= 5, best=2.\n• R=2 (val 2): [3,1,2], sum=6 > 5 -> co L=0 (bỏ 3), còn [1,2], sum=3 <= 5, best=2.\n• R=3 (val 1): [1,2,1], sum=4 <= 5 -> độ dài 3, best=3!",
        finalResult: "Độ dài tối đa = 3 (đoạn [1, 2, 1]).",
      },
    },
    simulation: {
      visualizerType: "array_pointers",
      title: "Mô phỏng Sliding Window tìm đoạn dài nhất có tổng <= 5",
      sampleInput: "A = [3, 1, 2, 1], T = 5",
      steps: [
        {
          stepIndex: 0,
          title: "R = 0: Thêm A[0]=3",
          explanation: "sum = 3 <= 5 (hợp lệ), cửa sổ [0..0], best = 1.",
          variables: { L: 0, R: 0, sum: 3, best: 1 },
          arrayState: [
            { index: 0, value: 3, label: "L,R", highlight: "window" },
            { index: 1, value: 1, highlight: "default" },
            { index: 2, value: 2, highlight: "default" },
            { index: 3, value: 1, highlight: "default" },
          ],
        },
        {
          stepIndex: 1,
          title: "R = 1: Thêm A[1]=1",
          explanation: "sum = 4 <= 5 (hợp lệ), cửa sổ [0..1], best = 2.",
          variables: { L: 0, R: 1, sum: 4, best: 2 },
          arrayState: [
            { index: 0, value: 3, label: "L", highlight: "window" },
            { index: 1, value: 1, label: "R", highlight: "window" },
            { index: 2, value: 2, highlight: "default" },
            { index: 3, value: 1, highlight: "default" },
          ],
        },
        {
          stepIndex: 2,
          title: "R = 2: Thêm A[2]=2 -> sum = 6 > 5 -> Co L lên 1",
          explanation: "Tổng vượt 5, loại A[0]=3 và tăng L=1. Cửa sổ còn [1..2], sum = 3 <= 5.",
          variables: { L: 1, R: 2, sum: 3, best: 2 },
          arrayState: [
            { index: 0, value: 3, highlight: "eliminated" },
            { index: 1, value: 1, label: "L", highlight: "window" },
            { index: 2, value: 2, label: "R", highlight: "window" },
            { index: 3, value: 1, highlight: "default" },
          ],
        },
        {
          stepIndex: 3,
          title: "R = 3: Thêm A[3]=1 -> Đạt độ dài tối ưu 3!",
          explanation: "Cửa sổ [1..3] có sum = 4 <= 5, độ dài 3 -> best = 3.",
          variables: { L: 1, R: 3, sum: 4, best: 3 },
          arrayState: [
            { index: 0, value: 3, highlight: "eliminated" },
            { index: 1, value: 1, label: "L", highlight: "found" },
            { index: 2, value: 2, highlight: "found" },
            { index: 3, value: 1, label: "R", highlight: "found" },
          ],
        },
      ],
    },
    codeVariants: [
      {
        id: "sliding-window-books",
        label: "Sliding Window O(N) — Đoạn dài nhất có tổng <= T (CF 279B Books)",
        description: "Mỗi con trỏ L và R chạy tối đa N lần.",
        cpp17Code: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    long long limit;
    if (!(cin >> n >> limit)) return 0;

    vector<long long> a(n);
    for (int i = 0; i < n; ++i) cin >> a[i];

    int l = 0, best = 0;
    long long curSum = 0;
    for (int r = 0; r < n; ++r) {
        curSum += a[r];
        while (l <= r && curSum > limit) {
            curSum -= a[l];
            ++l;
        }
        best = max(best, r - l + 1);
    }

    cout << best << '\\n';
    return 0;
}`,
        lineAnnotations: [
          { lines: "21-24", explanation: "Dù while nằm trong for, biến l chỉ tăng tối đa n lần trên toàn bộ chương trình -> tổng số bước <= 2n = O(N)." },
        ],
        keyVariables: [
          { name: "l, r", role: "Biên trái và biên phải của cửa sổ hiện tại." },
          { name: "curSum", role: "Tổng các phần tử trong đoạn [l..r]." },
        ],
        commonPitfalls: [
          {
            bug: "Áp dụng đoạn code này khi mảng có phần tử âm",
            whyWrong: "Không đảm bảo tính đơn điệu của curSum khi co/giãn cửa sổ.",
            fix: "Chỉ dùng Sliding Window tổng khi a[i] >= 0; nếu có số âm dùng Prefix Sum + Hash Map hoặc Binary Search trên Prefix Min.",
          },
        ],
      },
      {
        id: "two-pointers-2sum",
        label: "Two Pointers ngược chiều — Sum of Two Values (CSES 1640)",
        description: "Lưu kèm chỉ số gốc rồi sắp xếp và khép 2 đầu L, R.",
        cpp17Code: `#include <algorithm>
#include <iostream>
#include <utility>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    long long x;
    if (!(cin >> n >> x)) return 0;

    vector<pair<long long, int>> a(n);
    for (int i = 0; i < n; ++i) {
        cin >> a[i].first;
        a[i].second = i + 1; // Lưu chỉ số gốc 1-based
    }
    sort(a.begin(), a.end());

    int l = 0, r = n - 1;
    while (l < r) {
        long long s = a[l].first + a[r].first;
        if (s == x) {
            cout << a[l].second << ' ' << a[r].second << '\\n';
            return 0;
        }
        if (s < x) ++l;
        else --r;
    }

    cout << "IMPOSSIBLE\\n";
    return 0;
}`,
        lineAnnotations: [
          { lines: "18", explanation: "Bắt buộc lưu chỉ số gốc trước khi sort vì sort sẽ làm xáo trộn thứ tự ban đầu." },
        ],
        keyVariables: [
          { name: "a[i]", role: "Cặp {giá trị, vị trí ban đầu}." },
        ],
        commonPitfalls: [
          {
            bug: "Quên lưu chỉ số gốc trước khi sort hoặc dùng điều kiện while (l <= r)",
            whyWrong: "Nếu l == r thì một phần tử sẽ tự cộng với chính nó (trùng chỉ số)!",
            fix: "Luôn dùng điều kiện chặt while (l < r).",
          },
        ],
      },
    ],
    analysis: {
      timeComplexity: "Sliding Window: O(N); Two Pointers có sort: O(N log N)",
      timeDerivation: "Mỗi bước vòng lặp tăng r (tối đa N lần) hoặc tăng l (tối đa N lần) -> tổng thao tác <= 2N = O(N).",
      spaceComplexity: "O(N) để lưu mảng đầu vào",
      spaceDerivation: "Cửa sổ trượt chỉ thêm O(1) biến phụ.",
      correctnessProof: "Với mỗi biên phải r, l dừng lại ở chỉ số nhỏ nhất sao cho Sum(l, r) <= T. Mọi l' < l đều có Sum(l', r) > T, nên [l, r] là đoạn hợp lệ dài nhất kết thúc tại r.",
      applicabilityConditions: ["Tính chất đoạn phải đơn điệu khi thêm/bớt phần tử ở hai đầu."],
      limitationsAndCounterexamples: ["Thất bại với mảng có số âm (ví dụ A = [5, -4, 2], T = 3: tại R=0 tổng 5>3, cửa sổ đẩy L=1 bỏ mất đoạn [5, -4, 2] có tổng = 3!)."],
    },
    comparison: [
      {
        algorithm: "Sliding Window",
        coreIdea: "Dịch chuyển hai biên L, R đơn điệu",
        timeComplexity: "O(N)",
        spaceComplexity: "O(1) phụ",
        pros: "Nhanh nhất, code ngắn gọn",
        cons: "Chỉ đúng khi có tính đơn điệu (a[i] >= 0)",
        whenToUse: "Mảng không âm, đếm phần tử phân biệt trong đoạn",
      },
      {
        algorithm: "Prefix Sum + Binary Search",
        coreIdea: "Với mỗi L, chặt nhị phân tìm R xa nhất",
        timeComplexity: "O(N log N)",
        spaceComplexity: "O(N)",
        pros: "Mở rộng được sang bài toán truy vấn nhiều vị trí bất kỳ",
        cons: "Chậm hơn O(N) một nhân tử log N",
        whenToUse: "Khi mảng không âm và cần trả lời truy vấn độc lập",
      },
    ],
    problemSlugs: [
      "cf-books-two-pointers",
      "cses-sum-of-two-values",
      "cses-sum-of-three-values",
      "cses-subarray-sums-1",
      "hsg-tp-at-most-k-distinct",
      "hsg-tp-negative-bug-hunt",
      "hsg-tp-shortest-subarray-ge-s",
      "hsg-tp-merge-sorted",
      "hsg-tp-count-pairs-diff",
      "hsg-tp-three-arrays-closest",
    ],
  },

  // ===================== 6. MODULAR ARITHMETIC & FAST EXPONENTIATION =====================
  {
    topicId: "t-1-7",
    topicSlug: "number-theory-mod",
    version: "1.0.0",
    tier: "foundation",
    intro: {
      problemSolved:
        "Nhiều bài toán đếm tổ hợp hoặc lũy thừa cho đáp án khổng lồ (như $2^{10^9}$), nên đề bài yêu cầu in kết quả theo modulo $M$ (thường $M = 10^9 + 7$ hoặc $998\\,244\\,353$). Làm sao tính $a^b \\bmod M$ khi $b = 10^{18}$ và làm sao thực hiện phép chia $\\frac{A}{B} \\bmod M$?",
      whyLearn:
        "Số học Modulo và Lũy thừa nhị phân là nền tảng cho Tổ hợp $C_n^k \\bmod p$ (Phase 2), String Hashing (Phase 6), Nhân ma trận (Phase 6) và hầu hết các bài Quy hoạch động đếm số cách trong đề HSGQG.",
      whenToUse: [
        "Tính $a^b \\bmod M$ với $b$ lên đến $10^{18}$.",
        "Tính nghịch đảo modulo $a^{-1} \\bmod p$ khi $p$ là số nguyên tố (để chia modulo).",
        "Tính $a^{b^c} \\bmod p$ bằng Định lý Fermat nhỏ.",
      ],
      problemPatterns: [
        "Binary Exponentiation (Lũy thừa nhị phân) trên số nguyên và mở rộng lên ma trận.",
        "Tính $C_n^k \\bmod (10^9+7)$ bằng mảng giai thừa và nghịch đảo giai thừa.",
        "Xử lý hiệu modulo âm `((a - b) % M + M) % M`.",
      ],
    },
    theory: {
      glossary: [
        {
          term: "Đồng dư thức (Congruence)",
          definition: "$a \\equiv b \\pmod M$ nghĩa là $a - b$ chia hết cho $M$.",
        },
        {
          term: "Nghịch đảo Modulo (Modular Multiplicative Inverse)",
          definition: "Số nguyên $x \\in [0, M-1]$ sao cho $a \\cdot x \\equiv 1 \\pmod M$. Tồn tại khi và chỉ khi $\\gcd(a, M) = 1$.",
        },
        {
          term: "Định lý Fermat nhỏ (Fermat's Little Theorem)",
          definition: "Nếu $p$ là số nguyên tố và $a$ không chia hết cho $p$, thì $a^{p-1} \\equiv 1 \\pmod p$, suy ra $a^{-1} \\equiv a^{p-2} \\pmod p$.",
        },
      ],
      intuitionFirst:
        "Để tính $3^{13}$, bạn không cần nhân 13 lần! Hãy viết số mũ $13$ ở hệ nhị phân: $13 = 8 + 4 + 1 = (1101)_2$. Khi đó $3^{13} = 3^8 \\cdot 3^4 \\cdot 3^1$. Ta chỉ cần bình phương liên tiếp $3^1 \\to 3^2 \\to 3^4 \\to 3^8$ rồi nhân những lũy thừa tương ứng với bit `1` của số mũ. Với $b = 10^{18}$, số bit nhị phân chỉ là 60, nên chỉ cần đúng **60 bước**!",
      stepByStepIdea: [
        {
          heading: "1. Quy tắc phép toán Modulo an toàn trong C++17",
          tier: "foundation",
          content:
            "• Cộng: `(a + b) % M`\n• Trừ (tránh kết quả âm trong C++): `((a - b) % M + M) % M`\n• Nhân (tránh tràn `int`): `(1LL * (a % M) * (b % M)) % M`\n• **Tuyệt đối SAI**: `(a / b) % M != ((a % M) / (b % M)) % M`!",
        },
        {
          heading: "2. Lũy thừa nhị phân (Fast Exponentiation) lặp",
          tier: "foundation",
          content:
            "Khởi tạo `res = 1`, `base = a % M`. Chừng nào `exp > 0`:\n• Nếu `exp` lẻ (`exp & 1`): `res = (res * base) % M`.\n• Bình phương cơ số: `base = (base * base) % M`.\n• Dịch phải số mũ: `exp >>= 1`.",
        },
        {
          heading: "3. Lũy thừa tầng a^(b^c) mod p (CSES Exponentiation II)",
          tier: "advanced",
          content:
            "Vì $p$ nguyên tố, theo Fermat nhỏ $a^{p-1} \\equiv 1 \\pmod p$ (khi $p \\nmid a$), nên ta tính số mũ $e = b^c \\bmod (p - 1)$ TRƯỚC, sau đó mới tính $a^e \\bmod p$! (Lưu ý trường hợp quy ước $0^0 = 1$).",
        },
      ],
      concreteWorkedExample: {
        inputDescription: "Tính $3^{13} \\bmod 100$.",
        walkthrough:
          "• Khởi tạo `res = 1, base = 3, exp = 13 (1101_2)`.\n• Bit 0 = 1: `res = 1*3 = 3`, `base = 9`, `exp = 6`.\n• Bit 1 = 0: `res = 3`, `base = 81`, `exp = 3`.\n• Bit 2 = 1: `res = 3*81 % 100 = 43`, `base = 81*81 % 100 = 61`, `exp = 1`.\n• Bit 3 = 1: `res = 43*61 % 100 = 23`, `base = 21`, `exp = 0`.",
        finalResult: "3^13 mod 100 = 23 (kiểm tra: 3^13 = 1,594,323 ≡ 23 mod 100).",
      },
    },
    simulation: {
      visualizerType: "trace_table",
      title: "Bảng mô phỏng Lũy thừa nhị phân tính 3^13 mod 100",
      sampleInput: "a = 3, b = 13 (1101_2), M = 100",
      steps: [
        { stepIndex: 0, title: "Khởi tạo", explanation: "exp = 13 (nhị phân 1101), res = 1, base = 3.", variables: { exp: "13 (1101)", "exp & 1": 1, base: 3, res: 1 } },
        { stepIndex: 1, title: "Bước 1 (bit 1)", explanation: "exp lẻ -> nhân res với 3 -> res = 3; bình phương base = 9; exp >>= 1 thành 6.", variables: { exp: "6 (110)", "exp & 1": 0, base: 9, res: 3 } },
        { stepIndex: 2, title: "Bước 2 (bit 0)", explanation: "exp chẵn -> giữ nguyên res = 3; bình phương base = 81; exp >>= 1 thành 3.", variables: { exp: "3 (11)", "exp & 1": 1, base: 81, res: 3 } },
        { stepIndex: 3, title: "Bước 3 (bit 1)", explanation: "exp lẻ -> res = 3*81 % 100 = 43; base = 81*81 % 100 = 61; exp = 1.", variables: { exp: "1 (1)", "exp & 1": 1, base: 61, res: 43 } },
        { stepIndex: 4, title: "Bước 4 (bit 1) -> Kết thúc", explanation: "exp lẻ -> res = 43*61 % 100 = 23; exp = 0 -> Trả về 23.", variables: { exp: "0", "exp & 1": 0, base: 21, res: 23 } },
      ],
    },
    codeVariants: [
      {
        id: "fast-exp-std",
        label: "Lũy thừa nhị phân & Nghịch đảo Modulo chuẩn C++17",
        description: "Chạy trong O(log b), hỗ trợ cả tính C(n, k) mod 10^9+7.",
        cpp17Code: `#include <iostream>
using namespace std;

static constexpr long long MOD = 1'000'000'007LL;

long long modPow(long long base, long long exp, long long mod = MOD) {
    long long res = 1;
    base %= mod;
    if (base < 0) base += mod;
    while (exp > 0) {
        if (exp & 1LL) res = (res * base) % mod;
        base = (base * base) % mod;
        exp >>= 1LL;
    }
    return res;
}

long long modInv(long long a, long long primeMod = MOD) {
    return modPow(a, primeMod - 2, primeMod);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int t;
    if (!(cin >> t)) return 0;
    while (t--) {
        long long a, b;
        cin >> a >> b;
        cout << modPow(a, b) << '\\n';
    }
    return 0;
}`,
        lineAnnotations: [
          { lines: "8-9", explanation: "Chuẩn hóa base về [0, mod - 1] trước khi nhân để tránh tràn số hoặc modulo âm." },
          { lines: "18-20", explanation: "Nghịch đảo modulo bằng Fermat nhỏ, CHỈ đúng khi primeMod là số nguyên tố và a % primeMod != 0." },
        ],
        keyVariables: [
          { name: "res", role: "Tích các lũy thừa ứng với bit 1 của exp." },
          { name: "base", role: "Lưu giá trị a^(2^k) mod M tại bước k." },
        ],
        commonPitfalls: [
          {
            bug: "Dùng modPow(a, m - 2, m) khi m KHÔNG phải số nguyên tố (ví dụ m = 10^9)",
            whyWrong: "Định lý Fermat nhỏ chỉ đúng với số nguyên tố p.",
            fix: "Với m hợp số (và gcd(a, m) == 1), dùng Extended Euclidean Algorithm (Phase 6).",
          },
          {
            bug: "Nhân res * base khi mod > 3×10^9",
            whyWrong: "Tích 2 số cỡ 10^10 sẽ tràn long long (~9.2×10^18).",
            fix: "Dùng kiểu __int128 trên GCC 64-bit: (long long)((__int128)res * base % mod).",
          },
        ],
      },
      {
        id: "fast-exp-tower",
        label: "Lũy thừa tầng a^(b^c) mod (10^9+7) — CSES Exponentiation II",
        description: "Áp dụng Định lý Fermat nhỏ giảm số mũ theo (MOD - 1).",
        cpp17Code: `#include <iostream>
using namespace std;

static constexpr long long MOD = 1'000'000'007LL;

long long modPow(long long base, long long exp, long long mod) {
    long long res = 1;
    base %= mod;
    while (exp > 0) {
        if (exp & 1LL) res = (res * base) % mod;
        base = (base * base) % mod;
        exp >>= 1LL;
    }
    return res;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int t;
    if (!(cin >> t)) return 0;
    while (t--) {
        long long a, b, c;
        cin >> a >> b >> c;
        long long e = modPow(b, c, MOD - 1);
        cout << modPow(a, e, MOD) << '\\n';
    }
    return 0;
}`,
        lineAnnotations: [
          { lines: "26-27", explanation: "Số mũ b^c được rút gọn theo MOD - 1 (vì MOD là số nguyên tố), rồi mới tính a^e mod MOD." },
        ],
        keyVariables: [
          { name: "e", role: "Số mũ rút gọn b^c mod (MOD - 1)." },
        ],
        commonPitfalls: [
          {
            bug: "Tính e = modPow(b, c, MOD) thay vì MOD - 1",
            whyWrong: "Sai định lý Fermat nhỏ! Chu kỳ lũy thừa modulo p nguyên tố là p - 1 chứ không phải p.",
            fix: "Luôn lấy số mũ theo MOD - 1.",
          },
        ],
      },
    ],
    analysis: {
      timeComplexity: "O(log b)",
      timeDerivation: "Mỗi vòng lặp dịch phải exp 1 bit, lặp tối đa ⌊log2 b⌋ + 1 lần.",
      spaceComplexity: "O(1)",
      spaceDerivation: "Cài đặt vòng lặp không tốn ngăn xếp đệ quy.",
      correctnessProof: "Biểu diễn nhị phân b = ∑ k_i · 2^i (k_i ∈ {0, 1}) kéo theo a^b = ∏_{k_i = 1} a^(2^i). Phép nhân giữ nguyên quan hệ đồng dư theo mod M.",
      applicabilityConditions: ["Mọi phép toán có tính kết hợp (nhân số nguyên, nhân ma trận, hợp ánh xạ)."],
      limitationsAndCounterexamples: ["Nếu M > 3×10^9 thì (a * b) tràn long long -> phải dùng __int128 hoặc phép nhân Ấn Độ (binary multiplication)."],
    },
    comparison: [
      {
        algorithm: "Nhân lặp b lần",
        coreIdea: "Chạy vòng for i = 1..b",
        timeComplexity: "O(b)",
        spaceComplexity: "O(1)",
        pros: "Đơn giản",
        cons: "TLE ngay khi b > 10^8",
        whenToUse: "Không bao giờ dùng trong thi đấu khi có lũy thừa nhị phân",
      },
      {
        algorithm: "Fast Exponentiation",
        coreIdea: "Phân tách nhị phân số mũ",
        timeComplexity: "O(log b)",
        spaceComplexity: "O(1)",
        pros: "Xử lý được b = 10^18 chỉ trong 60 bước",
        cons: "Cần cẩn thận tràn số khi mod > 3×10^9",
        whenToUse: "Mọi bài lũy thừa, nghịch đảo modulo, nhân ma trận",
      },
    ],
    problemSlugs: [
      "cses-exponentiation",
      "cses-exponentiation-2",
      "hsg-mod-subtract-bug",
      "hsg-sieve-prime-count",
      "hsg-ncr-mod-queries",
      "hsg-gcd-lcm-safe",
      "hsg-spf-factorization",
      "hsg-mod-big-mul-128",
      "hsg-fermat-tower-edge",
      "hsg-divisor-sum-harmonic",
    ],
  },
];
