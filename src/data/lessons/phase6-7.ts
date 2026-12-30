import type { LessonDocument } from "@/types/curriculum";

export const PHASE_6_7_LESSONS: LessonDocument[] = [
  // ===================== 19. STRING HASHING & KMP =====================
  {
    topicId: "t-6-1",
    topicSlug: "string-hashing-kmp",
    version: "1.0.0",
    tier: "advanced",
    intro: {
      problemSolved:
        "Cho văn bản $T$ độ dài $N \\le 10^6$ và xâu mẫu $P$ độ dài $M \\le 10^6$. Làm sao đếm mọi vị trí xuất hiện của $P$ trong $T$, hoặc so sánh hai xâu con bất kỳ $S[l_1..r_1]$ và $S[l_2..r_2]$ chỉ trong **$O(1)$** thay vì $O(N)$?",
      whyLearn:
        "Xử lý xâu (Strings) là mảng chuyên sâu rất hay xuất hiện trong đề thi HSGQG. **KMP** cho lời giải tất định $O(N + M)$ tuyệt đối, còn **Rolling Hash (Double Hash)** là công cụ đa năng giúp so sánh xâu con $O(1)$, tìm xâu đối xứng dài nhất bằng Binary Search và giải nhanh nhiều bài xâu khó trong phòng thi.",
      whenToUse: [
        "Tìm kiếm mẫu, tìm chu kỳ nhỏ nhất của xâu, xây dựng Automaton KMP $\\Rightarrow$ dùng **KMP**.",
        "So sánh nhanh hàng trăm nghìn cặp xâu con, đếm xâu con phân biệt, kết hợp Binary Search tìm LCP của hai hậu tố trong $O(\\log N)$ $\\Rightarrow$ dùng **Double Rolling Hash**.",
      ],
      problemPatterns: [
        "String Matching (CSES 1753).",
        "Tìm xâu vừa là tiền tố, vừa là hậu tố, vừa xuất hiện ở giữa (CF 126B Password).",
        "So sánh thứ tự từ điển 2 xâu con trong $O(\\log N)$ bằng Rolling Hash + Binary Search.",
      ],
    },
    theory: {
      glossary: [
        {
          term: "Hàm tiền tố KMP (Prefix Function $\\pi[i]$)",
          definition: "Độ dài lớn nhất của tiền tố thực sự (ngắn hơn $i+1$) của $S[0..i]$ mà đồng thời cũng là hậu tố của $S[0..i]$.",
          example: "Với S = 'ababa': π = [0, 0, 1, 2, 3].",
        },
        {
          term: "Polynomial Rolling Hash",
          definition: "Ánh xạ xâu $S[1..n]$ thành số nguyên $\\sum_{i=1}^n S[i] \\cdot B^{n-i} \\bmod M$. Mã băm đoạn $[l, r]$ tính trong $O(1)$: `(H[r] - H[l-1] * powB[r - l + 1]) mod M`.",
        },
        {
          term: "Hash Collision (Đụng độ băm)",
          definition: "Hai xâu khác nhau cho cùng giá trị Hash. Theo Nghịch lý Ngày sinh (Birthday Paradox), dùng 1 modulo $10^9+7$ khi so sánh nhiều cặp có xác suất đụng độ đáng kể $\\Rightarrow$ **BẮT BUỘC dùng Double Hash** (2 modulo nguyên tố lớn khác nhau)!",
        },
      ],
      intuitionFirst:
        "Trong thuật toán khớp mẫu ngây thơ, khi so khớp $P$ tới ký tự thứ 10 rồi gặp sai khác, ta vứt bỏ hết công sức và lùi lại thử từ vị trí kế tiếp. **KMP** thông minh hơn: nó nhận ra rằng đoạn đã khớp trước đó có một **hậu tố trùng với tiền tố của $P$** (lưu sẵn trong $\\pi[j - 1]$), nên ta nhảy thẳng con trỏ `j = pi[j - 1]` mà KHÔNG BAO GIỜ lùi con trỏ `i` trên văn bản $T$! Vì `j` chỉ tăng tối đa $N$ lần và mỗi bước nhảy giảm `j` ít nhất 1, tổng số bước nhảy toàn chương trình không vượt quá $N$ $\\Rightarrow$ tổng thời gian $O(N + M)$!",
      stepByStepIdea: [
        {
          heading: "1. Thuật toán KMP chuẩn 10 dòng",
          tier: "foundation",
          content:
            "Xây mảng `pi` cho xâu `S`: đặt `pi[0] = 0`. Cho `i = 1..n-1`:\n• `int j = pi[i - 1];`\n• `while (j > 0 && s[i] != s[j]) j = pi[j - 1];`\n• `if (s[i] == s[j]) ++j;`\n• `pi[i] = j;`\nĐể tìm mọi vị trí của `P` trong `T`: tạo xâu `P + '#' + T` (với `#` không xuất hiện trong bảng chữ cái) rồi đếm mọi vị trí có `pi[i] == P.size()`!",
        },
        {
          heading: "2. Double Rolling Hash chống mọi bộ test Anti-Hash",
          tier: "advanced",
          content:
            "Chọn 2 cặp `(Base, Mod)` độc lập, ví dụ `(311, 10^9 + 7)` và `(313, 10^9 + 9)` (hoặc sinh `Base` ngẫu nhiên bằng `mt19937` theo đồng hồ thời gian). Hai xâu con được coi là bằng nhau khi và chỉ khi **cả hai giá trị hash `(h1, h2)` đều bằng nhau** — xác suất sai nhỏ hơn $10^{-18}$!",
        },
      ],
      concreteWorkedExample: {
        inputDescription: "Tính mảng π cho S = 'ababcabab'.",
        walkthrough:
          "• i=0 ('a'): π[0]=0\n• i=1 ('b'): π[1]=0\n• i=2 ('a'): khớp S[0]='a' -> π[2]=1\n• i=3 ('b'): khớp S[1]='b' -> π[3]=2\n• i=4 ('c'): không khớp S[2]='a' -> nhảy j=π[1]=0 -> π[4]=0\n• i=5..8 ('abab'): khớp lần lượt -> π[5..8] = [1, 2, 3, 4].",
        finalResult: "π = [0, 0, 1, 2, 0, 1, 2, 3, 4].",
      },
    },
    simulation: {
      visualizerType: "array_pointers",
      title: "Mô phỏng tính mảng Prefix Function π của KMP trên 'ababcabab'",
      sampleInput: "S = \"ababcabab\"",
      steps: [
        {
          stepIndex: 0,
          title: "Khởi tạo i=0..3 ('abab') -> π = [0, 0, 1, 2]",
          explanation: "Tiền tố 'ab' trùng hậu tố 'ab' tại vị trí 3 -> π[3] = 2.",
          variables: { i: 3, j: 2, char: "'b'", "pi[3]": 2 },
          arrayState: [
            { index: 0, value: "a", label: "0", highlight: "sorted" },
            { index: 1, value: "b", label: "0", highlight: "sorted" },
            { index: 2, value: "a", label: "1", highlight: "window" },
            { index: 3, value: "b", label: "2", highlight: "active" },
            { index: 4, value: "c", label: "?", highlight: "default" },
            { index: 5, value: "a", label: "?", highlight: "default" },
          ],
        },
        {
          stepIndex: 1,
          title: "i = 4 ('c'): Không khớp S[2]='a' -> Nhảy ngược j = π[1] = 0",
          explanation: "Không có tiền tố nào kết thúc bằng 'c' -> π[4] = 0.",
          variables: { i: 4, char: "'c'", fallback: "j: 2 -> 0", "pi[4]": 0 },
          arrayState: [
            { index: 0, value: "a", label: "0", highlight: "default" },
            { index: 1, value: "b", label: "0", highlight: "default" },
            { index: 2, value: "a", label: "1", highlight: "eliminated" },
            { index: 3, value: "b", label: "2", highlight: "default" },
            { index: 4, value: "c", label: "0", highlight: "pivot" },
            { index: 5, value: "a", label: "?", highlight: "default" },
          ],
        },
        {
          stepIndex: 2,
          title: "i = 5..8 ('abab') -> π tăng liên tiếp 1, 2, 3, 4!",
          explanation: "Hậu tố 'abab' khớp hoàn toàn tiền tố độ dài 4 của S!",
          variables: { i: 8, "pi[5..8]": "[1, 2, 3, 4]", longestBorder: "\"abab\" (len 4)" },
          arrayState: [
            { index: 0, value: "a", label: "0", highlight: "found" },
            { index: 1, value: "b", label: "0", highlight: "found" },
            { index: 2, value: "a", label: "1", highlight: "found" },
            { index: 3, value: "b", label: "2", highlight: "found" },
            { index: 4, value: "c", label: "0", highlight: "default" },
            { index: 5, value: "a", label: "1", highlight: "window" },
            { index: 6, value: "b", label: "2", highlight: "window" },
            { index: 7, value: "a", label: "3", highlight: "window" },
            { index: 8, value: "b", label: "4", highlight: "active" },
          ],
        },
      ],
    },
    codeVariants: [
      {
        id: "kmp-cses-1753",
        label: "KMP chuẩn C++17 — O(N + M) tất định (CSES 1753 String Matching)",
        description: "Tính mảng prefix function cho P + '#' + T.",
        cpp17Code: `#include <iostream>
#include <string>
#include <vector>
using namespace std;

vector<int> prefixFunction(const string& s) {
    int n = static_cast<int>(s.size());
    vector<int> pi(n, 0);
    for (int i = 1; i < n; ++i) {
        int j = pi[i - 1];
        while (j > 0 && s[i] != s[j]) j = pi[j - 1];
        if (s[i] == s[j]) ++j;
        pi[i] = j;
    }
    return pi;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    string text, pattern;
    if (!(cin >> text >> pattern)) return 0;

    string combined = pattern + '#' + text;
    vector<int> pi = prefixFunction(combined);

    int m = static_cast<int>(pattern.size());
    int matches = 0;
    for (int i = m + 1; i < static_cast<int>(combined.size()); ++i) {
        if (pi[i] == m) ++matches;
    }

    cout << matches << '\\n';
    return 0;
}`,
        lineAnnotations: [
          { lines: "11", explanation: "Nhảy về tiền tố dài nhất nhỏ hơn khớp với hậu tố hiện tại -> tổng số lần nhảy toàn vòng for <= n." },
          { lines: "25", explanation: "Ký tự ngăn cách '#' đảm bảo giá trị pi không bao giờ vượt quá độ dài của pattern." },
        ],
        keyVariables: [
          { name: "pi[i]", role: "Độ dài border (tiền tố = hậu tố thực sự) dài nhất tại vị trí i." },
        ],
        commonPitfalls: [
          {
            bug: "Không chèn ký tự phân cách '#' giữa pattern và text",
            whyWrong: "pi[i] có thể kéo dài vượt quá |pattern| gây đếm thiếu hoặc sai vị trí khớp.",
            fix: "Luôn chèn ký tự sentinel không nằm trong bảng chữ cái của dữ liệu.",
          },
        ],
      },
      {
        id: "double-rolling-hash",
        label: "Double Rolling Hash C++17 — So sánh xâu con bất kỳ trong O(1)",
        description: "Dùng 2 modulo nguyên tố lớn 10^9+7 và 10^9+9 chống va chạm.",
        cpp17Code: `#include <iostream>
#include <string>
#include <utility>
#include <vector>
using namespace std;

struct DoubleHash {
    static constexpr long long M1 = 1'000'000'007LL;
    static constexpr long long M2 = 1'000'000'009LL;
    static constexpr long long B1 = 311;
    static constexpr long long B2 = 313;

    vector<long long> h1, h2, p1, p2;

    explicit DoubleHash(const string& s) {
        int n = static_cast<int>(s.size());
        h1.assign(n + 1, 0); h2.assign(n + 1, 0);
        p1.assign(n + 1, 1); p2.assign(n + 1, 1);
        for (int i = 0; i < n; ++i) {
            int v = static_cast<unsigned char>(s[i]) + 1;
            h1[i + 1] = (h1[i] * B1 + v) % M1;
            h2[i + 1] = (h2[i] * B2 + v) % M2;
            p1[i + 1] = (p1[i] * B1) % M1;
            p2[i + 1] = (p2[i] * B2) % M2;
        }
    }

    // 1-based inclusive [l, r]
    pair<long long, long long> get(int l, int r) const {
        long long x1 = (h1[r] - h1[l - 1] * p1[r - l + 1]) % M1;
        if (x1 < 0) x1 += M1;
        long long x2 = (h2[r] - h2[l - 1] * p2[r - l + 1]) % M2;
        if (x2 < 0) x2 += M2;
        return {x1, x2};
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    string text, pattern;
    if (!(cin >> text >> pattern)) return 0;

    int n = static_cast<int>(text.size()), m = static_cast<int>(pattern.size());
    if (m > n) { cout << 0 << '\\n'; return 0; }

    DoubleHash ht(text), hp(pattern);
    auto target = hp.get(1, m);
    int ans = 0;
    for (int i = 1; i + m - 1 <= n; ++i) {
        if (ht.get(i, i + m - 1) == target) ++ans;
    }
    cout << ans << '\\n';
    return 0;
}`,
        lineAnnotations: [
          { lines: "30-33", explanation: "Xử lý hiệu modulo âm bằng if (x < 0) x += M để đảm bảo hash luôn nằm trong [0, M-1]." },
        ],
        keyVariables: [
          { name: "h1, h2", role: "Mã băm tiền tố theo 2 cơ số & modulo độc lập." },
        ],
        commonPitfalls: [
          {
            bug: "Chỉ dùng 1 modulo 10^9 + 7 trên các kỳ thi có test anti-hash (Codeforces)",
            whyWrong: "Có thể tạo 2 xâu Thue-Morse gây collision cho 1 modulo cố định -> WA!",
            fix: "Luôn dùng Double Hash (2 modulo khác nhau).",
          },
        ],
      },
    ],
    analysis: {
      timeComplexity: "KMP: O(N + M); Double Hash: Build O(N), Query O(1)",
      timeDerivation: "Trong KMP, giá trị j tăng tối đa 1 ở mỗi bước i (tối đa N lần tăng), mà mỗi vòng while giảm j ít nhất 1 -> tổng số bước while <= N.",
      spaceComplexity: "O(N + M)",
      spaceDerivation: "Mảng pi hoặc mảng h1, h2, p1, p2.",
      correctnessProof: "Với KMP, chuỗi j, pi[j-1], pi[pi[j-1]-1], ... liệt kê đầy đủ theo thứ tự giảm dần MỌI border của tiền tố S[0..i-1], nên phần tử đầu tiên mở rộng được bằng S[i] chắc chắn là border dài nhất của S[0..i].",
      applicabilityConditions: ["Mọi bài khớp xâu và truy vấn so sánh xâu con."],
      limitationsAndCounterexamples: ["Nếu có nhiều mẫu P_1..P_k cùng lúc, chạy KMP k lần tốn O(kN) -> nâng cấp lên Aho-Corasick!"],
    },
    comparison: [
      {
        algorithm: "KMP",
        coreIdea: "Mảng tiền tố π tất định",
        timeComplexity: "O(N + M)",
        spaceComplexity: "O(N + M)",
        pros: "Chính xác 100%, không bao giờ va chạm",
        cons: "Không so sánh trực tiếp 2 đoạn [l1, r1] và [l2, r2] bất kỳ trong O(1)",
        whenToUse: "Khớp mẫu, chu kỳ xâu, border, Automaton DP",
      },
      {
        algorithm: "Double Rolling Hash",
        coreIdea: "Đa thức băm theo 2 modulo",
        timeComplexity: "Build O(N), Query O(1)",
        spaceComplexity: "O(N)",
        pros: "Cực đa năng (so sánh đoạn O(1), Binary Search LCP, Palindrome)",
        cons: "Có xác suất va chạm cực nhỏ (~10^-18 với Double Hash)",
        whenToUse: "Truy vấn so sánh nhiều xâu con hoặc kết hợp Binary Search / Hash Set",
      },
    ],
    problemSlugs: [
      "cses-string-matching",
      "cf-password-kmp",
      "hsg-kmp-min-period",
      "hsg-hash-single-mod-bug",
      "hsg-hash-longest-palindrome-bs",
      "hsg-hash-distinct-substrings",
      "hsg-kmp-automaton-dp",
      "hsg-z-function-matching",
      "hsg-hash-lex-compare-sub",
      "hsg-kmp-two-patterns",
    ],
  },

  // ===================== 20. MAX FLOW & DINIC =====================
  {
    topicId: "t-6-11",
    topicSlug: "max-flow-dinic",
    version: "1.0.0",
    tier: "olympiad",
    intro: {
      problemSolved:
        "Cho mạng vận tải có hướng với khả năng thông qua (capacity) trên từng cạnh, một nguồn $S$ và một đích $T$. Tìm **luồng cực đại (Max Flow)** truyền được từ $S$ tới $T$ và **lát cắt nhỏ nhất (Min Cut)** tách rời $S$ khỏi $T$.",
      whyLearn:
        "Luồng cực đại & Lát cắt nhỏ nhất (Max Flow / Min Cut) là 'vũ khí tối thượng' của HSGQG/IOI: rất nhiều bài toán ghép cặp, phân công, chọn dự án phụ thuộc (Project Selection), cắt cạnh bảo vệ mạng đều quy về một mạng luồng và giải sạch bằng **Thuật toán Dinic**.",
      whenToUse: [
        "Đề bài hỏi lưu lượng tối đa, số đường đi không chung cạnh/không chung đỉnh tối đa, hoặc cặp ghép hai phía cực đại.",
        "Đề bài hỏi chi phí nhỏ nhất để phá hủy/tách tập đối tượng thành 2 nhóm (Min Cut — Định lý Max-Flow Min-Cut).",
      ],
      problemPatterns: [
        "Download Speed (CSES 1694 — Max Flow thuần).",
        "Police Chase (CSES 1695 — Truy vết đúng các cạnh thuộc Lát cắt nhỏ nhất Min Cut).",
        "School Dance (CSES 1696 — Cặp ghép cực đại hai phía giải bằng Dinic trong $O(E\\sqrt{V})$).",
      ],
    },
    theory: {
      glossary: [
        {
          term: "Đồ thị thặng dư (Residual Graph)",
          definition: "Mỗi cạnh xuôi $(u \\to v, c)$ luôn đi kèm một **cạnh ngược** $(v \\to u, 0)$. Khi đẩy thêm luồng $f$ qua $(u \\to v)$, khả năng còn lại của cạnh xuôi giảm $f$ còn cạnh ngược tăng $f$ — cho phép thuật toán 'rút lại' luồng đã đẩy sai để chuyển sang nhánh tối ưu hơn!",
        },
        {
          term: "Đồ thị tầng (Level Graph)",
          definition: "Xây bằng BFS từ $S$ chỉ đi qua các cạnh còn dung lượng $> 0$, gán `level[v] = level[u] + 1`.",
        },
        {
          term: "Luồng chặn (Blocking Flow)",
          definition: "Tập các luồng đẩy dọc theo Level Graph sao cho mọi đường từ $S$ tới $T$ trên Level Graph đều có ít nhất 1 cạnh bão hòa. Nhờ con trỏ `ptr[u]` (Current Arc Optimization), tìm Blocking Flow tốn $O(V \\cdot E)$.",
        },
      ],
      intuitionFirst:
        "Điểm thần kỳ nhất của Max Flow chính là **cạnh ngược (reverse edge)**: nó đóng vai trò nút 'Undo' (hoàn tác). Nếu ban đầu bạn lỡ đẩy 5 đơn vị luồng đi qua một đường làm tắc đường tối ưu khác, đường tăng sau này chỉ cần đi ngược lại trên cạnh ngược để tự động điều hướng lại 5 đơn vị đó mà không cần quay lui vét cạn! Thuật toán **Dinic** đẩy nhanh quá trình này bằng cách xây bản đồ khoảng cách ngắn nhất `level[]` bằng BFS rồi đẩy đồng loạt toàn bộ luồng trên các đường ngắn nhất đó bằng DFS + `ptr[u]`.",
      stepByStepIdea: [
        {
          heading: "1. Quy trình Dinic chuẩn 40 dòng",
          tier: "olympiad",
          content:
            "Lặp chừng nào BFS từ $S$ vẫn tới được $T$ (`level[T] != -1`):\n1) Reset mảng con trỏ cạnh hiện tại `ptr` về `0`.\n2) Gọi `dfs(S, INF)` liên tục cho đến khi trả về `0`, cộng dồn luồng đẩy được vào `totalFlow`.\n3) Trong `dfs(u, pushed)`: dùng tham chiếu `for (int& cid = ptr[u]; cid < adj[u].size(); ++cid)` để **không bao giờ xét lại các cạnh ngõ cụt** trong cùng một phase BFS!",
        },
        {
          heading: "2. Truy vết Lát cắt nhỏ nhất (Min Cut — CSES Police Chase)",
          tier: "olympiad",
          content:
            "Sau khi Dinic dừng (BFS không thể tới $T$ được nữa), gọi $A$ là tập tất cả các đỉnh vẫn tới được từ $S$ trên đồ thị thặng dư (`level[u] != -1`), và $B = V \\setminus A$ (`level[v] == -1`). Tập mọi cạnh gốc $(u \\to v)$ có $u \\in A$ và $v \\in B$ chính là **Lát cắt nhỏ nhất** với tổng dung lượng bằng đúng Max Flow!",
        },
      ],
      concreteWorkedExample: {
        inputDescription: "Mạng 4 đỉnh S=1, T=4: 1->2(3), 1->3(2), 2->3(2), 2->4(2), 3->4(3).",
        walkthrough:
          "• BFS 1: `level = [1:0, 2:1, 3:1, 4:2]`.\n• Blocking flow 1: đẩy 2 qua `1->2->4`, đẩy 2 qua `1->3->4` (tổng = 4).\n• BFS 2 trên mạng thặng dư: `1->2` còn 1, `2->3` còn 2, `3->4` còn 1 -> đường tăng `1->2->3->4` đẩy thêm 1 (tổng = 5).\n• BFS 3: không còn đường từ 1 đến 4 -> Max Flow = 5! Tập $A = \\{1\\}$ vì cả `1->2` và `1->3` đều bão hòa (3+2 = 5).",
        finalResult: "Max Flow = Min Cut = 5.",
      },
    },
    simulation: {
      visualizerType: "graph_traversal",
      title: "Mô phỏng thuật toán Dinic (Level Graph & Blocking Flow) từ S=1 đến T=4",
      sampleInput: "1->2(3), 1->3(2), 2->3(2), 2->4(2), 3->4(3)",
      steps: [
        {
          stepIndex: 0,
          title: "BFS 1: Dựng Level Graph (dist = [0, 1, 1, 2])",
          explanation: "Các đường ngắn nhất dài 2 cạnh: 1->2->4 và 1->3->4.",
          variables: { phase: "BFS 1", levels: "1:0, 2:1, 3:1, 4:2", flow: 0 },
          graphState: {
            nodes: [
              { id: "1", x: 70, y: 110, dist: "L0", state: "current" },
              { id: "2", x: 230, y: 45, dist: "L1", state: "queued" },
              { id: "3", x: 230, y: 175, dist: "L1", state: "queued" },
              { id: "4", x: 390, y: 110, dist: "L2", state: "queued" },
            ],
            edges: [
              { from: "1", to: "2", weight: 3, active: true },
              { from: "1", to: "3", weight: 2, active: true },
              { from: "2", to: "3", weight: 2 },
              { from: "2", to: "4", weight: 2, active: true },
              { from: "3", to: "4", weight: 3, active: true },
            ],
          },
        },
        {
          stepIndex: 1,
          title: "Blocking Flow 1: Đẩy +2 qua 1->2->4 và +2 qua 1->3->4",
          explanation: "Tổng luồng đạt 4. Cạnh 1->2 còn 1, 2->3 còn 2, 3->4 còn 1.",
          variables: { phase: "DFS 1", pushed: "+2 +2 = 4", totalFlow: 4 },
          graphState: {
            nodes: [
              { id: "1", x: 70, y: 110, dist: "L0", state: "visited" },
              { id: "2", x: 230, y: 45, dist: "L1", state: "visited" },
              { id: "3", x: 230, y: 175, dist: "L1", state: "visited" },
              { id: "4", x: 390, y: 110, dist: "L2", state: "visited" },
            ],
            edges: [
              { from: "1", to: "2", weight: 1, relaxed: true },
              { from: "1", to: "3", weight: 0, relaxed: true },
              { from: "2", to: "3", weight: 2 },
              { from: "2", to: "4", weight: 0, relaxed: true },
              { from: "3", to: "4", weight: 1, relaxed: true },
            ],
          },
        },
        {
          stepIndex: 2,
          title: "BFS 2 + DFS 2: Đường tăng mới 1->2->3->4 (+1) -> Max Flow = 5!",
          explanation: "Cạnh 1->2 và 3->4 đều về 0. BFS tiếp theo không chạm được 4 -> Kết thúc với Max Flow = 5!",
          variables: { phase: "BFS 2 / Done", pushed: "+1", totalFlow: 5, minCut: "{(1,2), (1,3)} = 5" },
          graphState: {
            nodes: [
              { id: "1", x: 70, y: 110, dist: "A", state: "current" },
              { id: "2", x: 230, y: 45, dist: "B", state: "visited" },
              { id: "3", x: 230, y: 175, dist: "B", state: "visited" },
              { id: "4", x: 390, y: 110, dist: "B", state: "visited" },
            ],
            edges: [
              { from: "1", to: "2", weight: 0, active: true },
              { from: "1", to: "3", weight: 0, active: true },
              { from: "2", to: "3", weight: 1 },
              { from: "2", to: "4", weight: 0 },
              { from: "3", to: "4", weight: 0 },
            ],
          },
        },
      ],
    },
    codeVariants: [
      {
        id: "dinic-cses-1694",
        label: "Thuật toán Dinic chuẩn C++17 (CSES 1694 Download Speed)",
        description: "Gồm Level Graph BFS, DFS Current-Arc Optimization và truy vết tập cắt A.",
        cpp17Code: `#include <algorithm>
#include <iostream>
#include <limits>
#include <queue>
#include <vector>
using namespace std;

struct Dinic {
    struct Edge {
        int to;
        int rev;
        long long cap;
    };

    int n;
    vector<vector<Edge>> adj;
    vector<int> level, ptr;

    explicit Dinic(int n) : n(n), adj(n + 1), level(n + 1), ptr(n + 1) {}

    void addEdge(int u, int v, long long cap) {
        Edge fwd{v, static_cast<int>(adj[v].size()), cap};
        Edge bwd{u, static_cast<int>(adj[u].size()), 0};
        adj[u].push_back(fwd);
        adj[v].push_back(bwd);
    }

    bool bfs(int s, int t) {
        fill(level.begin(), level.end(), -1);
        queue<int> q;
        level[s] = 0;
        q.push(s);
        while (!q.empty()) {
            int u = q.front();
            q.pop();
            for (const Edge& e : adj[u]) {
                if (e.cap > 0 && level[e.to] == -1) {
                    level[e.to] = level[u] + 1;
                    q.push(e.to);
                }
            }
        }
        return level[t] != -1;
    }

    long long dfs(int u, int t, long long pushed) {
        if (pushed == 0 || u == t) return pushed;
        for (int& cid = ptr[u]; cid < static_cast<int>(adj[u].size()); ++cid) {
            Edge& e = adj[u][cid];
            if (e.cap == 0 || level[e.to] != level[u] + 1) continue;
            long long tr = dfs(e.to, t, min(pushed, e.cap));
            if (tr == 0) continue;
            e.cap -= tr;
            adj[e.to][e.rev].cap += tr;
            return tr;
        }
        return 0;
    }

    long long maxFlow(int s, int t) {
        long long flow = 0;
        constexpr long long INF = numeric_limits<long long>::max() / 4;
        while (bfs(s, t)) {
            fill(ptr.begin(), ptr.end(), 0);
            while (long long pushed = dfs(s, t, INF)) {
                flow += pushed;
            }
        }
        return flow;
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m;
    if (!(cin >> n >> m)) return 0;

    Dinic dinic(n);
    for (int i = 0; i < m; ++i) {
        int u, v;
        long long c;
        cin >> u >> v >> c;
        dinic.addEdge(u, v, c);
    }

    cout << dinic.maxFlow(1, n) << '\\n';
    return 0;
}`,
        lineAnnotations: [
          { lines: "21-26", explanation: "Mỗi cạnh xuôi luôn đi kèm 1 cạnh ngược cap=0 với chỉ số rev trỏ ngược lại chính xác." },
          { lines: "48", explanation: "Tham chiếu int& cid = ptr[u] là chìa khóa giúp Dinic đạt O(V^2 E) thay vì O(V · E^2)." },
        ],
        keyVariables: [
          { name: "level[u]", role: "Khoảng cách BFS từ nguồn S trên đồ thị thặng dư." },
          { name: "ptr[u]", role: "Con trỏ cạnh hiện tại tránh duyệt lại ngõ cụt trong DFS." },
        ],
        commonPitfalls: [
          {
            bug: "Quên dấu tham chiếu & ở for (int& cid = ptr[u]; ...)",
            whyWrong: "Con trỏ ptr[u] không được cập nhật -> DFS duyệt lại vô số nhánh chết gây TLE!",
            fix: "Bắt buộc dùng int& cid = ptr[u].",
          },
          {
            bug: "Dùng int cho biến flow và cap khi dung lượng cạnh tới 10^9",
            whyWrong: "Tổng luồng cực đại có thể lên tới M × 10^9 vượt xa int!",
            fix: "Luôn dùng long long cho cap và flow.",
          },
        ],
      },
      {
        id: "dinic-bipartite",
        label: "Ứng dụng Dinic giải Cặp ghép hai phía cực đại O(E√V) (CSES 1696 School Dance)",
        description: "Nối nguồn S tới tập trái (cap=1), tập trái sang phải (cap=1), tập phải tới T (cap=1).",
        cpp17Code: `#include <iostream>
#include <queue>
#include <utility>
#include <vector>
using namespace std;

struct DinicUnit {
    struct Edge { int to, rev, cap; };
    int n;
    vector<vector<Edge>> adj;
    vector<int> level, ptr;
    explicit DinicUnit(int n) : n(n), adj(n), level(n), ptr(n) {}
    void addEdge(int u, int v, int cap) {
        adj[u].push_back({v, static_cast<int>(adj[v].size()), cap});
        adj[v].push_back({u, static_cast<int>(adj[u].size()) - 1, 0});
    }
    bool bfs(int s, int t) {
        fill(level.begin(), level.end(), -1);
        queue<int> q;
        level[s] = 0; q.push(s);
        while (!q.empty()) {
            int u = q.front(); q.pop();
            for (const auto& e : adj[u]) {
                if (e.cap > 0 && level[e.to] == -1) {
                    level[e.to] = level[u] + 1;
                    q.push(e.to);
                }
            }
        }
        return level[t] != -1;
    }
    int dfs(int u, int t, int pushed) {
        if (pushed == 0 || u == t) return pushed;
        for (int& cid = ptr[u]; cid < static_cast<int>(adj[u].size()); ++cid) {
            auto& e = adj[u][cid];
            if (e.cap == 0 || level[e.to] != level[u] + 1) continue;
            int tr = dfs(e.to, t, min(pushed, e.cap));
            if (tr == 0) continue;
            e.cap -= tr;
            adj[e.to][e.rev].cap += tr;
            return tr;
        }
        return 0;
    }
    int maxFlow(int s, int t) {
        int flow = 0;
        while (bfs(s, t)) {
            fill(ptr.begin(), ptr.end(), 0);
            while (int pushed = dfs(s, t, 1e9)) flow += pushed;
        }
        return flow;
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m, k;
    if (!(cin >> n >> m >> k)) return 0;
    int S = 0, T = n + m + 1;
    DinicUnit dinic(n + m + 2);
    for (int i = 1; i <= n; ++i) dinic.addEdge(S, i, 1);
    for (int j = 1; j <= m; ++j) dinic.addEdge(n + j, T, 1);
    for (int i = 0; i < k; ++i) {
        int u, v; cin >> u >> v;
        dinic.addEdge(u, n + v, 1);
    }
    cout << dinic.maxFlow(S, T) << '\\n';
    for (int u = 1; u <= n; ++u) {
        for (const auto& e : dinic.adj[u]) {
            if (e.to > n && e.to <= n + m && e.cap == 0) {
                cout << u << ' ' << (e.to - n) << '\\n';
            }
        }
    }
    return 0;
}`,
        lineAnnotations: [
          { lines: "72-74", explanation: "Cạnh từ tập trái u sang tập phải (n + v) có cap còn lại bằng 0 nghĩa là đã được ghép!" },
        ],
        keyVariables: [
          { name: "S, T", role: "Siêu nguồn 0 và siêu đích n + m + 1." },
        ],
        commonPitfalls: [
          {
            bug: "Quên đánh số lại tập phải thành n + v dẫn tới trùng chỉ số đỉnh với tập trái",
            whyWrong: "Trộn lẫn đỉnh hai bên đồ thị hai phía!",
            fix: "Luôn dịch chỉ số tập phải thêm +n.",
          },
        ],
      },
    ],
    analysis: {
      timeComplexity: "Tổng quát O(V^2 · E); Mạng đơn vị / Bipartite Matching: O(E √V)",
      timeDerivation: "Mỗi lượt BFS làm tăng khoảng cách level[T] nghiêm ngặt ít nhất 1 (tối đa V lượt); mỗi lượt Blocking Flow tốn O(V · E).",
      spaceComplexity: "O(V + E)",
      spaceDerivation: "Lưu 2E cạnh xuôi & ngược.",
      correctnessProof: "Theo Định lý Ford-Fulkerson (Max-Flow Min-Cut): khi không còn đường tăng trong đồ thị thặng dư, tập A các đỉnh tới được từ S định nghĩa một lát cắt (A, V\\A) bão hòa hoàn toàn có dung lượng bằng đúng giá trị luồng hiện tại -> cả luồng lẫn lát cắt đều tối ưu tuyệt đối.",
      applicabilityConditions: ["Mọi bài toán tối ưu hóa luồng / lát cắt trên mạng dung lượng không âm."],
      limitationsAndCounterexamples: ["Nếu cạnh còn có thêm CHI PHÍ (cost) mỗi đơn vị luồng cần tối thiểu hóa, phải nâng cấp lên Min-Cost Max-Flow (SPFA / Dijkstra với Johnson Potential)."],
    },
    comparison: [
      {
        algorithm: "Edmonds-Karp",
        coreIdea: "Tìm từng đường tăng ngắn nhất bằng BFS",
        timeComplexity: "O(V · E^2)",
        spaceComplexity: "O(V + E)",
        pros: "Dễ hiểu nhất",
        cons: "Quá chậm cho bài HSGQG",
        whenToUse: "Chỉ dùng để học khái niệm đường tăng",
      },
      {
        algorithm: "Dinic",
        coreIdea: "Level Graph + Blocking Flow + Current Arc",
        timeComplexity: "O(V^2 E) / O(E√V) mạng đơn vị",
        spaceComplexity: "O(V + E)",
        pros: "Chuẩn mực thi đấu HSGQG/IOI, thực tế chạy cực nhanh",
        cons: "Cần viết chính xác tham chiếu ptr[u]",
        whenToUse: "Mọi bài Max Flow, Min Cut, Bipartite Matching lớn",
      },
    ],
    problemSlugs: [
      "cses-download-speed",
      "cses-police-chase",
      "cses-school-dance",
      "hsg-flow-ptr-bug",
      "hsg-flow-vertex-capacity",
      "hsg-flow-project-selection",
      "hsg-flow-disjoint-paths",
      "hsg-flow-grid-min-cut",
      "hsg-flow-circulation-demand",
      "hsg-flow-matching-konig",
    ],
  },

  // ===================== 21. HSGQG STRATEGY, PARTIAL SCORING & STRESS TESTING =====================
  {
    topicId: "t-7-1",
    topicSlug: "hsgqg-strategy-partial",
    version: "1.0.0",
    tier: "olympiad",
    intro: {
      problemSolved:
        "Rất nhiều thí sinh nắm vững kiến thức thuật toán nhưng vẫn trượt giải HSGQG (VOI) vì sai chiến thuật phòng thi: sa đà 2 tiếng vào một ý tưởng sai chưa kiểm chứng, bỏ trống 2 bài còn lại, hoặc nộp bài có lỗi biên nhỏ mà không chạy Stress Test.",
      whyLearn:
        "Trong kỳ thi HSGQG (2 ngày × 180 phút × 3 bài, mỗi bài chia 3–5 Subtask có trọng số riêng), chênh lệch giữa giải Khuyến khích và giải Nhì/Nhất thường nằm ở **kỷ luật ăn điểm từng Subtask (Partial Scoring)** và **quy trình Stress Testing tự động**.",
      whenToUse: [
        "Trong mọi kỳ thi thử 180 phút và kỳ thi HSG Tỉnh / Quốc gia chính thức.",
        "Bất cứ khi nào bạn nghi ngờ lời giải tối ưu của mình có thể còn bug ở trường hợp biên.",
      ],
      problemPatterns: [
        "Chiến lược phân rã Subtask: Subtask 1 vét cạn (20–30%) $\\to$ Subtask 2 DP/DS cơ bản (20–30%) $\\to$ Subtask Full.",
        "Kỹ thuật gộp nhiều thuật toán khác nhau trong cùng 1 file C++17 (if N <= 20 chạy Subtask 1, else chạy thuật toán lớn).",
        "Stress Testing 4 thành phần: `gen.cpp` (sinh test ngẫu nhiên N nhỏ) + `brute.cpp` (thuật toán ngây thơ chắc chắn đúng) + `sol.cpp` (thuật toán tối ưu) + vòng lặp đối chiếu.",
      ],
    },
    theory: {
      glossary: [
        {
          term: "Partial Scoring (Ăn điểm thành phần)",
          definition: "Chiến thuật ưu tiên cài đặt nhanh và chắc chắn các thuật toán đơn giản giải quyết trọn vẹn từng Subtask trước khi dành thời gian tối ưu lên Subtask 100%.",
        },
        {
          term: "Stress Testing (Kiểm thử áp lực ngẫu nhiên)",
          definition: "Chạy song song lời giải tối ưu (`sol`) và lời giải vét cạn chắc chắn đúng (`brute`) trên hàng nghìn bộ test nhỏ sinh ngẫu nhiên cho tới khi hai kết quả khác nhau — lập tức lộ ra test phản ví dụ nhỏ nhất để debug!",
        },
      ],
      intuitionFirst:
        "Hãy tính một bài toán thực tế phòng thi HSGQG: mỗi ngày có 3 bài, tối đa 21 điểm (7 điểm/bài). Một thí sinh dành 170 phút cố lấy 7 điểm bài 1 (lỡ sai 1 lỗi biên còn 2 điểm) và bỏ trắng bài 2, bài 3 -> tổng **2/21 điểm**. Trong khi thí sinh có kỷ luật Partial Scoring ăn chắc 4 điểm bài 1 (Subtask 1+2), 4 điểm bài 2 (Subtask 1+2), 3.5 điểm bài 3 (Subtask 1+2) trong 110 phút đầu -> chắc chắn **11.5/21 điểm** trong tay trước khi bình tĩnh nghĩ Full ở 70 phút cuối!",
      stepByStepIdea: [
        {
          heading: "1. Quy trình 180 phút vàng trong phòng thi VOI",
          tier: "olympiad",
          content:
            "• **Phút 0–20**: Đọc KỸ cả 3 bài (không bỏ bài nào!), gạch chân giới hạn từng Subtask, phân loại độ khó và lên kế hoạch thứ tự ăn điểm.\n• **Phút 20–90**: Thu hoạch chắc chắn mọi Subtask dễ và trung bình ở cả 3 bài + cài đặt lời giải Full cho bài dễ nhất. Nhớ tận dụng luôn code Subtask 1 làm `brute` để Stress Test cho lời giải Full!\n• **Phút 90–160**: Tập trung giải quyết thuật toán tối ưu cho 1–2 bài có triển vọng nhất.\n• **Phút 160–180**: **KHÔNG viết thuật toán mới nữa!** Kiểm tra kỹ tên file I/O (`freopen`), biên dịch `-Wall -Wextra`, test biên ($N=1$, tràn số, giới hạn bộ nhớ) và kiểm tra lại từng file nộp.",
        },
        {
          heading: "2. Giải mã giới hạn Subtask thành gợi ý thuật toán",
          tier: "olympiad",
          content:
            "• Subtask có **$N \\le 20$**: Vét cạn quay lui hoặc Bitmask DP.\n• Subtask có **đồ thị là Đường thẳng (Line) hoặc Cây (Tree)**: gợi ý mạnh hãy nghĩ về Prefix Sum / Segment Tree (trên đường thẳng) rồi tổng quát hóa lên Euler Tour / HLD (trên cây)!\n• Subtask có **mọi giá trị $A_i \\le 100$**: DP theo giá trị hoặc đếm tần suất.\n• Subtask **không có thao tác cập nhật**: dùng thuật toán tĩnh (Prefix Sum, Sparse Table, Offline).",
        },
      ],
      concreteWorkedExample: {
        inputDescription: "Giả sử bạn cài thuật toán Tham lam/DP tối ưu cho một bài mảng, test mẫu đúng hết nhưng bạn muốn kiểm chứng chắc chắn 100% trước khi nộp.",
        walkthrough:
          "• Viết `brute()` vét cạn chỉ 12 dòng cho $N \\le 8$.\n• Viết vòng lặp chạy 10,000 test ngẫu nhiên với `mt19937 rng(42)`, $N \\in [1, 8]$, $A_i \\in [-5, 5]$.\n• Ở test thứ 47, `brute` ra `12` còn `sol` ra `10` với mảng `A = [3, -2, 4, -1, 5]` -> bạn có ngay bộ test tối giản 5 phần tử để nhìn thấu lỗi sai trong 30 giây!",
        finalResult: "Phát hiện lỗi biên trước khi nộp bài, cứu trọn 100% điểm bài thi.",
      },
    },
    simulation: {
      visualizerType: "trace_table",
      title: "Mô phỏng luồng Stress Testing tự động phát hiện phản ví dụ nhỏ nhất",
      sampleInput: "10,000 random tests (N ∈ [1..8], A[i] ∈ [-5..5])",
      steps: [
        { stepIndex: 0, title: "Test #1..#46: brute == sol", explanation: "46 bộ test ngẫu nhiên đầu tiên cho kết quả khớp nhau.", variables: { testId: "1..46", status: "PASS", mismatches: 0 } },
        { stepIndex: 1, title: "Test #47: PHÁT HIỆN SAI KHÁC!", explanation: "Input: N=5, A=[3, -2, 4, -1, 5]. brute=9, sol=7 (sol quên xét số âm!).", variables: { testId: 47, brute: 9, sol: 7, status: "COUNTEREXAMPLE FOUND!" } },
        { stepIndex: 2, title: "Sửa lỗi trong sol() và chạy lại 10,000 test", explanation: "Sau khi sửa điều kiện biên, 10,000/10,000 test đều khớp tuyệt đối!", variables: { testId: "1..10000", status: "ALL PASSED (100%)", confidence: "Rất cao" } },
      ],
    },
    codeVariants: [
      {
        id: "stress-test-template",
        label: "Bộ khung Stress Testing tích hợp 1 file C++17 (mt19937)",
        description: "Chạy ngay trên mọi máy tính trong phòng thi mà không cần viết script bash phức tạp.",
        cpp17Code: `#include <algorithm>
#include <iostream>
#include <random>
#include <vector>
using namespace std;

// Lời giải vét cạn O(N^2) — chắc chắn đúng cho N nhỏ
long long solveBrute(const vector<long long>& a) {
    int n = static_cast<int>(a.size());
    long long best = a[0];
    for (int l = 0; l < n; ++l) {
        long long sum = 0;
        for (int r = l; r < n; ++r) {
            sum += a[r];
            best = max(best, sum);
        }
    }
    return best;
}

// Lời giải tối ưu Kadane O(N) cần kiểm chứng
long long solveFast(const vector<long long>& a) {
    long long best = a[0], cur = a[0];
    for (size_t i = 1; i < a.size(); ++i) {
        cur = max(a[i], cur + a[i]);
        best = max(best, cur);
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    mt19937_64 rng(2026);
    for (int tc = 1; tc <= 2000; ++tc) {
        int n = static_cast<int>(rng() % 12) + 1;
        vector<long long> a(n);
        for (int i = 0; i < n; ++i) {
            a[i] = static_cast<long long>(rng() % 21) - 10; // [-10, 10] gồm cả số âm
        }
        long long ansBrute = solveBrute(a);
        long long ansFast = solveFast(a);
        if (ansBrute != ansFast) {
            cout << "FAIL at test #" << tc << "\\n";
            cout << "N = " << n << "\\n";
            for (long long x : a) cout << x << ' ';
            cout << "\\nBrute = " << ansBrute << ", Fast = " << ansFast << "\\n";
            return 0;
        }
    }

    cout << "ALL 2000 STRESS TESTS PASSED!\\n";
    return 0;
}`,
        lineAnnotations: [
          { lines: "35", explanation: "Dùng mt19937_64 (chuẩn C++17) thay cho rand() vì rand() chỉ có biên độ nhỏ và chất lượng ngẫu nhiên kém." },
          { lines: "40", explanation: "Luôn sinh giá trị nhỏ gồm cả số âm, số 0 và giá trị trùng lặp để dễ kích hoạt edge cases nhất!" },
        ],
        keyVariables: [
          { name: "rng", role: "Bộ sinh số ngẫu nhiên 64-bit Mersenne Twister với seed cố định dễ tái lập." },
        ],
        commonPitfalls: [
          {
            bug: "Sinh test ngẫu nhiên với N = 1000 và A[i] ∈ [1..10^9] khi Stress Test",
            whyWrong: "Test quá lớn làm chậm vòng lặp và khó tạo ra các trường hợp trùng nhau/bằng 0/số âm, lại không thể debug bằng tay khi fail!",
            fix: "Luôn sinh test NHỎ (N <= 10, giá trị trong [-5..5]) để tìm phản ví dụ ngắn gọn nhất.",
          },
        ],
      },
      {
        id: "partial-scoring-dispatcher",
        label: "Khuôn mẫu phân nhánh Subtask (Partial Scoring) an toàn trong 1 file",
        description: "Đảm bảo ăn trọn Subtask 1 (N <= 20) trong khi tách biệt hoàn toàn với thuật toán Full.",
        cpp17Code: `#include <iostream>
#include <vector>
using namespace std;

long long solveSubtask1(int n, const vector<long long>& a) {
    // Ví dụ: thuật toán O(N^2) cực an toàn cho Subtask N <= 2000
    long long best = a[0];
    for (int i = 0; i < n; ++i) {
        long long s = 0;
        for (int j = i; j < n; ++j) {
            s += a[j];
            if (s > best) best = s;
        }
    }
    return best;
}

long long solveFull(int n, const vector<long long>& a) {
    long long best = a[0], cur = a[0];
    for (int i = 1; i < n; ++i) {
        cur = (cur + a[i] > a[i]) ? (cur + a[i]) : a[i];
        if (cur > best) best = cur;
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    if (!(cin >> n)) return 0;
    vector<long long> a(n);
    for (int i = 0; i < n; ++i) cin >> a[i];

    if (n <= 2000) cout << solveSubtask1(n, a) << '\\n';
    else cout << solveFull(n, a) << '\\n';
    return 0;
}`,
        lineAnnotations: [
          { lines: "36-37", explanation: "Khi nghi ngờ lời giải Full ở trường hợp đặc biệt, việc giữ nguyên nhánh Subtask nhỏ giúp bảo toàn tuyệt đối điểm số các subtask đầu." },
        ],
        keyVariables: [
          { name: "solveSubtask1 / solveFull", role: "Hai hàm độc lập cho từng ngưỡng giới hạn N." },
        ],
        commonPitfalls: [
          {
            bug: "Quên kiểm tra giới hạn bộ nhớ của mảng toàn cục khi ghép nhiều subtask",
            whyWrong: "Khai báo mảng O(N^2) toàn cục cho Subtask 1 sẽ gây MLE ở Subtask Full dù không chạy vào nhánh đó!",
            fix: "Chỉ cấp phát mảng cục bộ (vector) BÊN TRONG từng hàm solveSubtaskK().",
          },
        ],
      },
    ],
    analysis: {
      timeComplexity: "Stress Test 2,000 test nhỏ (N <= 10) chạy trong < 0.05 giây",
      timeDerivation: "Mỗi test N = 10 chạy brute O(N^2) chỉ tốn ~100 phép toán.",
      spaceComplexity: "O(N)",
      spaceDerivation: "Cấp phát bộ nhớ động theo từng hàm subtask.",
      correctnessProof: "Stress Testing không thay thế chứng minh toán học, nhưng với không gian dữ liệu nhỏ dày đặc edge case, nó loại bỏ > 95% lỗi cài đặt, off-by-one và giả thuyết tham lam sai.",
      applicabilityConditions: ["Mọi bài toán thi đấu HSG Tỉnh, Chọn đội tuyển và HSGQG."],
      limitationsAndCounterexamples: ["Stress Test với N nhỏ không bắt được lỗi tràn số `int` (chỉ xảy ra khi A[i] = 10^9) hoặc TLE/MLE -> cần thêm 1 bước chạy max-test (sinh 1 test cực đại N = max, A[i] = max) để đo thời gian & kiểm tra tràn số!"],
    },
    comparison: [
      {
        algorithm: "Chỉ test bằng ví dụ trong đề",
        coreIdea: "Chạy đúng 1-2 test mẫu rồi nộp ngay",
        timeComplexity: "Nhanh (~1 phút)",
        spaceComplexity: "-",
        pros: "Tiết kiệm vài phút ngắn hạn",
        cons: "Rủi ro cực cao nhận 0 điểm vì lỗi biên ẩn (edge case / tràn số)",
        whenToUse: "Không bao giờ nên áp dụng cho bài quyết định giải thưởng",
      },
      {
        algorithm: "Stress Test + Max Test",
        coreIdea: "Đối chiếu brute trên 2000 test nhỏ + đo giờ trên 1 test cực đại",
        timeComplexity: "Tốn ~5 phút viết bộ sinh",
        spaceComplexity: "-",
        pros: "Phát hiện hầu hết bug logic, off-by-one, TLE và tràn số trước khi nộp",
        cons: "Cần thành thạo mẫu code mt19937",
        whenToUse: "Bắt buộc cho mọi bài quan trọng trong phòng thi HSGQG",
      },
    ],
    problemSlugs: [
      "hsg-subtask-bridge-toll",
      "hsg-stress-test-bug-hunt",
      "hsg-max-test-overflow-trap",
      "hsg-partial-tree-to-line",
      "hsg-memory-rolling-256mb",
      "hsg-constant-factor-cache",
      "cses-maximum-subarray-sum",
      "cses-array-division",
      "cses-shortest-routes-1",
      "cses-range-updates-sums",
    ],
  },
];
