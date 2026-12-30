import type { ProblemDocument, ProblemLevel } from "@/types/curriculum";

const LEVEL_LABELS: Record<ProblemLevel, ProblemDocument["levelLabel"]> = {
  1: "Level 1: Basic Understanding",
  2: "Level 2: Application",
  3: "Level 3: Intermediate",
  4: "Level 4: Advanced",
  5: "Level 5: Olympiad Challenge",
};

interface BugHuntSpec {
  slug: string;
  title: string;
  level: ProblemLevel;
  topicSlugs: string[];
  algorithms: string[];
  prereqs: string[];
  skillGoal: string;
  statement: string;
  inputSpec: string;
  outputSpec: string;
  constraints: string[];
  sampleIn: string;
  sampleOut: string;
  buggyCode: string;
  fixedCode: string;
  hints: string[];
  editorial: string;
}

function makeBugHunt(s: BugHuntSpec): ProblemDocument {
  return {
    id: s.slug,
    slug: s.slug,
    title: s.title,
    topicSlugs: s.topicSlugs,
    algorithms: [...s.algorithms, "Debug & Bug-Hunting"],
    level: s.level,
    levelLabel: LEVEL_LABELS[s.level],
    rating: null,
    prerequisiteTopicSlugs: s.prereqs,
    skillGoal: s.skillGoal,
    sourceType: "original_authored",
    sourceName: "HSG Informatics Academy (Tự biên soạn — Bài tập Tìm & Sửa lỗi)",
    sourceUrl: null,
    isBugHunt: true,
    buggyStarterCode: s.buggyCode,
    statement: s.statement,
    inputSpec: s.inputSpec,
    outputSpec: s.outputSpec,
    constraints: s.constraints,
    samples: [{ input: s.sampleIn, output: s.sampleOut }],
    hints: s.hints,
    editorial: s.editorial,
    referenceCodeCpp17: s.fixedCode,
  };
}

export const HSG_BUG_HUNT_PROBLEMS: ProblemDocument[] = [
  makeBugHunt({
    slug: "hsg-bigo-bug-hunt-1",
    title: "[Tìm lỗi sai] Đếm số lẻ & Tràn số tổ hợp cặp",
    level: 1,
    topicSlugs: ["cpp-big-o"],
    algorithms: ["Signed Modulo", "Integer Overflow"],
    prereqs: ["cpp-basics-io"],
    skillGoal: "Phát hiện lỗi x % 2 == 1 với số âm và lỗi tràn tích int * int.",
    statement:
      "Đoạn code bên dưới được viết để đếm số cặp $(i < j)$ có tổng $A[i] + A[j]$ là số chẵn (mảng có thể chứa **số âm** và $N \\le 2 \\times 10^5$). Tuy nhiên chương trình đang cho kết quả SAI! Hãy tìm đúng **2 lỗi chí mạng** và sửa lại để vượt qua bộ test mẫu.",
    inputSpec: "Dòng 1: $N$. Dòng 2: $N$ số nguyên (có thể âm).",
    outputSpec: "Số cặp $(i < j)$ có tổng chẵn.",
    constraints: ["1 <= N <= 2×10^5", "-10^9 <= A[i] <= 10^9"],
    sampleIn: "5\n-3 -1 2 4 -5\n",
    sampleOut: "4\n",
    buggyCode: `#include <iostream>
using namespace std;

int main() {
    int n;
    if (!(cin >> n)) return 0;
    int evenCnt = 0, oddCnt = 0;
    for (int i = 0; i < n; ++i) {
        int x; cin >> x;
        if (x % 2 == 1) ++oddCnt; // LỖI 1: với số lẻ âm như -3, (-3) % 2 == -1!
        else ++evenCnt;
    }
    long long ans = evenCnt * (evenCnt - 1) / 2 + oddCnt * (oddCnt - 1) / 2; // LỖI 2: tràn int!
    cout << ans << '\\n';
    return 0;
}`,
    fixedCode: `#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    long long evenCnt = 0, oddCnt = 0;
    for (int i = 0; i < n; ++i) {
        long long x; cin >> x;
        if (x % 2 != 0) ++oddCnt;
        else ++evenCnt;
    }
    long long ans = evenCnt * (evenCnt - 1) / 2 + oddCnt * (oddCnt - 1) / 2;
    cout << ans << '\\n';
    return 0;
}`,
    hints: [
      "Thử in ra giá trị của (-3) % 2 trong C++17: nó bằng -1 chứ không phải 1!",
      "Kiểm tra kiểu dữ liệu của biến evenCnt và oddCnt khi tính evenCnt * (evenCnt - 1).",
      "Đổi điều kiện thành x % 2 != 0 và khai báo evenCnt, oddCnt là long long.",
    ],
    editorial:
      "Lỗi 1: Trong C++, phép chia dư số âm giữ dấu số bị chia nên `(-3) % 2 == -1`, làm code xếp nhầm toàn bộ số lẻ âm vào nhóm chẵn! Lỗi 2: `int * int` tính theo 32-bit trước khi gán sang `long long` gây tràn số khi $N > 65536$.",
  }),
  makeBugHunt({
    slug: "hsg-sort-comparator-bug",
    title: "[Tìm lỗi sai] Comparator vi phạm Strict Weak Ordering",
    level: 2,
    topicSlugs: ["cpp-recursion-stl", "sorting-compression"],
    algorithms: ["std::sort", "Strict Weak Ordering"],
    prereqs: ["cpp-recursion-stl"],
    skillGoal: "Phát hiện lỗi dùng <= / >= trong comparator của std::sort và sửa tiêu chí phụ.",
    statement:
      "Chương trình sau muốn sắp xếp danh sách $N$ học sinh theo điểm GIẢM DẦN; nếu cùng điểm thì tên đứng trước theo thứ tự từ điển (A → Z). Hãy tìm lỗi sai trong comparator và sửa lại.",
    inputSpec: "Dòng 1: $N$. $N$ dòng sau: `Tên Điểm`.",
    outputSpec: "$N$ dòng đã sắp xếp đúng.",
    constraints: ["1 <= N <= 10^5"],
    sampleIn: "4\nMinh 90\nAn 90\nChi 95\nBinh 90\n",
    sampleOut: "Chi 95\nAn 90\nBinh 90\nMinh 90\n",
    buggyCode: `#include <algorithm>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

struct Student { string name; int score; };

int main() {
    int n; if (!(cin >> n)) return 0;
    vector<Student> a(n);
    for (int i = 0; i < n; ++i) cin >> a[i].name >> a[i].score;
    sort(a.begin(), a.end(), [](const Student& x, const Student& y) {
        if (x.score >= y.score) return true; // LỖI: vi phạm Strict Weak Ordering và bỏ qua so sánh tên!
        return x.name < y.name;
    });
    for (const auto& s : a) cout << s.name << ' ' << s.score << '\\n';
    return 0;
}`,
    fixedCode: `#include <algorithm>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

struct Student { string name; int score; };

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; if (!(cin >> n)) return 0;
    vector<Student> a(n);
    for (int i = 0; i < n; ++i) cin >> a[i].name >> a[i].score;
    sort(a.begin(), a.end(), [](const Student& x, const Student& y) {
        if (x.score != y.score) return x.score > y.score;
        return x.name < y.name;
    });
    for (const auto& s : a) cout << s.name << ' ' << s.score << '\\n';
    return 0;
}`,
    hints: [
      "Khi x.score == y.score, câu lệnh if (x.score >= y.score) trả về true cho cả (x, y) lẫn (y, x)!",
      "Điều này vừa không bao giờ chạy xuống dòng so sánh tên, vừa có thể gây crash Segmentation Fault với mảng lớn.",
      "Sửa thành: if (x.score != y.score) return x.score > y.score; return x.name < y.name;.",
    ],
    editorial: "Mọi comparator truyền vào `std::sort` phải kiểm tra bất đẳng thức chặt (`!=`, `<`, `>`).",
  }),
  makeBugHunt({
    slug: "hsg-prefix-bug-hunt",
    title: "[Tìm lỗi sai] Lỗi Off-by-one & Tràn mảng hiệu Difference Array",
    level: 2,
    topicSlugs: ["prefix-sum-diff"],
    algorithms: ["Difference Array", "Prefix Sum"],
    prereqs: ["prefix-sum-diff"],
    skillGoal: "Sửa lỗi đánh chỉ số r vs r+1 và lỗi tràn bộ nhớ mảng hiệu.",
    statement:
      "Cho mảng $N$ phần tử ban đầu bằng 0 và $Q$ lệnh cộng $+V$ vào đoạn $[L, R]$ (1-based). Đoạn code dưới bị sai ở công thức đánh dấu biên phải và kích thước mảng. Hãy sửa đúng!",
    inputSpec: "Dòng 1: $N, Q$. $Q$ dòng sau: $L, R, V$.",
    outputSpec: "$N$ phần tử sau khi thực hiện tất cả lệnh.",
    constraints: ["1 <= N, Q <= 2×10^5", "1 <= L <= R <= N"],
    sampleIn: "5 2\n1 3 10\n2 5 5\n",
    sampleOut: "10 15 15 5 5\n",
    buggyCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n, q; if (!(cin >> n >> q)) return 0;
    vector<int> diff(n + 1, 0);
    while (q--) {
        int l, r, v; cin >> l >> r >> v;
        diff[l] += v;
        diff[r] -= v; // LỖI: giảm sớm ở r khiến chính phần tử r không được cộng v!
    }
    int cur = 0;
    for (int i = 1; i <= n; ++i) {
        cur += diff[i];
        cout << cur << (i == n ? '\\n' : ' ');
    }
    return 0;
}`,
    fixedCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, q; if (!(cin >> n >> q)) return 0;
    vector<long long> diff(n + 2, 0);
    while (q--) {
        int l, r; long long v; cin >> l >> r >> v;
        diff[l] += v;
        diff[r + 1] -= v;
    }
    long long cur = 0;
    for (int i = 1; i <= n; ++i) {
        cur += diff[i];
        cout << cur << (i == n ? '\\n' : ' ');
    }
    return 0;
}`,
    hints: [
      "Muốn đoạn [L..R] (bao gồm cả R) được cộng V thì phải trừ V tại vị trí R + 1.",
      "Khi R == N, truy cập diff[R + 1] yêu cầu vector có kích thước ít nhất n + 2!",
      "Dùng long long cho diff và cur để tránh tràn số.",
    ],
    editorial: "Mảng hiệu 1-based luôn cộng tại `L`, trừ tại `R + 1` và cấp phát `n + 2` phần tử kiểu `long long`.",
  }),
  makeBugHunt({
    slug: "hsg-bs-infinite-loop-bug",
    title: "[Tìm lỗi sai] Vòng lặp vô hạn trong Binary Search tìm Giá trị Lớn nhất",
    level: 2,
    topicSlugs: ["binary-search"],
    algorithms: ["Binary Search"],
    prereqs: ["binary-search"],
    skillGoal: "Nhận diện và sửa lỗi lặp vô hạn khi gán lo = mid mà lại làm tròn xuống mid.",
    statement:
      "Chương trình dưới tìm phần tử LỚN NHẤT trong mảng tăng dần mà $\\le X$ (in `-1` nếu không có). Khi chạy với test mẫu nó bị **Time Limit Exceeded (lặp vô hạn)**! Hãy tìm nguyên nhân và sửa sạch.",
    inputSpec: "Dòng 1: $N, X$. Dòng 2: $N$ số tăng dần.",
    outputSpec: "Giá trị lớn nhất $\\le X$, hoặc `-1`.",
    constraints: ["1 <= N <= 2×10^5"],
    sampleIn: "5 7\n1 3 6 9 12\n",
    sampleOut: "6\n",
    buggyCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n, x; if (!(cin >> n >> x)) return 0;
    vector<int> a(n); for (int i = 0; i < n; ++i) cin >> a[i];
    if (a[0] > x) { cout << -1 << '\\n'; return 0; }
    int lo = 0, hi = n - 1;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2; // LỖI: khi hi = lo + 1 thì mid == lo -> lặp vô hạn!
        if (a[mid] <= x) lo = mid;
        else hi = mid - 1;
    }
    cout << a[lo] << '\\n';
    return 0;
}`,
    fixedCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, x; if (!(cin >> n >> x)) return 0;
    vector<int> a(n); for (int i = 0; i < n; ++i) cin >> a[i];
    if (a[0] > x) { cout << -1 << '\\n'; return 0; }
    int lo = 0, hi = n - 1;
    while (lo < hi) {
        int mid = lo + (hi - lo + 1) / 2;
        if (a[mid] <= x) lo = mid;
        else hi = mid - 1;
    }
    cout << a[lo] << '\\n';
    return 0;
}`,
    hints: [
      "Thử chạy tay khi lo = 2, hi = 3: mid = 2 + (3 - 2)/2 = 2.",
      "Vì a[2] = 6 <= 7, lệnh lo = mid gán lại lo = 2 -> [lo, hi] mãi mãi là [2, 3]!",
      "Khi dùng lo = mid, bắt buộc làm tròn LÊN: mid = lo + (hi - lo + 1) / 2.",
    ],
    editorial: "Quy tắc bất biến: `hi = mid` đi với làm tròn xuống `(lo + hi)/2`; `lo = mid` đi với làm tròn lên `(lo + hi + 1)/2`.",
  }),
  makeBugHunt({
    slug: "hsg-tp-negative-bug-hunt",
    title: "[Tìm lỗi sai] Bẫy Sliding Window trên mảng chứa số âm",
    level: 3,
    topicSlugs: ["two-pointers-sliding-window"],
    algorithms: ["Prefix Sum + Hash Map", "Counterexample"],
    prereqs: ["two-pointers-sliding-window", "prefix-sum-hashmap"],
    skillGoal: "Nhận ra Sliding Window sai trên mảng số âm và chuyển đổi đúng sang Prefix Sum + Map.",
    statement:
      "Đoạn code dưới dùng Sliding Window để đếm số đoạn con có tổng đúng bằng $K$. Trên mảng có số âm (như test mẫu), code trả về `0` thay vì `2`! Hãy thay bằng thuật toán đúng.",
    inputSpec: "Dòng 1: $N, K$. Dòng 2: $N$ số nguyên (có thể âm).",
    outputSpec: "Số đoạn con có tổng bằng $K$.",
    constraints: ["1 <= N <= 2×10^5", "-10^9 <= K, A[i] <= 10^9"],
    sampleIn: "4 3\n5 -4 2 1\n",
    sampleOut: "2\n",
    buggyCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n; long long k; if (!(cin >> n >> k)) return 0;
    vector<long long> a(n); for (int i = 0; i < n; ++i) cin >> a[i];
    int l = 0; long long sum = 0, ans = 0;
    for (int r = 0; r < n; ++r) {
        sum += a[r];
        while (l <= r && sum > k) sum -= a[l++]; // SAI vì có số âm phía sau!
        if (sum == k) ++ans;
    }
    cout << ans << '\\n';
    return 0;
}`,
    fixedCode: `#include <iostream>
#include <map>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; long long k; if (!(cin >> n >> k)) return 0;
    map<long long, int> cnt;
    cnt[0] = 1;
    long long pref = 0, ans = 0;
    for (int i = 0; i < n; ++i) {
        long long x; cin >> x;
        pref += x;
        auto it = cnt.find(pref - k);
        if (it != cnt.end()) ans += it->second;
        ++cnt[pref];
    }
    cout << ans << '\\n';
    return 0;
}`,
    hints: [
      "Test mẫu [5, -4, 2, 1] có hai đoạn tổng bằng 3: [5, -4, 2] và [2, 1].",
      "Tại r = 0, Sliding Window thấy 5 > 3 liền đẩy l lên 1, vứt mất phần tử 5!",
      "Đếm số tiền tố bằng pref - K bằng map<long long, int> (khởi tạo cnt[0] = 1).",
    ],
    editorial: "Sliding Window chỉ đúng khi tính chất đơn điệu; khi có số âm phải dùng Prefix Sum + Map.",
  }),
  makeBugHunt({
    slug: "hsg-mod-subtract-bug",
    title: "[Tìm lỗi sai] Phép trừ Modulo cho kết quả âm trong C++",
    level: 1,
    topicSlugs: ["number-theory-mod"],
    algorithms: ["Modular Arithmetic"],
    prereqs: ["number-theory-mod"],
    skillGoal: "Sửa lỗi hiệu modulo âm (a - b) % MOD trong C++.",
    statement:
      "Cho $a, b \\le 10^{18}$. Tính $(a^2 - b^2) \\bmod (10^9 + 7)$ sao cho kết quả luôn nằm trong $[0, 10^9+6]$. Code dưới in ra số ÂM ở test mẫu! Hãy sửa đúng.",
    inputSpec: "Hai số $a, b$.",
    outputSpec: "Giá trị $(a^2 - b^2) \\bmod (10^9 + 7)$ không âm.",
    constraints: ["0 <= a, b <= 10^18"],
    sampleIn: "3 5\n",
    sampleOut: "999999991\n",
    buggyCode: `#include <iostream>
using namespace std;
static constexpr long long MOD = 1'000'000'007LL;

int main() {
    long long a, b; if (!(cin >> a >> b)) return 0;
    a %= MOD; b %= MOD;
    long long ans = (a * a % MOD - b * b % MOD) % MOD; // LỖI: ra -16 thay vì 999999991!
    cout << ans << '\\n';
    return 0;
}`,
    fixedCode: `#include <iostream>
using namespace std;
static constexpr long long MOD = 1'000'000'007LL;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    long long a, b; if (!(cin >> a >> b)) return 0;
    a %= MOD; b %= MOD;
    long long ans = (a * a % MOD - b * b % MOD + MOD) % MOD;
    cout << ans << '\\n';
    return 0;
}`,
    hints: ["9 - 25 = -16, và (-16) % MOD trong C++ vẫn là -16!", "Cộng thêm + MOD trước khi lấy % MOD."],
    editorial: "Trong C++, luôn viết `((x - y) % MOD + MOD) % MOD` cho mọi phép trừ modulo.",
  }),
  makeBugHunt({
    slug: "hsg-bsa-overflow-bug",
    title: "[Tìm lỗi sai] Tràn số long long bên trong hàm check(mid)",
    level: 3,
    topicSlugs: ["binary-search-answer"],
    algorithms: ["Binary Search on Answer", "Overflow Prevention"],
    prereqs: ["binary-search-answer"],
    skillGoal: "Nhận diện lỗi tràn 64-bit khi cộng dồn sản lượng trong Binary Search on Answer.",
    statement:
      "Đoạn code giải bài Factory Machines dưới đây có 1 lỗi tràn số ngầm khi $T = 10^9$ và có nhiều máy tốc độ $k_i = 1$: biến `prod` tràn quá $9.2 \\times 10^{18}$ thành số âm! Hãy sửa lại an toàn.",
    inputSpec: "Dòng 1: $N, T$. Dòng 2: $k_1..k_N$.",
    outputSpec: "Thời gian ngắn nhất.",
    constraints: ["1 <= N <= 2×10^5", "1 <= T, k_i <= 10^9"],
    sampleIn: "3 7\n3 2 5\n",
    sampleOut: "8\n",
    buggyCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n; long long t; if (!(cin >> n >> t)) return 0;
    vector<long long> k(n); for (int i = 0; i < n; ++i) cin >> k[i];
    long long lo = 1, hi = 1e18;
    while (lo < hi) {
        long long mid = (lo + hi) / 2; // LỖI 1: (lo + hi) có thể tràn nếu hi gần 5e18
        long long prod = 0;
        for (long long ki : k) prod += mid / ki; // LỖI 2: prod có thể tràn 64-bit thành âm!
        if (prod >= t) hi = mid; else lo = mid + 1;
    }
    cout << lo << '\\n';
    return 0;
}`,
    fixedCode: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; long long t; if (!(cin >> n >> t)) return 0;
    vector<long long> k(n); long long mn = 1e18;
    for (int i = 0; i < n; ++i) { cin >> k[i]; mn = min(mn, k[i]); }
    long long lo = 1, hi = mn * t;
    while (lo < hi) {
        long long mid = lo + (hi - lo) / 2;
        long long prod = 0;
        for (long long ki : k) {
            prod += mid / ki;
            if (prod >= t) break;
        }
        if (prod >= t) hi = mid; else lo = mid + 1;
    }
    cout << lo << '\\n';
    return 0;
}`,
    hints: ["Dùng lo + (hi - lo) / 2 và siết cận trên hi = min(k) * t.", "Trong vòng lặp cộng prod, thêm if (prod >= t) break; ngay lập tức."],
    editorial: "Thoát sớm ngay khi đủ ngưỡng `t` loại bỏ hoàn toàn nguy cơ tràn `long long` trong mọi bài Binary Search on Answer.",
  }),
  makeBugHunt({
    slug: "hsg-greedy-bug-hunt",
    title: "[Tìm lỗi sai] Phá bẫy Tham lam sai trên bài Interval Scheduling",
    level: 2,
    topicSlugs: ["greedy-proofs"],
    algorithms: ["Greedy", "Counterexample"],
    prereqs: ["greedy-proofs"],
    skillGoal: "Nhận ra tiêu chí sắp xếp sai (theo độ dài đoạn) và sửa sang sắp xếp theo điểm kết thúc.",
    statement:
      "Chương trình dưới chọn nhiều đoạn không giao nhau nhất bằng cách ưu tiên các đoạn NGẮN NHẤT trước. Test mẫu bên dưới là một phản ví dụ khiến code chỉ chọn được 1 đoạn thay vì 2! Hãy sửa tiêu chí tham lam đúng.",
    inputSpec: "Dòng 1: $N$. $N$ dòng sau: $L_i, R_i$.",
    outputSpec: "Số đoạn không giao nhau tối đa.",
    constraints: ["1 <= N <= 2×10^5"],
    sampleIn: "3\n1 5\n4 7\n6 10\n",
    sampleOut: "2\n",
    buggyCode: `#include <algorithm>
#include <iostream>
#include <utility>
#include <vector>
using namespace std;

int main() {
    int n; if (!(cin >> n)) return 0;
    vector<pair<int, int>> seg(n);
    for (int i = 0; i < n; ++i) cin >> seg[i].first >> seg[i].second;
    // LỖI: sắp xếp theo độ dài ngắn nhất -> chọn [4, 7] chặn mất cả [1, 5] và [6, 10]!
    sort(seg.begin(), seg.end(), [](auto a, auto b) { return (a.second - a.first) < (b.second - b.first); });
    int ans = 0, lastEnd = -1;
    for (auto [l, r] : seg) if (l >= lastEnd) { ++ans; lastEnd = r; }
    cout << ans << '\\n';
    return 0;
}`,
    fixedCode: `#include <algorithm>
#include <iostream>
#include <utility>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; if (!(cin >> n)) return 0;
    vector<pair<int, int>> seg(n);
    for (int i = 0; i < n; ++i) cin >> seg[i].first >> seg[i].second;
    sort(seg.begin(), seg.end(), [](auto a, auto b) { return a.second < b.second; });
    int ans = 0, lastEnd = -1;
    for (auto [l, r] : seg) if (l >= lastEnd) { ++ans; lastEnd = r; }
    cout << ans << '\\n';
    return 0;
}`,
    hints: ["Đoạn [4, 7] dài 3 ngắn hơn [1, 5] và [6, 10] (đều dài 4) nhưng lại nằm vắt ngang chặn cả hai!", "Sắp xếp theo a.second < b.second (điểm kết thúc tăng dần)."],
    editorial: "Chỉ sắp xếp theo điểm kết thúc tăng dần mới thỏa tính chất Stay Ahead.",
  }),
  makeBugHunt({
    slug: "hsg-bitmask-operator-bug",
    title: "[Tìm lỗi sai] Bẫy độ ưu tiên toán tử Bit (& thấp hơn ==)",
    level: 2,
    topicSlugs: ["bitmask-mitm"],
    algorithms: ["Bit Manipulation"],
    prereqs: ["bitmask-mitm"],
    skillGoal: "Phát hiện lỗi kinh điển viết thiếu ngoặc (mask & (1 << i)) == 0.",
    statement:
      "Đoạn code dưới đếm số phần tử có bit thứ $k$ đang BẬT (`1`). Nhưng do lỗi độ ưu tiên toán tử trong C++, nó luôn in ra `0`! Hãy tìm và sửa.",
    inputSpec: "Dòng 1: $N, k$. Dòng 2: $N$ số nguyên không âm.",
    outputSpec: "Số lượng phần tử có bit thứ $k$ bằng 1.",
    constraints: ["1 <= N <= 10^5", "0 <= k <= 60"],
    sampleIn: "4 2\n4 5 3 12\n",
    sampleOut: "3\n",
    buggyCode: `#include <iostream>
using namespace std;

int main() {
    int n, k; if (!(cin >> n >> k)) return 0;
    int cnt = 0;
    for (int i = 0; i < n; ++i) {
        long long x; cin >> x;
        if (x & (1 << k) != 0) ++cnt; // LỖI 1: != có độ ưu tiên cao hơn &! LỖI 2: 1 << k tràn khi k >= 31!
    }
    cout << cnt << '\\n';
    return 0;
}`,
    fixedCode: `#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, k; if (!(cin >> n >> k)) return 0;
    int cnt = 0;
    for (int i = 0; i < n; ++i) {
        long long x; cin >> x;
        if ((x >> k) & 1LL) ++cnt;
    }
    cout << cnt << '\\n';
    return 0;
}`,
    hints: ["Biểu thức x & (1 << k) != 0 bị C++ hiểu thành x & ((1 << k) != 0) = x & 1!", "Với k >= 31, 1 << k bị tràn kiểu int 32-bit -> dùng (x >> k) & 1LL."],
    editorial: "Luôn bọc ngoặc quanh phép toán bit hoặc dùng `(x >> k) & 1LL`.",
  }),
  makeBugHunt({
    slug: "hsg-dsu-bug-hunt-size",
    title: "[Tìm lỗi sai] DSU quên kiểm tra u == v làm nhân đôi kích thước",
    level: 2,
    topicSlugs: ["dsu"],
    algorithms: ["DSU"],
    prereqs: ["dsu"],
    skillGoal: "Phát hiện lỗi hợp nhất 2 đỉnh cùng tập trong DSU làm sai sz[] và components.",
    statement:
      "Đoạn code DSU dưới đếm số thành phần liên thông và kích thước lớn nhất sau mỗi cạnh. Khi gặp cạnh nối 2 đỉnh ĐÃ CÙNG NHÓM (cạnh (2, 3) ở test mẫu), kết quả bị sai hoàn toàn! Hãy sửa lại.",
    inputSpec: "Dòng 1: $N, M$. $M$ cạnh $u, v$.",
    outputSpec: "$M$ dòng: `components maxSize`.",
    constraints: ["1 <= N <= 10^5", "1 <= M <= 2×10^5"],
    sampleIn: "4 3\n1 2\n1 3\n2 3\n",
    sampleOut: "3 2\n2 3\n2 3\n",
    buggyCode: `#include <algorithm>
#include <iostream>
#include <numeric>
#include <vector>
using namespace std;

int main() {
    int n, m; if (!(cin >> n >> m)) return 0;
    vector<int> p(n + 1), sz(n + 1, 1); iota(p.begin(), p.end(), 0);
    auto find = [&](auto&& self, int u) -> int { return p[u] == u ? u : p[u] = self(self, p[u]); };
    int comp = n, mx = 1;
    while (m--) {
        int u, v; cin >> u >> v;
        u = find(find, u); v = find(find, v);
        // LỖI: thiếu if (u != v) -> tự cộng sz[u] += sz[u] và trừ comp!
        p[v] = u; sz[u] += sz[v]; --comp; mx = max(mx, sz[u]);
        cout << comp << ' ' << mx << '\\n';
    }
    return 0;
}`,
    fixedCode: `#include <algorithm>
#include <iostream>
#include <numeric>
#include <utility>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, m; if (!(cin >> n >> m)) return 0;
    vector<int> p(n + 1), sz(n + 1, 1); iota(p.begin(), p.end(), 0);
    auto find = [&](auto&& self, int u) -> int { return p[u] == u ? u : p[u] = self(self, p[u]); };
    int comp = n, mx = 1;
    while (m--) {
        int u, v; cin >> u >> v;
        u = find(find, u); v = find(find, v);
        if (u != v) {
            if (sz[u] < sz[v]) swap(u, v);
            p[v] = u; sz[u] += sz[v]; --comp; mx = max(mx, sz[u]);
        }
        cout << comp << ' ' << mx << '\\n';
    }
    return 0;
}`,
    hints: ["Khi thêm cạnh (2, 3), find(2) == find(3) == 1.", "Nếu không kiểm tra if (u != v), sz[1] bị cộng với chính nó thành 6 và comp giảm còn 1!"],
    editorial: "Bổ sung `if (u != v)` và Union by Size `if (sz[u] < sz[v]) swap(u, v)`.",
  }),
  makeBugHunt({
    slug: "hsg-bit-zero-index-bug",
    title: "[Tìm lỗi sai] Fenwick Tree treo vô hạn vì chỉ số 0-based",
    level: 2,
    topicSlugs: ["fenwick-tree"],
    algorithms: ["Fenwick Tree (BIT)"],
    prereqs: ["fenwick-tree"],
    skillGoal: "Hiểu vì sao lowbit(0) = 0 khiến Fenwick Tree lặp vô hạn và sửa sang 1-based.",
    statement:
      "Đoạn code Fenwick Tree dưới khởi tạo chỉ số từ `0` đến `n - 1` nên bị treo TLE ngay lập tức! Hãy sửa về chuẩn 1-based để tính đúng tổng mảng.",
    inputSpec: "Dòng 1: $N$. Dòng 2: $N$ số nguyên.",
    outputSpec: "Tổng cả mảng.",
    constraints: ["1 <= N <= 2×10^5"],
    sampleIn: "5\n1 2 3 4 5\n",
    sampleOut: "15\n",
    buggyCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n; if (!(cin >> n)) return 0;
    vector<long long> bit(n + 1, 0);
    auto add = [&](int i, long long d) {
        for (; i <= n; i += i & -i) bit[i] += d; // LỖI nếu gọi add(0, x): 0 & -0 == 0!
    };
    auto sum = [&](int i) {
        long long r = 0; for (; i > 0; i -= i & -i) r += bit[i]; return r;
    };
    for (int i = 0; i < n; ++i) { long long x; cin >> x; add(i, x); }
    cout << sum(n) << '\\n';
    return 0;
}`,
    fixedCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; if (!(cin >> n)) return 0;
    vector<long long> bit(n + 1, 0);
    auto add = [&](int i, long long d) {
        for (; i <= n; i += i & -i) bit[i] += d;
    };
    auto sum = [&](int i) {
        long long r = 0; for (; i > 0; i -= i & -i) r += bit[i]; return r;
    };
    for (int i = 1; i <= n; ++i) { long long x; cin >> x; add(i, x); }
    cout << sum(n) << '\\n';
    return 0;
}`,
    hints: ["0 & (-0) bằng 0, nên i += 0 mãi mãi không bao giờ vượt qua n!", "Đổi vòng đọc sang for (int i = 1; i <= n; ++i)."],
    editorial: "Mọi chỉ số truyền vào `add` của Fenwick Tree chuẩn phải dương (`>= 1`).",
  }),
  makeBugHunt({
    slug: "hsg-segtree-lazy-bug-hunt",
    title: "[Tìm lỗi sai] Segment Tree Lazy quên push() trong hàm query",
    level: 3,
    topicSlugs: ["segment-tree-lazy"],
    algorithms: ["Segment Tree", "Lazy Propagation"],
    prereqs: ["segment-tree-lazy"],
    skillGoal: "Bắt lỗi quên đẩy nhãn lười trong query() làm sai các truy vấn đoạn con.",
    statement:
      "Segment Tree hỗ trợ cộng đoạn `[L, R]` thêm `X` và hỏi tổng `[L, R]`. Code dưới ra đúng tổng cả đoạn `[1, 4]` nhưng sai khi hỏi `[2, 3]` sau khi cộng `[1, 4]`! Hãy tìm và sửa.",
    inputSpec: "Dòng 1: $N, Q$. Dòng 2: $N$ số. $Q$ lệnh (`1 l r x` cộng, `2 l r` hỏi tổng).",
    outputSpec: "Kết quả các lệnh loại 2.",
    constraints: ["1 <= N, Q <= 10^5"],
    sampleIn: "4 2\n1 2 3 4\n1 1 4 10\n2 2 3\n",
    sampleOut: "25\n",
    buggyCode: `#include <iostream>
#include <vector>
using namespace std;

struct Seg {
    int n; vector<long long> tr, lz;
    Seg(const vector<long long>& a) : n((int)a.size() - 1), tr(4 * n + 5), lz(4 * n + 5) { build(1, 1, n, a); }
    void build(int id, int l, int r, const vector<long long>& a) {
        if (l == r) { tr[id] = a[l]; return; }
        int m = (l + r) / 2; build(id * 2, l, m, a); build(id * 2 + 1, m + 1, r, a);
        tr[id] = tr[id * 2] + tr[id * 2 + 1];
    }
    void push(int id, int l, int r) {
        if (!lz[id]) return;
        int m = (l + r) / 2;
        tr[id * 2] += lz[id] * (m - l + 1); lz[id * 2] += lz[id];
        tr[id * 2 + 1] += lz[id] * (r - m); lz[id * 2 + 1] += lz[id];
        lz[id] = 0;
    }
    void upd(int id, int l, int r, int ql, int qr, long long v) {
        if (qr < l || r < ql) return;
        if (ql <= l && r <= qr) { tr[id] += v * (r - l + 1); lz[id] += v; return; }
        push(id, l, r); int m = (l + r) / 2;
        upd(id * 2, l, m, ql, qr, v); upd(id * 2 + 1, m + 1, r, ql, qr, v);
        tr[id] = tr[id * 2] + tr[id * 2 + 1];
    }
    long long qry(int id, int l, int r, int ql, int qr) {
        if (qr < l || r < ql) return 0;
        if (ql <= l && r <= qr) return tr[id];
        // LỖI: Quên gọi push(id, l, r) trước khi đi xuống 2 con!
        int m = (l + r) / 2;
        return qry(id * 2, l, m, ql, qr) + qry(id * 2 + 1, m + 1, r, ql, qr);
    }
};

int main() {
    int n, q; if (!(cin >> n >> q)) return 0;
    vector<long long> a(n + 1); for (int i = 1; i <= n; ++i) cin >> a[i];
    Seg st(a);
    while (q--) {
        int t, l, r; cin >> t >> l >> r;
        if (t == 1) { long long x; cin >> x; st.upd(1, 1, n, l, r, x); }
        else cout << st.qry(1, 1, n, l, r) << '\\n';
    }
    return 0;
}`,
    fixedCode: `#include <iostream>
#include <vector>
using namespace std;

struct Seg {
    int n; vector<long long> tr, lz;
    Seg(const vector<long long>& a) : n((int)a.size() - 1), tr(4 * n + 5), lz(4 * n + 5) { build(1, 1, n, a); }
    void build(int id, int l, int r, const vector<long long>& a) {
        if (l == r) { tr[id] = a[l]; return; }
        int m = (l + r) / 2; build(id * 2, l, m, a); build(id * 2 + 1, m + 1, r, a);
        tr[id] = tr[id * 2] + tr[id * 2 + 1];
    }
    void push(int id, int l, int r) {
        if (!lz[id]) return;
        int m = (l + r) / 2;
        tr[id * 2] += lz[id] * (m - l + 1); lz[id * 2] += lz[id];
        tr[id * 2 + 1] += lz[id] * (r - m); lz[id * 2 + 1] += lz[id];
        lz[id] = 0;
    }
    void upd(int id, int l, int r, int ql, int qr, long long v) {
        if (qr < l || r < ql) return;
        if (ql <= l && r <= qr) { tr[id] += v * (r - l + 1); lz[id] += v; return; }
        push(id, l, r); int m = (l + r) / 2;
        upd(id * 2, l, m, ql, qr, v); upd(id * 2 + 1, m + 1, r, ql, qr, v);
        tr[id] = tr[id * 2] + tr[id * 2 + 1];
    }
    long long qry(int id, int l, int r, int ql, int qr) {
        if (qr < l || r < ql) return 0;
        if (ql <= l && r <= qr) return tr[id];
        push(id, l, r);
        int m = (l + r) / 2;
        return qry(id * 2, l, m, ql, qr) + qry(id * 2 + 1, m + 1, r, ql, qr);
    }
};

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, q; if (!(cin >> n >> q)) return 0;
    vector<long long> a(n + 1); for (int i = 1; i <= n; ++i) cin >> a[i];
    Seg st(a);
    while (q--) {
        int t, l, r; cin >> t >> l >> r;
        if (t == 1) { long long x; cin >> x; st.upd(1, 1, n, l, r, x); }
        else cout << st.qry(1, 1, n, l, r) << '\\n';
    }
    return 0;
}`,
    hints: ["Khi cộng +10 trên [1, 4], nhãn +10 chỉ dừng ở nút gốc [1..4].", "Trong qry(1, 1, 4, 2, 3), code đi xuống con mà không đẩy +10 xuống -> trả về 2+3=5 thay vì 12+13=25!", "Thêm push(id, l, r); vào hàm qry."],
    editorial: "Bất cứ khi nào rẽ nhánh từ nút cha xuống con (trong cả `upd` lẫn `qry`), bắt buộc gọi `push(id, l, r)`.",
  }),
  makeBugHunt({
    slug: "hsg-bfs-mark-on-pop-bug",
    title: "[Tìm lỗi sai] BFS đánh dấu visited khi pop gây đẩy trùng đỉnh",
    level: 2,
    topicSlugs: ["dfs-bfs-components"],
    algorithms: ["BFS"],
    prereqs: ["dfs-bfs-components"],
    skillGoal: "Sửa lỗi đánh dấu visited sai thời điểm và lỗi ghi đè dist trong BFS.",
    statement:
      "Đoạn code BFS dưới tìm khoảng cách ngắn nhất từ 1 đến $N$, nhưng đánh dấu `vis` khi `pop()` nên vừa có thể ghi đè sai `dist[v]` vừa gây TLE/MLE trên đồ thị dày! Hãy sửa đúng chuẩn BFS.",
    inputSpec: "Dòng 1: $N, M$. $M$ cạnh vô hướng $u, v$.",
    outputSpec: "Số cạnh ngắn nhất từ 1 đến $N$ (hoặc `-1`).",
    constraints: ["2 <= N <= 10^5", "0 <= M <= 2×10^5"],
    sampleIn: "4 4\n1 2\n1 3\n2 4\n3 4\n",
    sampleOut: "2\n",
    buggyCode: `#include <iostream>
#include <queue>
#include <vector>
using namespace std;

int main() {
    int n, m; if (!(cin >> n >> m)) return 0;
    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < m; ++i) { int u, v; cin >> u >> v; adj[u].push_back(v); adj[v].push_back(u); }
    vector<int> dist(n + 1, -1);
    vector<bool> vis(n + 1, false);
    queue<int> q;
    dist[1] = 0; q.push(1);
    while (!q.empty()) {
        int u = q.front(); q.pop();
        vis[u] = true; // LỖI: đánh dấu muộn -> đẩy trùng v nhiều lần & có thể ghi đè dist[v]!
        for (int v : adj[u]) {
            if (!vis[v]) {
                dist[v] = dist[u] + 1;
                q.push(v);
            }
        }
    }
    cout << dist[n] << '\\n';
    return 0;
}`,
    fixedCode: `#include <iostream>
#include <queue>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, m; if (!(cin >> n >> m)) return 0;
    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < m; ++i) { int u, v; cin >> u >> v; adj[u].push_back(v); adj[v].push_back(u); }
    vector<int> dist(n + 1, -1);
    queue<int> q;
    dist[1] = 0; q.push(1);
    while (!q.empty()) {
        int u = q.front(); q.pop();
        for (int v : adj[u]) {
            if (dist[v] == -1) {
                dist[v] = dist[u] + 1;
                q.push(v);
            }
        }
    }
    cout << dist[n] << '\\n';
    return 0;
}`,
    hints: ["Nếu kiểm tra dist[v] == -1 và gán dist[v] = dist[u] + 1 NGAY LÚC push, bạn không cần mảng vis[] riêng nữa!", "Đảm bảo mỗi đỉnh chỉ được đẩy vào queue tối đa ĐÚNG 1 lần."],
    editorial: "Bỏ mảng `vis` đánh dấu muộn, chỉ dùng `if (dist[v] == -1)` lúc duyệt kề.",
  }),
  makeBugHunt({
    slug: "hsg-lca-missing-equal-bug",
    title: "[Tìm lỗi sai] LCA thiếu kiểm tra u == v khi một đỉnh là tổ tiên đỉnh kia",
    level: 3,
    topicSlugs: ["lca-binary-lifting"],
    algorithms: ["Binary Lifting", "LCA"],
    prereqs: ["lca-binary-lifting"],
    skillGoal: "Bắt lỗi kinh điển thiếu if (u == v) return u; trong Binary Lifting LCA.",
    statement:
      "Chương trình tính LCA của hai đỉnh $u, v$ trên cây gốc 1 bị sai mỗi khi $u$ chính là tổ tiên của $v$ (như truy vấn `LCA(1, 4)` ở test mẫu in ra `0` thay vì `1`!). Hãy tìm và sửa.",
    inputSpec: "Dòng 1: $N$. Dòng 2: cha của $2..N$. Dòng 3: truy vấn $u, v$.",
    outputSpec: "LCA(u, v).",
    constraints: ["2 <= N <= 10^5"],
    sampleIn: "5\n1 1 2 2\n2 4\n",
    sampleOut: "2\n",
    buggyCode: `#include <algorithm>
#include <iostream>
#include <queue>
#include <vector>
using namespace std;

int main() {
    int n; if (!(cin >> n)) return 0;
    constexpr int LOG = 18;
    vector<vector<int>> ch(n + 1), up(LOG, vector<int>(n + 1, 0));
    vector<int> dep(n + 1, 0);
    for (int i = 2; i <= n; ++i) { int p; cin >> p; ch[p].push_back(i); }
    queue<int> q; q.push(1);
    while (!q.empty()) {
        int u = q.front(); q.pop();
        for (int v : ch[u]) {
            dep[v] = dep[u] + 1; up[0][v] = u;
            for (int j = 1; j < LOG; ++j) up[j][v] = up[j - 1][up[j - 1][v]];
            q.push(v);
        }
    }
    int u, v; cin >> u >> v;
    if (dep[u] < dep[v]) swap(u, v);
    int diff = dep[u] - dep[v];
    for (int j = 0; j < LOG; ++j) if ((diff >> j) & 1) u = up[j][u];
    // LỖI: thiếu kiểm tra if (u == v) { cout << u << '\\n'; return 0; }!
    for (int j = LOG - 1; j >= 0; --j) if (up[j][u] != up[j][v]) { u = up[j][u]; v = up[j][v]; }
    cout << up[0][u] << '\\n';
    return 0;
}`,
    fixedCode: `#include <algorithm>
#include <iostream>
#include <queue>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; if (!(cin >> n)) return 0;
    constexpr int LOG = 18;
    vector<vector<int>> ch(n + 1), up(LOG, vector<int>(n + 1, 0));
    vector<int> dep(n + 1, 0);
    for (int i = 2; i <= n; ++i) { int p; cin >> p; ch[p].push_back(i); }
    queue<int> q; q.push(1);
    while (!q.empty()) {
        int u = q.front(); q.pop();
        for (int v : ch[u]) {
            dep[v] = dep[u] + 1; up[0][v] = u;
            for (int j = 1; j < LOG; ++j) up[j][v] = up[j - 1][up[j - 1][v]];
            q.push(v);
        }
    }
    int u, v; cin >> u >> v;
    if (dep[u] < dep[v]) swap(u, v);
    int diff = dep[u] - dep[v];
    for (int j = 0; j < LOG; ++j) if ((diff >> j) & 1) u = up[j][u];
    if (u == v) { cout << u << '\\n'; return 0; }
    for (int j = LOG - 1; j >= 0; --j) if (up[j][u] != up[j][v]) { u = up[j][u]; v = up[j][v]; }
    cout << up[0][u] << '\\n';
    return 0;
}`,
    hints: ["Sau khi nâng 4 lên 1 bước, u = 2 và v = 2 đã trùng nhau!", "Vòng for sau không nhảy lần nào, rồi lệnh cuối in up[0][2] = 1 (sai mất 1 bậc)!"],
    editorial: "Thêm `if (u == v) { cout << u << '\\n'; return 0; }` ngay sau bước cân bằng độ sâu.",
  }),
  makeBugHunt({
    slug: "hsg-dijkstra-stale-bug",
    title: "[Tìm lỗi sai] Dijkstra quên Lazy Deletion & dùng Max-Heap",
    level: 3,
    topicSlugs: ["dijkstra-shortest-path"],
    algorithms: ["Dijkstra"],
    prereqs: ["dijkstra-shortest-path"],
    skillGoal: "Sửa lỗi dùng mặc định priority_queue (Max-Heap) và thiếu kiểm tra d > dist[u].",
    statement:
      "Đoạn code Dijkstra dưới mắc 2 lỗi cực phổ biến của học sinh mới học: (1) dùng `priority_queue` mặc định là Max-Heap nên lấy đỉnh XA nhất trước; (2) thiếu dòng bỏ trạng thái cũ `if (d > dist[u]) continue;`! Hãy sửa sạch.",
    inputSpec: "Dòng 1: $N, M$. $M$ cạnh có hướng $u, v, w$.",
    outputSpec: "Khoảng cách ngắn nhất từ 1 tới $N$.",
    constraints: ["2 <= N <= 10^5", "1 <= w <= 10^9"],
    sampleIn: "4 5\n1 2 4\n1 3 1\n3 2 2\n2 4 1\n3 4 5\n",
    sampleOut: "4\n",
    buggyCode: `#include <iostream>
#include <queue>
#include <utility>
#include <vector>
using namespace std;

int main() {
    int n, m; if (!(cin >> n >> m)) return 0;
    vector<vector<pair<int, long long>>> adj(n + 1);
    for (int i = 0; i < m; ++i) { int u, v; long long w; cin >> u >> v >> w; adj[u].push_back({v, w}); }
    vector<long long> d(n + 1, 1e9); // LỖI 1: INF quá nhỏ (1e9) khi tổng trọng số tới 1e14!
    priority_queue<pair<long long, int>> pq; // LỖI 2: Max-Heap thay vì Min-Heap!
    d[1] = 0; pq.push({0, 1});
    while (!pq.empty()) {
        auto [du, u] = pq.top(); pq.pop();
        // LỖI 3: Thiếu if (du > d[u]) continue;
        for (auto [v, w] : adj[u]) if (du + w < d[v]) { d[v] = du + w; pq.push({d[v], v}); }
    }
    cout << d[n] << '\\n';
    return 0;
}`,
    fixedCode: `#include <functional>
#include <iostream>
#include <queue>
#include <utility>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, m; if (!(cin >> n >> m)) return 0;
    vector<vector<pair<int, long long>>> adj(n + 1);
    for (int i = 0; i < m; ++i) { int u, v; long long w; cin >> u >> v >> w; adj[u].push_back({v, w}); }
    vector<long long> d(n + 1, 4e18);
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<>> pq;
    d[1] = 0; pq.push({0, 1});
    while (!pq.empty()) {
        auto [du, u] = pq.top(); pq.pop();
        if (du > d[u]) continue;
        for (auto [v, w] : adj[u]) if (du + w < d[v]) { d[v] = du + w; pq.push({d[v], v}); }
    }
    cout << d[n] << '\\n';
    return 0;
}`,
    hints: ["Đổi INF thành 4e18.", "Thêm vector<...> và greater<> để thành Min-Heap.", "Thêm if (du > d[u]) continue; ngay sau pq.pop()."],
    editorial: "Ba lỗi kinh điển của Dijkstra: INF 64-bit, Min-Heap và Lazy Deletion.",
  }),
  makeBugHunt({
    slug: "hsg-floyd-k-order-bug",
    title: "[Tìm lỗi sai] Floyd-Warshall đặt sai thứ tự vòng lặp k",
    level: 2,
    topicSlugs: ["dijkstra-shortest-path"],
    algorithms: ["Floyd-Warshall"],
    prereqs: ["dijkstra-shortest-path"],
    skillGoal: "Thấy tận mắt vì sao đặt k bên trong gây sai đường đi qua nhiều đỉnh trung gian.",
    statement:
      "Đoạn code Floyd-Warshall dưới đặt vòng lặp `i, j` ngoài cùng và `k` trong cùng, khiến đường đi 1 -> 2 -> 3 -> 4 bị tính sai! Hãy đảo đúng thứ tự vòng lặp.",
    inputSpec: "Dòng 1: $N, M$. $M$ cạnh có hướng $u, v, w$.",
    outputSpec: "Khoảng cách ngắn nhất từ 1 đến $N$.",
    constraints: ["2 <= N <= 200"],
    sampleIn: "4 3\n1 2 1\n2 3 1\n3 4 1\n",
    sampleOut: "3\n",
    buggyCode: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n, m; if (!(cin >> n >> m)) return 0;
    constexpr long long INF = 4e18;
    vector<vector<long long>> d(n + 1, vector<long long>(n + 1, INF));
    for (int i = 1; i <= n; ++i) d[i][i] = 0;
    for (int i = 0; i < m; ++i) { int u, v; long long w; cin >> u >> v >> w; d[u][v] = min(d[u][v], w); }
    for (int i = 1; i <= n; ++i)
        for (int j = 1; j <= n; ++j)
            for (int k = 1; k <= n; ++k) // LỖI: k phải nằm NGOÀI CÙNG!
                if (d[i][k] < INF && d[k][j] < INF) d[i][j] = min(d[i][j], d[i][k] + d[k][j]);
    cout << (d[1][n] >= INF ? -1 : d[1][n]) << '\\n';
    return 0;
}`,
    fixedCode: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, m; if (!(cin >> n >> m)) return 0;
    constexpr long long INF = 4e18;
    vector<vector<long long>> d(n + 1, vector<long long>(n + 1, INF));
    for (int i = 1; i <= n; ++i) d[i][i] = 0;
    for (int i = 0; i < m; ++i) { int u, v; long long w; cin >> u >> v >> w; d[u][v] = min(d[u][v], w); }
    for (int k = 1; k <= n; ++k)
        for (int i = 1; i <= n; ++i)
            for (int j = 1; j <= n; ++j)
                if (d[i][k] < INF && d[k][j] < INF) d[i][j] = min(d[i][j], d[i][k] + d[k][j]);
    cout << (d[1][n] >= INF ? -1 : d[1][n]) << '\\n';
    return 0;
}`,
    hints: ["Khi tính cặp (i=1, j=4), d[2][4] vẫn đang bằng INF vì chưa chạy tới i=2!", "Đưa for (int k = 1; k <= n; ++k) lên ngoài cùng."],
    editorial: "Trong Quy hoạch động Floyd-Warshall, `k` là chiều tầng trạng thái nên bắt buộc ở vòng ngoài cùng.",
  }),
  makeBugHunt({
    slug: "hsg-knapsack-loop-dir-bug",
    title: "[Tìm lỗi sai] 0/1 Knapsack 1D duyệt xuôi làm chọn 1 vật nhiều lần",
    level: 2,
    topicSlugs: ["dp-knapsack-2d"],
    algorithms: ["0/1 Knapsack"],
    prereqs: ["dp-knapsack-2d"],
    skillGoal: "Phân biệt chiều vòng lặp ngược (0/1) và xuôi (Unbounded) trong Knapsack 1D.",
    statement:
      "Chương trình giải 0/1 Knapsack dưới đây cho phép **mỗi vật chỉ chọn tối đa 1 lần**, nhưng lại đang cho kết quả `9` thay vì `7` trên test mẫu vì chọn trùng vật `(w=2, v=3)` tới 2 lần! Hãy sửa đúng.",
    inputSpec: "Dòng 1: $N, W$. $N$ dòng: $w_i, v_i$.",
    outputSpec: "Tổng giá trị lớn nhất.",
    constraints: ["1 <= N <= 100", "1 <= W <= 10^5"],
    sampleIn: "3 5\n2 3\n3 4\n4 5\n",
    sampleOut: "7\n",
    buggyCode: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n, W; if (!(cin >> n >> W)) return 0;
    vector<long long> dp(W + 1, 0);
    for (int i = 0; i < n; ++i) {
        int w; long long v; cin >> w >> v;
        for (int c = w; c <= W; ++c) { // LỖI: duyệt xuôi biến thành Unbounded Knapsack!
            dp[c] = max(dp[c], dp[c - w] + v);
        }
    }
    cout << dp[W] << '\\n';
    return 0;
}`,
    fixedCode: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, W; if (!(cin >> n >> W)) return 0;
    vector<long long> dp(W + 1, 0);
    for (int i = 0; i < n; ++i) {
        int w; long long v; cin >> w >> v;
        for (int c = W; c >= w; --c) {
            dp[c] = max(dp[c], dp[c - w] + v);
        }
    }
    cout << dp[W] << '\\n';
    return 0;
}`,
    hints: ["Khi xét vật (w=2, v=3), duyệt xuôi cập nhật dp[2]=3 rồi tới c=4 lại lấy dp[4-2]+3 = 6!", "Đảo vòng for thành for (int c = W; c >= w; --c)."],
    editorial: "Duyệt ngược đảm bảo `dp[c - w]` vẫn là giá trị của tầng `i - 1`.",
  }),
  makeBugHunt({
    slug: "hsg-dp-lis-trace-bug",
    title: "[Tìm lỗi sai] Dùng upper_bound nhầm cho LIS tăng nghiêm ngặt",
    level: 2,
    topicSlugs: ["dp-foundation-lis"],
    algorithms: ["LIS O(N log N)"],
    prereqs: ["dp-foundation-lis"],
    skillGoal: "Phân biệt lower_bound (tăng nghiêm ngặt <) vs upper_bound (không giảm <=) trong LIS.",
    statement:
      "Đề bài yêu cầu tìm độ dài dãy con **tăng nghiêm ngặt** ($a_{i_1} < a_{i_2} < \\dots < a_{i_k}$). Code dưới lại cho ra `5` thay vì `3` trên mảng `[2, 2, 2, 5, 7]`! Hãy sửa đúng.",
    inputSpec: "Dòng 1: $N$. Dòng 2: $N$ số nguyên.",
    outputSpec: "Độ dài LIS tăng nghiêm ngặt.",
    constraints: ["1 <= N <= 2×10^5"],
    sampleIn: "5\n2 2 2 5 7\n",
    sampleOut: "3\n",
    buggyCode: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n; if (!(cin >> n)) return 0;
    vector<int> tails;
    for (int i = 0; i < n; ++i) {
        int x; cin >> x;
        auto it = upper_bound(tails.begin(), tails.end(), x); // LỖI: cho phép các số bằng nhau đứng nối tiếp!
        if (it == tails.end()) tails.push_back(x);
        else *it = x;
    }
    cout << tails.size() << '\\n';
    return 0;
}`,
    fixedCode: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; if (!(cin >> n)) return 0;
    vector<int> tails;
    for (int i = 0; i < n; ++i) {
        int x; cin >> x;
        auto it = lower_bound(tails.begin(), tails.end(), x);
        if (it == tails.end()) tails.push_back(x);
        else *it = x;
    }
    cout << tails.size() << '\\n';
    return 0;
}`,
    hints: ["upper_bound(2) trả về end() khi tails = [2], nên số 2 thứ hai bị đẩy thêm vào cuối thành [2, 2]!", "Đổi upper_bound thành lower_bound."],
    editorial: "`lower_bound` dùng cho LIS tăng chặt (`<`); `upper_bound` dùng cho LNDS không giảm (`<=`).",
  }),
  makeBugHunt({
    slug: "hsg-dp-rerooting-bug",
    title: "[Tìm lỗi sai] Rerooting DP sai dấu công thức dời gốc",
    level: 4,
    topicSlugs: ["dp-tree-bitmask"],
    algorithms: ["Rerooting DP"],
    prereqs: ["dp-tree-bitmask"],
    skillGoal: "Kiểm tra lại công thức đổi gốc ans[u] = ans[p] + (n - 2 * sz[u]).",
    statement:
      "Đoạn code Rerooting tính tổng khoảng cách từ mọi đỉnh trên cây có 1 lỗi sai dấu trong công thức Pass 2 khiến kết quả hoàn toàn sai ở các nút con! Hãy sửa đúng.",
    inputSpec: "Dòng 1: $N$. $N-1$ cạnh $u, v$.",
    outputSpec: "$N$ số là tổng khoảng cách từ từng đỉnh.",
    constraints: ["1 <= N <= 2×10^5"],
    sampleIn: "5\n1 2\n1 3\n3 4\n3 5\n",
    sampleOut: "6 9 5 8 8\n",
    buggyCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n; if (!(cin >> n)) return 0;
    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < n - 1; ++i) { int u, v; cin >> u >> v; adj[u].push_back(v); adj[v].push_back(u); }
    vector<int> par(n + 1, 0), ord = {1};
    for (int i = 0; i < n; ++i) {
        int u = ord[i];
        for (int v : adj[u]) if (v != par[u]) { par[v] = u; ord.push_back(v); }
    }
    vector<long long> sz(n + 1, 1), sub(n + 1, 0), ans(n + 1, 0);
    for (int i = n - 1; i >= 1; --i) { int u = ord[i], p = par[u]; sz[p] += sz[u]; sub[p] += sub[u] + sz[u]; }
    ans[1] = sub[1];
    for (int i = 1; i < n; ++i) {
        int u = ord[i];
        ans[u] = ans[par[u]] + 2 * sz[u] - n; // LỖI: ngược dấu! Cây con u GẦN HƠN (-sz[u]) còn ngoài u XA HƠN (+(n-sz[u]))!
    }
    for (int i = 1; i <= n; ++i) cout << ans[i] << (i == n ? '\\n' : ' ');
    return 0;
}`,
    fixedCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; if (!(cin >> n)) return 0;
    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < n - 1; ++i) { int u, v; cin >> u >> v; adj[u].push_back(v); adj[v].push_back(u); }
    vector<int> par(n + 1, 0), ord = {1};
    for (int i = 0; i < n; ++i) {
        int u = ord[i];
        for (int v : adj[u]) if (v != par[u]) { par[v] = u; ord.push_back(v); }
    }
    vector<long long> sz(n + 1, 1), sub(n + 1, 0), ans(n + 1, 0);
    for (int i = n - 1; i >= 1; --i) { int u = ord[i], p = par[u]; sz[p] += sz[u]; sub[p] += sub[u] + sz[u]; }
    ans[1] = sub[1];
    for (int i = 1; i < n; ++i) {
        int u = ord[i];
        ans[u] = ans[par[u]] + n - 2 * sz[u];
    }
    for (int i = 1; i <= n; ++i) cout << ans[i] << (i == n ? '\\n' : ' ');
    return 0;
}`,
    hints: ["Khi dời gốc từ p sang u: sz[u] đỉnh trong cây con u giảm khoảng cách đi 1; (n - sz[u]) đỉnh bên ngoài tăng lên 1.", "Độ biến thiên = (n - sz[u]) - sz[u] = n - 2 * sz[u]."],
    editorial: "Sửa biểu thức đổi gốc thành `ans[u] = ans[par[u]] + n - 2 * sz[u]`.",
  }),
  makeBugHunt({
    slug: "hsg-hash-single-mod-bug",
    title: "[Tìm lỗi sai] Rolling Hash trừ modulo âm làm sai so sánh xâu con",
    level: 3,
    topicSlugs: ["string-hashing-kmp"],
    algorithms: ["Rolling Hash", "Modular Arithmetic"],
    prereqs: ["string-hashing-kmp"],
    skillGoal: "Sửa lỗi hiệu Hash âm và nâng cấp lên chuẩn an toàn trong so sánh xâu con.",
    statement:
      "Chương trình Rolling Hash dưới kiểm tra 2 xâu con $S[l_1..r_1]$ và $S[l_2..r_2]$ (1-based) có bằng nhau không. Nhưng khi $l_1 > 1$, biểu thức `(h[r] - h[l-1]*p[len]) % MOD` trả ra số âm khác với xâu gốc ở $l_2 = 1$! Hãy sửa đúng.",
    inputSpec: "Dòng 1: xâu $S$. Dòng 2: $l_1, r_1, l_2, r_2$.",
    outputSpec: "`YES` hoặc `NO`.",
    constraints: ["1 <= |S| <= 2×10^5"],
    sampleIn: "abracadabra\n1 4 8 11\n",
    sampleOut: "YES\n",
    buggyCode: `#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    static constexpr long long MOD = 1'000'000'007LL, BASE = 311;
    string s; int l1, r1, l2, r2;
    if (!(cin >> s >> l1 >> r1 >> l2 >> r2)) return 0;
    int n = (int)s.size();
    vector<long long> h(n + 1, 0), p(n + 1, 1);
    for (int i = 0; i < n; ++i) {
        h[i + 1] = (h[i] * BASE + s[i]) % MOD;
        p[i + 1] = (p[i] * BASE) % MOD;
    }
    auto getHash = [&](int l, int r) {
        return (h[r] - h[l - 1] * p[r - l + 1]) % MOD; // LỖI: ra số âm khi h[r] < h[l-1]*p[...]!
    };
    cout << (getHash(l1, r1) == getHash(l2, r2) ? "YES\\n" : "NO\\n");
    return 0;
}`,
    fixedCode: `#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    static constexpr long long MOD = 1'000'000'007LL, BASE = 311;
    string s; int l1, r1, l2, r2;
    if (!(cin >> s >> l1 >> r1 >> l2 >> r2)) return 0;
    int n = (int)s.size();
    vector<long long> h(n + 1, 0), p(n + 1, 1);
    for (int i = 0; i < n; ++i) {
        h[i + 1] = (h[i] * BASE + s[i]) % MOD;
        p[i + 1] = (p[i] * BASE) % MOD;
    }
    auto getHash = [&](int l, int r) {
        long long res = (h[r] - h[l - 1] * p[r - l + 1]) % MOD;
        if (res < 0) res += MOD;
        return res;
    };
    cout << (getHash(l1, r1) == getHash(l2, r2) ? "YES\\n" : "NO\\n");
    return 0;
}`,
    hints: ["getHash(1, 4) dương vì h[0] = 0, nhưng getHash(8, 11) âm do h[7]*p[4] lớn hơn h[11]!", "Chuẩn hóa: if (res < 0) res += MOD;."],
    editorial: "Luôn cộng `+ MOD` khi hiệu modulo âm trong Rolling Hash (và dùng Double Hash trong bài thi thực tế).",
  }),
  makeBugHunt({
    slug: "hsg-flow-ptr-bug",
    title: "[Tìm lỗi sai] Dinic thiếu tham chiếu & ở ptr[u] và sai chỉ số cạnh ngược",
    level: 4,
    topicSlugs: ["max-flow-dinic"],
    algorithms: ["Max Flow", "Dinic"],
    prereqs: ["max-flow-dinic"],
    skillGoal: "Bắt 2 lỗi hay gặp nhất khi cài Dinic trong phòng thi: sai rev khi tự khuyên & thiếu int& cid.",
    statement:
      "Đoạn code Dinic dưới tính sai Luồng cực đại vì: (1) tính sai chỉ số cạnh ngược `rev` trong `addEdge`; (2) thiếu dấu `&` ở `int cid = ptr[u]`! Hãy sửa lại chuẩn xác.",
    inputSpec: "Dòng 1: $N, M$. $M$ cạnh có hướng $u, v, c$.",
    outputSpec: "Max Flow từ 1 tới $N$.",
    constraints: ["2 <= N <= 500", "1 <= M <= 1000"],
    sampleIn: "4 5\n1 2 3\n2 4 2\n1 3 4\n3 4 5\n4 1 3\n",
    sampleOut: "6\n",
    buggyCode: `#include <algorithm>
#include <iostream>
#include <queue>
#include <vector>
using namespace std;

struct Dinic {
    struct E { int to, rev; long long cap; };
    int n; vector<vector<E>> g; vector<int> lvl, ptr;
    Dinic(int n) : n(n), g(n + 1), lvl(n + 1), ptr(n + 1) {}
    void add(int u, int v, long long c) {
        g[u].push_back({v, (int)g[v].size(), c});
        g[v].push_back({u, (int)g[u].size(), 0}); // LỖI 1: phải là (int)g[u].size() - 1!
    }
    bool bfs(int s, int t) {
        fill(lvl.begin(), lvl.end(), -1); queue<int> q; lvl[s] = 0; q.push(s);
        while (!q.empty()) {
            int u = q.front(); q.pop();
            for (auto& e : g[u]) if (e.cap > 0 && lvl[e.to] == -1) { lvl[e.to] = lvl[u] + 1; q.push(e.to); }
        }
        return lvl[t] != -1;
    }
    long long dfs(int u, int t, long long p) {
        if (!p || u == t) return p;
        for (int cid = ptr[u]; cid < (int)g[u].size(); ++cid) { // LỖI 2: thiếu dấu & ở cid!
            auto& e = g[u][cid];
            if (!e.cap || lvl[e.to] != lvl[u] + 1) continue;
            long long tr = dfs(e.to, t, min(p, e.cap));
            if (tr) { e.cap -= tr; g[e.to][e.rev].cap += tr; return tr; }
        }
        return 0;
    }
    long long flow(int s, int t) {
        long long res = 0;
        while (bfs(s, t)) { fill(ptr.begin(), ptr.end(), 0); while (long long p = dfs(s, t, 4e18)) res += p; }
        return res;
    }
};

int main() {
    int n, m; if (!(cin >> n >> m)) return 0;
    Dinic d(n);
    for (int i = 0; i < m; ++i) { int u, v; long long c; cin >> u >> v >> c; d.add(u, v, c); }
    cout << d.flow(1, n) << '\\n';
    return 0;
}`,
    fixedCode: `#include <algorithm>
#include <iostream>
#include <queue>
#include <vector>
using namespace std;

struct Dinic {
    struct E { int to, rev; long long cap; };
    int n; vector<vector<E>> g; vector<int> lvl, ptr;
    Dinic(int n) : n(n), g(n + 1), lvl(n + 1), ptr(n + 1) {}
    void add(int u, int v, long long c) {
        g[u].push_back({v, (int)g[v].size(), c});
        g[v].push_back({u, (int)g[u].size() - 1, 0});
    }
    bool bfs(int s, int t) {
        fill(lvl.begin(), lvl.end(), -1); queue<int> q; lvl[s] = 0; q.push(s);
        while (!q.empty()) {
            int u = q.front(); q.pop();
            for (auto& e : g[u]) if (e.cap > 0 && lvl[e.to] == -1) { lvl[e.to] = lvl[u] + 1; q.push(e.to); }
        }
        return lvl[t] != -1;
    }
    long long dfs(int u, int t, long long p) {
        if (!p || u == t) return p;
        for (int& cid = ptr[u]; cid < (int)g[u].size(); ++cid) {
            auto& e = g[u][cid];
            if (!e.cap || lvl[e.to] != lvl[u] + 1) continue;
            long long tr = dfs(e.to, t, min(p, e.cap));
            if (tr) { e.cap -= tr; g[e.to][e.rev].cap += tr; return tr; }
        }
        return 0;
    }
    long long flow(int s, int t) {
        long long res = 0;
        while (bfs(s, t)) { fill(ptr.begin(), ptr.end(), 0); while (long long p = dfs(s, t, 4e18)) res += p; }
        return res;
    }
};

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, m; if (!(cin >> n >> m)) return 0;
    Dinic d(n);
    for (int i = 0; i < m; ++i) { int u, v; long long c; cin >> u >> v >> c; d.add(u, v, c); }
    cout << d.flow(1, n) << '\\n';
    return 0;
}`,
    hints: ["Sau khi g[u].push_back(...) đã chạy, phần tử vừa thêm ở chỉ số g[u].size() - 1 (chứ không phải g[u].size()!).", "Thêm dấu tham chiếu & trong int& cid = ptr[u] để giữ độ phức tạp Dinic."],
    editorial: "Chỉ số cạnh ngược là `g[u].size() - 1`, và con trỏ current-arc bắt buộc là `int& cid = ptr[u]`.",
  }),
  makeBugHunt({
    slug: "hsg-stress-test-bug-hunt",
    title: "[Tìm lỗi sai] Bẫy Kadane khởi tạo best = 0 khi toàn bộ mảng âm",
    level: 2,
    topicSlugs: ["hsgqg-strategy-partial"],
    algorithms: ["Stress Testing", "Edge Cases"],
    prereqs: ["hsgqg-strategy-partial"],
    skillGoal: "Dùng tư duy biên cực đoan (all-negative array) phát hiện bug khởi tạo best = 0.",
    statement:
      "Tìm tổng lớn nhất của một đoạn con liên tiếp KHÁC RỖNG. Code dưới qua hết mọi test có số dương nhưng in ra `0` khi mảng toàn số âm (như `[-5, -2, -8]` đáp án đúng phải là `-2`)! Hãy sửa sạch.",
    inputSpec: "Dòng 1: $N$. Dòng 2: $N$ số nguyên.",
    outputSpec: "Tổng đoạn con khác rỗng lớn nhất.",
    constraints: ["1 <= N <= 2×10^5", "-10^9 <= A[i] <= 10^9"],
    sampleIn: "3\n-5 -2 -8\n",
    sampleOut: "-2\n",
    buggyCode: `#include <algorithm>
#include <iostream>
using namespace std;

int main() {
    int n; if (!(cin >> n)) return 0;
    long long best = 0, cur = 0; // LỖI: best = 0 cho phép đoạn rỗng khi toàn bộ mảng âm!
    for (int i = 0; i < n; ++i) {
        long long x; cin >> x;
        cur = max(0LL, cur + x);
        best = max(best, cur);
    }
    cout << best << '\\n';
    return 0;
}`,
    fixedCode: `#include <algorithm>
#include <iostream>
#include <limits>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; if (!(cin >> n)) return 0;
    long long best = numeric_limits<long long>::min(), cur = 0;
    for (int i = 0; i < n; ++i) {
        long long x; cin >> x;
        cur = (i == 0) ? x : max(x, cur + x);
        best = max(best, cur);
    }
    cout << best << '\\n';
    return 0;
}`,
    hints: ["Khi tất cả phần tử đều âm, đoạn con khác rỗng tốt nhất chỉ gồm đúng 1 phần tử lớn nhất!", "Khởi tạo cur = a[0], best = a[0] (hoặc -∞) và dùng cur = max(x, cur + x)."],
    editorial: "Lỗi cực kỳ phổ biến trong phòng thi HSG khi quên sinh test toàn số âm trong Stress Test!",
  }),
];
