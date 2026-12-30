import type { ProblemDocument, ProblemLevel } from "@/types/curriculum";

const LEVEL_LABELS: Record<ProblemLevel, ProblemDocument["levelLabel"]> = {
  1: "Level 1: Basic Understanding",
  2: "Level 2: Application",
  3: "Level 3: Intermediate",
  4: "Level 4: Advanced",
  5: "Level 5: Olympiad Challenge",
};

interface CompactOJSpec {
  slug: string;
  title: string;
  sourceName: "CSES" | "Codeforces" | "AtCoder";
  sourceUrl: string;
  level: ProblemLevel;
  rating: number | null;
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
  hints: string[];
  editorial: string;
  code: string;
}

function buildOJ(s: CompactOJSpec): ProblemDocument {
  return {
    id: s.slug,
    slug: s.slug,
    title: s.title,
    topicSlugs: s.topicSlugs,
    algorithms: s.algorithms,
    level: s.level,
    levelLabel: LEVEL_LABELS[s.level],
    rating: s.rating,
    prerequisiteTopicSlugs: s.prereqs,
    skillGoal: s.skillGoal,
    sourceType: "verified_oj",
    sourceName: s.sourceName,
    sourceUrl: s.sourceUrl,
    statement: s.statement,
    inputSpec: s.inputSpec,
    outputSpec: s.outputSpec,
    constraints: s.constraints,
    samples: [{ input: s.sampleIn, output: s.sampleOut }],
    hints: s.hints,
    editorial: s.editorial,
    referenceCodeCpp17: s.code,
  };
}

const DEFAULT_CPP = (comment: string) => `#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // ${comment}
    return 0;
}`;

export const VERIFIED_OJ_PROBLEMS: ProblemDocument[] = [
  // ============== CSES INTRO & PHASE 0-1 ==============
  buildOJ({
    slug: "cses-weird-algorithm",
    title: "Weird Algorithm (CSES 1068)",
    sourceName: "CSES",
    sourceUrl: "https://cses.fi/problemset/task/1068",
    level: 1,
    rating: null,
    topicSlugs: ["cpp-big-o", "cpp-recursion-stl", "cpp-basics-io"],
    algorithms: ["Simulation", "64-bit Integer"],
    prereqs: ["cpp-basics-io"],
    skillGoal: "Nhận diện tràn số nguyên 32-bit trong mô phỏng Collatz dù N <= 10^6.",
    statement:
      "Cho số nguyên dương $n$. Lặp lại thao tác: nếu $n$ chẵn thì chia $n$ cho 2; nếu $n$ lẻ thì thay $n$ bằng $3n + 1$, cho đến khi $n = 1$. In ra toàn bộ dãy giá trị của $n$.",
    inputSpec: "Một số nguyên dương $n$.",
    outputSpec: "Các giá trị của $n$ trên một dòng, cách nhau bởi dấu cách.",
    constraints: ["1 <= n <= 10^6"],
    sampleIn: "3\n",
    sampleOut: "3 10 5 16 8 4 2 1\n",
    hints: [
      "Dùng vòng lặp while (n != 1) và kiểm tra n % 2 == 0.",
      "Cẩn thận: dù n ban đầu <= 10^6, trong quá trình nhân 3n+1 giá trị trung gian có thể vượt 2.1×10^9!",
      "Khai báo biến n kiểu long long để tránh tràn số nguyên.",
    ],
    editorial:
      "Mặc dù đầu vào $n \\le 10^6$, quỹ đạo Collatz (ví dụ với $n = 159487$) có thể vọt lên vượt $2^{31}-1$. Chỉ cần khai báo `long long n` và mô phỏng trực tiếp vòng lặp `while`.",
    code: `#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n;
    if (!(cin >> n)) return 0;
    while (true) {
        cout << n;
        if (n == 1) break;
        cout << ' ';
        if (n % 2 == 0) n /= 2;
        else n = 3 * n + 1;
    }
    cout << '\\n';
    return 0;
}`,
  }),
  buildOJ({
    slug: "cses-missing-number",
    title: "Missing Number (CSES 1083)",
    sourceName: "CSES",
    sourceUrl: "https://cses.fi/problemset/task/1083",
    level: 1,
    rating: null,
    topicSlugs: ["cpp-big-o", "cpp-recursion-stl"],
    algorithms: ["Math", "XOR", "O(N) Time O(1) Space"],
    prereqs: ["cpp-basics-io"],
    skillGoal: "Giải bài toán trong O(N) thời gian, O(1) bộ nhớ và tránh tràn int ở công thức n(n+1)/2.",
    statement: "Cho tất cả các số nguyên từ $1$ đến $n$ ngoại trừ đúng 1 số bị thiếu. Tìm số bị thiếu đó.",
    inputSpec: "Dòng 1: $n$. Dòng 2: $n - 1$ số phân biệt trong $[1, n]$.",
    outputSpec: "In ra số duy nhất bị thiếu.",
    constraints: ["2 <= n <= 2×10^5"],
    sampleIn: "5\n2 3 1 5\n",
    sampleOut: "4\n",
    hints: [
      "Tổng các số từ 1 đến n bằng n*(n+1)/2.",
      "Với n = 2×10^5, n*(n+1)/2 ≈ 2×10^10 > int -> phải dùng long long!",
      "Hoặc dùng phép XOR mọi số từ 1..n với các số đầu vào để không bao giờ tràn số.",
    ],
    editorial: "Tính `expected = 1LL * n * (n + 1) / 2` trừ tổng $n-1$ số đã cho. Thời gian $O(N)$, bộ nhớ $O(1)$.",
    code: `#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n;
    if (!(cin >> n)) return 0;
    long long expected = n * (n + 1) / 2, sum = 0;
    for (int i = 0; i < n - 1; ++i) {
        long long x; cin >> x;
        sum += x;
    }
    cout << (expected - sum) << '\\n';
    return 0;
}`,
  }),
  buildOJ({
    slug: "cses-repetitions",
    title: "Repetitions (CSES 1069)",
    sourceName: "CSES",
    sourceUrl: "https://cses.fi/problemset/task/1069",
    level: 1,
    rating: null,
    topicSlugs: ["cpp-big-o", "cpp-arrays-strings"],
    algorithms: ["Linear Scan", "String"],
    prereqs: ["cpp-arrays-strings"],
    skillGoal: "Duyệt tuyến tính O(N) duy trì độ dài đoạn liên tiếp hiện tại.",
    statement: "Cho một xâu ADN chỉ gồm các ký tự A, C, G, T. Tìm độ dài đoạn con liên tiếp dài nhất chỉ chứa đúng 1 loại ký tự giống nhau.",
    inputSpec: "Một xâu $S$.",
    outputSpec: "Độ dài đoạn lặp dài nhất.",
    constraints: ["1 <= |S| <= 10^6"],
    sampleIn: "ATTCGGGA\n",
    sampleOut: "3\n",
    hints: [
      "Duyệt từ trái sang phải, giữ biến cur = độ dài đoạn giống nhau kết thúc tại i.",
      "Nếu s[i] == s[i-1] thì tăng cur, ngược lại đặt lại cur = 1.",
      "Cập nhật ans = max(ans, cur) tại mỗi bước.",
    ],
    editorial: "Duyệt 1 lần duy nhất $O(N)$, bộ nhớ phụ $O(1)$.",
    code: `#include <algorithm>
#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    if (!(cin >> s)) return 0;
    int best = 1, cur = 1;
    for (size_t i = 1; i < s.size(); ++i) {
        if (s[i] == s[i - 1]) ++cur;
        else cur = 1;
        best = max(best, cur);
    }
    cout << best << '\\n';
    return 0;
}`,
  }),
  buildOJ({
    slug: "cses-increasing-array",
    title: "Increasing Array (CSES 1094)",
    sourceName: "CSES",
    sourceUrl: "https://cses.fi/problemset/task/1094",
    level: 1,
    rating: null,
    topicSlugs: ["cpp-big-o", "greedy-proofs"],
    algorithms: ["Greedy", "Linear Scan"],
    prereqs: ["cpp-basics-io"],
    skillGoal: "Kết hợp tư duy tham lam tối thiểu và tính toán tràn số 64-bit.",
    statement: "Cho mảng $n$ số nguyên. Mỗi bước bạn được tăng giá trị 1 phần tử bất kỳ thêm 1 đơn vị. Tìm số bước ít nhất để mảng trở thành không giảm ($a_i \\ge a_{i-1}$).",
    inputSpec: "Dòng 1: $n$. Dòng 2: $n$ số nguyên $a_i$.",
    outputSpec: "Số bước tăng ít nhất.",
    constraints: ["1 <= n <= 2×10^5", "1 <= a_i <= 10^9"],
    sampleIn: "5\n3 2 5 1 7\n",
    sampleOut: "5\n",
    hints: [
      "Mỗi phần tử a[i] chỉ cần tăng lên đúng bằng max của các phần tử đứng trước nếu a[i] nhỏ hơn.",
      "Đáp án có thể đạt 2×10^5 × 10^9 = 2×10^14 -> bắt buộc dùng long long.",
      "Chỉ cần duy trì 1 biến curMax khi duyệt từ trái sang phải.",
    ],
    editorial: "Với mỗi $i$, tối ưu nhất là nâng $a_i$ lên đúng bằng $\\max(a_1..a_{i-1})$ nếu nhỏ hơn, vì nâng cao hơn nữa chỉ làm khó các phần tử phía sau.",
    code: `#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    long long prev = 0, moves = 0;
    for (int i = 0; i < n; ++i) {
        long long x; cin >> x;
        if (i > 0 && x < prev) moves += (prev - x);
        else prev = x;
    }
    cout << moves << '\\n';
    return 0;
}`,
  }),
  buildOJ({
    slug: "cses-static-range-sum",
    title: "Static Range Sum Queries (CSES 1646)",
    sourceName: "CSES",
    sourceUrl: "https://cses.fi/problemset/task/1646",
    level: 1,
    rating: null,
    topicSlugs: ["prefix-sum-diff"],
    algorithms: ["Prefix Sum"],
    prereqs: ["cpp-arrays-strings"],
    skillGoal: "Cài đặt Prefix Sum 1-based trả lời Q truy vấn tổng đoạn trong O(N + Q).",
    statement: "Cho mảng $n$ số nguyên và $q$ truy vấn $[a, b]$. Với mỗi truy vấn, tính tổng các phần tử từ vị trí $a$ đến $b$ (1-based).",
    inputSpec: "Dòng 1: $n, q$. Dòng 2: $n$ số. $q$ dòng sau: $a, b$.",
    outputSpec: "$q$ dòng, mỗi dòng là tổng đoạn $[a, b]$.",
    constraints: ["1 <= n, q <= 2×10^5", "1 <= x_i <= 10^9"],
    sampleIn: "8 4\n3 2 4 5 1 1 5 3\n2 4\n5 6\n1 8\n3 3\n",
    sampleOut: "11\n2\n24\n4\n",
    hints: [
      "Xây dựng mảng pref[i] = pref[i-1] + a[i] với pref[0] = 0.",
      "Tổng đoạn [a, b] = pref[b] - pref[a - 1].",
      "Dùng vector<long long> để không tràn số.",
    ],
    editorial: "Tiền xử lý mảng cộng dồn $O(N)$, trả lời mỗi truy vấn trong $O(1)$.",
    code: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    if (!(cin >> n >> q)) return 0;
    vector<long long> pref(n + 1, 0);
    for (int i = 1; i <= n; ++i) {
        long long x; cin >> x;
        pref[i] = pref[i - 1] + x;
    }
    while (q--) {
        int a, b; cin >> a >> b;
        cout << pref[b] - pref[a - 1] << '\\n';
    }
    return 0;
}`,
  }),
  buildOJ({
    slug: "cses-maximum-subarray-sum",
    title: "Maximum Subarray Sum (CSES 1643)",
    sourceName: "CSES",
    sourceUrl: "https://cses.fi/problemset/task/1643",
    level: 2,
    rating: null,
    topicSlugs: ["prefix-sum-diff", "dp-foundation-lis", "hsgqg-strategy-partial"],
    algorithms: ["Prefix Sum Min", "Kadane Algorithm"],
    prereqs: ["prefix-sum-diff"],
    skillGoal: "Giải bài toán đoạn con khác rỗng có tổng lớn nhất kể cả khi toàn bộ mảng âm.",
    statement: "Cho mảng $n$ số nguyên (có thể âm). Tìm tổng lớn nhất của một đoạn con liên tiếp KHÁC RỖNG.",
    inputSpec: "Dòng 1: $n$. Dòng 2: $n$ số nguyên $x_i$.",
    outputSpec: "Tổng đoạn con khác rỗng lớn nhất.",
    constraints: ["1 <= n <= 2×10^5", "-10^9 <= x_i <= 10^9"],
    sampleIn: "8\n-1 3 -2 5 3 -5 2 2\n",
    sampleOut: "9\n",
    hints: [
      "Tổng đoạn [l, r] là P[r] - P[l-1]. Để tối đa hóa với r cố định, chỉ cần trừ đi min(P[0..r-1]).",
      "Hoặc dùng thuật toán Kadane: cur = max(x, cur + x).",
      "Cẩn thận khi tất cả số đều âm: KHÔNG được khởi tạo best = 0!",
    ],
    editorial: "Duy trì tổng nhỏ nhất của các tiền tố trước đó `minPref` (khởi tạo 0), tại mỗi $r$ cập nhật `best = max(best, pref - minPref)` rồi `minPref = min(minPref, pref)`.",
    code: `#include <algorithm>
#include <iostream>
#include <limits>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    long long best = numeric_limits<long long>::min();
    long long cur = 0;
    for (int i = 0; i < n; ++i) {
        long long x; cin >> x;
        cur = (i == 0) ? x : max(x, cur + x);
        best = max(best, cur);
    }
    cout << best << '\\n';
    return 0;
}`,
  }),
  buildOJ({
    slug: "cses-subarray-sums-1",
    title: "Subarray Sums I (CSES 1660)",
    sourceName: "CSES",
    sourceUrl: "https://cses.fi/problemset/task/1660",
    level: 2,
    rating: null,
    topicSlugs: ["two-pointers-sliding-window"],
    algorithms: ["Sliding Window", "Two Pointers"],
    prereqs: ["two-pointers-sliding-window"],
    skillGoal: "Dùng Sliding Window O(N) đếm số đoạn con có tổng đúng bằng X trên mảng số dương.",
    statement: "Cho mảng $n$ số nguyên DƯƠNG và mục tiêu $x$. Đếm số đoạn con liên tiếp có tổng đúng bằng $x$.",
    inputSpec: "Dòng 1: $n, x$. Dòng 2: $n$ số nguyên dương.",
    outputSpec: "Số đoạn con có tổng bằng $x$.",
    constraints: ["1 <= n <= 2×10^5", "1 <= x, a_i <= 10^9"],
    sampleIn: "5 7\n2 4 1 2 7\n",
    sampleOut: "3\n",
    hints: [
      "Vì mọi phần tử đều > 0, tổng đoạn [l, r] tăng khi tăng r và giảm khi tăng l.",
      "Dùng vòng for r = 0..n-1, co l chừng nào sum > x.",
      "Nếu sum == x thì tăng biến đếm.",
    ],
    editorial: "Cửa sổ trượt thuần $O(N)$ thời gian, $O(1)$ bộ nhớ phụ ngoài mảng đầu vào.",
    code: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long target;
    if (!(cin >> n >> target)) return 0;
    vector<long long> a(n);
    for (int i = 0; i < n; ++i) cin >> a[i];
    int l = 0;
    long long sum = 0, ans = 0;
    for (int r = 0; r < n; ++r) {
        sum += a[r];
        while (l <= r && sum > target) sum -= a[l++];
        if (sum == target) ++ans;
    }
    cout << ans << '\\n';
    return 0;
}`,
  }),
  buildOJ({
    slug: "cses-subarray-sums-2",
    title: "Subarray Sums II (CSES 1661)",
    sourceName: "CSES",
    sourceUrl: "https://cses.fi/problemset/task/1661",
    level: 3,
    rating: null,
    topicSlugs: ["prefix-sum-diff", "prefix-sum-hashmap"],
    algorithms: ["Prefix Sum", "Map / Hash Map"],
    prereqs: ["prefix-sum-diff", "stl-containers"],
    skillGoal: "Xử lý mảng có SỐ ÂM bằng Prefix Sum + Map khi Sliding Window thất bại.",
    statement: "Cho mảng $n$ số nguyên (CÓ THỂ ÂM hoặc bằng 0) và số nguyên $x$. Đếm số đoạn con liên tiếp có tổng đúng bằng $x$.",
    inputSpec: "Dòng 1: $n, x$. Dòng 2: $n$ số nguyên.",
    outputSpec: "Số đoạn con có tổng bằng $x$.",
    constraints: ["1 <= n <= 2×10^5", "-10^9 <= x, a_i <= 10^9"],
    sampleIn: "5 7\n2 -1 3 5 -2\n",
    sampleOut: "2\n",
    hints: [
      "Mảng có số âm nên Sliding Window KHÔNG dùng được!",
      "Tổng đoạn [l, r] bằng x ⇔ pref[r] - pref[l-1] = x ⇔ pref[l-1] = pref[r] - x.",
      "Dùng map<long long, int> (khởi tạo cnt[0] = 1) đếm số lần xuất hiện của mỗi giá trị tiền tố.",
    ],
    editorial: "Dùng `map<long long, int> cnt` với `cnt[0] = 1`. Tại mỗi bước cộng `a[i]` vào `pref`, cộng `cnt[pref - x]` vào đáp án (dùng `find` để không chèn khóa rác), rồi `++cnt[pref]`. Thời gian $O(N \\log N)$ an toàn chống hack.",
    code: `#include <iostream>
#include <map>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long target;
    if (!(cin >> n >> target)) return 0;
    map<long long, int> cnt;
    cnt[0] = 1;
    long long pref = 0, ans = 0;
    for (int i = 0; i < n; ++i) {
        long long x; cin >> x;
        pref += x;
        auto it = cnt.find(pref - target);
        if (it != cnt.end()) ans += it->second;
        ++cnt[pref];
    }
    cout << ans << '\\n';
    return 0;
}`,
  }),
  buildOJ({
    slug: "cses-sum-of-two-values",
    title: "Sum of Two Values (CSES 1640)",
    sourceName: "CSES",
    sourceUrl: "https://cses.fi/problemset/task/1640",
    level: 2,
    rating: null,
    topicSlugs: ["two-pointers-sliding-window"],
    algorithms: ["Two Pointers", "Sorting"],
    prereqs: ["sorting-compression"],
    skillGoal: "Dùng hai con trỏ ngược chiều tìm 2 vị trí phân biệt có tổng bằng X.",
    statement: "Cho mảng $n$ số nguyên và tổng mục tiêu $x$. Tìm hai chỉ số phân biệt (1-based) có tổng bằng $x$, hoặc in `IMPOSSIBLE`.",
    inputSpec: "Dòng 1: $n, x$. Dòng 2: $n$ số.",
    outputSpec: "Hai chỉ số 1-based hoặc `IMPOSSIBLE`.",
    constraints: ["1 <= n <= 2×10^5", "1 <= x, a_i <= 10^9"],
    sampleIn: "4 8\n2 7 5 1\n",
    sampleOut: "4 2\n",
    hints: [
      "Lưu cặp {giá trị, chỉ số ban đầu} rồi sort theo giá trị.",
      "Đặt l = 0, r = n - 1, dịch l hoặc r dựa trên so sánh tổng với x.",
      "Nhớ điều kiện vòng lặp là l < r để không chọn trùng 1 phần tử 2 lần.",
    ],
    editorial: "Sắp xếp các cặp `(a[i], i + 1)` trong $O(N \\log N)$, rồi dùng Two Pointers $O(N)$.",
    code: `#include <algorithm>
#include <iostream>
#include <utility>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n; long long x;
    if (!(cin >> n >> x)) return 0;
    vector<pair<long long, int>> a(n);
    for (int i = 0; i < n; ++i) { cin >> a[i].first; a[i].second = i + 1; }
    sort(a.begin(), a.end());
    int l = 0, r = n - 1;
    while (l < r) {
        long long s = a[l].first + a[r].first;
        if (s == x) { cout << a[l].second << ' ' << a[r].second << '\\n'; return 0; }
        if (s < x) ++l; else --r;
    }
    cout << "IMPOSSIBLE\\n";
    return 0;
}`,
  }),
  buildOJ({
    slug: "cses-sum-of-three-values",
    title: "Sum of Three Values (CSES 1641)",
    sourceName: "CSES",
    sourceUrl: "https://cses.fi/problemset/task/1641",
    level: 3,
    rating: null,
    topicSlugs: ["two-pointers-sliding-window"],
    algorithms: ["Two Pointers", "Sorting"],
    prereqs: ["two-pointers-sliding-window"],
    skillGoal: "Cố định 1 phần tử + Two Pointers giảm 3Sum từ O(N^3) xuống O(N^2).",
    statement: "Cho mảng $n$ số nguyên ($n \\le 5000$) và số $x$. Tìm 3 vị trí đôi một phân biệt có tổng đúng bằng $x$ hoặc in `IMPOSSIBLE`.",
    inputSpec: "Dòng 1: $n, x$. Dòng 2: $n$ số.",
    outputSpec: "Ba chỉ số 1-based hoặc `IMPOSSIBLE`.",
    constraints: ["1 <= n <= 5000", "1 <= x, a_i <= 10^9"],
    sampleIn: "4 8\n2 7 5 1\n",
    sampleOut: "1 3 4\n",
    hints: [
      "Sắp xếp mảng kèm chỉ số gốc.",
      "Duyệt chỉ số đầu tiên i = 0..n-3.",
      "Chạy Two Pointers tìm cặp (l, r) trong đoạn [i+1..n-1] có tổng bằng x - a[i].",
    ],
    editorial: "Cố định $i$ và chạy Two Pointers cho phần còn lại tốn $O(N^2)$ — chạy mượt trong ~0.05s với $N = 5000$.",
    code: `#include <algorithm>
#include <iostream>
#include <utility>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n; long long x;
    if (!(cin >> n >> x)) return 0;
    vector<pair<long long, int>> a(n);
    for (int i = 0; i < n; ++i) { cin >> a[i].first; a[i].second = i + 1; }
    sort(a.begin(), a.end());
    for (int i = 0; i < n; ++i) {
        long long need = x - a[i].first;
        int l = i + 1, r = n - 1;
        while (l < r) {
            long long s = a[l].first + a[r].first;
            if (s == need) {
                cout << a[i].second << ' ' << a[l].second << ' ' << a[r].second << '\\n';
                return 0;
            }
            if (s < need) ++l; else --r;
        }
    }
    cout << "IMPOSSIBLE\\n";
    return 0;
}`,
  }),
  buildOJ({
    slug: "cf-worms-binary-search",
    title: "Worms (Codeforces 474B)",
    sourceName: "Codeforces",
    sourceUrl: "https://codeforces.com/problemset/problem/474/B",
    level: 1,
    rating: 1200,
    topicSlugs: ["binary-search", "prefix-sum-diff"],
    algorithms: ["Prefix Sum", "Binary Search (lower_bound)"],
    prereqs: ["prefix-sum-diff", "binary-search"],
    skillGoal: "Kết hợp Prefix Sum và lower_bound tìm nhóm chứa phần tử thứ q.",
    statement: "Có $n$ đống giun, đống thứ $i$ có $a_i$ con được đánh số liên tiếp từ 1. Cho $m$ truy vấn hỏi con giun số hiệu $q$ nằm ở đống nào.",
    inputSpec: "Dòng 1: $n$. Dòng 2: $a_1..a_n$. Dòng 3: $m$. Dòng 4: $m$ số $q_j$.",
    outputSpec: "$m$ dòng, mỗi dòng là số hiệu đống (1-based).",
    constraints: ["1 <= n, m <= 10^5", "Σ a_i <= 10^6"],
    sampleIn: "5\n2 7 3 4 9\n3\n1 25 11\n",
    sampleOut: "1\n5\n3\n",
    hints: [
      "Mỗi đống i kết thúc tại số hiệu pref[i] = a_1 + ... + a_i.",
      "Mảng pref tăng nghiêm ngặt!",
      "Đống chứa q chính là vị trí đầu tiên có pref[i] >= q (lower_bound).",
    ],
    editorial: "Tính mảng cộng dồn `pref` rồi với mỗi truy vấn `q`, dùng `lower_bound(pref.begin(), pref.end(), q) - pref.begin() + 1` trong $O(\\log N)$.",
    code: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n; if (!(cin >> n)) return 0;
    vector<int> pref(n);
    for (int i = 0; i < n; ++i) {
        int x; cin >> x;
        pref[i] = (i ? pref[i - 1] : 0) + x;
    }
    int m; cin >> m;
    while (m--) {
        int q; cin >> q;
        cout << (lower_bound(pref.begin(), pref.end(), q) - pref.begin() + 1) << '\\n';
    }
    return 0;
}`,
  }),
  buildOJ({
    slug: "cf-interesting-drink",
    title: "Interesting Drink (Codeforces 706B)",
    sourceName: "Codeforces",
    sourceUrl: "https://codeforces.com/problemset/problem/706/B",
    level: 1,
    rating: 1100,
    topicSlugs: ["binary-search"],
    algorithms: ["Sorting", "upper_bound"],
    prereqs: ["binary-search"],
    skillGoal: "Sử dụng upper_bound đếm số phần tử <= m trong O(log N).",
    statement: "Có $n$ cửa hàng bán nước với giá $x_i$. Trong $q$ ngày, ngày thứ $j$ Vasiliy có $m_j$ đồng. Hỏi mỗi ngày có bao nhiêu cửa hàng bán giá $\\le m_j$?",
    inputSpec: "Dòng 1: $n$. Dòng 2: $n$ giá $x_i$. Dòng 3: $q$. $q$ dòng sau: $m_j$.",
    outputSpec: "$q$ dòng kết quả.",
    constraints: ["1 <= n, q <= 10^5", "1 <= x_i <= 10^5", "1 <= m_j <= 10^9"],
    sampleIn: "5\n3 10 8 6 11\n4\n1\n10\n3\n11\n",
    sampleOut: "0\n4\n1\n5\n",
    hints: [
      "Sắp xếp mảng giá tăng dần.",
      "Số phần tử <= m chính là chỉ số của phần tử đầu tiên > m.",
      "Dùng upper_bound(x.begin(), x.end(), m) - x.begin().",
    ],
    editorial: "Sắp xếp $O(N \\log N)$, mỗi truy vấn dùng `upper_bound` trong $O(\\log N)$.",
    code: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n; if (!(cin >> n)) return 0;
    vector<int> x(n);
    for (int i = 0; i < n; ++i) cin >> x[i];
    sort(x.begin(), x.end());
    int q; cin >> q;
    while (q--) {
        int m; cin >> m;
        cout << (upper_bound(x.begin(), x.end(), m) - x.begin()) << '\\n';
    }
    return 0;
}`,
  }),
  buildOJ({
    slug: "cf-books-two-pointers",
    title: "Books (Codeforces 279B)",
    sourceName: "Codeforces",
    sourceUrl: "https://codeforces.com/problemset/problem/279/B",
    level: 2,
    rating: 1400,
    topicSlugs: ["two-pointers-sliding-window"],
    algorithms: ["Sliding Window", "Two Pointers"],
    prereqs: ["two-pointers-sliding-window"],
    skillGoal: "Làm chủ mô hình cửa sổ trượt tìm đoạn dài nhất có tổng <= T.",
    statement: "Valera có $t$ phút rảnh và một hàng $n$ cuốn sách, cuốn $i$ cần $a_i$ phút để đọc. Chọn một vị trí bắt đầu bất kỳ và đọc liên tiếp sang phải, hỏi đọc được tối đa bao nhiêu cuốn?",
    inputSpec: "Dòng 1: $n, t$. Dòng 2: $a_1..a_n$.",
    outputSpec: "Số cuốn sách tối đa.",
    constraints: ["1 <= n <= 10^5", "1 <= t <= 10^9", "1 <= a_i <= 10^4"],
    sampleIn: "4 5\n3 1 2 1\n",
    sampleOut: "3\n",
    hints: [
      "Bài toán tương đương: tìm đoạn con liên tiếp dài nhất có tổng <= t.",
      "Vì a_i > 0, tổng đoạn đơn điệu -> dùng Sliding Window [l, r].",
      "Tăng r từng bước; chừng nào sum > t thì trừ a[l] và tăng l.",
    ],
    editorial: "Cửa sổ trượt thuần $O(N)$ thời gian, $O(1)$ bộ nhớ phụ.",
    code: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n; long long t;
    if (!(cin >> n >> t)) return 0;
    vector<int> a(n);
    for (int i = 0; i < n; ++i) cin >> a[i];
    int l = 0, best = 0;
    long long sum = 0;
    for (int r = 0; r < n; ++r) {
        sum += a[r];
        while (l <= r && sum > t) sum -= a[l++];
        best = max(best, r - l + 1);
    }
    cout << best << '\\n';
    return 0;
}`,
  }),
  buildOJ({
    slug: "cses-exponentiation",
    title: "Exponentiation (CSES 1095)",
    sourceName: "CSES",
    sourceUrl: "https://cses.fi/problemset/task/1095",
    level: 1,
    rating: null,
    topicSlugs: ["number-theory-mod"],
    algorithms: ["Binary Exponentiation", "Modular Arithmetic"],
    prereqs: ["number-theory-mod"],
    skillGoal: "Cài đặt thành thạo lũy thừa nhị phân O(log b) với quy ước 0^0 = 1.",
    statement: "Cho $n$ truy vấn gồm hai số nguyên không âm $a, b$. Tính $a^b \\bmod (10^9 + 7)$ (quy ước $0^0 = 1$).",
    inputSpec: "Dòng 1: $n$. $n$ dòng sau: $a, b$.",
    outputSpec: "$n$ dòng kết quả.",
    constraints: ["1 <= n <= 2×10^5", "0 <= a, b <= 10^9"],
    sampleIn: "3\n3 4\n2 8\n123 123\n",
    sampleOut: "81\n256\n921450052\n",
    hints: [
      "Tách số mũ b theo hệ nhị phân.",
      "Dùng vòng lặp while (b > 0) với res = 1 -> tự động đúng luôn trường hợp 0^0 = 1!",
      "Dùng long long cho mọi phép nhân trước khi % MOD.",
    ],
    editorial: "Lũy thừa nhị phân lặp $O(n \\log b)$.",
    code: `#include <iostream>
using namespace std;
static constexpr long long MOD = 1'000'000'007LL;
long long modPow(long long a, long long b) {
    long long r = 1; a %= MOD;
    while (b > 0) {
        if (b & 1) r = r * a % MOD;
        a = a * a % MOD; b >>= 1;
    }
    return r;
}
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; if (!(cin >> n)) return 0;
    while (n--) { long long a, b; cin >> a >> b; cout << modPow(a, b) << '\\n'; }
    return 0;
}`,
  }),
  buildOJ({
    slug: "cses-exponentiation-2",
    title: "Exponentiation II (CSES 1712)",
    sourceName: "CSES",
    sourceUrl: "https://cses.fi/problemset/task/1712",
    level: 2,
    rating: null,
    topicSlugs: ["number-theory-mod"],
    algorithms: ["Fermat Little Theorem", "Binary Exponentiation"],
    prereqs: ["number-theory-mod"],
    skillGoal: "Áp dụng Định lý Fermat nhỏ rút gọn số mũ theo (p - 1).",
    statement: "Cho $n$ bộ ba $(a, b, c)$. Tính $a^{b^c} \\bmod (10^9 + 7)$.",
    inputSpec: "Dòng 1: $n$. $n$ dòng sau: $a, b, c$.",
    outputSpec: "$n$ dòng kết quả.",
    constraints: ["1 <= n <= 10^5", "0 <= a, b, c <= 10^9"],
    sampleIn: "3\n3 7 1\n15 2 2\n3 4 5\n",
    sampleOut: "2187\n50625\n763327764\n",
    hints: [
      "p = 10^9 + 7 là số nguyên tố.",
      "Theo Định lý Fermat nhỏ, a^(p-1) ≡ 1 (mod p).",
      "Tính e = b^c mod (p - 1) trước, rồi tính a^e mod p.",
    ],
    editorial: "Nhớ chia số mũ theo `MOD - 1`, KHÔNG chia theo `MOD`!",
    code: `#include <iostream>
using namespace std;
static constexpr long long MOD = 1'000'000'007LL;
long long modPow(long long a, long long b, long long m) {
    long long r = 1; a %= m;
    while (b > 0) { if (b & 1) r = r * a % m; a = a * a % m; b >>= 1; }
    return r;
}
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; if (!(cin >> n)) return 0;
    while (n--) {
        long long a, b, c; cin >> a >> b >> c;
        long long e = modPow(b, c, MOD - 1);
        cout << modPow(a, e, MOD) << '\\n';
    }
    return 0;
}`,
  }),

  // ============== PHASE 2-3 OJ ==============
  buildOJ({
    slug: "cses-factory-machines",
    title: "Factory Machines (CSES 1620)",
    sourceName: "CSES",
    sourceUrl: "https://cses.fi/problemset/task/1620",
    level: 2,
    rating: null,
    topicSlugs: ["binary-search-answer", "binary-search"],
    algorithms: ["Binary Search on Answer"],
    prereqs: ["binary-search"],
    skillGoal: "Chặt nhị phân trên thời gian và xử lý thoát sớm chống tràn long long.",
    statement: "Một nhà máy có $n$ máy hoạt động song song; máy thứ $i$ cần $k_i$ giây để làm 1 sản phẩm. Tìm thời gian ngắn nhất để sản xuất ít nhất $t$ sản phẩm.",
    inputSpec: "Dòng 1: $n, t$. Dòng 2: $k_1..k_n$.",
    outputSpec: "Thời gian ngắn nhất.",
    constraints: ["1 <= n <= 2×10^5", "1 <= t, k_i <= 10^9"],
    sampleIn: "3 7\n3 2 5\n",
    sampleOut: "8\n",
    hints: [
      "Trong X giây, máy i tạo được floor(X / k_i) sản phẩm.",
      "Hàm check(X) = (Σ floor(X/k_i) >= t) là hàm đơn điệu.",
      "Nhớ return true ngay khi tổng >= t để không tràn long long!",
    ],
    editorial: "Chặt nhị phân trên `[1, min(k) * t]` với `check(mid)` chạy $O(N)$.",
    code: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; long long t; if (!(cin >> n >> t)) return 0;
    vector<long long> k(n);
    long long mn = 1e18;
    for (int i = 0; i < n; ++i) { cin >> k[i]; mn = min(mn, k[i]); }
    long long lo = 1, hi = mn * t;
    while (lo < hi) {
        long long mid = lo + (hi - lo) / 2, prod = 0;
        for (long long ki : k) { prod += mid / ki; if (prod >= t) break; }
        if (prod >= t) hi = mid; else lo = mid + 1;
    }
    cout << lo << '\\n';
    return 0;
}`,
  }),
  buildOJ({
    slug: "cses-array-division",
    title: "Array Division (CSES 1085)",
    sourceName: "CSES",
    sourceUrl: "https://cses.fi/problemset/task/1085",
    level: 3,
    rating: null,
    topicSlugs: ["binary-search-answer", "binary-search", "hsgqg-strategy-partial"],
    algorithms: ["Binary Search on Answer", "Greedy Check"],
    prereqs: ["binary-search-answer"],
    skillGoal: "Giải bài toán kinh điển Min-of-Max bằng chặt nhị phân kết hợp kiểm tra tham lam O(N).",
    statement: "Chia mảng $n$ số nguyên dương thành $k$ đoạn con liên tiếp sao cho tổng lớn nhất trong $k$ đoạn là NHỎ NHẤT có thể.",
    inputSpec: "Dòng 1: $n, k$. Dòng 2: $n$ số nguyên dương.",
    outputSpec: "Tổng đoạn lớn nhất nhỏ nhất có thể.",
    constraints: ["1 <= k <= n <= 2×10^5", "1 <= x_i <= 10^9"],
    sampleIn: "5 3\n2 4 7 3 5\n",
    sampleOut: "8\n",
    hints: [
      "Giả sử mọi đoạn đều có tổng <= M. Cần ít nhất bao nhiêu đoạn?",
      "Tham lam gom tối đa phần tử liên tiếp vào đoạn hiện tại trước khi mở đoạn mới.",
      "Đặt lo = max(a[i]), hi = sum(a[i]) và chặt nhị phân trên M.",
    ],
    editorial: "Chặt nhị phân $O(N \\log(\\sum a_i))$ với hàm `canSplit(M)` chứng minh chặt chẽ bằng quy nạp.",
    code: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, k; if (!(cin >> n >> k)) return 0;
    vector<long long> a(n);
    long long lo = 0, hi = 0;
    for (int i = 0; i < n; ++i) { cin >> a[i]; lo = max(lo, a[i]); hi += a[i]; }
    while (lo < hi) {
        long long mid = lo + (hi - lo) / 2, cur = 0;
        int parts = 1;
        for (long long x : a) {
            if (cur + x > mid) { ++parts; cur = x; }
            else cur += x;
        }
        if (parts <= k) hi = mid; else lo = mid + 1;
    }
    cout << lo << '\\n';
    return 0;
}`,
  }),
  buildOJ({
    slug: "cf-maximum-median",
    title: "Maximum Median (Codeforces 1201C)",
    sourceName: "Codeforces",
    sourceUrl: "https://codeforces.com/problemset/problem/1201/C",
    level: 2,
    rating: 1400,
    topicSlugs: ["binary-search-answer", "binary-search"],
    algorithms: ["Sorting", "Binary Search on Answer"],
    prereqs: ["binary-search"],
    skillGoal: "Nhận xét trên nửa phải mảng đã sắp xếp để chặt nhị phân tìm trung vị lớn nhất.",
    statement: "Cho mảng gồm $n$ ($n$ lẻ) số nguyên và tối đa $k$ thao tác tăng 1 phần tử thêm 1 đơn vị. Tìm giá trị trung vị lớn nhất có thể đạt được.",
    inputSpec: "Dòng 1: $n, k$. Dòng 2: $a_1..a_n$.",
    outputSpec: "Trung vị lớn nhất.",
    constraints: ["1 <= n <= 2×10^5 (n lẻ)", "1 <= k, a_i <= 10^9"],
    sampleIn: "3 2\n1 3 5\n",
    sampleOut: "5\n",
    hints: [
      "Sắp xếp mảng tăng dần. Trung vị nằm ở vị trí midIdx = n / 2.",
      "Để trung vị >= X, mọi phần tử từ chỉ số n/2 đến n-1 đều phải >= X.",
      "Chặt nhị phân trên X (tới 2×10^9) và kiểm tra tổng max(0, X - a[i]) <= k.",
    ],
    editorial: "Sau khi sort, chi phí tối thiểu để trung vị $\\ge X$ là $\\sum_{i=n/2}^{n-1} \\max(0, X - a[i])$. Chặt nhị phân tìm $X$ lớn nhất (lưu ý làm tròn lên `mid = lo + (hi - lo + 1) / 2`).",
    code: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; long long k; if (!(cin >> n >> k)) return 0;
    vector<long long> a(n);
    for (int i = 0; i < n; ++i) cin >> a[i];
    sort(a.begin(), a.end());
    long long lo = a[n / 2], hi = a[n / 2] + k;
    while (lo < hi) {
        long long mid = lo + (hi - lo + 1) / 2, cost = 0;
        for (int i = n / 2; i < n; ++i) {
            if (a[i] < mid) cost += mid - a[i];
            if (cost > k) break;
        }
        if (cost <= k) lo = mid; else hi = mid - 1;
    }
    cout << lo << '\\n';
    return 0;
}`,
  }),
  buildOJ({
    slug: "cses-movie-festival",
    title: "Movie Festival (CSES 1629)",
    sourceName: "CSES",
    sourceUrl: "https://cses.fi/problemset/task/1629",
    level: 2,
    rating: null,
    topicSlugs: ["greedy-proofs"],
    algorithms: ["Greedy", "Interval Scheduling"],
    prereqs: ["sorting-compression"],
    skillGoal: "Chứng minh và cài đặt Interval Scheduling theo điểm kết thúc tăng dần.",
    statement: "Có $n$ bộ phim chiếu trong khoảng $[a_i, b_i]$. Tìm số bộ phim tối đa bạn có thể xem trọn vẹn (có thể xem phim mới bắt đầu đúng lúc phim cũ kết thúc).",
    inputSpec: "Dòng 1: $n$. $n$ dòng sau: $a_i, b_i$.",
    outputSpec: "Số phim tối đa.",
    constraints: ["1 <= n <= 2×10^5", "1 <= a_i < b_i <= 10^9"],
    sampleIn: "3\n3 5\n4 9\n5 8\n",
    sampleOut: "2\n",
    hints: [
      "Thử phản ví dụ cho việc sort theo start hoặc độ dài: cả hai đều sai!",
      "Sắp xếp theo thời điểm kết thúc b_i tăng dần.",
      "Chọn phim hợp lệ tiếp theo có a_i >= lastEnd.",
    ],
    editorial: "Sắp xếp theo $b_i$ tăng dần, chọn tham lam trong $O(N \\log N)$ (chứng minh Stay Ahead).",
    code: `#include <algorithm>
#include <iostream>
#include <utility>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; if (!(cin >> n)) return 0;
    vector<pair<int, int>> v(n);
    for (int i = 0; i < n; ++i) cin >> v[i].second >> v[i].first; // {end, start}
    sort(v.begin(), v.end());
    int ans = 0, last = 0;
    for (auto [e, s] : v) if (s >= last) { ++ans; last = e; }
    cout << ans << '\\n';
    return 0;
}`,
  }),
  buildOJ({
    slug: "cses-tasks-and-deadlines",
    title: "Tasks and Deadlines (CSES 1630)",
    sourceName: "CSES",
    sourceUrl: "https://cses.fi/problemset/task/1630",
    level: 2,
    rating: null,
    topicSlugs: ["greedy-proofs"],
    algorithms: ["Greedy", "Exchange Argument"],
    prereqs: ["greedy-proofs"],
    skillGoal: "Dùng biến đổi đại số nhận ra deadline là hằng số trong tổng thưởng.",
    statement: "Có $n$ nhiệm vụ gồm thời lượng $a_i$ và hạn chót $d_i$. Làm xong nhiệm vụ $i$ tại thời điểm $f_i$ nhận thưởng $d_i - f_i$. Tìm tổng thưởng lớn nhất.",
    inputSpec: "Dòng 1: $n$. $n$ dòng sau: $a_i, d_i$.",
    outputSpec: "Tổng thưởng lớn nhất (có thể âm).",
    constraints: ["1 <= n <= 2×10^5", "1 <= a_i, d_i <= 10^6"],
    sampleIn: "3\n6 10\n8 15\n5 12\n",
    sampleOut: "2\n",
    hints: [
      "Viết tổng thưởng = Σ(d_i - f_i) = Σd_i - Σf_i.",
      "Σd_i là hằng số! Ta chỉ cần tối thiểu hóa Σf_i.",
      "Sắp xếp công việc theo thời lượng a_i tăng dần.",
    ],
    editorial: "Bằng Exchange Argument: việc ngắn hơn đứng trước luôn giảm tổng thời gian hoàn thành $\\sum f_i$.",
    code: `#include <algorithm>
#include <iostream>
#include <utility>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; if (!(cin >> n)) return 0;
    vector<pair<long long, long long>> t(n);
    for (int i = 0; i < n; ++i) cin >> t[i].first >> t[i].second;
    sort(t.begin(), t.end());
    long long cur = 0, ans = 0;
    for (auto [a, d] : t) { cur += a; ans += d - cur; }
    cout << ans << '\\n';
    return 0;
}`,
  }),
  buildOJ({
    slug: "cses-meet-in-the-middle",
    title: "Meet in the Middle (CSES 1628)",
    sourceName: "CSES",
    sourceUrl: "https://cses.fi/problemset/task/1628",
    level: 3,
    rating: null,
    topicSlugs: ["bitmask-mitm"],
    algorithms: ["Meet in the Middle", "Binary Search"],
    prereqs: ["bitmask-mitm", "binary-search"],
    skillGoal: "Chia đôi không gian mũ N <= 40 thành hai nửa N/2 <= 20.",
    statement: "Cho mảng $n$ ($n \\le 40$) số nguyên dương và mục tiêu $x$. Đếm số tập con có tổng đúng bằng $x$.",
    inputSpec: "Dòng 1: $n, x$. Dòng 2: $n$ số.",
    outputSpec: "Số tập con có tổng bằng $x$.",
    constraints: ["1 <= n <= 40", "1 <= x, t_i <= 10^9"],
    sampleIn: "4 5\n1 2 3 2\n",
    sampleOut: "3\n",
    hints: [
      "N <= 40 -> 2^40 quá lớn, nhưng 2^20 ≈ 10^6 chạy rất nhanh.",
      "Sinh tất cả tổng <= x của nửa trái và nửa phải.",
      "Sort nửa phải và dùng equal_range đếm số cặp tổng bằng x.",
    ],
    editorial: "Chia mảng tại `mid = n / 2`, sinh hai mảng tổng, sắp xếp nửa phải và ghép trong $O(N \\cdot 2^{N/2})$.",
    code: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

void gen(int i, int e, long long cur, long long lim, const vector<long long>& a, vector<long long>& out) {
    if (cur > lim) return;
    if (i == e) { out.push_back(cur); return; }
    gen(i + 1, e, cur, lim, a, out);
    gen(i + 1, e, cur + a[i], lim, a, out);
}

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; long long x; if (!(cin >> n >> x)) return 0;
    vector<long long> a(n); for (int i = 0; i < n; ++i) cin >> a[i];
    vector<long long> L, R;
    gen(0, n / 2, 0, x, a, L);
    gen(n / 2, n, 0, x, a, R);
    sort(R.begin(), R.end());
    long long ans = 0;
    for (long long v : L) {
        auto p = equal_range(R.begin(), R.end(), x - v);
        ans += p.second - p.first;
    }
    cout << ans << '\\n';
    return 0;
}`,
  }),
  buildOJ({
    slug: "cses-road-construction",
    title: "Road Construction (CSES 1676)",
    sourceName: "CSES",
    sourceUrl: "https://cses.fi/problemset/task/1676",
    level: 2,
    rating: null,
    topicSlugs: ["dsu"],
    algorithms: ["DSU"],
    prereqs: ["dsu"],
    skillGoal: "Theo dõi số thành phần liên thông và kích thước lớn nhất sau mỗi lần thêm cạnh bằng DSU.",
    statement: "Có $n$ thành phố ban đầu chưa nối đường. Lần lượt xây $m$ con đường hai chiều. Sau mỗi con đường, in số thành phần liên thông và kích thước thành phần lớn nhất.",
    inputSpec: "Dòng 1: $n, m$. $m$ dòng sau: $u, v$.",
    outputSpec: "$m$ dòng, mỗi dòng gồm 2 số.",
    constraints: ["1 <= n <= 10^5", "1 <= m <= 2×10^5"],
    sampleIn: "5 3\n1 2\n1 3\n4 5\n",
    sampleOut: "4 2\n3 3\n2 3\n",
    hints: [
      "Dùng DSU duy trì parent[], sz[], biến components = n và maxSz = 1.",
      "Khi unite(u, v) hợp nhất 2 thành phần khác nhau, giảm components và cập nhật maxSz.",
      "Đừng quên thoát sớm khi find(u) == find(v).",
    ],
    editorial: "DSU chuẩn với Path Compression + Union by Size chạy $O((N + M) \\alpha(N))$.",
    code: `#include <algorithm>
#include <iostream>
#include <numeric>
#include <utility>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, m; if (!(cin >> n >> m)) return 0;
    vector<int> p(n + 1), sz(n + 1, 1);
    iota(p.begin(), p.end(), 0);
    auto find = [&](auto&& self, int u) -> int {
        return p[u] == u ? u : p[u] = self(self, p[u]);
    };
    int comp = n, mx = 1;
    while (m--) {
        int u, v; cin >> u >> v;
        u = find(find, u); v = find(find, v);
        if (u != v) {
            if (sz[u] < sz[v]) swap(u, v);
            p[v] = u; sz[u] += sz[v];
            --comp; mx = max(mx, sz[u]);
        }
        cout << comp << ' ' << mx << '\\n';
    }
    return 0;
}`,
  }),
  buildOJ({
    slug: "cses-road-reparation",
    title: "Road Reparation (CSES 1675)",
    sourceName: "CSES",
    sourceUrl: "https://cses.fi/problemset/task/1675",
    level: 2,
    rating: null,
    topicSlugs: ["dsu", "mst-kruskal-prim"],
    algorithms: ["Kruskal MST", "DSU"],
    prereqs: ["dsu"],
    skillGoal: "Ứng dụng DSU cài đặt thuật toán Kruskal tìm Cây khung nhỏ nhất (MST).",
    statement: "Cho $n$ thành phố và $m$ con đường hỏng có chi phí sửa $c_i$. Tìm tổng chi phí nhỏ nhất để sửa đường sao cho mọi thành phố liên thông nhau, hoặc in `IMPOSSIBLE`.",
    inputSpec: "Dòng 1: $n, m$. $m$ dòng sau: $a, b, c$.",
    outputSpec: "Tổng chi phí nhỏ nhất hoặc `IMPOSSIBLE`.",
    constraints: ["1 <= n <= 10^5", "1 <= m <= 2×10^5", "1 <= c <= 10^9"],
    sampleIn: "5 6\n1 2 3\n2 3 5\n2 4 2\n3 4 8\n5 1 7\n5 4 4\n",
    sampleOut: "14\n",
    hints: [
      "Sắp xếp tất cả cạnh theo chi phí c tăng dần.",
      "Duyệt từng cạnh (u, v, c): nếu unite(u, v) thành công thì cộng c vào đáp án và tăng số cạnh chọn.",
      "Cuối cùng kiểm tra số cạnh chọn có bằng n - 1 không!",
    ],
    editorial: "Thuật toán Kruskal $O(M \\log M)$ với DSU; kiểm tra liên thông bằng `edgesUsed == n - 1`.",
    code: `#include <algorithm>
#include <iostream>
#include <numeric>
#include <tuple>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, m; if (!(cin >> n >> m)) return 0;
    vector<tuple<long long, int, int>> edges(m);
    for (int i = 0; i < m; ++i) {
        int u, v; long long w; cin >> u >> v >> w;
        edges[i] = {w, u, v};
    }
    sort(edges.begin(), edges.end());
    vector<int> p(n + 1), sz(n + 1, 1); iota(p.begin(), p.end(), 0);
    auto find = [&](auto&& self, int u) -> int { return p[u] == u ? u : p[u] = self(self, p[u]); };
    long long cost = 0; int used = 0;
    for (auto [w, u, v] : edges) {
        u = find(find, u); v = find(find, v);
        if (u != v) {
            if (sz[u] < sz[v]) swap(u, v);
            p[v] = u; sz[u] += sz[v];
            cost += w; ++used;
        }
    }
    if (used == n - 1) cout << cost << '\\n';
    else cout << "IMPOSSIBLE\\n";
    return 0;
}`,
  }),
  buildOJ({
    slug: "cf-roads-not-only-in-berland",
    title: "Roads not only in Berland (Codeforces 25D)",
    sourceName: "Codeforces",
    sourceUrl: "https://codeforces.com/problemset/problem/25/D",
    level: 3,
    rating: 1900,
    topicSlugs: ["dsu"],
    algorithms: ["DSU", "Cycle Detection"],
    prereqs: ["dsu"],
    skillGoal: "Dùng DSU tìm chính xác các cạnh dư thừa tạo chu trình để tái nối thành phần liên thông.",
    statement: "Cho $n$ thành phố và $n - 1$ con đường. Mỗi ngày được đóng 1 đường cũ và mở 1 đường mới. Tìm số ngày ít nhất và liệt kê thao tác để cả $n$ thành phố liên thông.",
    inputSpec: "Dòng 1: $n$. $n - 1$ dòng sau: $u, v$.",
    outputSpec: "Dòng 1: số ngày $t$. $t$ dòng sau: `u1 v1 u2 v2` (đóng `u1-v1`, mở `u2-v2`).",
    constraints: ["2 <= n <= 1000"],
    sampleIn: "7\n1 2\n2 3\n3 1\n4 5\n5 6\n6 7\n",
    sampleOut: "1\n3 1 1 4\n",
    hints: [
      "Nếu 1 cạnh (u, v) nối 2 đỉnh ĐÃ CÙNG thành phần liên thông trong DSU, nó là cạnh dư thừa có thể đóng mà không làm mất liên thông!",
      "Số cạnh dư thừa luôn bằng đúng (số thành phần liên thông - 1) vì tổng số cạnh là n - 1.",
      "Ghép từng cạnh dư thừa với 1 cặp đại diện (root[0], root[k]) của các thành phần rời nhau.",
    ],
    editorial: "Duyệt $n-1$ cạnh qua DSU, lưu các cạnh dư vào `extra`. Thu thập tất cả các gốc `roots`, rồi nối `roots[0]` với `roots[i]` bằng cạnh dư `extra[i-1]`.",
    code: `#include <iostream>
#include <numeric>
#include <utility>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; if (!(cin >> n)) return 0;
    vector<int> p(n + 1); iota(p.begin(), p.end(), 0);
    auto find = [&](auto&& self, int u) -> int { return p[u] == u ? u : p[u] = self(self, p[u]); };
    vector<pair<int, int>> extra;
    for (int i = 0; i < n - 1; ++i) {
        int u, v; cin >> u >> v;
        int ru = find(find, u), rv = find(find, v);
        if (ru == rv) extra.push_back({u, v});
        else p[rv] = ru;
    }
    vector<int> roots;
    for (int i = 1; i <= n; ++i) if (find(find, i) == i) roots.push_back(i);
    cout << extra.size() << '\\n';
    for (size_t i = 0; i < extra.size(); ++i) {
        cout << extra[i].first << ' ' << extra[i].second << ' ' << roots[0] << ' ' << roots[i + 1] << '\\n';
    }
    return 0;
}`,
  }),
  buildOJ({
    slug: "cses-dynamic-range-sum",
    title: "Dynamic Range Sum Queries (CSES 1648)",
    sourceName: "CSES",
    sourceUrl: "https://cses.fi/problemset/task/1648",
    level: 2,
    rating: null,
    topicSlugs: ["fenwick-tree", "segment-tree-lazy"],
    algorithms: ["Fenwick Tree (BIT)"],
    prereqs: ["fenwick-tree"],
    skillGoal: "Cài đặt Fenwick Tree hỗ trợ cập nhật điểm và tổng đoạn xen kẽ O(log N).",
    statement: "Cho mảng $n$ số và $q$ truy vấn: loại 1 gán $a[k] = u$; loại 2 tính tổng đoạn $[a, b]$.",
    inputSpec: "Dòng 1: $n, q$. Dòng 2: $n$ số. $q$ dòng truy vấn.",
    outputSpec: "Kết quả các truy vấn loại 2.",
    constraints: ["1 <= n, q <= 2×10^5", "1 <= a_i, u <= 10^9"],
    sampleIn: "8 4\n3 2 4 5 1 1 5 3\n2 1 4\n2 5 6\n1 3 1\n2 1 4\n",
    sampleOut: "14\n2\n11\n",
    hints: [
      "Dùng Fenwick Tree 1-based kích thước n + 1.",
      "Khi gán a[k] = u, gọi bit.add(k, u - a[k]) rồi cập nhật a[k] = u.",
      "Tổng đoạn [l, r] = bit.sum(r) - bit.sum(l - 1).",
    ],
    editorial: "Cấu trúc BIT cơ bản $O((N + Q) \\log N)$.",
    code: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, q; if (!(cin >> n >> q)) return 0;
    vector<long long> a(n + 1), bit(n + 1, 0);
    auto add = [&](int i, long long d) { for (; i <= n; i += i & -i) bit[i] += d; };
    auto sum = [&](int i) { long long r = 0; for (; i > 0; i -= i & -i) r += bit[i]; return r; };
    for (int i = 1; i <= n; ++i) { cin >> a[i]; add(i, a[i]); }
    while (q--) {
        int t; cin >> t;
        if (t == 1) { int k; long long u; cin >> k >> u; add(k, u - a[k]); a[k] = u; }
        else { int l, r; cin >> l >> r; cout << sum(r) - sum(l - 1) << '\\n'; }
    }
    return 0;
}`,
  }),
  buildOJ({
    slug: "cses-range-update-queries",
    title: "Range Update Queries (CSES 1651)",
    sourceName: "CSES",
    sourceUrl: "https://cses.fi/problemset/task/1651",
    level: 2,
    rating: null,
    topicSlugs: ["fenwick-tree", "segment-tree-lazy"],
    algorithms: ["Difference Array + BIT"],
    prereqs: ["prefix-sum-diff", "fenwick-tree"],
    skillGoal: "Kết hợp Difference Array + Fenwick Tree xử lý Range Add + Point Query chỉ bằng 12 dòng code.",
    statement: "Cho mảng $n$ số và $q$ truy vấn: loại 1 cộng $+u$ vào mọi phần tử trên $[a, b]$; loại 2 hỏi giá trị hiện tại tại vị trí $k$.",
    inputSpec: "Dòng 1: $n, q$. Dòng 2: $n$ số. $q$ dòng truy vấn.",
    outputSpec: "Kết quả các truy vấn loại 2.",
    constraints: ["1 <= n, q <= 2×10^5", "1 <= x_i, u <= 10^9"],
    sampleIn: "8 3\n3 2 4 5 1 1 5 3\n2 4\n1 2 5 1\n2 4\n",
    sampleOut: "5\n6\n",
    hints: [
      "Lưu mảng hiệu D trên Fenwick Tree!",
      "Cộng u vào [a, b] ⇔ add(a, +u) và add(b + 1, -u).",
      "Giá trị tại vị trí k = a_ban_dau[k] + prefixSum(k).",
    ],
    editorial: "Difference Array + BIT giảm độ dài code gấp 5 lần so với Segment Tree Lazy cho bài Range Add / Point Query.",
    code: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, q; if (!(cin >> n >> q)) return 0;
    vector<long long> a(n + 1), bit(n + 2, 0);
    auto add = [&](int i, long long d) { for (; i <= n; i += i & -i) bit[i] += d; };
    auto sum = [&](int i) { long long r = 0; for (; i > 0; i -= i & -i) r += bit[i]; return r; };
    for (int i = 1; i <= n; ++i) cin >> a[i];
    while (q--) {
        int t; cin >> t;
        if (t == 1) { int l, r; long long u; cin >> l >> r >> u; add(l, u); if (r + 1 <= n) add(r + 1, -u); }
        else { int k; cin >> k; cout << a[k] + sum(k) << '\\n'; }
    }
    return 0;
}`,
  }),
  buildOJ({
    slug: "cses-static-range-min",
    title: "Static Range Minimum Queries (CSES 1647)",
    sourceName: "CSES",
    sourceUrl: "https://cses.fi/problemset/task/1647",
    level: 2,
    rating: null,
    topicSlugs: ["segment-tree-lazy", "sparse-table"],
    algorithms: ["Sparse Table", "Segment Tree"],
    prereqs: ["segment-tree-lazy"],
    skillGoal: "Truy vấn RMQ O(1) bằng Sparse Table hoặc O(log N) bằng Segment Tree.",
    statement: "Cho mảng tĩnh $n$ số nguyên và $q$ truy vấn tìm giá trị nhỏ nhất trên đoạn $[a, b]$.",
    inputSpec: "Dòng 1: $n, q$. Dòng 2: $n$ số. $q$ dòng: $a, b$.",
    outputSpec: "Giá trị nhỏ nhất mỗi truy vấn.",
    constraints: ["1 <= n, q <= 2×10^5", "1 <= x_i <= 10^9"],
    sampleIn: "8 4\n3 2 4 5 1 1 5 3\n2 4\n5 6\n1 8\n3 3\n",
    sampleOut: "2\n1\n1\n4\n",
    hints: [
      "Mảng tĩnh nên Sparse Table trả lời mỗi truy vấn trong O(1)!",
      "st[k][i] = min trên đoạn độ dài 2^k bắt đầu tại i.",
      "Với đoạn [l, r], chọn k = floor(log2(r - l + 1)) và lấy min(st[k][l], st[k][r - (1<<k) + 1]).",
    ],
    editorial: "Sparse Table $O(N \\log N)$ build, $O(1)$ query nhờ tính lũy đẳng của `min`.",
    code: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, q; if (!(cin >> n >> q)) return 0;
    int LOG = 19;
    vector<vector<int>> st(LOG, vector<int>(n + 1));
    vector<int> lg(n + 1, 0);
    for (int i = 2; i <= n; ++i) lg[i] = lg[i / 2] + 1;
    for (int i = 1; i <= n; ++i) cin >> st[0][i];
    for (int k = 1; k < LOG; ++k)
        for (int i = 1; i + (1 << k) - 1 <= n; ++i)
            st[k][i] = min(st[k - 1][i], st[k - 1][i + (1 << (k - 1))]);
    while (q--) {
        int l, r; cin >> l >> r;
        int k = lg[r - l + 1];
        cout << min(st[k][l], st[k][r - (1 << k) + 1]) << '\\n';
    }
    return 0;
}`,
  }),
  buildOJ({
    slug: "cses-range-updates-sums",
    title: "Range Updates and Sums (CSES 1735)",
    sourceName: "CSES",
    sourceUrl: "https://cses.fi/problemset/task/1735",
    level: 4,
    rating: null,
    topicSlugs: ["segment-tree-lazy", "hsgqg-strategy-partial"],
    algorithms: ["Segment Tree", "Lazy Propagation"],
    prereqs: ["segment-tree-lazy"],
    skillGoal: "Kết hợp chính xác 2 nhãn Lazy (Range Set + Range Add) trên Segment Tree.",
    statement: "Cho mảng $n$ số và $q$ truy vấn: (1) cộng $+x$ lên $[a, b]$, (2) gán mọi phần tử trên $[a, b]$ bằng $x$, (3) tính tổng đoạn $[a, b]$.",
    inputSpec: "Dòng 1: $n, q$. Dòng 2: $n$ số. $q$ dòng truy vấn.",
    outputSpec: "Tổng của từng truy vấn loại 3.",
    constraints: ["1 <= n, q <= 2×10^5", "1 <= t_i, x <= 10^6"],
    sampleIn: "6 5\n2 3 1 1 5 3\n3 3 5\n1 2 4 2\n3 3 5\n2 2 4 5\n3 3 5\n",
    sampleOut: "7\n11\n15\n",
    hints: [
      "Tách riêng hàm applySet (xóa lazyAdd về 0) và applyAdd.",
      "Trong applyAdd: nếu nút đang có hasSet == true thì cộng trực tiếp vào lazySet.",
      "Trong push(): đẩy SET trước rồi mới đẩy ADD.",
    ],
    editorial: "Xem cài đặt chuẩn đầy đủ ở Mục D bài học Segment Tree & Lazy Propagation ($O((N+Q)\\log N)$).",
    code: `#include <iostream>
#include <vector>
using namespace std;

struct Seg {
    int n;
    vector<long long> tr, add, setv;
    vector<bool> has;
    Seg(const vector<long long>& a) : n((int)a.size() - 1), tr(4 * n + 5), add(4 * n + 5), setv(4 * n + 5), has(4 * n + 5) {
        build(1, 1, n, a);
    }
    void build(int id, int l, int r, const vector<long long>& a) {
        if (l == r) { tr[id] = a[l]; return; }
        int m = (l + r) / 2;
        build(id * 2, l, m, a); build(id * 2 + 1, m + 1, r, a);
        tr[id] = tr[id * 2] + tr[id * 2 + 1];
    }
    void apSet(int id, int l, int r, long long v) { tr[id] = v * (r - l + 1); has[id] = true; setv[id] = v; add[id] = 0; }
    void apAdd(int id, int l, int r, long long v) { tr[id] += v * (r - l + 1); if (has[id]) setv[id] += v; else add[id] += v; }
    void push(int id, int l, int r) {
        int m = (l + r) / 2;
        if (has[id]) { apSet(id * 2, l, m, setv[id]); apSet(id * 2 + 1, m + 1, r, setv[id]); has[id] = false; }
        if (add[id]) { apAdd(id * 2, l, m, add[id]); apAdd(id * 2 + 1, m + 1, r, add[id]); add[id] = 0; }
    }
    void upd(int id, int l, int r, int ql, int qr, int tp, long long v) {
        if (qr < l || r < ql) return;
        if (ql <= l && r <= qr) { if (tp == 1) apAdd(id, l, r, v); else apSet(id, l, r, v); return; }
        push(id, l, r); int m = (l + r) / 2;
        upd(id * 2, l, m, ql, qr, tp, v); upd(id * 2 + 1, m + 1, r, ql, qr, tp, v);
        tr[id] = tr[id * 2] + tr[id * 2 + 1];
    }
    long long qry(int id, int l, int r, int ql, int qr) {
        if (qr < l || r < ql) return 0;
        if (ql <= l && r <= qr) return tr[id];
        push(id, l, r); int m = (l + r) / 2;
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
        if (t <= 2) { long long x; cin >> x; st.upd(1, 1, n, l, r, t, x); }
        else cout << st.qry(1, 1, n, l, r) << '\\n';
    }
    return 0;
}`,
  }),
  buildOJ({
    slug: "cf-xenia-bit-operations",
    title: "Xenia and Bit Operations (Codeforces 339D)",
    sourceName: "Codeforces",
    sourceUrl: "https://codeforces.com/problemset/problem/339/D",
    level: 3,
    rating: 1700,
    topicSlugs: ["segment-tree-lazy", "segment-tree-basic"],
    algorithms: ["Segment Tree", "Bitwise OR/XOR"],
    prereqs: ["segment-tree-basic"],
    skillGoal: "Tùy biến phép ghép nút (OR / XOR luân phiên theo độ cao tầng) trên Segment Tree.",
    statement: "Cho dãy $2^n$ số. Lặp lại thao tác gộp từng cặp kề nhau bằng phép OR, rồi tầng tiếp theo bằng XOR, rồi OR... cho tới khi còn 1 số duy nhất. Xử lý $m$ cập nhật điểm $a[p] = b$ và in giá trị gốc sau mỗi cập nhật.",
    inputSpec: "Dòng 1: $n, m$. Dòng 2: $2^n$ số. $m$ dòng: $p, b$.",
    outputSpec: "$m$ dòng giá trị gốc sau mỗi cập nhật.",
    constraints: ["1 <= n <= 17", "1 <= m <= 10^5"],
    sampleIn: "2 4\n1 6 3 5\n1 4\n3 4\n1 2\n1 2\n",
    sampleOut: "1\n3\n3\n3\n",
    hints: [
      "Mảng có đúng 2^n phần tử -> khớp hoàn hảo với một cây nhị phân đầy đủ (Segment Tree)!",
      "Tầng lá cách gốc n bậc: tầng ở độ cao lẻ (tính từ lá = 0) dùng OR, độ cao chẵn dùng XOR.",
      "Cập nhật 1 lá chỉ cần kéo lên cha O(n) bước.",
    ],
    editorial: "Truyền thêm tham số `bool isOr` (hoặc độ cao từ lá) khi build/update trên Segment Tree. Thời gian $O(2^n + m \\cdot n)$.",
    code: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, m; if (!(cin >> n >> m)) return 0;
    int sz = 1 << n;
    vector<int> seg(2 * sz);
    for (int i = 0; i < sz; ++i) cin >> seg[sz + i];
    auto pull = [&](int pos) {
        bool doOr = true;
        for (pos >>= 1; pos >= 1; pos >>= 1, doOr = !doOr) {
            seg[pos] = doOr ? (seg[pos << 1] | seg[pos << 1 | 1]) : (seg[pos << 1] ^ seg[pos << 1 | 1]);
        }
    };
    for (int i = sz - 1; i >= 1; --i) {
        int height = 0;
        for (int t = i; t < sz; t <<= 1) ++height;
        seg[i] = (height % 2 == 1) ? (seg[i << 1] | seg[i << 1 | 1]) : (seg[i << 1] ^ seg[i << 1 | 1]);
    }
    while (m--) {
        int p, b; cin >> p >> b;
        seg[sz + p - 1] = b;
        pull(sz + p - 1);
        cout << seg[1] << '\\n';
    }
    return 0;
}`,
  }),

  // ============== PHASE 4 GRAPH OJ ==============
  buildOJ({
    slug: "cses-counting-rooms",
    title: "Counting Rooms (CSES 1192)",
    sourceName: "CSES",
    sourceUrl: "https://cses.fi/problemset/task/1192",
    level: 1,
    rating: null,
    topicSlugs: ["dfs-bfs-components"],
    algorithms: ["Grid BFS / DFS", "Connected Components"],
    prereqs: ["dfs-bfs-components"],
    skillGoal: "Đếm số thành phần liên thông trên lưới 2D kích thước 1000×1000 không bị tràn stack.",
    statement: "Cho bản đồ tòa nhà $n \\times m$ gồm tường `#` và sàn `.`. Hai ô sàn chung cạnh thuộc cùng 1 phòng. Đếm số phòng.",
    inputSpec: "Dòng 1: $n, m$. $n$ dòng sau: xâu độ dài $m$.",
    outputSpec: "Số phòng.",
    constraints: ["1 <= n, m <= 1000"],
    sampleIn: "5 8\n########\n#..#...#\n####.#.#\n#..#...#\n########\n",
    sampleOut: "3\n",
    hints: [
      "Mỗi ô '.' là 1 đỉnh nối 4 hướng (trên, dưới, trái, phải).",
      "Dùng BFS lặp với queue thay vì DFS đệ quy sâu 10^6 để an toàn Stack.",
      "Đổi ô '.' thành '#' ngay khi đẩy vào queue để đánh dấu đã thăm.",
    ],
    editorial: "BFS 4 hướng trên lưới $O(N \\cdot M)$.",
    code: `#include <iostream>
#include <queue>
#include <string>
#include <utility>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, m; if (!(cin >> n >> m)) return 0;
    vector<string> g(n);
    for (int i = 0; i < n; ++i) cin >> g[i];
    int rooms = 0;
    const int dr[4] = {-1, 1, 0, 0}, dc[4] = {0, 0, -1, 1};
    for (int r = 0; r < n; ++r) {
        for (int c = 0; c < m; ++c) {
            if (g[r][c] != '.') continue;
            ++rooms;
            queue<pair<int, int>> q;
            g[r][c] = '#'; q.push({r, c});
            while (!q.empty()) {
                auto [cr, cc] = q.front(); q.pop();
                for (int d = 0; d < 4; ++d) {
                    int nr = cr + dr[d], nc = cc + dc[d];
                    if (nr >= 0 && nr < n && nc >= 0 && nc < m && g[nr][nc] == '.') {
                        g[nr][nc] = '#'; q.push({nr, nc});
                    }
                }
            }
        }
    }
    cout << rooms << '\\n';
    return 0;
}`,
  }),
  buildOJ({
    slug: "cses-labyrinth",
    title: "Labyrinth (CSES 1193)",
    sourceName: "CSES",
    sourceUrl: "https://cses.fi/problemset/task/1193",
    level: 2,
    rating: null,
    topicSlugs: ["dfs-bfs-components"],
    algorithms: ["Grid BFS", "Path Reconstruction"],
    prereqs: ["dfs-bfs-components"],
    skillGoal: "BFS trên lưới 2D kèm lưu hướng đi để truy vết chuỗi ký tự U/D/L/R.",
    statement: "Cho mê cung $n \\times m$ có điểm xuất phát `A`, đích `B`, sàn `.` và tường `#`. Tìm đường đi ngắn nhất từ `A` đến `B` và in chuỗi bước đi (`U, D, L, R`).",
    inputSpec: "Dòng 1: $n, m$. $n$ dòng sau: lưới mê cung.",
    outputSpec: "`YES`, độ dài, chuỗi bước đi; hoặc `NO`.",
    constraints: ["1 <= n, m <= 1000"],
    sampleIn: "5 8\n########\n#.A#...#\n#.##.#B#\n#......#\n########\n",
    sampleOut: "YES\n9\nLDDRRRRRU\n",
    hints: [
      "Chạy BFS từ A với mảng dirUsed[r][c] lưu ký tự hướng đi tới ô (r, c).",
      "Khi chạm B, đi ngược theo hướng đối diện về A rồi reverse chuỗi kết quả.",
      "Đánh dấu thăm ngay lúc push vào queue.",
    ],
    editorial: "BFS $O(N \\cdot M)$ lưu mảng hướng cha để truy vết nhanh không tốn bộ nhớ lưu toàn bộ chuỗi tại mỗi ô.",
    code: `#include <algorithm>
#include <iostream>
#include <queue>
#include <string>
#include <utility>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, m; if (!(cin >> n >> m)) return 0;
    vector<string> g(n);
    int sr = 0, sc = 0, tr = 0, tc = 0;
    for (int i = 0; i < n; ++i) {
        cin >> g[i];
        for (int j = 0; j < m; ++j) {
            if (g[i][j] == 'A') { sr = i; sc = j; }
            if (g[i][j] == 'B') { tr = i; tc = j; }
        }
    }
    vector<vector<int>> parDir(n, vector<int>(m, -1));
    const int dr[4] = {-1, 1, 0, 0}, dc[4] = {0, 0, -1, 1};
    const char ch[4] = {'U', 'D', 'L', 'R'};
    queue<pair<int, int>> q;
    q.push({sr, sc}); parDir[sr][sc] = 9;
    while (!q.empty()) {
        auto [r, c] = q.front(); q.pop();
        if (r == tr && c == tc) break;
        for (int d = 0; d < 4; ++d) {
            int nr = r + dr[d], nc = c + dc[d];
            if (nr >= 0 && nr < n && nc >= 0 && nc < m && g[nr][nc] != '#' && parDir[nr][nc] == -1) {
                parDir[nr][nc] = d; q.push({nr, nc});
            }
        }
    }
    if (parDir[tr][tc] == -1) { cout << "NO\\n"; return 0; }
    string path;
    int r = tr, c = tc;
    while (r != sr || c != sc) {
        int d = parDir[r][c];
        path.push_back(ch[d]);
        r -= dr[d]; c -= dc[d];
    }
    reverse(path.begin(), path.end());
    cout << "YES\\n" << path.size() << '\\n' << path << '\\n';
    return 0;
}`,
  }),
  buildOJ({
    slug: "cses-building-roads",
    title: "Building Roads (CSES 1666)",
    sourceName: "CSES",
    sourceUrl: "https://cses.fi/problemset/task/1666",
    level: 1,
    rating: null,
    topicSlugs: ["dfs-bfs-components"],
    algorithms: ["DFS / BFS", "Connected Components"],
    prereqs: ["dfs-bfs-components"],
    skillGoal: "Tìm đại diện của từng thành phần liên thông để nối ít cạnh nhất làm đồ thị liên thông.",
    statement: "Cho $n$ thành phố và $m$ con đường. Tìm số đường mới ít nhất cần xây để mọi thành phố liên thông nhau và liệt kê các đường đó.",
    inputSpec: "Dòng 1: $n, m$. $m$ dòng sau: $a, b$.",
    outputSpec: "Dòng 1: $k$. $k$ dòng sau: hai thành phố nối với nhau.",
    constraints: ["1 <= n <= 10^5", "1 <= m <= 2×10^5"],
    sampleIn: "4 2\n1 2\n3 4\n",
    sampleOut: "1\n1 3\n",
    hints: [
      "Nếu đồ thị có C thành phần liên thông, cần tối thiểu C - 1 cạnh mới.",
      "Tìm 1 đỉnh đại diện cho mỗi thành phần bằng BFS/DFS hoặc DSU.",
      "Nối reps[0] với reps[1], reps[2], ..., reps[C-1].",
    ],
    editorial: "Tìm tất cả các thành phần liên thông trong $O(N + M)$, nối liên tiếp các đại diện.",
    code: `#include <iostream>
#include <queue>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, m; if (!(cin >> n >> m)) return 0;
    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < m; ++i) { int u, v; cin >> u >> v; adj[u].push_back(v); adj[v].push_back(u); }
    vector<bool> vis(n + 1, false);
    vector<int> reps;
    for (int i = 1; i <= n; ++i) {
        if (vis[i]) continue;
        reps.push_back(i);
        queue<int> q; vis[i] = true; q.push(i);
        while (!q.empty()) {
            int u = q.front(); q.pop();
            for (int v : adj[u]) if (!vis[v]) { vis[v] = true; q.push(v); }
        }
    }
    cout << (reps.size() - 1) << '\\n';
    for (size_t i = 1; i < reps.size(); ++i) cout << reps[0] << ' ' << reps[i] << '\\n';
    return 0;
}`,
  }),
  buildOJ({
    slug: "cses-message-route",
    title: "Message Route (CSES 1667)",
    sourceName: "CSES",
    sourceUrl: "https://cses.fi/problemset/task/1667",
    level: 2,
    rating: null,
    topicSlugs: ["dfs-bfs-components"],
    algorithms: ["BFS", "Shortest Path Unweighted"],
    prereqs: ["dfs-bfs-components"],
    skillGoal: "BFS tìm đường đi ngắn nhất từ 1 đến N và truy vết danh sách đỉnh.",
    statement: "Cho mạng gồm $n$ máy tính và $m$ kết nối hai chiều. Tìm số máy tính ít nhất trên đường truyền từ máy 1 tới máy $n$ và in ra đường đi đó (hoặc `IMPOSSIBLE`).",
    inputSpec: "Dòng 1: $n, m$. $m$ dòng sau: $a, b$.",
    outputSpec: "Số đỉnh và đường đi, hoặc `IMPOSSIBLE`.",
    constraints: ["2 <= n <= 10^5", "1 <= m <= 2×10^5"],
    sampleIn: "5 5\n1 2\n1 3\n1 4\n2 3\n5 4\n",
    sampleOut: "3\n1 4 5\n",
    hints: ["BFS từ 1 với mảng parent[].", "Đánh dấu thăm ngay khi đẩy vào queue.", "Truy vết ngược từ n về 1 rồi reverse."],
    editorial: "Xem code chuẩn hoàn chỉnh tại Mục D bài học DFS, BFS & Thành phần liên thông.",
    code: `#include <algorithm>
#include <iostream>
#include <queue>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, m; if (!(cin >> n >> m)) return 0;
    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < m; ++i) { int u, v; cin >> u >> v; adj[u].push_back(v); adj[v].push_back(u); }
    vector<int> par(n + 1, -1);
    queue<int> q; par[1] = 0; q.push(1);
    while (!q.empty()) {
        int u = q.front(); q.pop();
        for (int v : adj[u]) if (par[v] == -1) { par[v] = u; q.push(v); }
    }
    if (par[n] == -1) { cout << "IMPOSSIBLE\\n"; return 0; }
    vector<int> path;
    for (int cur = n; cur != 0; cur = par[cur]) path.push_back(cur);
    reverse(path.begin(), path.end());
    cout << path.size() << '\\n';
    for (size_t i = 0; i < path.size(); ++i) cout << path[i] << (i + 1 == path.size() ? '\\n' : ' ');
    return 0;
}`,
  }),
  buildOJ({
    slug: "cses-building-teams",
    title: "Building Teams (CSES 1668)",
    sourceName: "CSES",
    sourceUrl: "https://cses.fi/problemset/task/1668",
    level: 2,
    rating: null,
    topicSlugs: ["dfs-bfs-components"],
    algorithms: ["BFS 2-Coloring", "Bipartite Graph"],
    prereqs: ["dfs-bfs-components"],
    skillGoal: "Kiểm tra đồ thị hai phía trên đồ thị có thể không liên thông.",
    statement: "Chia $n$ học sinh thành 2 đội (1 và 2) sao cho không có cặp bạn thân nào cùng một đội, hoặc in `IMPOSSIBLE`.",
    inputSpec: "Dòng 1: $n, m$. $m$ dòng sau: cặp bạn $a, b$.",
    outputSpec: "Đội của từng học sinh (1 hoặc 2) hoặc `IMPOSSIBLE`.",
    constraints: ["1 <= n <= 10^5", "1 <= m <= 2×10^5"],
    sampleIn: "5 3\n1 2\n1 3\n4 5\n",
    sampleOut: "1 2 2 1 2\n",
    hints: ["Đây là bài tô 2 màu đồ thị hai phía.", "Nếu 2 đỉnh kề nhau cùng màu -> IMPOSSIBLE.", "Nhớ duyệt hết mọi thành phần liên thông!"],
    editorial: "BFS tô 2 màu toàn bộ các thành phần liên thông trong $O(N + M)$.",
    code: `#include <iostream>
#include <queue>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, m; if (!(cin >> n >> m)) return 0;
    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < m; ++i) { int u, v; cin >> u >> v; adj[u].push_back(v); adj[v].push_back(u); }
    vector<int> col(n + 1, 0);
    for (int i = 1; i <= n; ++i) {
        if (col[i]) continue;
        queue<int> q; col[i] = 1; q.push(i);
        while (!q.empty()) {
            int u = q.front(); q.pop();
            for (int v : adj[u]) {
                if (!col[v]) { col[v] = 3 - col[u]; q.push(v); }
                else if (col[v] == col[u]) { cout << "IMPOSSIBLE\\n"; return 0; }
            }
        }
    }
    for (int i = 1; i <= n; ++i) cout << col[i] << (i == n ? '\\n' : ' ');
    return 0;
}`,
  }),
  buildOJ({
    slug: "cses-course-schedule",
    title: "Course Schedule (CSES 1679)",
    sourceName: "CSES",
    sourceUrl: "https://cses.fi/problemset/task/1679",
    level: 2,
    rating: null,
    topicSlugs: ["dfs-bfs-components", "dag-topological-sort"],
    algorithms: ["Topological Sort (Kahn)"],
    prereqs: ["dfs-bfs-components"],
    skillGoal: "Sắp xếp Tô-pô bằng thuật toán Kahn và phát hiện chu trình trên đồ thị có hướng.",
    statement: "Có $n$ môn học và $m$ ràng buộc môn $a$ phải học trước môn $b$. Tìm một thứ tự học hợp lệ hoặc in `IMPOSSIBLE`.",
    inputSpec: "Dòng 1: $n, m$. $m$ dòng sau: $a, b$.",
    outputSpec: "Thứ tự học $n$ môn hoặc `IMPOSSIBLE`.",
    constraints: ["1 <= n <= 10^5", "1 <= m <= 2×10^5"],
    sampleIn: "5 3\n1 2\n3 1\n4 5\n",
    sampleOut: "3 4 1 5 2\n",
    hints: ["Tính bậc vào indeg[v] cho mỗi môn học.", "Đẩy tất cả môn có indeg == 0 vào queue.", "Nếu cuối cùng kết quả < n phần tử nghĩa là có chu trình -> IMPOSSIBLE."],
    editorial: "Thuật toán Kahn chạy $O(N + M)$.",
    code: `#include <iostream>
#include <queue>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, m; if (!(cin >> n >> m)) return 0;
    vector<vector<int>> adj(n + 1);
    vector<int> indeg(n + 1, 0);
    for (int i = 0; i < m; ++i) { int u, v; cin >> u >> v; adj[u].push_back(v); ++indeg[v]; }
    queue<int> q;
    for (int i = 1; i <= n; ++i) if (indeg[i] == 0) q.push(i);
    vector<int> ord;
    while (!q.empty()) {
        int u = q.front(); q.pop(); ord.push_back(u);
        for (int v : adj[u]) if (--indeg[v] == 0) q.push(v);
    }
    if ((int)ord.size() < n) { cout << "IMPOSSIBLE\\n"; return 0; }
    for (int i = 0; i < n; ++i) cout << ord[i] << (i + 1 == n ? '\\n' : ' ');
    return 0;
}`,
  }),
  buildOJ({
    slug: "cses-tree-diameter",
    title: "Tree Diameter (CSES 1131)",
    sourceName: "CSES",
    sourceUrl: "https://cses.fi/problemset/task/1131",
    level: 2,
    rating: null,
    topicSlugs: ["lca-binary-lifting", "tree-traversal-diameter"],
    algorithms: ["2-Pass BFS Tree Diameter"],
    prereqs: ["dfs-bfs-components"],
    skillGoal: "Áp dụng thuật toán 2 lần BFS tìm đường kính cây trong O(N).",
    statement: "Cho cây $n$ đỉnh. Tìm khoảng cách lớn nhất giữa hai đỉnh bất kỳ trên cây (đường kính cây).",
    inputSpec: "Dòng 1: $n$. $n - 1$ dòng sau: cạnh $a, b$.",
    outputSpec: "Đường kính cây.",
    constraints: ["1 <= n <= 2×10^5"],
    sampleIn: "5\n1 2\n1 3\n3 4\n3 5\n",
    sampleOut: "3\n",
    hints: ["BFS từ đỉnh 1 tìm đỉnh xa nhất A.", "BFS từ đỉnh A tìm khoảng cách tới đỉnh xa nhất B.", "Khoảng cách A -> B chính là đường kính cây!"],
    editorial: "2 lần BFS lặp $O(N)$ không bao giờ tràn stack.",
    code: `#include <iostream>
#include <queue>
#include <utility>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; if (!(cin >> n)) return 0;
    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < n - 1; ++i) { int u, v; cin >> u >> v; adj[u].push_back(v); adj[v].push_back(u); }
    auto bfs = [&](int s) -> pair<int, int> {
        vector<int> d(n + 1, -1); queue<int> q;
        d[s] = 0; q.push(s);
        int far = s;
        while (!q.empty()) {
            int u = q.front(); q.pop();
            if (d[u] > d[far]) far = u;
            for (int v : adj[u]) if (d[v] == -1) { d[v] = d[u] + 1; q.push(v); }
        }
        return {far, d[far]};
    };
    auto [a, _] = bfs(1);
    auto [b, diam] = bfs(a);
    cout << diam << '\\n';
    return 0;
}`,
  }),
  buildOJ({
    slug: "cses-tree-distances-1",
    title: "Tree Distances I (CSES 1132)",
    sourceName: "CSES",
    sourceUrl: "https://cses.fi/problemset/task/1132",
    level: 3,
    rating: null,
    topicSlugs: ["lca-binary-lifting", "tree-traversal-diameter"],
    algorithms: ["Tree Diameter Endpoints", "BFS"],
    prereqs: ["tree-traversal-diameter"],
    skillGoal: "Dùng tính chất đỉnh xa nhất từ mọi đỉnh u luôn là 1 trong 2 đầu mút đường kính (A hoặc B).",
    statement: "Cho cây $n$ đỉnh. Với mỗi đỉnh $u = 1..n$, tìm khoảng cách lớn nhất từ $u$ đến một đỉnh khác trên cây.",
    inputSpec: "Dòng 1: $n$. $n - 1$ dòng sau: cạnh $a, b$.",
    outputSpec: "$n$ số nguyên là khoảng cách xa nhất ứng với từng đỉnh.",
    constraints: ["1 <= n <= 2×10^5"],
    sampleIn: "5\n1 2\n1 3\n3 4\n3 5\n",
    sampleOut: "2 3 2 3 3\n",
    hints: ["Tìm 2 đầu mút đường kính A và B.", "Tính distA[u] và distB[u] bằng 2 lượt BFS.", "Đáp án cho đỉnh u chính là max(distA[u], distB[u])!"],
    editorial: "3 lần BFS tổng cộng $O(N)$.",
    code: `#include <algorithm>
#include <iostream>
#include <queue>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; if (!(cin >> n)) return 0;
    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < n - 1; ++i) { int u, v; cin >> u >> v; adj[u].push_back(v); adj[v].push_back(u); }
    auto getDist = [&](int s) {
        vector<int> d(n + 1, -1); queue<int> q; d[s] = 0; q.push(s);
        while (!q.empty()) {
            int u = q.front(); q.pop();
            for (int v : adj[u]) if (d[v] == -1) { d[v] = d[u] + 1; q.push(v); }
        }
        return d;
    };
    auto d1 = getDist(1);
    int a = (int)(max_element(d1.begin() + 1, d1.end()) - d1.begin());
    auto da = getDist(a);
    int b = (int)(max_element(da.begin() + 1, da.end()) - da.begin());
    auto db = getDist(b);
    for (int i = 1; i <= n; ++i) cout << max(da[i], db[i]) << (i == n ? '\\n' : ' ');
    return 0;
}`,
  }),
  buildOJ({
    slug: "cses-company-queries-1",
    title: "Company Queries I (CSES 1687)",
    sourceName: "CSES",
    sourceUrl: "https://cses.fi/problemset/task/1687",
    level: 2,
    rating: null,
    topicSlugs: ["lca-binary-lifting"],
    algorithms: ["Binary Lifting"],
    prereqs: ["lca-binary-lifting"],
    skillGoal: "Cài đặt bảng nhảy nhị phân up[j][u] tìm tổ tiên thứ K trong O(log K).",
    statement: "Công ty có $n$ nhân viên (sếp tổng là 1). Với mỗi nhân viên $2..n$ biết sếp trực tiếp. Trả lời $q$ truy vấn: ai là cấp trên bậc $k$ của nhân viên $x$ (hoặc `-1`)?",
    inputSpec: "Dòng 1: $n, q$. Dòng 2: $n-1$ sếp trực tiếp. $q$ dòng: $x, k$.",
    outputSpec: "$q$ dòng đáp án.",
    constraints: ["1 <= n, q <= 2×10^5", "1 <= k <= n"],
    sampleIn: "5 3\n1 1 3 3\n4 1\n4 2\n4 3\n",
    sampleOut: "3\n1\n-1\n",
    hints: ["Dựng up[j][u] = up[j-1][up[j-1][u]] với j ở vòng ngoài.", "Nhảy u theo các bit 1 của k.", "Nếu u == 0 thì in -1."],
    editorial: "Binary Lifting $O((N+Q)\\log N)$.",
    code: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, q; if (!(cin >> n >> q)) return 0;
    constexpr int LOG = 19;
    vector<vector<int>> up(LOG, vector<int>(n + 1, 0));
    for (int i = 2; i <= n; ++i) cin >> up[0][i];
    for (int j = 1; j < LOG; ++j)
        for (int u = 1; u <= n; ++u)
            up[j][u] = up[j - 1][up[j - 1][u]];
    while (q--) {
        int u, k; cin >> u >> k;
        for (int j = 0; j < LOG && u; ++j) if ((k >> j) & 1) u = up[j][u];
        cout << (u ? u : -1) << '\\n';
    }
    return 0;
}`,
  }),
  buildOJ({
    slug: "cses-company-queries-2",
    title: "Company Queries II (CSES 1688)",
    sourceName: "CSES",
    sourceUrl: "https://cses.fi/problemset/task/1688",
    level: 3,
    rating: null,
    topicSlugs: ["lca-binary-lifting"],
    algorithms: ["Binary Lifting", "LCA"],
    prereqs: ["lca-binary-lifting"],
    skillGoal: "Tìm Tổ tiên chung gần nhất LCA(a, b) trong O(log N).",
    statement: "Cho cây tổ chức $n$ nhân viên (gốc 1) và $q$ truy vấn tìm sếp chung gần nhất (LCA) của nhân viên $a$ và $b$.",
    inputSpec: "Dòng 1: $n, q$. Dòng 2: $n-1$ sếp trực tiếp. $q$ dòng: $a, b$.",
    outputSpec: "$q$ dòng là LCA(a, b).",
    constraints: ["1 <= n, q <= 2×10^5"],
    sampleIn: "5 3\n1 1 3 3\n4 5\n2 5\n1 4\n",
    sampleOut: "3\n1\n1\n",
    hints: ["Tính depth[] bằng BFS từ gốc 1.", "Đưa đỉnh sâu hơn lên ngang độ sâu đỉnh kia; nếu trùng nhau trả về ngay!", "Cho cả hai cùng nhảy từ LOG-1 về 0 chừng nào up[j][u] != up[j][v], rồi trả về up[0][u]."],
    editorial: "Binary Lifting LCA $O((N+Q)\\log N)$.",
    code: `#include <algorithm>
#include <iostream>
#include <queue>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, q; if (!(cin >> n >> q)) return 0;
    constexpr int LOG = 19;
    vector<vector<int>> ch(n + 1), up(LOG, vector<int>(n + 1, 0));
    vector<int> dep(n + 1, 0);
    for (int i = 2; i <= n; ++i) { int p; cin >> p; ch[p].push_back(i); }
    queue<int> bfs; bfs.push(1);
    while (!bfs.empty()) {
        int u = bfs.front(); bfs.pop();
        for (int v : ch[u]) {
            dep[v] = dep[u] + 1; up[0][v] = u;
            for (int j = 1; j < LOG; ++j) up[j][v] = up[j - 1][up[j - 1][v]];
            bfs.push(v);
        }
    }
    while (q--) {
        int u, v; cin >> u >> v;
        if (dep[u] < dep[v]) swap(u, v);
        int diff = dep[u] - dep[v];
        for (int j = 0; j < LOG; ++j) if ((diff >> j) & 1) u = up[j][u];
        if (u == v) { cout << u << '\\n'; continue; }
        for (int j = LOG - 1; j >= 0; --j)
            if (up[j][u] != up[j][v]) { u = up[j][u]; v = up[j][v]; }
        cout << up[0][u] << '\\n';
    }
    return 0;
}`,
  }),
  buildOJ({
    slug: "cses-subtree-queries",
    title: "Subtree Queries (CSES 1137)",
    sourceName: "CSES",
    sourceUrl: "https://cses.fi/problemset/task/1137",
    level: 3,
    rating: null,
    topicSlugs: ["fenwick-tree", "lca-binary-lifting", "euler-tour"],
    algorithms: ["Euler Tour", "Fenwick Tree (BIT)"],
    prereqs: ["fenwick-tree", "dfs-bfs-components"],
    skillGoal: "Trải phẳng cây bằng Euler Tour (tin/tout) để dùng Fenwick Tree tính tổng cây con O(log N).",
    statement: "Cho cây $n$ đỉnh (gốc 1), mỗi đỉnh có giá trị $v_i$. Xử lý $q$ truy vấn: (1) đổi giá trị đỉnh $s$ thành $x$; (2) tính tổng giá trị mọi đỉnh trong cây con gốc $s$.",
    inputSpec: "Dòng 1: $n, q$. Dòng 2: $n$ giá trị. $n-1$ cạnh. $q$ truy vấn.",
    outputSpec: "Tổng cây con của từng truy vấn loại 2.",
    constraints: ["1 <= n, q <= 2×10^5", "1 <= v_i, x <= 10^9"],
    sampleIn: "5 3\n4 2 5 2 1\n1 2\n1 3\n3 4\n3 5\n2 3\n1 5 3\n2 3\n",
    sampleOut: "8\n10\n",
    hints: ["Gán chỉ số thời gian vào tin[u] và thời gian ra tout[u] khi duyệt DFS.", "Mọi đỉnh trong cây con gốc s nằm đúng trên đoạn liên tiếp [tin[s], tout[s]]!", "Dùng Fenwick Tree quản lý mảng theo chỉ số tin[u]."],
    editorial: "Euler Tour + Fenwick Tree $O((N+Q)\\log N)$.",
    code: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, q; if (!(cin >> n >> q)) return 0;
    vector<long long> val(n + 1);
    for (int i = 1; i <= n; ++i) cin >> val[i];
    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < n - 1; ++i) { int u, v; cin >> u >> v; adj[u].push_back(v); adj[v].push_back(u); }
    vector<int> tin(n + 1), tout(n + 1);
    int timer = 0;
    auto dfs = [&](auto&& self, int u, int p) -> void {
        tin[u] = ++timer;
        for (int v : adj[u]) if (v != p) self(self, v, u);
        tout[u] = timer;
    };
    dfs(dfs, 1, 0);
    vector<long long> bit(n + 1, 0);
    auto add = [&](int i, long long d) { for (; i <= n; i += i & -i) bit[i] += d; };
    auto sum = [&](int i) { long long r = 0; for (; i > 0; i -= i & -i) r += bit[i]; return r; };
    for (int i = 1; i <= n; ++i) add(tin[i], val[i]);
    while (q--) {
        int t, s; cin >> t >> s;
        if (t == 1) { long long x; cin >> x; add(tin[s], x - val[s]); val[s] = x; }
        else cout << sum(tout[s]) - sum(tin[s] - 1) << '\\n';
    }
    return 0;
}`,
  }),
  buildOJ({
    slug: "cses-shortest-routes-1",
    title: "Shortest Routes I (CSES 1671)",
    sourceName: "CSES",
    sourceUrl: "https://cses.fi/problemset/task/1671",
    level: 2,
    rating: null,
    topicSlugs: ["dijkstra-shortest-path", "hsgqg-strategy-partial"],
    algorithms: ["Dijkstra (Min-Heap)"],
    prereqs: ["dijkstra-shortest-path"],
    skillGoal: "Cài đặt Dijkstra chuẩn O((V+E) log V) với Lazy Deletion và INF 64-bit.",
    statement: "Cho đồ thị có hướng $n$ đỉnh, $m$ cạnh trọng số không âm. Tìm khoảng cách ngắn nhất từ đỉnh 1 tới tất cả $n$ đỉnh.",
    inputSpec: "Dòng 1: $n, m$. $m$ dòng sau: $a, b, c$.",
    outputSpec: "$n$ số là khoảng cách ngắn nhất từ 1.",
    constraints: ["1 <= n <= 10^5", "1 <= m <= 2×10^5", "1 <= c <= 10^9"],
    sampleIn: "3 4\n1 2 6\n1 3 2\n3 2 3\n1 3 4\n",
    sampleOut: "0 5 2\n",
    hints: ["Dùng Min-Heap priority_queue<pair<long long, int>, ..., greater<>>.", "Bắt buộc kiểm tra if (d > dist[u]) continue;.", "Dùng long long và INF = 4e18."],
    editorial: "Dijkstra chuẩn $O((N+M)\\log N)$.",
    code: `#include <functional>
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
    for (int i = 1; i <= n; ++i) cout << d[i] << (i == n ? '\\n' : ' ');
    return 0;
}`,
  }),
  buildOJ({
    slug: "cses-shortest-routes-2",
    title: "Shortest Routes II (CSES 1672)",
    sourceName: "CSES",
    sourceUrl: "https://cses.fi/problemset/task/1672",
    level: 2,
    rating: null,
    topicSlugs: ["dijkstra-shortest-path"],
    algorithms: ["Floyd-Warshall"],
    prereqs: ["dijkstra-shortest-path"],
    skillGoal: "Cài đặt Floyd-Warshall O(V^3) xử lý đa cạnh và truy vấn mọi cặp đỉnh.",
    statement: "Cho đồ thị vô hướng $n \\le 500$ đỉnh, $m$ cạnh có trọng số và $q$ truy vấn hỏi khoảng cách ngắn nhất giữa $a$ và $b$ (hoặc `-1`).",
    inputSpec: "Dòng 1: $n, m, q$. $m$ cạnh $a, b, c$. $q$ truy vấn $a, b$.",
    outputSpec: "$q$ dòng đáp án.",
    constraints: ["1 <= n <= 500", "1 <= q <= 10^5", "1 <= c <= 10^9"],
    sampleIn: "4 3 5\n1 2 5\n1 3 9\n2 3 3\n1 2\n2 1\n1 3\n1 4\n3 2\n",
    sampleOut: "5\n5\n8\n-1\n3\n",
    hints: ["Lưu ý có thể có nhiều cạnh nối cùng (a, b) -> lấy min!", "Vòng lặp đỉnh trung gian k PHẢI nằm ngoài cùng.", "Trả lời mỗi truy vấn trong O(1)."],
    editorial: "Floyd-Warshall $O(N^3 + Q)$.",
    code: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, m, q; if (!(cin >> n >> m >> q)) return 0;
    constexpr long long INF = 4e18;
    vector<vector<long long>> d(n + 1, vector<long long>(n + 1, INF));
    for (int i = 1; i <= n; ++i) d[i][i] = 0;
    for (int i = 0; i < m; ++i) {
        int u, v; long long w; cin >> u >> v >> w;
        d[u][v] = min(d[u][v], w); d[v][u] = min(d[v][u], w);
    }
    for (int k = 1; k <= n; ++k)
        for (int i = 1; i <= n; ++i) if (d[i][k] < INF)
            for (int j = 1; j <= n; ++j) if (d[k][j] < INF)
                d[i][j] = min(d[i][j], d[i][k] + d[k][j]);
    while (q--) { int u, v; cin >> u >> v; cout << (d[u][v] >= INF ? -1 : d[u][v]) << '\\n'; }
    return 0;
}`,
  }),
  buildOJ({
    slug: "cses-high-score",
    title: "High Score (CSES 1673)",
    sourceName: "CSES",
    sourceUrl: "https://cses.fi/problemset/task/1673",
    level: 3,
    rating: null,
    topicSlugs: ["dijkstra-shortest-path"],
    algorithms: ["Bellman-Ford", "Positive Cycle Detection"],
    prereqs: ["dijkstra-shortest-path"],
    skillGoal: "Dùng Bellman-Ford tìm đường đi điểm lớn nhất có trọng số âm và phát hiện chu trình dương nằm trên đường 1 -> N.",
    statement: "Cho đồ thị có hướng $n \\le 2500$ đỉnh, $m \\le 5000$ cạnh có điểm (dương hoặc âm). Tìm tổng điểm lớn nhất từ 1 tới $n$, hoặc in `-1` nếu có thể đạt điểm lớn vô hạn.",
    inputSpec: "Dòng 1: $n, m$. $m$ dòng: $a, b, x$.",
    outputSpec: "Tổng điểm lớn nhất hoặc `-1`.",
    constraints: ["1 <= n <= 2500", "1 <= m <= 5000", "-10^9 <= x <= 10^9"],
    sampleIn: "4 5\n1 2 3\n2 4 -1\n1 3 -2\n3 4 7\n1 4 4\n",
    sampleOut: "5\n",
    hints: [
      "Bellman-Ford nới lỏng cực đại trong n - 1 lượt.",
      "Cẩn thận: một chu trình dương chỉ cho phép đạt +∞ nếu nó ĐẾN ĐƯỢC TỪ 1 VÀ ĐI TỚI ĐƯỢC N!",
      "Chạy thêm 1 lượt thứ n để tìm các đỉnh vẫn tăng điểm, rồi kiểm tra có đi tới N được không.",
    ],
    editorial: "Bellman-Ford $O(N \\cdot M)$ kèm kiểm tra khả năng đi tới $N$ từ các đỉnh thuộc chu trình dương.",
    code: `#include <iostream>
#include <queue>
#include <tuple>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, m; if (!(cin >> n >> m)) return 0;
    vector<tuple<int, int, long long>> edges(m);
    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < m; ++i) {
        int u, v; long long w; cin >> u >> v >> w;
        edges[i] = {u, v, w}; adj[u].push_back(v);
    }
    constexpr long long NINF = -4e18;
    vector<long long> dist(n + 1, NINF);
    dist[1] = 0;
    for (int it = 0; it < n - 1; ++it)
        for (auto [u, v, w] : edges)
            if (dist[u] > NINF && dist[u] + w > dist[v]) dist[v] = dist[u] + w;
    vector<bool> infNode(n + 1, false);
    queue<int> q;
    for (auto [u, v, w] : edges)
        if (dist[u] > NINF && dist[u] + w > dist[v]) { infNode[v] = true; q.push(v); }
    while (!q.empty()) {
        int u = q.front(); q.pop();
        for (int v : adj[u]) if (!infNode[v]) { infNode[v] = true; q.push(v); }
    }
    cout << (infNode[n] ? -1 : dist[n]) << '\\n';
    return 0;
}`,
  }),
  buildOJ({
    slug: "cf-dijkstra-path",
    title: "Dijkstra? (Codeforces 20C)",
    sourceName: "Codeforces",
    sourceUrl: "https://codeforces.com/problemset/problem/20/C",
    level: 2,
    rating: 1900,
    topicSlugs: ["dijkstra-shortest-path"],
    algorithms: ["Dijkstra", "Path Reconstruction"],
    prereqs: ["dijkstra-shortest-path"],
    skillGoal: "Dijkstra trên đồ thị vô hướng có trọng số kèm truy vết đường đi từ 1 tới N.",
    statement: "Cho đồ thị vô hướng trọng số dương $n$ đỉnh, $m$ cạnh. In ra đường đi ngắn nhất từ 1 tới $n$ (hoặc `-1`).",
    inputSpec: "Dòng 1: $n, m$. $m$ dòng: $u, v, w$.",
    outputSpec: "Danh sách đỉnh trên đường ngắn nhất hoặc `-1`.",
    constraints: ["2 <= n <= 10^5", "0 <= m <= 10^5", "1 <= w <= 10^6"],
    sampleIn: "5 6\n1 2 2\n2 5 5\n2 3 4\n1 4 1\n4 3 3\n3 5 1\n",
    sampleOut: "1 4 3 5\n",
    hints: ["Lưu mảng par[v] = u mỗi khi nới lỏng thành công.", "Kiểm tra dist[n] == INF để in -1.", "Dùng long long cho dist vì tổng trọng số có thể vượt 10^11."],
    editorial: "Dijkstra Min-Heap + truy vết `parent[]` trong $O((N+M)\\log N)$.",
    code: `#include <algorithm>
#include <functional>
#include <iostream>
#include <queue>
#include <utility>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, m; if (!(cin >> n >> m)) return 0;
    vector<vector<pair<int, long long>>> adj(n + 1);
    for (int i = 0; i < m; ++i) {
        int u, v; long long w; cin >> u >> v >> w;
        adj[u].push_back({v, w}); adj[v].push_back({u, w});
    }
    constexpr long long INF = 4e18;
    vector<long long> d(n + 1, INF); vector<int> par(n + 1, -1);
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<>> pq;
    d[1] = 0; pq.push({0, 1});
    while (!pq.empty()) {
        auto [du, u] = pq.top(); pq.pop();
        if (du > d[u]) continue;
        for (auto [v, w] : adj[u]) if (du + w < d[v]) { d[v] = du + w; par[v] = u; pq.push({d[v], v}); }
    }
    if (d[n] == INF) { cout << -1 << '\\n'; return 0; }
    vector<int> path;
    for (int c = n; c != -1; c = par[c]) path.push_back(c);
    reverse(path.begin(), path.end());
    for (size_t i = 0; i < path.size(); ++i) cout << path[i] << (i + 1 == path.size() ? '\\n' : ' ');
    return 0;
}`,
  }),

  // ============== PHASE 5 DP OJ (ATCODER DP + CSES + CF) ==============
  buildOJ({
    slug: "atcoder-dp-frog-1",
    title: "Frog 1 (AtCoder DP A)",
    sourceName: "AtCoder",
    sourceUrl: "https://atcoder.jp/contests/dp/tasks/dp_a",
    level: 1,
    rating: null,
    topicSlugs: ["dp-foundation-lis"],
    algorithms: ["1D Dynamic Programming"],
    prereqs: ["dp-foundation-lis"],
    skillGoal: "Xây dựng công thức chuyển trạng thái 1D DP cơ bản đầu tiên.",
    statement: "Có $N$ hòn đá độ cao $h_i$. Con ếch ở đá 1 muốn nhảy sang đá $N$; từ đá $i$ chỉ được nhảy sang $i+1$ hoặc $i+2$ với chi phí $|h_i - h_j|$. Tìm tổng chi phí nhỏ nhất.",
    inputSpec: "Dòng 1: $N$. Dòng 2: $h_1..h_N$.",
    outputSpec: "Tổng chi phí nhỏ nhất.",
    constraints: ["2 <= N <= 10^5", "1 <= h_i <= 10^4"],
    sampleIn: "4\n10 30 40 20\n",
    sampleOut: "30\n",
    hints: ["dp[i] = chi phí nhỏ nhất để đến đá i.", "dp[1] = 0, dp[2] = |h[2] - h[1]|.", "dp[i] = min(dp[i-1] + |h[i]-h[i-1]|, dp[i-2] + |h[i]-h[i-2]|)."],
    editorial: "1D DP tuyến tính $O(N)$ thời gian, có thể nén bộ nhớ xuống $O(1)$.",
    code: `#include <algorithm>
#include <cstdlib>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; if (!(cin >> n)) return 0;
    vector<int> h(n), dp(n, 0);
    for (int i = 0; i < n; ++i) cin >> h[i];
    dp[1] = abs(h[1] - h[0]);
    for (int i = 2; i < n; ++i)
        dp[i] = min(dp[i - 1] + abs(h[i] - h[i - 1]), dp[i - 2] + abs(h[i] - h[i - 2]));
    cout << dp[n - 1] << '\\n';
    return 0;
}`,
  }),
  buildOJ({
    slug: "atcoder-dp-frog-2",
    title: "Frog 2 (AtCoder DP B)",
    sourceName: "AtCoder",
    sourceUrl: "https://atcoder.jp/contests/dp/tasks/dp_b",
    level: 1,
    rating: null,
    topicSlugs: ["dp-foundation-lis"],
    algorithms: ["1D Dynamic Programming"],
    prereqs: ["dp-foundation-lis"],
    skillGoal: "Mở rộng chuyển trạng thái từ K trạng thái trước đó trong O(N · K).",
    statement: "Tương tự Frog 1 nhưng từ đá $i$ có thể nhảy sang $i+1, i+2, \\dots, i+K$. Tìm tổng chi phí nhỏ nhất.",
    inputSpec: "Dòng 1: $N, K$. Dòng 2: $h_1..h_N$.",
    outputSpec: "Tổng chi phí nhỏ nhất.",
    constraints: ["2 <= N <= 10^5", "1 <= K <= 100"],
    sampleIn: "5 3\n10 30 40 50 20\n",
    sampleOut: "30\n",
    hints: ["dp[i] = min_{1 <= step <= K} (dp[i - step] + |h[i] - h[i - step]|).", "Kiểm tra i - step >= 0.", "Thời gian O(N · K) <= 10^7."],
    editorial: "1D DP $O(N \\cdot K)$.",
    code: `#include <algorithm>
#include <cstdlib>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, k; if (!(cin >> n >> k)) return 0;
    vector<int> h(n), dp(n, 1e9);
    for (int i = 0; i < n; ++i) cin >> h[i];
    dp[0] = 0;
    for (int i = 1; i < n; ++i)
        for (int s = 1; s <= k && i - s >= 0; ++s)
            dp[i] = min(dp[i], dp[i - s] + abs(h[i] - h[i - s]));
    cout << dp[n - 1] << '\\n';
    return 0;
}`,
  }),
  buildOJ({
    slug: "atcoder-dp-vacation",
    title: "Vacation (AtCoder DP C)",
    sourceName: "AtCoder",
    sourceUrl: "https://atcoder.jp/contests/dp/tasks/dp_c",
    level: 2,
    rating: null,
    topicSlugs: ["dp-foundation-lis"],
    algorithms: ["State-Machine DP"],
    prereqs: ["dp-foundation-lis"],
    skillGoal: "Thêm chiều trạng thái phụ (lựa chọn cuối cùng) để thỏa mãn ràng buộc không lặp 2 ngày liên tiếp.",
    statement: "Kỳ nghỉ kéo dài $N$ ngày; mỗi ngày chọn 1 trong 3 hoạt động A, B, C mang lại điểm $a_i, b_i, c_i$ sao cho không chọn cùng một hoạt động 2 ngày liên tiếp. Tìm tổng điểm lớn nhất.",
    inputSpec: "Dòng 1: $N$. $N$ dòng sau: $a_i, b_i, c_i$.",
    outputSpec: "Tổng điểm lớn nhất.",
    constraints: ["1 <= N <= 10^5", "1 <= a_i, b_i, c_i <= 10^4"],
    sampleIn: "3\n10 40 70\n20 50 80\n30 60 90\n",
    sampleOut: "210\n",
    hints: ["dp[i][c] = điểm lớn nhất sau ngày i nếu ngày i làm hoạt động c ∈ {0, 1, 2}.", "dp[i][0] = a[i] + max(dp[i-1][1], dp[i-1][2]).", "Chỉ cần giữ 3 biến cho ngày trước -> bộ nhớ O(1)!"],
    editorial: "DP máy trạng thái $O(N)$ thời gian, $O(1)$ bộ nhớ.",
    code: `#include <algorithm>
#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; if (!(cin >> n)) return 0;
    long long d0 = 0, d1 = 0, d2 = 0;
    for (int i = 0; i < n; ++i) {
        long long a, b, c; cin >> a >> b >> c;
        long long n0 = a + max(d1, d2), n1 = b + max(d0, d2), n2 = c + max(d0, d1);
        d0 = n0; d1 = n1; d2 = n2;
    }
    cout << max({d0, d1, d2}) << '\\n';
    return 0;
}`,
  }),
  buildOJ({
    slug: "cses-dice-combinations",
    title: "Dice Combinations (CSES 1633)",
    sourceName: "CSES",
    sourceUrl: "https://cses.fi/problemset/task/1633",
    level: 1,
    rating: null,
    topicSlugs: ["dp-foundation-lis"],
    algorithms: ["Counting DP", "Modular Arithmetic"],
    prereqs: ["dp-foundation-lis", "number-theory-mod"],
    skillGoal: "Đếm số cách tạo tổng N bằng xúc xắc theo modulo 10^9 + 7.",
    statement: "Đếm số cách gieo xúc xắc (mặt 1..6) sao cho tổng các mặt đúng bằng $n$ (có xét thứ tự), in theo modulo $10^9 + 7$.",
    inputSpec: "Một số nguyên $n$.",
    outputSpec: "Số cách modulo $10^9 + 7$.",
    constraints: ["1 <= n <= 10^6"],
    sampleIn: "3\n",
    sampleOut: "4\n",
    hints: ["dp[0] = 1.", "dp[s] = Σ_{d=1..6} dp[s - d].", "Lấy modulo 10^9 + 7 sau mỗi phép cộng."],
    editorial: "1D Counting DP trong $O(N)$.",
    code: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    constexpr int MOD = 1'000'000'007;
    int n; if (!(cin >> n)) return 0;
    vector<int> dp(n + 1, 0); dp[0] = 1;
    for (int s = 1; s <= n; ++s)
        for (int d = 1; d <= 6 && s - d >= 0; ++d)
            if ((dp[s] += dp[s - d]) >= MOD) dp[s] -= MOD;
    cout << dp[n] << '\\n';
    return 0;
}`,
  }),
  buildOJ({
    slug: "cses-minimizing-coins",
    title: "Minimizing Coins (CSES 1634)",
    sourceName: "CSES",
    sourceUrl: "https://cses.fi/problemset/task/1634",
    level: 2,
    rating: null,
    topicSlugs: ["dp-foundation-lis"],
    algorithms: ["Unbounded Coin Change DP"],
    prereqs: ["dp-foundation-lis"],
    skillGoal: "Giải bài toán đổi tiền tổng quát nơi Tham lam thất bại.",
    statement: "Cho $n$ mệnh giá tiền $c_i$ (mỗi loại dùng vô hạn lần). Tìm số đồng xu ít nhất để tạo đúng tổng $x$ (hoặc `-1`).",
    inputSpec: "Dòng 1: $n, x$. Dòng 2: $c_1..c_n$.",
    outputSpec: "Số đồng xu ít nhất hoặc `-1`.",
    constraints: ["1 <= n <= 100", "1 <= x <= 10^6"],
    sampleIn: "3 11\n1 5 7\n",
    sampleOut: "3\n",
    hints: ["dp[0] = 0, các tổng khác = INF (1e9).", "Với mỗi tổng s = 1..x, thử trừ đi từng đồng xu c.", "In -1 nếu dp[x] >= INF."],
    editorial: "DP Unbounded $O(N \\cdot X)$.",
    code: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, x; if (!(cin >> n >> x)) return 0;
    vector<int> c(n); for (int i = 0; i < n; ++i) cin >> c[i];
    constexpr int INF = 1e9;
    vector<int> dp(x + 1, INF); dp[0] = 0;
    for (int s = 1; s <= x; ++s)
        for (int coin : c) if (s >= coin) dp[s] = min(dp[s], dp[s - coin] + 1);
    cout << (dp[x] >= INF ? -1 : dp[x]) << '\\n';
    return 0;
}`,
  }),
  buildOJ({
    slug: "cses-coin-combinations-1",
    title: "Coin Combinations I (CSES 1635)",
    sourceName: "CSES",
    sourceUrl: "https://cses.fi/problemset/task/1635",
    level: 2,
    rating: null,
    topicSlugs: ["dp-foundation-lis"],
    algorithms: ["Ordered Counting DP"],
    prereqs: ["dp-foundation-lis"],
    skillGoal: "Phân biệt vòng lặp tổng ngoài (có thứ tự) vs vòng lặp xu ngoài (không thứ tự).",
    statement: "Đếm số cách CÓ XÉT THỨ TỰ tạo tổng $x$ từ $n$ loại đồng xu (modulo $10^9 + 7$). Ví dụ `2+2+5` và `2+5+2` tính là 2 cách khác nhau.",
    inputSpec: "Dòng 1: $n, x$. Dòng 2: $c_1..c_n$.",
    outputSpec: "Số cách modulo $10^9 + 7$.",
    constraints: ["1 <= n <= 100", "1 <= x <= 10^6"],
    sampleIn: "3 9\n2 3 5\n",
    sampleOut: "8\n",
    hints: ["Có xét thứ tự -> đặt vòng lặp tổng s = 1..x ở NGOÀI.", "Bên trong duyệt qua từng đồng xu c.", "dp[s] += dp[s - c] (mod 10^9+7)."],
    editorial: "Đặt vòng `s` ở ngoài giúp mọi hoán vị thứ tự chọn xu đều được đếm riêng biệt.",
    code: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    constexpr int MOD = 1'000'000'007;
    int n, x; if (!(cin >> n >> x)) return 0;
    vector<int> c(n); for (int i = 0; i < n; ++i) cin >> c[i];
    vector<int> dp(x + 1, 0); dp[0] = 1;
    for (int s = 1; s <= x; ++s)
        for (int coin : c) if (s >= coin && (dp[s] += dp[s - coin]) >= MOD) dp[s] -= MOD;
    cout << dp[x] << '\\n';
    return 0;
}`,
  }),
  buildOJ({
    slug: "cses-coin-combinations-2",
    title: "Coin Combinations II (CSES 1636)",
    sourceName: "CSES",
    sourceUrl: "https://cses.fi/problemset/task/1636",
    level: 2,
    rating: null,
    topicSlugs: ["dp-foundation-lis", "dp-knapsack-2d"],
    algorithms: ["Unordered Counting DP"],
    prereqs: ["dp-foundation-lis"],
    skillGoal: "Đảo thứ tự vòng lặp (xu ngoài, tổng trong) để đếm tổ hợp KHÔNG xét thứ tự.",
    statement: "Đếm số cách KHÔNG XÉT THỨ TỰ tạo tổng $x$ từ $n$ loại đồng xu (modulo $10^9 + 7$). Ví dụ `2+2+5` và `2+5+2` chỉ tính là 1 cách.",
    inputSpec: "Dòng 1: $n, x$. Dòng 2: $c_1..c_n$.",
    outputSpec: "Số cách modulo $10^9 + 7$.",
    constraints: ["1 <= n <= 100", "1 <= x <= 10^6"],
    sampleIn: "3 9\n2 3 5\n",
    sampleOut: "3\n",
    hints: ["Không xét thứ tự -> ép các đồng xu chỉ được chọn theo thứ tự chỉ số tăng dần!", "Đặt vòng lặp `for (int coin : c)` ở NGOÀI CÙNG.", "Vòng trong `for (int s = coin; s <= x; ++s)`."],
    editorial: "Chỉ đổi thứ tự 2 vòng for đã chuyển hoàn toàn từ đếm hoán vị sang đếm tổ hợp!",
    code: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    constexpr int MOD = 1'000'000'007;
    int n, x; if (!(cin >> n >> x)) return 0;
    vector<int> c(n); for (int i = 0; i < n; ++i) cin >> c[i];
    vector<int> dp(x + 1, 0); dp[0] = 1;
    for (int coin : c)
        for (int s = coin; s <= x; ++s)
            if ((dp[s] += dp[s - coin]) >= MOD) dp[s] -= MOD;
    cout << dp[x] << '\\n';
    return 0;
}`,
  }),
  buildOJ({
    slug: "cses-increasing-subsequence",
    title: "Increasing Subsequence (CSES 1145)",
    sourceName: "CSES",
    sourceUrl: "https://cses.fi/problemset/task/1145",
    level: 3,
    rating: null,
    topicSlugs: ["dp-foundation-lis"],
    algorithms: ["LIS O(N log N)", "Binary Search"],
    prereqs: ["dp-foundation-lis", "binary-search"],
    skillGoal: "Cài đặt chuẩn LIS O(N log N) bằng mảng tails[] và lower_bound.",
    statement: "Cho mảng $n$ số nguyên ($n \\le 2 \\times 10^5$). Tìm độ dài dãy con tăng nghiêm ngặt dài nhất (LIS).",
    inputSpec: "Dòng 1: $n$. Dòng 2: $n$ số.",
    outputSpec: "Độ dài LIS.",
    constraints: ["1 <= n <= 2×10^5", "1 <= x_i <= 10^9"],
    sampleIn: "8\n7 3 5 3 6 2 9 8\n",
    sampleOut: "4\n",
    hints: ["Duy trì mảng tails[k] = đuôi nhỏ nhất của LIS độ dài k+1.", "Dùng lower_bound cho tăng nghiêm ngặt.", "Đáp án là tails.size()."],
    editorial: "Patience Sorting $O(N \\log N)$.",
    code: `#include <algorithm>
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
  }),
  buildOJ({
    slug: "cf-boredom-dp",
    title: "Boredom (Codeforces 455A)",
    sourceName: "Codeforces",
    sourceUrl: "https://codeforces.com/problemset/problem/455/A",
    level: 2,
    rating: 1500,
    topicSlugs: ["dp-foundation-lis"],
    algorithms: ["1D Dynamic Programming", "Frequency Aggregation"],
    prereqs: ["dp-foundation-lis"],
    skillGoal: "Biến đổi bài toán xóa phần tử kề giá trị thành 1D DP trên trục giá trị.",
    statement: "Cho mảng $n$ số nguyên dương $\\le 10^5$. Mỗi bước chọn 1 phần tử $x$, nhận $+x$ điểm nhưng phải xóa mọi phần tử $x-1$ và $x+1$. Tìm điểm tối đa.",
    inputSpec: "Dòng 1: $n$. Dòng 2: $n$ số.",
    outputSpec: "Tổng điểm tối đa.",
    constraints: ["1 <= n <= 10^5", "1 <= a_i <= 10^5"],
    sampleIn: "9\n1 2 1 3 2 2 2 2 3\n",
    sampleOut: "10\n",
    hints: ["Nếu đã chọn giá trị v thì nên chọn TẤT CẢ các phần tử có giá trị v -> tổng điểm cnt[v] * v.", "Không thể chọn đồng thời v và v - 1.", "dp[v] = max(dp[v-1], dp[v-2] + cnt[v] * v)."],
    editorial: "1D DP trên miền giá trị `1..100000` trong $O(N + \\max A)$.",
    code: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; if (!(cin >> n)) return 0;
    constexpr int MAXV = 100000;
    vector<long long> val(MAXV + 1, 0);
    for (int i = 0; i < n; ++i) { int x; cin >> x; val[x] += x; }
    long long p2 = 0, p1 = val[1];
    for (int v = 2; v <= MAXV; ++v) {
        long long cur = max(p1, p2 + val[v]);
        p2 = p1; p1 = cur;
    }
    cout << p1 << '\\n';
    return 0;
}`,
  }),
  buildOJ({
    slug: "atcoder-dp-knapsack-1",
    title: "Knapsack 1 (AtCoder DP D)",
    sourceName: "AtCoder",
    sourceUrl: "https://atcoder.jp/contests/dp/tasks/dp_d",
    level: 2,
    rating: null,
    topicSlugs: ["dp-knapsack-2d"],
    algorithms: ["0/1 Knapsack 1D"],
    prereqs: ["dp-knapsack-2d"],
    skillGoal: "Cài đặt chuẩn 0/1 Knapsack 1D duyệt ngược sức chứa.",
    statement: "Cho $N \\le 100$ vật $(w_i, v_i)$ và túi sức chứa $W \\le 10^5$. Tìm tổng giá trị lớn nhất khi mỗi vật chọn tối đa 1 lần.",
    inputSpec: "Dòng 1: $N, W$. $N$ dòng: $w_i, v_i$.",
    outputSpec: "Tổng giá trị lớn nhất.",
    constraints: ["1 <= N <= 100", "1 <= W <= 10^5", "1 <= v_i <= 10^9"],
    sampleIn: "3 8\n3 30\n4 50\n5 60\n",
    sampleOut: "90\n",
    hints: ["Dùng mảng 1D vector<long long> dp(W + 1, 0).", "Duyệt ngược cap từ W về w_i.", "dp[cap] = max(dp[cap], dp[cap - w_i] + v_i)."],
    editorial: "0/1 Knapsack 1D $O(N \\cdot W)$ thời gian, $O(W)$ bộ nhớ.",
    code: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, W; if (!(cin >> n >> W)) return 0;
    vector<long long> dp(W + 1, 0);
    for (int i = 0; i < n; ++i) {
        int w; long long v; cin >> w >> v;
        for (int c = W; c >= w; --c) dp[c] = max(dp[c], dp[c - w] + v);
    }
    cout << dp[W] << '\\n';
    return 0;
}`,
  }),
  buildOJ({
    slug: "atcoder-dp-knapsack-2",
    title: "Knapsack 2 (AtCoder DP E)",
    sourceName: "AtCoder",
    sourceUrl: "https://atcoder.jp/contests/dp/tasks/dp_e",
    level: 3,
    rating: null,
    topicSlugs: ["dp-knapsack-2d"],
    algorithms: ["Knapsack State Axis Swap"],
    prereqs: ["dp-knapsack-2d"],
    skillGoal: "Đổi trục trạng thái (dp[val] = min weight) khi W <= 10^9 nhưng Σv_i <= 10^5.",
    statement: "Tương tự Knapsack 1 nhưng $W \\le 10^9$ còn $v_i \\le 10^3$ ($N \\le 100$). Tìm tổng giá trị lớn nhất.",
    inputSpec: "Dòng 1: $N, W$. $N$ dòng: $w_i, v_i$.",
    outputSpec: "Tổng giá trị lớn nhất.",
    constraints: ["1 <= N <= 100", "1 <= W <= 10^9", "1 <= v_i <= 1000"],
    sampleIn: "3 8\n3 30\n4 50\n5 60\n",
    sampleOut: "90\n",
    hints: ["Tổng giá trị tối đa chỉ là 100 × 1000 = 10^5!", "Đặt dp[v] = trọng lượng nhỏ nhất để đạt tổng giá trị v.", "Tìm v lớn nhất sao cho dp[v] <= W."],
    editorial: "Đổi trục trạng thái giảm bộ nhớ từ $10^9$ xuống $10^5$ trong $O(N \\cdot \\sum v_i)$.",
    code: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; long long W; if (!(cin >> n >> W)) return 0;
    vector<long long> w(n); vector<int> v(n); int sumV = 0;
    for (int i = 0; i < n; ++i) { cin >> w[i] >> v[i]; sumV += v[i]; }
    constexpr long long INF = 4e18;
    vector<long long> dp(sumV + 1, INF); dp[0] = 0;
    for (int i = 0; i < n; ++i)
        for (int val = sumV; val >= v[i]; --val)
            if (dp[val - v[i]] < INF) dp[val] = min(dp[val], dp[val - v[i]] + w[i]);
    for (int val = sumV; val >= 0; --val) if (dp[val] <= W) { cout << val << '\\n'; break; }
    return 0;
}`,
  }),
  buildOJ({
    slug: "cses-book-shop",
    title: "Book Shop (CSES 1158)",
    sourceName: "CSES",
    sourceUrl: "https://cses.fi/problemset/task/1158",
    level: 2,
    rating: null,
    topicSlugs: ["dp-knapsack-2d"],
    algorithms: ["0/1 Knapsack 1D"],
    prereqs: ["dp-knapsack-2d"],
    skillGoal: "Tối ưu bộ nhớ 0/1 Knapsack từ 2D xuống 1D với N=1000, X=10^5.",
    statement: "Có $n$ cuốn sách có giá $h_i$ và số trang $s_i$. Với ngân sách $x$, mua được tối đa bao nhiêu trang sách (mỗi cuốn mua tối đa 1 lần)?",
    inputSpec: "Dòng 1: $n, x$. Dòng 2: giá $h_i$. Dòng 3: trang $s_i$.",
    outputSpec: "Tổng số trang lớn nhất.",
    constraints: ["1 <= n <= 1000", "1 <= x <= 10^5"],
    sampleIn: "4 10\n4 8 5 3\n5 12 8 1\n",
    sampleOut: "13\n",
    hints: ["0/1 Knapsack chuẩn với ngân sách x.", "Dùng mảng 1D int dp(x + 1, 0) để tránh tốn RAM.", "Duyệt ngược từ x về h[i]."],
    editorial: "0/1 Knapsack 1D $O(N \\cdot X)$.",
    code: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, x; if (!(cin >> n >> x)) return 0;
    vector<int> h(n), s(n), dp(x + 1, 0);
    for (int i = 0; i < n; ++i) cin >> h[i];
    for (int i = 0; i < n; ++i) cin >> s[i];
    for (int i = 0; i < n; ++i)
        for (int c = x; c >= h[i]; --c) dp[c] = max(dp[c], dp[c - h[i]] + s[i]);
    cout << dp[x] << '\\n';
    return 0;
}`,
  }),
  buildOJ({
    slug: "cses-money-sums",
    title: "Money Sums (CSES 1745)",
    sourceName: "CSES",
    sourceUrl: "https://cses.fi/problemset/task/1745",
    level: 2,
    rating: null,
    topicSlugs: ["dp-knapsack-2d"],
    algorithms: ["Subset Sum DP", "Bitset Optimization"],
    prereqs: ["dp-knapsack-2d"],
    skillGoal: "Dùng Subset Sum (hoặc std::bitset 1 dòng) liệt kê tất cả tổng dương tạo được.",
    statement: "Cho $n \\le 100$ đồng xu có giá trị $x_i \\le 1000$. Liệt kê theo thứ tự tăng dần tất cả các tổng tiền dương có thể tạo ra.",
    inputSpec: "Dòng 1: $n$. Dòng 2: $x_1..x_n$.",
    outputSpec: "Dòng 1: số lượng tổng phân biệt. Dòng 2: các tổng tăng dần.",
    constraints: ["1 <= n <= 100", "1 <= x_i <= 1000"],
    sampleIn: "4\n4 2 5 2\n",
    sampleOut: "9\n2 4 5 6 7 8 9 11 13\n",
    hints: ["Tổng tối đa S = 100 × 1000 = 10^5.", "Dùng bitset<100005> bs; bs[0] = 1;", "Với mỗi đồng xu c: bs |= (bs << c)."],
    editorial: "Subset Sum tối ưu bằng `std::bitset` chạy $O(N \\cdot S / 64)$ cực nhanh.",
    code: `#include <bitset>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; if (!(cin >> n)) return 0;
    bitset<100005> bs;
    bs[0] = 1;
    int sum = 0;
    for (int i = 0; i < n; ++i) { int c; cin >> c; sum += c; bs |= (bs << c); }
    vector<int> ans;
    for (int s = 1; s <= sum; ++s) if (bs[s]) ans.push_back(s);
    cout << ans.size() << '\\n';
    for (size_t i = 0; i < ans.size(); ++i) cout << ans[i] << (i + 1 == ans.size() ? '\\n' : ' ');
    return 0;
}`,
  }),
  buildOJ({
    slug: "atcoder-dp-lcs",
    title: "LCS (AtCoder DP F)",
    sourceName: "AtCoder",
    sourceUrl: "https://atcoder.jp/contests/dp/tasks/dp_f",
    level: 2,
    rating: null,
    topicSlugs: ["dp-knapsack-2d", "dp-2d-lcs"],
    algorithms: ["2D DP", "LCS Reconstruction"],
    prereqs: ["dp-foundation-lis"],
    skillGoal: "Tính bảng 2D DP LCS và truy vết ngược khôi phục xâu con chung dài nhất.",
    statement: "Cho hai xâu $s$ và $t$ độ dài $\\le 3000$. In ra một xâu con chung dài nhất (LCS) của chúng.",
    inputSpec: "Hai dòng chứa xâu $s$ và $t$.",
    outputSpec: "Xâu con chung dài nhất.",
    constraints: ["1 <= |s|, |t| <= 3000"],
    sampleIn: "axyb\nabyxb\n",
    sampleOut: "axb\n",
    hints: ["dp[i][j] = độ dài LCS của s[0..i-1] và t[0..j-1].", "Nếu s[i-1] == t[j-1]: dp[i][j] = dp[i-1][j-1] + 1; ngược lại max(dp[i-1][j], dp[i][j-1]).", "Đi ngược từ (|s|, |t|) về (0, 0) để khôi phục ký tự."],
    editorial: "2D DP $O(|s| \\cdot |t|)$ kết hợp truy vết ngược.",
    code: `#include <algorithm>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    string s, t; if (!(cin >> s >> t)) return 0;
    int n = (int)s.size(), m = (int)t.size();
    vector<vector<int>> dp(n + 1, vector<int>(m + 1, 0));
    for (int i = 1; i <= n; ++i)
        for (int j = 1; j <= m; ++j)
            dp[i][j] = (s[i - 1] == t[j - 1]) ? dp[i - 1][j - 1] + 1 : max(dp[i - 1][j], dp[i][j - 1]);
    string res;
    int i = n, j = m;
    while (i > 0 && j > 0) {
        if (s[i - 1] == t[j - 1]) { res.push_back(s[i - 1]); --i; --j; }
        else if (dp[i - 1][j] >= dp[i][j - 1]) --i;
        else --j;
    }
    reverse(res.begin(), res.end());
    cout << res << '\\n';
    return 0;
}`,
  }),
  buildOJ({
    slug: "cses-edit-distance",
    title: "Edit Distance (CSES 1639)",
    sourceName: "CSES",
    sourceUrl: "https://cses.fi/problemset/task/1639",
    level: 2,
    rating: null,
    topicSlugs: ["dp-knapsack-2d", "dp-2d-lcs"],
    algorithms: ["2D DP", "Levenshtein Distance"],
    prereqs: ["dp-foundation-lis"],
    skillGoal: "2D DP khoảng cách chỉnh sửa (thêm, xóa, thay thế ký tự).",
    statement: "Cho hai xâu $s, t$ độ dài $\\le 5000$. Tìm số phép biến đổi ít nhất (thêm, xóa hoặc thay 1 ký tự) để biến $s$ thành $t$.",
    inputSpec: "Hai dòng: $s$ và $t$.",
    outputSpec: "Khoảng cách chỉnh sửa nhỏ nhất.",
    constraints: ["1 <= |s|, |t| <= 5000"],
    sampleIn: "LOVE\nMOVIE\n",
    sampleOut: "2\n",
    hints: ["dp[i][j] = số bước biến i ký tự đầu của s thành j ký tự đầu của t.", "Base case: dp[i][0] = i, dp[0][j] = j.", "Chuyển từ 3 hướng: xóa (i-1, j)+1, thêm (i, j-1)+1, thay/khớp (i-1, j-1)+(s[i-1]!=t[j-1])."],
    editorial: "2D DP $O(NM)$, có thể nén còn 2 hàng $O(M)$ bộ nhớ.",
    code: `#include <algorithm>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    string s, t; if (!(cin >> s >> t)) return 0;
    int n = (int)s.size(), m = (int)t.size();
    vector<int> prev(m + 1), cur(m + 1);
    for (int j = 0; j <= m; ++j) prev[j] = j;
    for (int i = 1; i <= n; ++i) {
        cur[0] = i;
        for (int j = 1; j <= m; ++j) {
            int cost = (s[i - 1] != t[j - 1]);
            cur[j] = min({prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost});
        }
        swap(prev, cur);
    }
    cout << prev[m] << '\\n';
    return 0;
}`,
  }),
  buildOJ({
    slug: "atcoder-dp-grid-1",
    title: "Grid 1 (AtCoder DP H)",
    sourceName: "AtCoder",
    sourceUrl: "https://atcoder.jp/contests/dp/tasks/dp_h",
    level: 1,
    rating: null,
    topicSlugs: ["dp-knapsack-2d", "dp-2d-lcs"],
    algorithms: ["Grid 2D DP"],
    prereqs: ["dp-foundation-lis"],
    skillGoal: "Đếm số đường đi trên lưới có chướng ngại vật modulo 10^9 + 7.",
    statement: "Cho lưới $H \\times W$ gồm ô trống `.` và tường `#`. Chỉ được đi sang phải hoặc xuống dưới, đếm số đường đi từ $(1,1)$ đến $(H,W)$ modulo $10^9+7$.",
    inputSpec: "Dòng 1: $H, W$. $H$ dòng tiếp theo: bản đồ lưới.",
    outputSpec: "Số đường đi modulo $10^9 + 7$.",
    constraints: ["2 <= H, W <= 1000"],
    sampleIn: "3 4\n...#\n.#..\n....\n",
    sampleOut: "3\n",
    hints: ["dp[r][c] = 0 nếu ô (r, c) là '#'.", "Ngược lại dp[r][c] = (dp[r-1][c] + dp[r][c-1]) mod MOD.", "Base case dp[0][0] = 1."],
    editorial: "Grid DP $O(H \\cdot W)$.",
    code: `#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    constexpr int MOD = 1'000'000'007;
    int h, w; if (!(cin >> h >> w)) return 0;
    vector<string> g(h); for (int i = 0; i < h; ++i) cin >> g[i];
    vector<int> dp(w, 0); dp[0] = (g[0][0] == '.');
    for (int r = 0; r < h; ++r) {
        for (int c = 0; c < w; ++c) {
            if (g[r][c] == '#') { dp[c] = 0; continue; }
            if (c > 0 && (dp[c] += dp[c - 1]) >= MOD) dp[c] -= MOD;
        }
    }
    cout << dp[w - 1] << '\\n';
    return 0;
}`,
  }),
  buildOJ({
    slug: "cses-tree-distances-2",
    title: "Tree Distances II (CSES 1133)",
    sourceName: "CSES",
    sourceUrl: "https://cses.fi/problemset/task/1133",
    level: 4,
    rating: null,
    topicSlugs: ["dp-tree-bitmask"],
    algorithms: ["Rerooting DP", "Tree DP"],
    prereqs: ["dp-tree-bitmask"],
    skillGoal: "Kỹ thuật Rerooting 2 lượt tính tổng khoảng cách cho tất cả N gốc trong O(N).",
    statement: "Cho cây $n$ đỉnh. Với mỗi đỉnh $u = 1..n$, tính tổng khoảng cách từ $u$ tới mọi đỉnh còn lại trên cây.",
    inputSpec: "Dòng 1: $n$. $n-1$ cạnh $a, b$.",
    outputSpec: "$n$ số nguyên là tổng khoảng cách ứng với mỗi đỉnh.",
    constraints: ["1 <= n <= 2×10^5"],
    sampleIn: "5\n1 2\n1 3\n3 4\n3 5\n",
    sampleOut: "6 9 5 8 8\n",
    hints: ["Pass 1 (gốc 1): tính sz[u] và subDist[u].", "Pass 2: khi dời gốc từ cha p sang con u, ans[u] = ans[p] + n - 2 * sz[u].", "Dùng long long cho ans[] và subDist[]."],
    editorial: "Rerooting DP chuẩn $O(N)$ (xem cài đặt không đệ quy ở Mục D bài học Bitmask & Tree/Rerooting DP).",
    code: `#include <iostream>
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
    for (int i = 1; i < n; ++i) { int u = ord[i]; ans[u] = ans[par[u]] + n - 2 * sz[u]; }
    for (int i = 1; i <= n; ++i) cout << ans[i] << (i == n ? '\\n' : ' ');
    return 0;
}`,
  }),
  buildOJ({
    slug: "cses-hamiltonian-flights",
    title: "Hamiltonian Flights (CSES 1690)",
    sourceName: "CSES",
    sourceUrl: "https://cses.fi/problemset/task/1690",
    level: 4,
    rating: null,
    topicSlugs: ["dp-tree-bitmask"],
    algorithms: ["Bitmask DP"],
    prereqs: ["bitmask-mitm", "dp-tree-bitmask"],
    skillGoal: "Đếm đường đi Hamilton trên đồ thị có hướng N <= 20 bằng Bitmask DP.",
    statement: "Có $n \\le 20$ thành phố và $m$ chuyến bay một chiều. Đếm số hành trình từ 1 tới $n$ đi qua mọi thành phố đúng 1 lần (modulo $10^9 + 7$).",
    inputSpec: "Dòng 1: $n, m$. $m$ dòng: $a, b$.",
    outputSpec: "Số hành trình modulo $10^9 + 7$.",
    constraints: ["2 <= n <= 20", "1 <= m <= n^2"],
    sampleIn: "4 6\n1 2\n1 3\n2 3\n3 2\n2 4\n3 4\n",
    sampleOut: "2\n",
    hints: ["dp[mask][u] = số cách thăm đúng tập mask và dừng ở u.", "Cắt nhánh bỏ mask không chứa bit 0 hoặc chứa sớm bit n-1.", "Chú ý đồ thị có thể có đa cạnh giữa 2 đỉnh."],
    editorial: "Bitmask DP $O((N+M) \\cdot 2^N)$.",
    code: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    constexpr int MOD = 1'000'000'007;
    int n, m; if (!(cin >> n >> m)) return 0;
    vector<vector<int>> adj(n);
    for (int i = 0; i < m; ++i) { int u, v; cin >> u >> v; adj[u - 1].push_back(v - 1); }
    int full = 1 << n;
    vector<vector<int>> dp(full, vector<int>(n, 0));
    dp[1][0] = 1;
    for (int mask = 1; mask < full; ++mask) {
        if (!(mask & 1)) continue;
        if ((mask & (1 << (n - 1))) && mask != full - 1) continue;
        for (int u = 0; u < n; ++u) if (dp[mask][u]) {
            for (int v : adj[u]) if (!(mask & (1 << v))) {
                int& nxt = dp[mask | (1 << v)][v];
                if ((nxt += dp[mask][u]) >= MOD) nxt -= MOD;
            }
        }
    }
    cout << dp[full - 1][n - 1] << '\\n';
    return 0;
}`,
  }),
  buildOJ({
    slug: "cses-elevator-rides",
    title: "Elevator Rides (CSES 1653)",
    sourceName: "CSES",
    sourceUrl: "https://cses.fi/problemset/task/1653",
    level: 4,
    rating: null,
    topicSlugs: ["dp-tree-bitmask"],
    algorithms: ["Bitmask DP (Pair State)"],
    prereqs: ["dp-tree-bitmask"],
    skillGoal: "Dùng cặp giá trị {số chuyến, tải trọng chuyến cuối} tối ưu trạng thái Bitmask DP.",
    statement: "Có $n \\le 20$ người nặng $w_i$ muốn đi thang máy có tải trọng tối đa $x$. Tìm số chuyến thang máy ít nhất để đưa hết $n$ người lên.",
    inputSpec: "Dòng 1: $n, x$. Dòng 2: $w_1..w_n$.",
    outputSpec: "Số chuyến ít nhất.",
    constraints: ["1 <= n <= 20", "1 <= w_i <= x <= 10^9"],
    sampleIn: "4 10\n4 8 6 1\n",
    sampleOut: "2\n",
    hints: ["Lưu dp[mask] = pair{min_rides, min_last_weight}.", "Khi thêm người i vào mask: nếu last_weight + w[i] <= x thì đi chung chuyến hiện tại, ngược lại mở chuyến mới {rides + 1, w[i]}.", "Lấy min theo thứ tự từ điển của pair!"],
    editorial: "Bitmask DP lưu cặp tối ưu giúp độ phức tạp chỉ $O(N \\cdot 2^N)$.",
    code: `#include <algorithm>
#include <iostream>
#include <utility>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; long long x; if (!(cin >> n >> x)) return 0;
    vector<long long> w(n); for (int i = 0; i < n; ++i) cin >> w[i];
    int full = 1 << n;
    vector<pair<int, long long>> dp(full, {n + 1, 0});
    dp[0] = {1, 0};
    for (int mask = 1; mask < full; ++mask) {
        for (int i = 0; i < n; ++i) if (mask & (1 << i)) {
            auto [rides, weight] = dp[mask ^ (1 << i)];
            if (weight + w[i] <= x) weight += w[i];
            else { ++rides; weight = w[i]; }
            dp[mask] = min(dp[mask], {rides, weight});
        }
    }
    cout << dp[full - 1].first << '\\n';
    return 0;
}`,
  }),
  buildOJ({
    slug: "atcoder-dp-independent-set",
    title: "Independent Set (AtCoder DP P)",
    sourceName: "AtCoder",
    sourceUrl: "https://atcoder.jp/contests/dp/tasks/dp_p",
    level: 3,
    rating: null,
    topicSlugs: ["dp-tree-bitmask"],
    algorithms: ["Tree DP"],
    prereqs: ["dp-tree-bitmask"],
    skillGoal: "Tree DP đếm số cách tô màu 2 trạng thái (trắng/đen) trên cây.",
    statement: "Cho cây $N$ đỉnh. Đếm số cách tô mỗi đỉnh màu trắng hoặc đen sao cho không có 2 đỉnh kề nhau cùng màu đen (modulo $10^9+7$).",
    inputSpec: "Dòng 1: $N$. $N-1$ dòng cạnh $x, y$.",
    outputSpec: "Số cách tô màu modulo $10^9 + 7$.",
    constraints: ["1 <= N <= 10^5"],
    sampleIn: "3\n1 2\n2 3\n",
    sampleOut: "5\n",
    hints: ["dp[u][0] = số cách cây con u nếu u màu trắng; dp[u][1] nếu u màu đen.", "Nếu u trắng, con v tùy ý (trắng hoặc đen): dp[u][0] *= (dp[v][0] + dp[v][1]).", "Nếu u đen, con v BẮT BUỘC trắng: dp[u][1] *= dp[v][0]."],
    editorial: "Tree DP $O(N)$ chuẩn mực.",
    code: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    constexpr long long MOD = 1'000'000'007LL;
    int n; if (!(cin >> n)) return 0;
    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < n - 1; ++i) { int u, v; cin >> u >> v; adj[u].push_back(v); adj[v].push_back(u); }
    vector<long long> w(n + 1, 1), b(n + 1, 1);
    auto dfs = [&](auto&& self, int u, int p) -> void {
        for (int v : adj[u]) if (v != p) {
            self(self, v, u);
            w[u] = w[u] * ((w[v] + b[v]) % MOD) % MOD;
            b[u] = b[u] * w[v] % MOD;
        }
    };
    dfs(dfs, 1, 0);
    cout << (w[1] + b[1]) % MOD << '\\n';
    return 0;
}`,
  }),
  buildOJ({
    slug: "atcoder-dp-matching",
    title: "Matching (AtCoder DP O)",
    sourceName: "AtCoder",
    sourceUrl: "https://atcoder.jp/contests/dp/tasks/dp_o",
    level: 4,
    rating: null,
    topicSlugs: ["dp-tree-bitmask"],
    algorithms: ["Bitmask DP"],
    prereqs: ["dp-tree-bitmask"],
    skillGoal: "Dùng popcount(mask) rút gọn 1 chiều trạng thái trong Bitmask DP ghép cặp.",
    statement: "Cho ma trận tương thích $N \\times N$ ($N \\le 21$) giữa $N$ nam và $N$ nữ. Đếm số cách ghép $N$ cặp tương thích (modulo $10^9+7$).",
    inputSpec: "Dòng 1: $N$. $N$ dòng ma trận nhị phân.",
    outputSpec: "Số cách ghép cặp modulo $10^9 + 7$.",
    constraints: ["1 <= N <= 21"],
    sampleIn: "3\n0 1 1\n1 0 1\n1 1 1\n",
    sampleOut: "3\n",
    hints: ["Nếu tập nữ đã ghép là mask, số nam đã ghép chắc chắn bằng popcount(mask) -> không cần lưu chỉ số nam!", "Chuyển từ mask sang mask | (1<<j) nếu nam i = popcount(mask) hợp với nữ j.", "Độ phức tạp O(N · 2^N)."],
    editorial: "Rút gọn trạng thái bằng `__builtin_popcount(mask)` giải quyết gọn $N = 21$ trong ~0.1s.",
    code: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    constexpr int MOD = 1'000'000'007;
    int n; if (!(cin >> n)) return 0;
    vector<vector<int>> a(n, vector<int>(n));
    for (int i = 0; i < n; ++i) for (int j = 0; j < n; ++j) cin >> a[i][j];
    int full = 1 << n;
    vector<int> dp(full, 0); dp[0] = 1;
    for (int mask = 0; mask < full; ++mask) if (dp[mask]) {
        int i = __builtin_popcount(mask);
        if (i >= n) continue;
        for (int j = 0; j < n; ++j) if (!(mask & (1 << j)) && a[i][j]) {
            int& nxt = dp[mask | (1 << j)];
            if ((nxt += dp[mask]) >= MOD) nxt -= MOD;
        }
    }
    cout << dp[full - 1] << '\\n';
    return 0;
}`,
  }),
  buildOJ({
    slug: "atcoder-dp-slimes",
    title: "Slimes (AtCoder DP N)",
    sourceName: "AtCoder",
    sourceUrl: "https://atcoder.jp/contests/dp/tasks/dp_n",
    level: 3,
    rating: null,
    topicSlugs: ["dp-tree-bitmask", "dp-interval"],
    algorithms: ["Interval DP"],
    prereqs: ["dp-knapsack-2d"],
    skillGoal: "Interval DP kinh điển gộp 2 phần tử kề nhau trong O(N^3).",
    statement: "Cho $N \\le 400$ con slime đứng thành hàng có kích thước $a_i$. Mỗi bước gộp 2 slime kề nhau $x, y$ thành $x + y$ tốn chi phí $x + y$. Tìm tổng chi phí nhỏ nhất để gộp còn 1 slime.",
    inputSpec: "Dòng 1: $N$. Dòng 2: $a_1..a_N$.",
    outputSpec: "Tổng chi phí nhỏ nhất.",
    constraints: ["2 <= N <= 400", "1 <= a_i <= 10^9"],
    sampleIn: "4\n10 20 30 40\n",
    sampleOut: "190\n",
    hints: ["dp[l][r] = chi phí nhỏ nhất gộp đoạn [l..r] thành 1 slime.", "Bước gộp cuối cùng gộp đoạn [l..k] và [k+1..r] luôn tốn thêm tổng Sum(l, r).", "Duyệt theo độ dài đoạn len = 2..N."],
    editorial: "Interval DP $O(N^3)$ kết hợp Prefix Sum tính nhanh chi phí gộp cuối cùng.",
    code: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; if (!(cin >> n)) return 0;
    vector<long long> pref(n + 1, 0);
    for (int i = 1; i <= n; ++i) { long long x; cin >> x; pref[i] = pref[i - 1] + x; }
    constexpr long long INF = 4e18;
    vector<vector<long long>> dp(n + 1, vector<long long>(n + 1, 0));
    for (int len = 2; len <= n; ++len) {
        for (int l = 1; l + len - 1 <= n; ++l) {
            int r = l + len - 1;
            dp[l][r] = INF;
            long long seg = pref[r] - pref[l - 1];
            for (int k = l; k < r; ++k)
                dp[l][r] = min(dp[l][r], dp[l][k] + dp[k + 1][r] + seg);
        }
    }
    cout << dp[1][n] << '\\n';
    return 0;
}`,
  }),
  buildOJ({
    slug: "atcoder-dp-digit-sum",
    title: "Digit Sum (AtCoder DP S)",
    sourceName: "AtCoder",
    sourceUrl: "https://atcoder.jp/contests/dp/tasks/dp_s",
    level: 4,
    rating: null,
    topicSlugs: ["dp-tree-bitmask", "dp-digit"],
    algorithms: ["Digit DP"],
    prereqs: ["dp-knapsack-2d"],
    skillGoal: "Làm chủ kỹ thuật Digit DP với biến cờ tight đếm số chia hết theo tổng chữ số.",
    statement: "Đếm số nguyên dương trong $[1, K]$ ($K < 10^{10000}$) có tổng các chữ số chia hết cho $D$ ($D \\le 100$), modulo $10^9+7$.",
    inputSpec: "Dòng 1: xâu biểu diễn số $K$. Dòng 2: $D$.",
    outputSpec: "Kết quả modulo $10^9 + 7$.",
    constraints: ["1 <= |K| <= 10^4", "1 <= D <= 100"],
    sampleIn: "30\n4\n",
    sampleOut: "6\n",
    hints: ["Đặt dp[rem][tight] = số cách điền các chữ số đến vị trí hiện tại có tổng chữ số % D == rem.", "Nếu đang tight == 1 thì chữ số tiếp theo chỉ chạy từ 0..K[i].", "Cuối cùng trừ đi 1 để loại số 0 (vì đề hỏi số nguyên dương)."],
    editorial: "Digit DP lặp $O(|K| \\cdot D \\cdot 10)$, bộ nhớ chỉ $O(D)$.",
    code: `#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    constexpr int MOD = 1'000'000'007;
    string K; int D; if (!(cin >> K >> D)) return 0;
    vector<int> tight(D, 0), loose(D, 0);
    tight[0] = 1;
    for (char ch : K) {
        int lim = ch - '0';
        vector<int> nTight(D, 0), nLoose(D, 0);
        for (int r = 0; r < D; ++r) {
            if (loose[r]) {
                for (int d = 0; d <= 9; ++d)
                    if ((nLoose[(r + d) % D] += loose[r]) >= MOD) nLoose[(r + d) % D] -= MOD;
            }
            if (tight[r]) {
                for (int d = 0; d <= lim; ++d) {
                    int& dst = (d == lim) ? nTight[(r + d) % D] : nLoose[(r + d) % D];
                    if ((dst += tight[r]) >= MOD) dst -= MOD;
                }
            }
        }
        tight.swap(nTight); loose.swap(nLoose);
    }
    int ans = (tight[0] + loose[0] - 1 + MOD) % MOD;
    cout << ans << '\\n';
    return 0;
}`,
  }),
  buildOJ({
    slug: "atcoder-dp-longest-path",
    title: "Longest Path (AtCoder DP G)",
    sourceName: "AtCoder",
    sourceUrl: "https://atcoder.jp/contests/dp/tasks/dp_g",
    level: 2,
    rating: null,
    topicSlugs: ["dp-tree-bitmask", "dp-on-dag"],
    algorithms: ["DP on DAG", "Topological Sort"],
    prereqs: ["dag-topological-sort", "dp-foundation-lis"],
    skillGoal: "DP trên đồ thị có hướng không chu trình (DAG) theo thứ tự Tô-pô.",
    statement: "Cho DAG có $N$ đỉnh và $M$ cạnh có hướng. Tìm độ dài (số cạnh) của đường đi có hướng dài nhất.",
    inputSpec: "Dòng 1: $N, M$. $M$ cạnh có hướng $x \\to y$.",
    outputSpec: "Độ dài đường đi dài nhất.",
    constraints: ["2 <= N <= 10^5", "1 <= M <= 10^5"],
    sampleIn: "4 5\n1 2\n1 3\n3 2\n2 4\n3 4\n",
    sampleOut: "3\n",
    hints: ["Sắp xếp các đỉnh theo thứ tự Tô-pô (Kahn).", "Với mỗi cạnh u -> v, cập nhật dp[v] = max(dp[v], dp[u] + 1).", "Đáp án là max(dp[1..N])."],
    editorial: "Kahn Topo Sort + DP on DAG trong $O(N + M)$.",
    code: `#include <algorithm>
#include <iostream>
#include <queue>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, m; if (!(cin >> n >> m)) return 0;
    vector<vector<int>> adj(n + 1); vector<int> indeg(n + 1, 0), dp(n + 1, 0);
    for (int i = 0; i < m; ++i) { int u, v; cin >> u >> v; adj[u].push_back(v); ++indeg[v]; }
    queue<int> q;
    for (int i = 1; i <= n; ++i) if (indeg[i] == 0) q.push(i);
    int ans = 0;
    while (!q.empty()) {
        int u = q.front(); q.pop();
        ans = max(ans, dp[u]);
        for (int v : adj[u]) {
            dp[v] = max(dp[v], dp[u] + 1);
            if (--indeg[v] == 0) q.push(v);
        }
    }
    cout << ans << '\\n';
    return 0;
}`,
  }),

  // ============== PHASE 6 STRINGS & FLOW OJ ==============
  buildOJ({
    slug: "cses-string-matching",
    title: "String Matching (CSES 1753)",
    sourceName: "CSES",
    sourceUrl: "https://cses.fi/problemset/task/1753",
    level: 2,
    rating: null,
    topicSlugs: ["string-hashing-kmp"],
    algorithms: ["KMP", "Double Rolling Hash"],
    prereqs: ["string-hashing-kmp"],
    skillGoal: "Đếm số lần xuất hiện của xâu mẫu trong văn bản trong O(N + M).",
    statement: "Cho xâu văn bản $T$ và xâu mẫu $P$. Đếm số vị trí xuất hiện của $P$ trong $T$ (có thể chồng lấp).",
    inputSpec: "Dòng 1: $T$. Dòng 2: $P$.",
    outputSpec: "Số lần xuất hiện.",
    constraints: ["1 <= |T|, |P| <= 10^6"],
    sampleIn: "saippuakauppias\npp\n",
    sampleOut: "2\n",
    hints: ["Ghép S = P + '#' + T.", "Tính mảng tiền tố KMP pi[] cho S.", "Đếm số vị trí i > |P| thỏa pi[i] == |P|."],
    editorial: "KMP tuyến tính tuyệt đối $O(|T| + |P|)$.",
    code: `#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    string t, p; if (!(cin >> t >> p)) return 0;
    string s = p + '#' + t;
    vector<int> pi(s.size(), 0);
    int m = (int)p.size(), ans = 0;
    for (size_t i = 1; i < s.size(); ++i) {
        int j = pi[i - 1];
        while (j > 0 && s[i] != s[j]) j = pi[j - 1];
        if (s[i] == s[j]) ++j;
        pi[i] = j;
        if ((int)i > m && j == m) ++ans;
    }
    cout << ans << '\\n';
    return 0;
}`,
  }),
  buildOJ({
    slug: "cf-password-kmp",
    title: "Password (Codeforces 126B)",
    sourceName: "Codeforces",
    sourceUrl: "https://codeforces.com/problemset/problem/126/B",
    level: 3,
    rating: 1700,
    topicSlugs: ["string-hashing-kmp"],
    algorithms: ["KMP Prefix Function"],
    prereqs: ["string-hashing-kmp"],
    skillGoal: "Khai thác sâu tính chất chuỗi border π[n-1], π[π[n-1]-1] của KMP.",
    statement: "Cho xâu $S$ độ dài $\\le 10^6$. Tìm xâu con dài nhất vừa là tiền tố, vừa là hậu tố, vừa xuất hiện ít nhất một lần ở vị trí trung gian (không ở đầu và cuối). Nếu không có, in `Just a legend`.",
    inputSpec: "Một dòng chứa xâu $S$.",
    outputSpec: "Xâu dài nhất thỏa mãn hoặc `Just a legend`.",
    constraints: ["1 <= |S| <= 10^6"],
    sampleIn: "fixprefixsuffix\n",
    sampleOut: "fix\n",
    hints: [
      "Mọi ứng viên tiền tố=hậu tố đều có độ dài nằm trong dãy len = pi[n-1], pi[len-1], ...",
      "Nếu len = pi[n-1] xuất hiện tại ít nhất 1 vị trí i ∈ [1..n-2] trong mảng pi -> đáp án chính là len!",
      "Ngược lại, thử ứng viên kế tiếp pi[len - 1] (chắc chắn xuất hiện ở giữa vì nó nằm bên trong border dài len ở cuối!).",
    ],
    editorial: "Chỉ cần kiểm tra tối đa 2 giá trị: `pi[n-1]` (nếu thấy ở `pi[0..n-2]`) hoặc `pi[pi[n-1]-1]`. Thời gian $O(N)$!",
    code: `#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    string s; if (!(cin >> s)) return 0;
    int n = (int)s.size();
    vector<int> pi(n, 0);
    for (int i = 1; i < n; ++i) {
        int j = pi[i - 1];
        while (j > 0 && s[i] != s[j]) j = pi[j - 1];
        if (s[i] == s[j]) ++j;
        pi[i] = j;
    }
    int len = pi[n - 1];
    if (len == 0) { cout << "Just a legend\\n"; return 0; }
    for (int i = 0; i < n - 1; ++i) {
        if (pi[i] == len) { cout << s.substr(0, len) << '\\n'; return 0; }
    }
    int len2 = pi[len - 1];
    if (len2 > 0) cout << s.substr(0, len2) << '\\n';
    else cout << "Just a legend\\n";
    return 0;
}`,
  }),
  buildOJ({
    slug: "cses-download-speed",
    title: "Download Speed (CSES 1694)",
    sourceName: "CSES",
    sourceUrl: "https://cses.fi/problemset/task/1694",
    level: 3,
    rating: null,
    topicSlugs: ["max-flow-dinic"],
    algorithms: ["Max Flow", "Dinic Algorithm"],
    prereqs: ["max-flow-dinic"],
    skillGoal: "Cài đặt thuật toán Dinic chuẩn tính Luồng cực đại trên mạng có hướng.",
    statement: "Cho mạng $n$ máy tính và $m$ đường truyền một chiều có băng thông $c_i$. Tìm tốc độ truyền tối đa từ máy 1 tới máy $n$.",
    inputSpec: "Dòng 1: $n, m$. $m$ dòng: $a, b, c$.",
    outputSpec: "Luồng cực đại từ 1 tới $n$.",
    constraints: ["1 <= n <= 500", "1 <= m <= 1000", "1 <= c <= 10^9"],
    sampleIn: "4 5\n1 2 3\n2 4 2\n1 3 4\n3 4 5\n4 1 3\n",
    sampleOut: "6\n",
    hints: ["Cài Dinic với Level Graph BFS + DFS current-arc ptr[].", "Nhớ dùng long long cho cap và flow.", "Kiểm tra tham chiếu int& cid = ptr[u]."],
    editorial: "Thuật toán Dinic $O(V^2 E)$ (xem code chuẩn Mục D bài học Max Flow & Dinic).",
    code: `#include <algorithm>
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
  }),
  buildOJ({
    slug: "cses-police-chase",
    title: "Police Chase (CSES 1695)",
    sourceName: "CSES",
    sourceUrl: "https://cses.fi/problemset/task/1695",
    level: 4,
    rating: null,
    topicSlugs: ["max-flow-dinic"],
    algorithms: ["Min Cut Reconstruction", "Dinic"],
    prereqs: ["max-flow-dinic"],
    skillGoal: "Truy vết chính xác tập cạnh thuộc Lát cắt nhỏ nhất (Min Cut) sau khi chạy Dinic.",
    statement: "Cho đồ thị vô hướng $n$ giao lộ, $m$ con phố. Tìm số con phố ít nhất cần phong tỏa để cắt đứt mọi đường đi từ 1 tới $n$, và liệt kê các con phố đó.",
    inputSpec: "Dòng 1: $n, m$. $m$ dòng: $a, b$.",
    outputSpec: "Dòng 1: $k$. $k$ dòng sau: cặp $a, b$ bị phong tỏa.",
    constraints: ["2 <= n <= 500", "1 <= m <= 1000"],
    sampleIn: "4 5\n1 2\n1 3\n2 3\n3 4\n1 4\n",
    sampleOut: "2\n3 4\n1 4\n",
    hints: [
      "Mỗi đường hai chiều thêm 2 cạnh có hướng u->v (cap 1) và v->u (cap 1).",
      "Chạy Dinic tìm Max Flow từ 1 tới n.",
      "Đánh dấu các đỉnh tới được từ 1 trên đồ thị thặng dư (lvl[u] != -1). Mọi cạnh gốc nối từ đỉnh tới được sang đỉnh không tới được tạo thành Min Cut!",
    ],
    editorial: "Định lý Max-Flow Min-Cut: tập cạnh đi từ tập $A$ (`lvl[u] != -1`) sang tập $B$ (`lvl[v] == -1`) là lát cắt nhỏ nhất.",
    code: `#include <algorithm>
#include <iostream>
#include <queue>
#include <utility>
#include <vector>
using namespace std;

struct Dinic {
    struct E { int to, rev, cap; };
    int n; vector<vector<E>> g; vector<int> lvl, ptr;
    Dinic(int n) : n(n), g(n + 1), lvl(n + 1), ptr(n + 1) {}
    void addUndir(int u, int v) {
        g[u].push_back({v, (int)g[v].size(), 1});
        g[v].push_back({u, (int)g[u].size() - 1, 1});
    }
    bool bfs(int s, int t) {
        fill(lvl.begin(), lvl.end(), -1); queue<int> q; lvl[s] = 0; q.push(s);
        while (!q.empty()) {
            int u = q.front(); q.pop();
            for (auto& e : g[u]) if (e.cap > 0 && lvl[e.to] == -1) { lvl[e.to] = lvl[u] + 1; q.push(e.to); }
        }
        return lvl[t] != -1;
    }
    int dfs(int u, int t, int p) {
        if (!p || u == t) return p;
        for (int& cid = ptr[u]; cid < (int)g[u].size(); ++cid) {
            auto& e = g[u][cid];
            if (!e.cap || lvl[e.to] != lvl[u] + 1) continue;
            int tr = dfs(e.to, t, min(p, e.cap));
            if (tr) { e.cap -= tr; g[e.to][e.rev].cap += tr; return tr; }
        }
        return 0;
    }
    int flow(int s, int t) {
        int res = 0;
        while (bfs(s, t)) { fill(ptr.begin(), ptr.end(), 0); while (int p = dfs(s, t, 1e9)) res += p; }
        return res;
    }
};

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, m; if (!(cin >> n >> m)) return 0;
    Dinic d(n); vector<pair<int, int>> edges(m);
    for (int i = 0; i < m; ++i) { int u, v; cin >> u >> v; edges[i] = {u, v}; d.addUndir(u, v); }
    cout << d.flow(1, n) << '\\n';
    for (auto [u, v] : edges) {
        if ((d.lvl[u] != -1) != (d.lvl[v] != -1)) cout << u << ' ' << v << '\\n';
    }
    return 0;
}`,
  }),
  buildOJ({
    slug: "cses-school-dance",
    title: "School Dance (CSES 1696)",
    sourceName: "CSES",
    sourceUrl: "https://cses.fi/problemset/task/1696",
    level: 3,
    rating: null,
    topicSlugs: ["max-flow-dinic", "bipartite-matching"],
    algorithms: ["Bipartite Matching", "Dinic Unit Network"],
    prereqs: ["max-flow-dinic"],
    skillGoal: "Mô hình hóa Cặp ghép cực đại hai phía thành bài toán Max Flow mạng đơn vị O(E√V).",
    statement: "Có $n$ nam, $m$ nữ và $k$ cặp sẵn sàng nhảy cùng nhau. Tìm số cặp nhảy tối đa sao cho mỗi người chỉ thuộc tối đa 1 cặp, và liệt kê các cặp.",
    inputSpec: "Dòng 1: $n, m, k$. $k$ dòng: nam $a$, nữ $b$.",
    outputSpec: "Số cặp tối đa và danh sách các cặp.",
    constraints: ["1 <= n, m <= 500", "1 <= k <= 1000"],
    sampleIn: "3 2 4\n1 1\n1 2\n2 1\n3 1\n",
    sampleOut: "2\n1 2\n2 1\n",
    hints: ["Tạo nguồn S=0 nối tới nam 1..n (cap=1), nữ n+1..n+m nối tới đích T (cap=1).", "Mỗi cặp (a, b) thêm cạnh a -> n+b (cap=1).", "Các cạnh a -> n+b có cap còn lại bằng 0 sau Dinic là các cặp được chọn."],
    editorial: "Dinic trên mạng đơn vị đạt $O(E \\sqrt{V})$.",
    code: DEFAULT_CPP("Xem cài đặt Dinic Bipartite đầy đủ ở Mục D bài học Max Flow & Dinic."),
  }),
];
