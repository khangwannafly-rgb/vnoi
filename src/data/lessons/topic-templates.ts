export interface TopicTemplateSpec {
  label: string;
  description: string;
  cpp17Code: string;
  timeComplexity: string;
  spaceComplexity: string;
  keyVariables: Array<{ name: string; role: string }>;
  pitfall: { bug: string; whyWrong: string; fix: string };
}

export const TOPIC_TEMPLATES: Record<string, TopicTemplateSpec> = {
  "cpp-basics-io": {
    label: "Fast I/O, kiểu long long & chống tràn số C++17",
    description: "Khung đọc/ghi tốc độ cao, ép kiểu an toàn sang 64-bit và định dạng số thực chuẩn HSG.",
    cpp17Code: `#include <iomanip>
#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    long long a, b;
    if (!(cin >> a >> b)) return 0;

    long long sum = a + b;
    long long prod = a * b;
    double avg = static_cast<double>(sum) / 2.0;

    cout << sum << ' ' << prod << ' ' << fixed << setprecision(2) << avg << '\\n';
    return 0;
}`,
    timeComplexity: "$O(1)$",
    spaceComplexity: "$O(1)$",
    keyVariables: [
      { name: "a, b", role: "Dùng `long long` (64-bit, tới $\\approx 9 \\times 10^{18}$) để tránh tràn số khi nhân $10^9 \\times 10^9$." },
      { name: "ios::sync_with_stdio(false)", role: "Tắt đồng bộ `cin/cout` với `scanf/printf`, tăng tốc I/O gấp 5–10 lần." },
    ],
    pitfall: {
      bug: "Dùng `endl` trong vòng lặp lớn và tính `int * int` rồi mới gán vào `long long`",
      whyWrong: "`endl` xả bộ đệm mỗi lần gây TLE; `int * int` tràn 32-bit trước khi ép kiểu sang `long long`.",
      fix: "Luôn xuất `'\\n'` và khai báo hoặc ép kiểu `1LL * a * b` ngay khi tính toán.",
    },
  },

  "cpp-control-flow": {
    label: "Rẽ nhánh (if/else, switch) & Vòng lặp phân tích chữ số",
    description: "Minh họa kết hợp `for`, `while`, `if/else` tách chữ số và phân loại giá trị an toàn với số âm.",
    cpp17Code: `#include <cmath>
#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int q;
    if (!(cin >> q)) return 0;
    while (q--) {
        long long x;
        cin >> x;
        long long t = llabs(x);
        int digitSum = 0;
        do {
            digitSum += static_cast<int>(t % 10);
            t /= 10;
        } while (t > 0);

        if (x % 2 == 0) cout << "EVEN " << digitSum << '\\n';
        else cout << "ODD " << digitSum << '\\n';
    }
    return 0;
}`,
    timeComplexity: "$O(Q \\cdot \\log_{10} |X|)$",
    spaceComplexity: "$O(1)$",
    keyVariables: [
      { name: "t = llabs(x)", role: "Lấy trị tuyệt đối trước khi chia dư 10 để tránh chữ số âm." },
      { name: "do ... while", role: "Đảm bảo trường hợp biên $x = 0$ vẫn thực hiện đúng 1 vòng lặp." },
    ],
    pitfall: {
      bug: "Kiểm tra số lẻ bằng `x % 2 == 1` khi `x` có thể âm",
      whyWrong: "Trong C++, `(-3) % 2 == -1` nên nhánh lẻ bị bỏ sót.",
      fix: "Dùng `x % 2 != 0` hoặc kiểm tra chẵn `x % 2 == 0`.",
    },
  },

  "cpp-arrays-strings": {
    label: "Mảng 1D/2D (vector) & Xử lý xâu std::string",
    description: "Đếm tần suất ký tự chuẩn O(|S|) và duyệt ma trận 2 chiều theo hàng/cột tối ưu bộ nhớ đệm.",
    cpp17Code: `#include <array>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    string s;
    if (!(cin >> s)) return 0;
    array<int, 26> freq{};
    for (char c : s) {
        if (c >= 'a' && c <= 'z') freq[c - 'a']++;
    }

    int rows, cols;
    if (cin >> rows >> cols) {
        vector<vector<long long>> grid(rows, vector<long long>(cols));
        long long total = 0;
        for (int i = 0; i < rows; ++i)
            for (int j = 0; j < cols; ++j) {
                cin >> grid[i][j];
                total += grid[i][j];
            }
        cout << total << '\\n';
    }
    cout << freq[0] << '\\n';
    return 0;
}`,
    timeComplexity: "$O(|S| + R \\cdot C)$",
    spaceComplexity: "$O(R \\cdot C)$",
    keyVariables: [
      { name: "freq", role: "Mảng 26 phần tử đếm số lần xuất hiện từng ký tự thường `'a'..'z'`." },
      { name: "grid", role: "Ma trận 2 chiều cấp phát trên Heap an toàn bằng `vector<vector<long long>>`." },
    ],
    pitfall: {
      bug: "Khai báo mảng C kích thước lớn bên trong hàm `main()` (Stack Overflow) hoặc viết `s = s + c` trong vòng lặp",
      whyWrong: "Stack mặc định chỉ vài MB; `s = s + c` sao chép toàn bộ xâu mỗi bước tạo $O(|S|^2)$.",
      fix: "Dùng `std::vector` trên Heap và nối ký tự bằng `s.push_back(c)` hoặc `s += c`.",
    },
  },

  "cpp-functions-struct": {
    label: "Hàm truyền tham chiếu (&) & Struct tùy biến",
    description: "Tổ chức dữ liệu bản ghi với `struct`, truyền tham chiếu hằng `const T&` tránh sao chép tốn thời gian.",
    cpp17Code: `#include <algorithm>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

struct Contestant {
    string name;
    int score;
    int penalty;

    bool operator<(const Contestant& other) const {
        if (score != other.score) return score > other.score;
        if (penalty != other.penalty) return penalty < other.penalty;
        return name < other.name;
    }
};

void normalizeScores(vector<Contestant>& list, int bonus) {
    for (auto& c : list) c.score += bonus;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    if (!(cin >> n)) return 0;
    vector<Contestant> a(n);
    for (int i = 0; i < n; ++i) cin >> a[i].name >> a[i].score >> a[i].penalty;

    normalizeScores(a, 0);
    sort(a.begin(), a.end());
    for (const auto& c : a) cout << c.name << ' ' << c.score << '\\n';
    return 0;
}`,
    timeComplexity: "$O(N \\log N)$",
    spaceComplexity: "$O(N)$",
    keyVariables: [
      { name: "operator<", role: "Định nghĩa thứ tự yếu nghiêm ngặt (Strict Weak Ordering) cho `std::sort`." },
      { name: "const Contestant&", role: "Truyền tham chiếu hằng tránh sao chép `std::string` tốn $O(|S|)$ mỗi phép so sánh." },
    ],
    pitfall: {
      bug: "Truyền `vector` theo giá trị vào hàm đệ quy hoặc dùng `<=` trong `operator<`",
      whyWrong: "Sao chép `vector` mỗi lời gọi làm độ phức tạp nổ lên $O(N^2)$; `<=` gây UB/Crash trong `std::sort`.",
      fix: "Luôn truyền `const vector<T>&` hoặc `vector<T>&` và dùng so sánh nghiêm ngặt `<` / `>`.",
    },
  },

  "cpp-debug-edge-cases": {
    label: "Kiểm thử biên (Edge Cases) & Bảo vệ tràn số",
    description: "Mẫu xử lý các biên nguy hiểm ($N = 1$, mảng toàn số âm, tràn 64-bit) với `limits` và `assert`.",
    cpp17Code: `#include <algorithm>
#include <cassert>
#include <iostream>
#include <limits>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    if (!(cin >> n) || n <= 0) return 0;
    vector<long long> a(n);
    for (int i = 0; i < n; ++i) cin >> a[i];

    long long best = numeric_limits<long long>::lowest();
    long long cur = 0;
    for (long long x : a) {
        cur = max(x, cur + x);
        best = max(best, cur);
    }
    assert(best >= *max_element(a.begin(), a.end()));
    cout << best << '\\n';
    return 0;
}`,
    timeComplexity: "$O(N)$",
    spaceComplexity: "$O(N)$",
    keyVariables: [
      { name: "numeric_limits<long long>::lowest()", role: "Khởi tạo cực tiểu an toàn tuyệt đối kể cả khi toàn bộ mảng âm." },
      { name: "assert(...)", role: "Bắt ngay vi phạm bất biến trong lúc kiểm thử cục bộ." },
    ],
    pitfall: {
      bug: "Khởi tạo `best = 0` hoặc `INF = 1e9` cho bài toán dùng `long long`",
      whyWrong: "Sai ngay trên test toàn số âm hoặc khi đáp án thực tế vượt $10^9$.",
      fix: "Khởi tạo theo `a[0]` hoặc `const long long INF = (1LL << 60)`.",
    },
  },

  "brute-force-enumeration": {
    label: "Quay lui (Backtracking) & Sinh hoán vị (next_permutation)",
    description: "Sinh toàn bộ tập con bằng quay lui có cắt nhánh và duyệt hoán vị bằng STL chuẩn C++17.",
    cpp17Code: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int n;
long long target, ans = 0;
vector<long long> a;

void dfs(int idx, long long sum) {
    if (idx == n) {
        if (sum == target) ++ans;
        return;
    }
    dfs(idx + 1, sum);
    dfs(idx + 1, sum + a[idx]);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    if (!(cin >> n >> target)) return 0;
    a.resize(n);
    for (int i = 0; i < n; ++i) cin >> a[i];
    dfs(0, 0);
    cout << ans << '\\n';
    return 0;
}`,
    timeComplexity: "$O(2^N)$",
    spaceComplexity: "$O(N)$ ngăn xếp đệ quy",
    keyVariables: [
      { name: "idx", role: "Chỉ số phần tử đang xét quyết định chọn hoặc không chọn." },
      { name: "sum", role: "Tổng hiện tại của tập con đang xây dựng." },
    ],
    pitfall: {
      bug: "Quên sắp xếp mảng trước khi dùng `next_permutation` hoặc quên khôi phục trạng thái (backtrack)",
      whyWrong: "`next_permutation` chỉ sinh các hoán vị lớn hơn thứ tự từ điển hiện tại nên sẽ sót cấu hình.",
      fix: "Luôn gọi `sort(p.begin(), p.end())` trước `do { ... } while (next_permutation(...))`.",
    },
  },

  "sorting-compression": {
    label: "Rời rạc hóa tọa độ (Coordinate Compression) & Custom Sort",
    description: "Nén miền giá trị $[-10^9, 10^9]$ về chỉ số nguyên nhỏ $[1..M]$ bằng `sort`, `unique`, `lower_bound`.",
    cpp17Code: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    if (!(cin >> n)) return 0;
    vector<long long> a(n);
    for (int i = 0; i < n; ++i) cin >> a[i];

    vector<long long> vals = a;
    sort(vals.begin(), vals.end());
    vals.erase(unique(vals.begin(), vals.end()), vals.end());

    for (int i = 0; i < n; ++i) {
        int compressed = static_cast<int>(lower_bound(vals.begin(), vals.end(), a[i]) - vals.begin()) + 1;
        cout << compressed << (i + 1 == n ? '\\n' : ' ');
    }
    return 0;
}`,
    timeComplexity: "$O(N \\log N)$",
    spaceComplexity: "$O(N)$",
    keyVariables: [
      { name: "vals", role: "Mảng chứa các giá trị phân biệt đã sắp xếp tăng dần." },
      { name: "compressed", role: "Chỉ số 1-based sau nén, dùng trực tiếp cho BIT / Segment Tree." },
    ],
    pitfall: {
      bug: "Quên gọi `vals.erase(unique(...), vals.end())` sau `sort`",
      whyWrong: "Các phần tử trùng nhau làm lệch chỉ số thứ hạng và phình kích thước cây.",
      fix: "Luôn đi cặp 3 bước: `sort` → `unique` + `erase` → `lower_bound`.",
    },
  },

  "number-theory-sieve": {
    label: "Sàng Eratosthenes + SPF (Smallest Prime Factor) & GCD/LCM",
    description: "Tiền xử lý ước nguyên tố nhỏ nhất `spf[x]` giúp phân tích thừa số mọi số $\\le 10^6$ trong $O(\\log X)$.",
    cpp17Code: `#include <iostream>
#include <numeric>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int limit = 100000;
    vector<int> spf(limit + 1);
    iota(spf.begin(), spf.end(), 0);
    for (int i = 2; 1LL * i * i <= limit; ++i) {
        if (spf[i] == i) {
            for (int j = i * i; j <= limit; j += i) {
                if (spf[j] == j) spf[j] = i;
            }
        }
    }

    int x;
    if (!(cin >> x) || x < 2 || x > limit) return 0;
    while (x > 1) {
        cout << spf[x] << ' ';
        x /= spf[x];
    }
    cout << '\\n';
    return 0;
}`,
    timeComplexity: "$O(N \\log \\log N)$ sàng, $O(\\log X)$ phân tích mỗi truy vấn",
    spaceComplexity: "$O(N)$",
    keyVariables: [
      { name: "spf[x]", role: "Ước nguyên tố nhỏ nhất của `x`." },
      { name: "1LL * i * i <= limit", role: "Tránh tràn `int` khi kiểm tra điều kiện lặp." },
    ],
    pitfall: {
      bug: "Tính `LCM(a, b) = (a * b) / gcd(a, b)`",
      whyWrong: "`a * b` có thể tràn `long long` ngay cả khi kết quả LCM nhỏ hơn $10^{18}$.",
      fix: "Luôn chia trước rồi mới nhân: `(a / std::gcd(a, b)) * b`.",
    },
  },

  "stl-containers": {
    label: "STL Containers trọng yếu: Min-Heap, Set, Map & Deque",
    description: "Minh họa thao tác chuẩn $O(\\log N)$ với `priority_queue` (Min-Heap), `set::lower_bound` và `map`.",
    cpp17Code: `#include <functional>
#include <iostream>
#include <map>
#include <queue>
#include <set>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    if (!(cin >> n)) return 0;
    priority_queue<long long, vector<long long>, greater<long long>> minHeap;
    map<long long, int> freq;
    set<long long> uniq;

    for (int i = 0; i < n; ++i) {
        long long x;
        cin >> x;
        minHeap.push(x);
        freq[x]++;
        uniq.insert(x);
    }

    if (!minHeap.empty()) {
        long long smallest = minHeap.top();
        cout << smallest << ' ' << freq[smallest] << ' ' << uniq.size() << '\\n';
    }
    return 0;
}`,
    timeComplexity: "$O(N \\log N)$",
    spaceComplexity: "$O(N)$",
    keyVariables: [
      { name: "minHeap", role: "Hàng đợi ưu tiên lấy phần tử nhỏ nhất trong $O(\\log N)$." },
      { name: "uniq", role: "Tập cây đỏ-đen hỗ trợ tìm kiếm nhị phân `uniq.lower_bound(x)`." },
    ],
    pitfall: {
      bug: "Gọi `std::lower_bound(s.begin(), s.end(), x)` trên `std::set` hoặc `std::map`",
      whyWrong: "Iterator của `set/map` không hỗ trợ truy cập ngẫu nhiên nên `std::lower_bound` chạy chậm thành $O(N)$!",
      fix: "Luôn gọi phương thức thành viên `s.lower_bound(x)` để đạt $O(\\log N)$.",
    },
  },

  "prefix-sum-hashmap": {
    label: "Prefix Sum + Hash Map đếm đoạn con tổng bằng K",
    description: "Chuyển điều kiện $P[r] - P[l-1] = K$ thành đếm số vị trí $l-1 < r$ có $P[l-1] = P[r] - K$.",
    cpp17Code: `#include <iostream>
#include <map>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    long long target;
    if (!(cin >> n >> target)) return 0;

    map<long long, long long> cnt;
    cnt[0] = 1;
    long long pref = 0, ans = 0;
    for (int i = 0; i < n; ++i) {
        long long x;
        cin >> x;
        pref += x;
        auto it = cnt.find(pref - target);
        if (it != cnt.end()) ans += it->second;
        cnt[pref]++;
    }
    cout << ans << '\\n';
    return 0;
}`,
    timeComplexity: "$O(N \\log N)$ (hoặc $O(N)$ trung bình với custom hash)",
    spaceComplexity: "$O(N)$",
    keyVariables: [
      { name: "cnt[0] = 1", role: "Đại diện cho tiền tố rỗng $P[0] = 0$ để đếm cả các đoạn bắt đầu từ chỉ số 1." },
      { name: "pref", role: "Tổng tiền tố hiện tại $P[i]$." },
    ],
    pitfall: {
      bug: "Quên khởi tạo `cnt[0] = 1` hoặc dùng `unordered_map` không có custom hash trên Codeforces",
      whyWrong: "Bỏ sót các đoạn con bắt đầu từ đầu mảng; `unordered_map` mặc định dễ bị anti-hash test gây TLE $O(N^2)$.",
      fix: "Luôn đặt `cnt[0] = 1` trước vòng lặp và dùng `std::map` hoặc `unordered_map` kèm `splitmix64`.",
    },
  },

  "sweep-line": {
    label: "Sweep Line (Đường quét) tìm số đoạn chồng lấn tối đa",
    description: "Biến mỗi đoạn $[L, R]$ thành 2 sự kiện $(L, +1)$ và $(R, -1)$, sắp xếp tọa độ rồi quét tuyến tính.",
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
    vector<pair<long long, int>> events;
    events.reserve(2 * n);
    for (int i = 0; i < n; ++i) {
        long long l, r;
        cin >> l >> r;
        events.push_back({l, +1});
        events.push_back({r, -1});
    }

    // Nếu đoạn đóng [l, r]: cùng tọa độ xử lý +1 trước -1 (dùng tie-break phù hợp)
    sort(events.begin(), events.end(), [](const auto& a, const auto& b) {
        if (a.first != b.first) return a.first < b.first;
        return a.second > b.second;
    });

    int cur = 0, best = 0;
    for (const auto& [x, delta] : events) {
        (void)x;
        cur += delta;
        best = max(best, cur);
    }
    cout << best << '\\n';
    return 0;
}`,
    timeComplexity: "$O(N \\log N)$",
    spaceComplexity: "$O(N)$",
    keyVariables: [
      { name: "events", role: "Danh sách sự kiện `(tọa độ, +1/-1)` của đường quét." },
      { name: "cur, best", role: "Số đoạn đang hoạt động tại vị trí đường quét và cực đại đạt được." },
    ],
    pitfall: {
      bug: "Sắp xếp sai thứ tự tie-break khi đầu vào và đầu ra trùng cùng tọa độ $x$",
      whyWrong: "Đoạn đóng $[L, R]$ giao nhau tại biên cần `+1` trước `-1`; đoạn nửa mở $[L, R)$ cần `-1` trước `+1`.",
      fix: "Đọc kỹ đề bài xem biên $R$ có tính giao nhau không rồi viết comparator tường minh.",
    },
  },

  "offline-queries": {
    label: "Offline Queries: Sắp xếp truy vấn kết hợp Fenwick Tree",
    description: "Đếm số phần tử $> K$ trên đoạn $[L, R]$ bằng cách sắp xếp giảm dần cả phần tử lẫn truy vấn theo ngưỡng $K$.",
    cpp17Code: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

struct Query {
    int l, r, id;
    long long k;
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, q;
    if (!(cin >> n >> q)) return 0;
    vector<pair<long long, int>> arr(n);
    for (int i = 0; i < n; ++i) {
        cin >> arr[i].first;
        arr[i].second = i + 1;
    }
    vector<Query> qs(q);
    for (int i = 0; i < q; ++i) {
        cin >> qs[i].l >> qs[i].r >> qs[i].k;
        qs[i].id = i;
    }

    sort(arr.rbegin(), arr.rend());
    sort(qs.begin(), qs.end(), [](const Query& a, const Query& b) { return a.k > b.k; });

    vector<int> bit(n + 1, 0);
    auto add = [&](int i, int d) { for (; i <= n; i += i & -i) bit[i] += d; };
    auto sum = [&](int i) { int s = 0; for (; i > 0; i -= i & -i) s += bit[i]; return s; };

    vector<int> ans(q);
    int ptr = 0;
    for (const auto& qr : qs) {
        while (ptr < n && arr[ptr].first > qr.k) {
            add(arr[ptr].second, 1);
            ++ptr;
        }
        ans[qr.id] = sum(qr.r) - sum(qr.l - 1);
    }
    for (int x : ans) cout << x << '\\n';
    return 0;
}`,
    timeComplexity: "$O((N + Q) \\log N)$",
    spaceComplexity: "$O(N + Q)$",
    keyVariables: [
      { name: "qr.id", role: "Lưu chỉ số gốc của truy vấn để khôi phục đúng thứ tự xuất." },
      { name: "ptr", role: "Con trỏ chỉ tăng dần một chiều chèn từng phần tử thỏa điều kiện vào BIT." },
    ],
    pitfall: {
      bug: "Quên lưu `id` gốc hoặc áp dụng Offline Queries cho bài toán buộc Online (XOR đáp án trước)",
      whyWrong: "In đáp án sai thứ tự truy vấn; bài Online không cho biết trước toàn bộ truy vấn.",
      fix: "Kiểm tra đề bài có yêu cầu trả lời Online không và luôn gán kết quả vào `ans[qr.id]`.",
    },
  },

  "combinatorics-probability": {
    label: "Tổ hợp Modulo nCr với tiền xử lý Giai thừa & Nghịch đảo",
    description: "Tính $C(n, k) \\bmod (10^9+7)$ trong $O(1)$ mỗi truy vấn sau $O(N)$ tiền xử lý bằng định lý Fermat nhỏ.",
    cpp17Code: `#include <iostream>
#include <vector>
using namespace std;

static constexpr long long MOD = 1000000007LL;

long long modPow(long long a, long long e) {
    long long r = 1;
    a %= MOD;
    while (e > 0) {
        if (e & 1) r = (r * a) % MOD;
        a = (a * a) % MOD;
        e >>= 1;
    }
    return r;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    const int MAXN = 200000;
    vector<long long> fact(MAXN + 1, 1), invFact(MAXN + 1, 1);
    for (int i = 1; i <= MAXN; ++i) fact[i] = fact[i - 1] * i % MOD;
    invFact[MAXN] = modPow(fact[MAXN], MOD - 2);
    for (int i = MAXN; i >= 1; --i) invFact[i - 1] = invFact[i] * i % MOD;

    auto nCr = [&](int n, int r) -> long long {
        if (r < 0 || r > n) return 0;
        return fact[n] * invFact[r] % MOD * invFact[n - r] % MOD;
    };

    int n, r;
    if (cin >> n >> r) cout << nCr(n, r) << '\\n';
    return 0;
}`,
    timeComplexity: "$O(N)$ tiền xử lý, $O(1)$ mỗi truy vấn $C(n, r)$",
    spaceComplexity: "$O(N)$",
    keyVariables: [
      { name: "fact[i]", role: "Lưu $i! \\bmod P$." },
      { name: "invFact[i]", role: "Lưu $(i!)^{-1} \\bmod P$, tính ngược từ `invFact[MAXN]` chỉ cần 1 lần `modPow`." },
    ],
    pitfall: {
      bug: "Dùng Fermat nhỏ `modPow(a, MOD - 2)` khi `MOD` không phải số nguyên tố hoặc quên kiểm tra `r < 0 || r > n`",
      whyWrong: "Fermat nhỏ chỉ đúng khi `MOD` nguyên tố; truy cập `invFact[n - r]` với `r > n` gây UB.",
      fix: "Luôn chặn `if (r < 0 || r > n) return 0;` và kiểm tra tính nguyên tố của `MOD`.",
    },
  },

  "monotonic-stack-queue": {
    label: "Monotonic Stack (Phần tử nhỏ hơn gần nhất) & Monotonic Deque",
    description: "Tìm chỉ số phần tử nhỏ hơn gần nhất bên trái và giá trị nhỏ nhất của mọi cửa sổ độ dài $K$ trong $O(N)$.",
    cpp17Code: `#include <deque>
#include <iostream>
#include <stack>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, k;
    if (!(cin >> n >> k)) return 0;
    vector<long long> a(n);
    for (int i = 0; i < n; ++i) cin >> a[i];

    // 1. Nearest Smaller to Left (Monotonic Stack)
    vector<int> leftSmaller(n, -1);
    stack<int> st;
    for (int i = 0; i < n; ++i) {
        while (!st.empty() && a[st.top()] >= a[i]) st.pop();
        if (!st.empty()) leftSmaller[i] = st.top();
        st.push(i);
    }

    // 2. Sliding Window Minimum (Monotonic Deque)
    deque<int> dq;
    for (int i = 0; i < n; ++i) {
        while (!dq.empty() && dq.front() <= i - k) dq.pop_front();
        while (!dq.empty() && a[dq.back()] >= a[i]) dq.pop_back();
        dq.push_back(i);
        if (i >= k - 1) cout << a[dq.front()] << (i + 1 == n ? '\\n' : ' ');
    }
    return 0;
}`,
    timeComplexity: "$O(N)$ (mỗi phần tử vào và ra stack/deque tối đa 1 lần)",
    spaceComplexity: "$O(N)$",
    keyVariables: [
      { name: "st", role: "Lưu chỉ số sao cho giá trị `a[idx]` tăng nghiêm ngặt từ đáy lên đỉnh." },
      { name: "dq", role: "Lưu chỉ số trong cửa sổ `[i - k + 1, i]` với giá trị tăng dần từ `front` tới `back`." },
    ],
    pitfall: {
      bug: "Đẩy giá trị thay vì chỉ số vào `deque` khiến không biết phần tử ở đầu đã trượt ra ngoài cửa sổ chưa",
      whyWrong: "Không thể kiểm tra `dq.front() <= i - k` nếu chỉ lưu giá trị.",
      fix: "Luôn lưu **chỉ số** trong `stack` và `deque`.",
    },
  },

  "sparse-table": {
    label: "Sparse Table (Bảng thưa) — RMQ $O(1)$",
    description: "Tiền xử lý bảng `st[k][i]` lưu min đoạn dài $2^k$ bắt đầu từ $i$, trả lời mọi truy vấn Min/GCD tĩnh trong $O(1)$.",
    cpp17Code: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, q;
    if (!(cin >> n >> q)) return 0;
    int LOG = 1;
    while ((1 << LOG) <= n) ++LOG;

    vector<vector<long long>> st(LOG, vector<long long>(n));
    for (int i = 0; i < n; ++i) cin >> st[0][i];

    for (int k = 1; k < LOG; ++k) {
        for (int i = 0; i + (1 << k) <= n; ++i) {
            st[k][i] = min(st[k - 1][i], st[k - 1][i + (1 << (k - 1))]);
        }
    }

    vector<int> lg(n + 1, 0);
    for (int i = 2; i <= n; ++i) lg[i] = lg[i / 2] + 1;

    while (q--) {
        int l, r; // 0-based
        cin >> l >> r;
        int k = lg[r - l + 1];
        cout << min(st[k][l], st[k][r - (1 << k) + 1]) << '\\n';
    }
    return 0;
}`,
    timeComplexity: "$O(N \\log N)$ dựng bảng, $O(1)$ mỗi truy vấn",
    spaceComplexity: "$O(N \\log N)$",
    keyVariables: [
      { name: "st[k][i]", role: "Min trên đoạn $[i, i + 2^k - 1]$." },
      { name: "lg[len]", role: "Lưu sẵn $\\lfloor \\log_2(\\text{len}) \\rfloor$ tránh gọi hàm số thực `std::log2`." },
    ],
    pitfall: {
      bug: "Dùng Sparse Table $O(1)$ chồng lấn cho phép toán tổng (Sum) thay vì phép toán lũy đẳng (Min, Max, GCD)",
      whyWrong: "Hai đoạn dài $2^k$ bị chồng phần giữa nên phép cộng sẽ tính trùng phần giao!",
      fix: "Chỉ dùng truy vấn $O(1)$ cho phép toán lũy đẳng (`min`, `max`, `gcd`, `&`, `|`).",
    },
  },

  "segment-tree-basic": {
    label: "Segment Tree cơ bản: Point Update & Range Sum/Min",
    description: "Cây phân đoạn mảng kích thước $4N$ hỗ trợ cập nhật điểm và truy vấn đoạn trong $O(\\log N)$.",
    cpp17Code: `#include <iostream>
#include <vector>
using namespace std;

struct SegTree {
    int n;
    vector<long long> tree;

    explicit SegTree(int n) : n(n), tree(4 * n + 4, 0) {}

    void build(const vector<long long>& a, int id, int l, int r) {
        if (l == r) { tree[id] = a[l]; return; }
        int mid = (l + r) >> 1;
        build(a, id << 1, l, mid);
        build(a, id << 1 | 1, mid + 1, r);
        tree[id] = tree[id << 1] + tree[id << 1 | 1];
    }

    void update(int id, int l, int r, int pos, long long val) {
        if (l == r) { tree[id] = val; return; }
        int mid = (l + r) >> 1;
        if (pos <= mid) update(id << 1, l, mid, pos, val);
        else update(id << 1 | 1, mid + 1, r, pos, val);
        tree[id] = tree[id << 1] + tree[id << 1 | 1];
    }

    long long query(int id, int l, int r, int ql, int qr) const {
        if (qr < l || r < ql) return 0;
        if (ql <= l && r <= qr) return tree[id];
        int mid = (l + r) >> 1;
        return query(id << 1, l, mid, ql, qr) + query(id << 1 | 1, mid + 1, r, ql, qr);
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    vector<long long> a(n + 1);
    for (int i = 1; i <= n; ++i) cin >> a[i];
    SegTree st(n);
    st.build(a, 1, 1, n);
    cout << st.query(1, 1, n, 1, n) << '\\n';
    return 0;
}`,
    timeComplexity: "$O(N)$ dựng cây, $O(\\log N)$ cập nhật & truy vấn",
    spaceComplexity: "$O(4N)$",
    keyVariables: [
      { name: "tree[id]", role: "Lưu giá trị gộp của đoạn `[l, r]` tại nút `id`." },
      { name: "id << 1, id << 1 | 1", role: "Chỉ số con trái ($2\\cdot\\text{id}$) và con phải ($2\\cdot\\text{id}+1$)." },
    ],
    pitfall: {
      bug: "Cấp phát `tree` chỉ $2N$ thay vì $4N$ cho Segment Tree đệ quy",
      whyWrong: "Cây đệ quy không đầy có thể chạm chỉ số lớn hơn $2N$ gây tràn bộ nhớ (RE/WA).",
      fix: "Luôn cấp phát `4 * n + 4` cho Segment Tree đệ quy.",
    },
  },

  "trie": {
    label: "Binary Trie tìm cặp XOR lớn nhất & String Trie",
    description: "Chèn số 30-bit vào Binary Trie và tham lam chọn nhánh bit ngược nhau từ bit cao xuống thấp để tối đa hóa XOR.",
    cpp17Code: `#include <algorithm>
#include <array>
#include <iostream>
#include <vector>
using namespace std;

struct BinaryTrie {
    vector<array<int, 2>> nxt{{{-1, -1}}};

    void insert(int x) {
        int u = 0;
        for (int b = 29; b >= 0; --b) {
            int bit = (x >> b) & 1;
            if (nxt[u][bit] == -1) {
                nxt[u][bit] = static_cast<int>(nxt.size());
                nxt.push_back({-1, -1});
            }
            u = nxt[u][bit];
        }
    }

    int maxXor(int x) const {
        int u = 0, res = 0;
        for (int b = 29; b >= 0; --b) {
            int bit = (x >> b) & 1;
            if (nxt[u][bit ^ 1] != -1) {
                res |= (1 << b);
                u = nxt[u][bit ^ 1];
            } else {
                u = nxt[u][bit];
            }
        }
        return res;
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    BinaryTrie trie;
    int best = 0;
    for (int i = 0; i < n; ++i) {
        int x;
        cin >> x;
        if (i > 0) best = max(best, trie.maxXor(x));
        trie.insert(x);
    }
    cout << best << '\\n';
    return 0;
}`,
    timeComplexity: "$O(N \\cdot B)$ với $B = 30$ bit",
    spaceComplexity: "$O(N \\cdot B)$ nút Trie",
    keyVariables: [
      { name: "nxt[u][0/1]", role: "Con trỏ sang nút con ứng với bit 0 hoặc bit 1." },
      { name: "b = 29..0", role: "Duyệt từ MSB xuống LSB vì $2^b > \\sum_{k < b} 2^k$." },
    ],
    pitfall: {
      bug: "Truy vấn `maxXor` trên Trie rỗng hoặc thiếu kiểm tra tràn bộ nhớ khi dùng mảng tĩnh 26 nhánh cho xâu dài",
      whyWrong: "Truy cập `nxt[u][bit] == -1` gây crash; mảng 26 nhánh $\\times 10^6$ nút vượt 100MB.",
      fix: "Luôn chèn phần tử đầu trước khi truy vấn và ước lượng tổng độ dài $\\sum |S|$ để tính RAM.",
    },
  },

  "persistent-ds": {
    label: "Persistent Segment Tree (Cây phân đoạn bền vững)",
    description: "Mỗi cập nhật điểm chỉ sao chép $O(\\log N)$ nút trên đường từ gốc đến lá, giữ nguyên mọi phiên bản quá khứ.",
    cpp17Code: `#include <iostream>
#include <vector>
using namespace std;

struct Node {
    int l = 0, r = 0;
    long long sum = 0;
};

struct PersistentSegTree {
    int n;
    vector<Node> nodes;

    explicit PersistentSegTree(int n) : n(n) {
        nodes.reserve(20 * n + 10);
        nodes.push_back(Node{}); // null node 0
    }

    int update(int prev, int l, int r, int pos, long long delta) {
        int cur = static_cast<int>(nodes.size());
        nodes.push_back(nodes[prev]);
        nodes[cur].sum += delta;
        if (l < r) {
            int mid = (l + r) >> 1;
            if (pos <= mid) {
                int leftChild = update(nodes[prev].l, l, mid, pos, delta);
                nodes[cur].l = leftChild;
            } else {
                int rightChild = update(nodes[prev].r, mid + 1, r, pos, delta);
                nodes[cur].r = rightChild;
            }
        }
        return cur;
    }

    long long query(int cur, int l, int r, int ql, int qr) const {
        if (!cur || qr < l || r < ql) return 0;
        if (ql <= l && r <= qr) return nodes[cur].sum;
        int mid = (l + r) >> 1;
        return query(nodes[cur].l, l, mid, ql, qr) + query(nodes[cur].r, mid + 1, r, ql, qr);
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    PersistentSegTree pst(n);
    vector<int> roots(n + 1, 0);
    for (int i = 1; i <= n; ++i) {
        long long x;
        cin >> x;
        roots[i] = pst.update(roots[i - 1], 1, n, i, x);
    }
    cout << pst.query(roots[n], 1, n, 1, n) << '\\n';
    return 0;
}`,
    timeComplexity: "$O(\\log N)$ mỗi phiên bản cập nhật và truy vấn",
    spaceComplexity: "$O((N + Q) \\log N)$ nút",
    keyVariables: [
      { name: "roots[v]", role: "Chỉ số gốc của cây ở phiên bản thời gian `v`." },
      { name: "leftChild / rightChild", role: "Lưu vào biến tạm trước khi gán để tránh lỗi reference invalidation khi `vector::push_back` cấp phát lại." },
    ],
    pitfall: {
      bug: "Viết `nodes[cur].l = update(...)` trực tiếp khi dùng `std::vector<Node>`",
      whyWrong: "Bên trong `update(...)`, `nodes.push_back()` có thể reallocate vùng nhớ làm tham chiếu `nodes[cur]` phía vế trái bị dangling!",
      fix: "Luôn gán kết quả `update(...)` vào biến tạm `int child = update(...)` rồi mới gán `nodes[cur].l = child;`.",
    },
  },

  "graph-representation": {
    label: "Biểu diễn Đồ thị bằng Danh sách kề (Adjacency List)",
    description: "Lưu đồ thị thưa $N, M \\le 2 \\times 10^5$ bằng danh sách kề có trọng số tốn đúng $O(N + M)$ bộ nhớ.",
    cpp17Code: `#include <iostream>
#include <utility>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m;
    if (!(cin >> n >> m)) return 0;
    vector<vector<pair<int, int>>> adj(n + 1);
    for (int i = 0; i < m; ++i) {
        int u, v, w;
        cin >> u >> v >> w;
        adj[u].push_back({v, w});
        adj[v].push_back({u, w}); // Bỏ dòng này nếu đồ thị có hướng
    }

    for (int u = 1; u <= n; ++u) {
        cout << adj[u].size() << (u == n ? '\\n' : ' ');
    }
    return 0;
}`,
    timeComplexity: "$O(N + M)$",
    spaceComplexity: "$O(N + M)$",
    keyVariables: [
      { name: "adj[u]", role: "Danh sách các cặp `(đỉnh kề v, trọng số w)` đi ra từ `u`." },
    ],
    pitfall: {
      bug: "Dùng ma trận kề `int g[N][N]` khi $N = 10^5$",
      whyWrong: "Ma trận $10^5 \\times 10^5$ tốn $40\\text{ GB}$ RAM gây MLE tức thì.",
      fix: "Chỉ dùng ma trận kề khi $N \\le 500$ (ví dụ Floyd-Warshall); mọi bài $N$ lớn dùng danh sách kề.",
    },
  },

  "tree-traversal-diameter": {
    label: "Tìm Đường kính Cây (Tree Diameter) bằng 2 lần BFS",
    description: "BFS từ đỉnh 1 tìm đỉnh xa nhất $A$, sau đó BFS từ $A$ tìm đỉnh xa nhất $B$ — tránh hoàn toàn tràn stack trên cây $2 \\times 10^5$ đỉnh.",
    cpp17Code: `#include <iostream>
#include <queue>
#include <utility>
#include <vector>
using namespace std;

pair<int, int> farthestNode(int start, const vector<vector<int>>& adj) {
    int n = static_cast<int>(adj.size()) - 1;
    vector<int> dist(n + 1, -1);
    queue<int> q;
    dist[start] = 0;
    q.push(start);
    int bestNode = start;
    while (!q.empty()) {
        int u = q.front();
        q.pop();
        if (dist[u] > dist[bestNode]) bestNode = u;
        for (int v : adj[u]) {
            if (dist[v] == -1) {
                dist[v] = dist[u] + 1;
                q.push(v);
            }
        }
    }
    return {bestNode, dist[bestNode]};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < n - 1; ++i) {
        int u, v;
        cin >> u >> v;
        adj[u].push_back(v);
        adj[v].push_back(u);
    }
    auto [endA, _] = farthestNode(1, adj);
    (void)_;
    auto [endB, diameter] = farthestNode(endA, adj);
    (void)endB;
    cout << diameter << '\\n';
    return 0;
}`,
    timeComplexity: "$O(N)$",
    spaceComplexity: "$O(N)$",
    keyVariables: [
      { name: "endA", role: "Đỉnh xa gốc nhất — chắc chắn là một đầu mút của đường kính." },
      { name: "diameter", role: "Khoảng cách từ `endA` tới đỉnh xa nhất `endB`." },
    ],
    pitfall: {
      bug: "Áp dụng thuật toán 2-BFS trên cây có cạnh trọng số âm",
      whyWrong: "Tính chất cực trị của 2-BFS chỉ đúng khi trọng số mọi cạnh $\\ge 0$.",
      fix: "Nếu cây có trọng số âm, dùng Tree DP tính 2 nhánh dài nhất qua mỗi đỉnh.",
    },
  },

  "euler-tour": {
    label: "Euler Tour (tin/tout) trải phẳng Cây con thành đoạn liên tiếp",
    description: "Ánh xạ cây con gốc $u$ thành đoạn $[\\text{tin}[u], \\text{tout}[u]]$ để dùng trực tiếp Fenwick Tree / Segment Tree.",
    cpp17Code: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    if (!(cin >> n)) return 0;
    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < n - 1; ++i) {
        int u, v;
        cin >> u >> v;
        adj[u].push_back(v);
        adj[v].push_back(u);
    }

    vector<int> tin(n + 1), tout(n + 1), parent(n + 1, 0), nextChild(n + 1, 0);
    int timer = 0;
    vector<int> st = {1};
    tin[1] = ++timer;

    // Iterative DFS tránh Stack Overflow khi cây dài 2e5
    while (!st.empty()) {
        int u = st.back();
        if (nextChild[u] < static_cast<int>(adj[u].size())) {
            int v = adj[u][nextChild[u]++];
            if (v == parent[u]) continue;
            parent[v] = u;
            tin[v] = ++timer;
            st.push_back(v);
        } else {
            tout[u] = timer;
            st.pop_back();
        }
    }

    for (int u = 1; u <= n; ++u) {
        cout << tin[u] << ' ' << tout[u] << '\\n';
    }
    return 0;
}`,
    timeComplexity: "$O(N)$",
    spaceComplexity: "$O(N)$",
    keyVariables: [
      { name: "tin[u], tout[u]", role: "Đoạn chỉ số `[tin[u], tout[u]]` bao trùm đúng toàn bộ đỉnh thuộc cây con gốc `u`." },
      { name: "nextChild[u]", role: "Con trỏ duyệt kề trong DFS khử đệ quy giúp an toàn stack tuyệt đối." },
    ],
    pitfall: {
      bug: "Tăng `timer` cả khi rời nút làm kích thước mảng gấp đôi mà vẫn chỉ cấp phát BIT cỡ $N$",
      whyWrong: "Kiểu Subtree Tour (`tin[u] = ++timer`, `tout[u] = timer`) giữ đúng kích thước $N$; chỉ Path Tour mới dùng $2N$.",
      fix: "Với truy vấn cây con (Subtree), chỉ tăng `timer` khi vào đỉnh.",
    },
  },

  "dag-topological-sort": {
    label: "Topological Sort (Thuật toán Kahn — BFS) & Phát hiện chu trình",
    description: "Duyệt các đỉnh có bậc vào `indeg[u] == 0` để xuất thứ tự Tô-pô hoặc phát hiện chu trình trong đồ thị có hướng.",
    cpp17Code: `#include <iostream>
#include <queue>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m;
    if (!(cin >> n >> m)) return 0;
    vector<vector<int>> adj(n + 1);
    vector<int> indeg(n + 1, 0);
    for (int i = 0; i < m; ++i) {
        int u, v;
        cin >> u >> v;
        adj[u].push_back(v);
        indeg[v]++;
    }

    queue<int> q;
    for (int i = 1; i <= n; ++i) {
        if (indeg[i] == 0) q.push(i);
    }

    vector<int> topo;
    topo.reserve(n);
    while (!q.empty()) {
        int u = q.front();
        q.pop();
        topo.push_back(u);
        for (int v : adj[u]) {
            if (--indeg[v] == 0) q.push(v);
        }
    }

    if (static_cast<int>(topo.size()) < n) cout << "IMPOSSIBLE\\n";
    else {
        for (int i = 0; i < n; ++i) cout << topo[i] << (i + 1 == n ? '\\n' : ' ');
    }
    return 0;
}`,
    timeComplexity: "$O(N + M)$",
    spaceComplexity: "$O(N + M)$",
    keyVariables: [
      { name: "indeg[v]", role: "Số cạnh đi vào đỉnh `v` chưa được xử lý." },
      { name: "topo.size() < n", role: "Điều kiện cần và đủ để kết luận đồ thị có chu trình có hướng." },
    ],
    pitfall: {
      bug: "Không kiểm tra `topo.size() < n` sau khi vòng `while` kết thúc",
      whyWrong: "Nếu đồ thị có chu trình, thuật toán xuất thiếu đỉnh thay vì báo `IMPOSSIBLE`.",
      fix: "Luôn so sánh `topo.size() == n`; nếu cần thứ tự từ điển nhỏ nhất, thay `queue` bằng Min-Heap `priority_queue`.",
    },
  },

  "mst-kruskal-prim": {
    label: "Minimum Spanning Tree — Thuật toán Kruskal + DSU",
    description: "Sắp xếp cạnh theo trọng số tăng dần rồi hợp nhất bằng DSU có nén đường và gộp theo kích thước.",
    cpp17Code: `#include <algorithm>
#include <iostream>
#include <numeric>
#include <vector>
using namespace std;

struct Edge {
    int u, v;
    long long w;
};

struct DSU {
    vector<int> p, sz;
    explicit DSU(int n) : p(n + 1), sz(n + 1, 1) { iota(p.begin(), p.end(), 0); }
    int find(int x) { return p[x] == x ? x : p[x] = find(p[x]); }
    bool unite(int a, int b) {
        a = find(a); b = find(b);
        if (a == b) return false;
        if (sz[a] < sz[b]) swap(a, b);
        p[b] = a;
        sz[a] += sz[b];
        return true;
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m;
    if (!(cin >> n >> m)) return 0;
    vector<Edge> edges(m);
    for (auto& e : edges) cin >> e.u >> e.v >> e.w;

    sort(edges.begin(), edges.end(), [](const Edge& a, const Edge& b) { return a.w < b.w; });

    DSU dsu(n);
    long long totalWeight = 0;
    int taken = 0;
    for (const auto& e : edges) {
        if (dsu.unite(e.u, e.v)) {
            totalWeight += e.w;
            if (++taken == n - 1) break;
        }
    }

    if (taken != n - 1) cout << "IMPOSSIBLE\\n";
    else cout << totalWeight << '\\n';
    return 0;
}`,
    timeComplexity: "$O(M \\log M)$",
    spaceComplexity: "$O(N + M)$",
    keyVariables: [
      { name: "edges", role: "Danh sách cạnh được sắp xếp tăng dần theo trọng số `w`." },
      { name: "taken", role: "Số cạnh đã chọn — đủ $N - 1$ cạnh thì đồ thị liên thông và có cây khung." },
    ],
    pitfall: {
      bug: "Quên kiểm tra đồ thị không liên thông (`taken != n - 1`) hoặc dùng `int` cho `totalWeight`",
      whyWrong: "Tổng trọng số tới $10^5 \\times 10^9 = 10^{14}$ vượt xa `int`; đồ thị rời rạc không tồn tại cây khung.",
      fix: "Dùng `long long` cho tổng trọng số và luôn kiểm tra `taken == n - 1`.",
    },
  },

  "scc-bridges-articulation": {
    label: "Thuật toán Tarjan tìm Thành phần Liên thông Mạnh (SCC)",
    description: "Duyệt 1 lần DFS duy trì `tin[u]`, `low[u]` và ngăn xếp `onStack` để gom toàn bộ các SCC theo thứ tự ngược Tô-pô.",
    cpp17Code: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m;
    if (!(cin >> n >> m)) return 0;
    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < m; ++i) {
        int u, v;
        cin >> u >> v;
        adj[u].push_back(v);
    }

    vector<int> tin(n + 1, 0), low(n + 1, 0), comp(n + 1, 0), st;
    vector<bool> onStack(n + 1, false);
    int timer = 0, sccCount = 0;

    auto dfs = [&](auto&& self, int u) -> void {
        tin[u] = low[u] = ++timer;
        st.push_back(u);
        onStack[u] = true;
        for (int v : adj[u]) {
            if (!tin[v]) {
                self(self, v);
                low[u] = min(low[u], low[v]);
            } else if (onStack[v]) {
                low[u] = min(low[u], tin[v]);
            }
        }
        if (low[u] == tin[u]) {
            ++sccCount;
            while (true) {
                int v = st.back();
                st.pop_back();
                onStack[v] = false;
                comp[v] = sccCount;
                if (v == u) break;
            }
        }
    };

    for (int i = 1; i <= n; ++i) {
        if (!tin[i]) dfs(dfs, i);
    }
    cout << sccCount << '\\n';
    return 0;
}`,
    timeComplexity: "$O(N + M)$",
    spaceComplexity: "$O(N + M)$",
    keyVariables: [
      { name: "low[u]", role: "Thời gian thăm nhỏ nhất có thể chạm tới từ cây con `u` qua tối đa 1 cạnh ngược còn trên stack." },
      { name: "onStack[v]", role: "Phân biệt cạnh ngược (cùng SCC đang mở) với cạnh chéo sang SCC đã đóng." },
    ],
    pitfall: {
      bug: "Quên kiểm tra `onStack[v]` khi gặp đỉnh đã thăm trong Tarjan SCC",
      whyWrong: "Cạnh chéo đi sang SCC đã tách trước đó sẽ kéo sai `low[u]` về số nhỏ, gộp nhầm 2 SCC tách biệt!",
      fix: "Chỉ cập nhật `low[u] = min(low[u], tin[v])` khi `onStack[v] == true`.",
    },
  },

  "dp-2d-lcs": {
    label: "2D DP — Xâu con chung dài nhất (LCS) & Truy vết",
    description: "Tính độ dài LCS của hai xâu $A, B$ bằng bảng 2 chiều `dp[i][j]` kết hợp truy vết ngược khôi phục xâu kết quả.",
    cpp17Code: `#include <algorithm>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    string a, b;
    if (!(cin >> a >> b)) return 0;
    int n = static_cast<int>(a.size());
    int m = static_cast<int>(b.size());

    vector<vector<int>> dp(n + 1, vector<int>(m + 1, 0));
    for (int i = 1; i <= n; ++i) {
        for (int j = 1; j <= m; ++j) {
            if (a[i - 1] == b[j - 1]) dp[i][j] = dp[i - 1][j - 1] + 1;
            else dp[i][j] = max(dp[i - 1][j], dp[i][j - 1]);
        }
    }

    string lcs;
    int i = n, j = m;
    while (i > 0 && j > 0) {
        if (a[i - 1] == b[j - 1]) { lcs.push_back(a[i - 1]); --i; --j; }
        else if (dp[i - 1][j] >= dp[i][j - 1]) --i;
        else --j;
    }
    reverse(lcs.begin(), lcs.end());
    cout << dp[n][m] << '\\n' << lcs << '\\n';
    return 0;
}`,
    timeComplexity: "$O(|A| \\cdot |B|)$",
    spaceComplexity: "$O(|A| \\cdot |B|)$ (hoặc $O(\\min(|A|, |B|))$ nếu không cần truy vết)",
    keyVariables: [
      { name: "dp[i][j]", role: "Độ dài LCS của tiền tố `a[0..i-1]` và `b[0..j-1]`." },
    ],
    pitfall: {
      bug: "Dùng sai chỉ số 0-based của xâu `a[i]` thay vì `a[i - 1]` khi bảng `dp` là 1-based",
      whyWrong: "Đọc quá cuối xâu `a[n]` và lệch hoàn toàn bảng chuyển trạng thái.",
      fix: "Với bảng `dp` cỡ `(n+1) x (m+1)`, luôn so sánh `a[i - 1]` với `b[j - 1]`.",
    },
  },

  "dp-interval": {
    label: "Interval DP (QHĐ trên đoạn $[L, R]$) — Gộp đống sỏi tối ưu",
    description: "Duyệt theo độ dài đoạn `len = 2..N` để đảm bảo mọi đoạn con $[L, k]$ và $[k+1, R]$ đã được tính xong trước.",
    cpp17Code: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    if (!(cin >> n)) return 0;
    vector<long long> pref(n + 1, 0);
    for (int i = 1; i <= n; ++i) {
        long long x;
        cin >> x;
        pref[i] = pref[i - 1] + x;
    }

    const long long INF = (1LL << 60);
    vector<vector<long long>> dp(n + 1, vector<long long>(n + 1, 0));
    for (int len = 2; len <= n; ++len) {
        for (int l = 1; l + len - 1 <= n; ++l) {
            int r = l + len - 1;
            dp[l][r] = INF;
            long long segSum = pref[r] - pref[l - 1];
            for (int k = l; k < r; ++k) {
                dp[l][r] = min(dp[l][r], dp[l][k] + dp[k + 1][r] + segSum);
            }
        }
    }
    cout << dp[1][n] << '\\n';
    return 0;
}`,
    timeComplexity: "$O(N^3)$",
    spaceComplexity: "$O(N^2)$",
    keyVariables: [
      { name: "dp[l][r]", role: "Chi phí nhỏ nhất để gộp đoạn $[l, r]$ thành một khối duy nhất." },
      { name: "len", role: "Độ dài đoạn tăng dần — thứ tự bắt buộc của Interval DP." },
    ],
    pitfall: {
      bug: "Duyệt `l` tăng từ `1..N` và `r` tăng từ `l..N` thay vì duyệt theo độ dài `len`",
      whyWrong: "Khi tính `dp[l][r]` cần `dp[k+1][r]` nhưng `k+1 > l` chưa được tính!",
      fix: "Luôn lặp `for (int len = 2; len <= n; ++len)` ở vòng ngoài cùng (hoặc `l` giảm dần từ `n` về `1`).",
    },
  },

  "dp-on-dag": {
    label: "DP on DAG — Đường đi dài nhất trên đồ thị không chu trình",
    description: "Sắp xếp Tô-pô bằng Kahn rồi đẩy trạng thái `dp[v] = max(dp[v], dp[u] + 1)` theo đúng thứ tự phụ thuộc.",
    cpp17Code: `#include <algorithm>
#include <iostream>
#include <queue>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m;
    if (!(cin >> n >> m)) return 0;
    vector<vector<int>> adj(n + 1);
    vector<int> indeg(n + 1, 0);
    for (int i = 0; i < m; ++i) {
        int u, v;
        cin >> u >> v;
        adj[u].push_back(v);
        indeg[v]++;
    }

    queue<int> q;
    for (int i = 1; i <= n; ++i) if (indeg[i] == 0) q.push(i);

    vector<int> dp(n + 1, 0);
    int ans = 0;
    while (!q.empty()) {
        int u = q.front();
        q.pop();
        ans = max(ans, dp[u]);
        for (int v : adj[u]) {
            dp[v] = max(dp[v], dp[u] + 1);
            if (--indeg[v] == 0) q.push(v);
        }
    }
    cout << ans << '\\n';
    return 0;
}`,
    timeComplexity: "$O(N + M)$",
    spaceComplexity: "$O(N + M)$",
    keyVariables: [
      { name: "dp[u]", role: "Độ dài đường đi dài nhất kết thúc tại đỉnh `u`." },
    ],
    pitfall: {
      bug: "Với bài đường đi dài nhất từ nguồn cố định `1 -> N`, quên đánh dấu các đỉnh không đến được từ `1` là `-INF`",
      whyWrong: "Một đỉnh có `indeg == 0` khác `1` sẽ có `dp = 0` và lan giá trị giả vào đường đi từ `1`.",
      fix: "Khởi tạo `dp[1] = 0`, mọi đỉnh khác `-INF`, và chỉ chuyển trạng thái khi `dp[u] > -INF`.",
    },
  },

  "dp-digit": {
    label: "Digit DP — Đếm số trong $[0, R]$ có tổng chữ số chia hết cho $D$",
    description: "Quy hoạch động theo từng chữ số từ trái sang phải với trạng thái `(pos, rem, tight)` có nhớ (memoization).",
    cpp17Code: `#include <cstring>
#include <iostream>
#include <string>
using namespace std;

static constexpr long long MOD = 1000000007LL;
string numStr;
int D;
long long memo[10005][105];

long long solve(int pos, int rem, bool tight) {
    if (pos == static_cast<int>(numStr.size())) return rem == 0 ? 1 : 0;
    if (!tight && memo[pos][rem] != -1) return memo[pos][rem];
    int limit = tight ? (numStr[pos] - '0') : 9;
    long long res = 0;
    for (int d = 0; d <= limit; ++d) {
        res += solve(pos + 1, (rem + d) % D, tight && (d == limit));
        if (res >= MOD) res -= MOD;
    }
    if (!tight) memo[pos][rem] = res;
    return res;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    if (!(cin >> numStr >> D)) return 0;
    memset(memo, -1, sizeof(memo));
    long long ans = (solve(0, 0, true) - 1 + MOD) % MOD; // Loại số 0 nếu đề yêu cầu [1..R]
    cout << ans << '\\n';
    return 0;
}`,
    timeComplexity: "$O(|R| \\cdot D \\cdot 10)$",
    spaceComplexity: "$O(|R| \\cdot D)$",
    keyVariables: [
      { name: "tight", role: "`true` nếu các chữ số đã chọn khớp hoàn toàn tiền tố của cận trên `numStr`." },
      { name: "memo[pos][rem]", role: "Chỉ lưu cache khi `!tight` để tái sử dụng qua nhiều cận trên hoặc truy vấn." },
    ],
    pitfall: {
      bug: "Quên trừ số `0` hoặc quên thêm trạng thái `started` (leading zero) khi điều kiện phụ thuộc số 0 ở đầu",
      whyWrong: "Đếm thừa số `0` hoặc tính nhầm các số 0 vô nghĩa ở đầu là chữ số thực.",
      fix: "Luôn kiểm tra kỹ số `0` và thêm biến `bool started` nếu đề yêu cầu điều kiện trên từng chữ số có nghĩa.",
    },
  },

  "dp-optimization-ds": {
    label: "Tối ưu QHĐ bằng Fenwick Tree (Đếm số dãy con tăng dài nhất / tổng trọng số)",
    description: "Giảm vòng lặp chuyển trạng thái $O(N^2)$ xuống $O(N \\log N)$ nhờ truy vấn max/sum tiền tố bằng BIT sau rời rạc hóa.",
    cpp17Code: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    if (!(cin >> n)) return 0;
    vector<long long> a(n), w(n);
    for (int i = 0; i < n; ++i) cin >> a[i];
    for (int i = 0; i < n; ++i) cin >> w[i];

    vector<long long> vals = a;
    sort(vals.begin(), vals.end());
    vals.erase(unique(vals.begin(), vals.end()), vals.end());
    int m = static_cast<int>(vals.size());

    vector<long long> bit(m + 1, 0);
    auto update = [&](int i, long long v) { for (; i <= m; i += i & -i) bit[i] = max(bit[i], v); };
    auto query = [&](int i) { long long r = 0; for (; i > 0; i -= i & -i) r = max(r, bit[i]); return r; };

    long long best = 0;
    for (int i = 0; i < n; ++i) {
        int id = static_cast<int>(lower_bound(vals.begin(), vals.end(), a[i]) - vals.begin()) + 1;
        long long dp = query(id - 1) + w[i];
        update(id, dp);
        best = max(best, dp);
    }
    cout << best << '\\n';
    return 0;
}`,
    timeComplexity: "$O(N \\log N)$",
    spaceComplexity: "$O(N)$",
    keyVariables: [
      { name: "query(id - 1)", role: "Tìm $\\max_{a_j < a_i} dp[j]$ chỉ trong $O(\\log N)$ thay vì duyệt toàn bộ $j < i$." },
    ],
    pitfall: {
      bug: "Dùng Fenwick Tree cho bài toán yêu cầu truy vấn trên đoạn bất kỳ $[L, R]$ với phép `max`",
      whyWrong: "Fenwick Tree chỉ hỗ trợ `max` tiền tố $[1, R]$ vì `max` không có phép nghịch đảo.",
      fix: "Dùng BIT cho tiền tố `[1, id - 1]`; nếu cần đoạn tổng quát `[L, R]`, chuyển sang Segment Tree.",
    },
  },

  "dp-divide-conquer": {
    label: "Divide & Conquer DP Optimization ($O(K N \\log N)$)",
    description: "Áp dụng khi điểm cắt tối ưu `opt(k, i)` đơn điệu theo $i$ (thỏa bất đẳng thức tứ giác), giảm $O(K N^2)$ xuống $O(K N \\log N)$.",
    cpp17Code: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

static constexpr long long INF = (1LL << 60);
vector<long long> pref, prevDp, curDp;

long long cost(int l, int r) {
    long long s = pref[r] - pref[l - 1];
    return s * s; // Ví dụ hàm chi phí thỏa bất đẳng thức tứ giác
}

void compute(int l, int r, int optL, int optR) {
    if (l > r) return;
    int mid = (l + r) >> 1;
    pair<long long, int> best = {INF, optL};
    int hi = min(mid - 1, optR);
    for (int j = optL; j <= hi; ++j) {
        long long cand = prevDp[j] + cost(j + 1, mid);
        if (cand < best.first) best = {cand, j};
    }
    curDp[mid] = best.first;
    int opt = best.second;
    compute(l, mid - 1, optL, opt);
    compute(mid + 1, r, opt, optR);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    if (!(cin >> n >> k)) return 0;
    pref.assign(n + 1, 0);
    for (int i = 1; i <= n; ++i) { long long x; cin >> x; pref[i] = pref[i - 1] + x; }
    prevDp.assign(n + 1, INF);
    curDp.assign(n + 1, INF);
    prevDp[0] = 0;
    for (int layer = 1; layer <= k; ++layer) {
        fill(curDp.begin(), curDp.end(), INF);
        compute(layer, n, layer - 1, n - 1);
        swap(prevDp, curDp);
    }
    cout << prevDp[n] << '\\n';
    return 0;
}`,
    timeComplexity: "$O(K \\cdot N \\log N)$",
    spaceComplexity: "$O(N)$",
    keyVariables: [
      { name: "optL, optR", role: "Khoảng chứa chắc chắn điểm tách tối ưu `opt(mid)` nhờ tính đơn điệu." },
    ],
    pitfall: {
      bug: "Áp dụng D&C DP khi chưa kiểm tra tính đơn điệu của `opt(i)`",
      whyWrong: "Nếu hàm chi phí không thỏa Quadrangle Inequality, `opt(mid)` có thể nằm ngoài `[optL, optR]` gây WA.",
      fix: "Luôn viết kiểm chứng thực nghiệm trên $N \\le 30$ xem `opt[i] <= opt[i + 1]` có đúng mọi test không.",
    },
  },

  "dp-cht": {
    label: "Convex Hull Trick (CHT) — Tối ưu chuyển trạng thái tuyến tính",
    description: "Duy trì bao lồi dưới của các đường thẳng $y = m_j x + c_j$ bằng deque khi hệ số góc giảm dần và truy vấn $x$ tăng dần.",
    cpp17Code: `#include <deque>
#include <iostream>
#include <vector>
using namespace std;

struct Line {
    long long m, c;
    long long eval(long long x) const { return m * x + c; }
};

bool isBad(const Line& l1, const Line& l2, const Line& l3) {
    return (__int128)(l3.c - l1.c) * (l1.m - l2.m) <= (__int128)(l2.c - l1.c) * (l1.m - l3.m);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    if (!(cin >> n)) return 0;
    vector<long long> a(n), b(n), dp(n, 0);
    for (int i = 0; i < n; ++i) cin >> a[i]; // a tăng dần
    for (int i = 0; i < n; ++i) cin >> b[i]; // b giảm dần

    deque<Line> hull;
    hull.push_back({b[0], 0});
    for (int i = 1; i < n; ++i) {
        while (hull.size() >= 2 && hull[0].eval(a[i]) >= hull[1].eval(a[i])) hull.pop_front();
        dp[i] = hull.front().eval(a[i]);
        Line nl{b[i], dp[i]};
        while (hull.size() >= 2 && isBad(hull[hull.size() - 2], hull.back(), nl)) hull.pop_back();
        hull.push_back(nl);
    }
    cout << dp[n - 1] << '\\n';
    return 0;
}`,
    timeComplexity: "$O(N)$",
    spaceComplexity: "$O(N)$",
    keyVariables: [
      { name: "isBad(l1, l2, l3)", role: "Kiểm tra đường `l2` có bị che hoàn toàn bởi giao điểm của `l1` và `l3` bằng `__int128` chính xác tuyệt đối." },
    ],
    pitfall: {
      bug: "Dùng `long long` nhân chéo trong `isBad()` hoặc dùng `double` gây sai số chính xác",
      whyWrong: "Tích `(c3 - c1) * (m1 - m2)` dễ lên tới $10^{25}$ tràn `long long`.",
      fix: "Dùng `__int128` trên máy chấm 64-bit (hoặc dùng Li Chao Tree khi hệ số góc không đơn điệu).",
    },
  },

  "z-function": {
    label: "Hàm Z (Z-Function) tìm mọi vị trí xuất hiện mẫu trong $O(N + M)$",
    description: "Duy trì Z-box $[l, r]$ xa nhất bên phải để tái sử dụng giá trị `z[i - l]` đã tính.",
    cpp17Code: `#include <algorithm>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

vector<int> zFunction(const string& s) {
    int n = static_cast<int>(s.size());
    vector<int> z(n, 0);
    for (int i = 1, l = 0, r = 0; i < n; ++i) {
        if (i <= r) z[i] = min(r - i + 1, z[i - l]);
        while (i + z[i] < n && s[z[i]] == s[i + z[i]]) ++z[i];
        if (i + z[i] - 1 > r) {
            l = i;
            r = i + z[i] - 1;
        }
    }
    return z;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string text, pat;
    if (!(cin >> text >> pat)) return 0;
    string combined = pat + '#' + text;
    auto z = zFunction(combined);
    int m = static_cast<int>(pat.size()), count = 0;
    for (int i = m + 1; i < static_cast<int>(combined.size()); ++i) {
        if (z[i] == m) ++count;
    }
    cout << count << '\\n';
    return 0;
}`,
    timeComplexity: "$O(|S| + |P|)$",
    spaceComplexity: "$O(|S| + |P|)$",
    keyVariables: [
      { name: "z[i]", role: "Độ dài tiền tố chung dài nhất giữa `s` và hậu tố `s[i..]`." },
      { name: "[l, r]", role: "Đoạn khớp xa nhất về bên phải đã phát hiện." },
    ],
    pitfall: {
      bug: "Chọn ký tự ngăn cách `'#'` có xuất hiện trong bộ chữ cái của đề bài",
      whyWrong: "Tiền tố khớp vượt qua ranh giới `pat` sang `text` gây đếm sai.",
      fix: "Chọn ký tự sentinel ngoài bảng chữ cái đầu vào (ví dụ `'\\0'` hoặc `'#'` khi input chỉ gồm chữ cái).",
    },
  },

  "manacher": {
    label: "Thuật toán Manacher — Xâu đối xứng dài nhất trong $O(N)$",
    description: "Chèn ký tự phân cách để hợp nhất palindrome chẵn và lẻ, duy trì tâm đối xứng xa nhất $[l, r]$.",
    cpp17Code: `#include <algorithm>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    string s;
    if (!(cin >> s)) return 0;
    string t = "^";
    for (char c : s) {
        t.push_back('#');
        t.push_back(c);
    }
    t += "#$";

    int m = static_cast<int>(t.size());
    vector<int> p(m, 0);
    int center = 0, right = 0, bestLen = 0;
    for (int i = 1; i < m - 1; ++i) {
        int mirror = 2 * center - i;
        if (i < right) p[i] = min(right - i, p[mirror]);
        while (t[i + 1 + p[i]] == t[i - 1 - p[i]]) ++p[i];
        if (i + p[i] > right) {
            center = i;
            right = i + p[i];
        }
        bestLen = max(bestLen, p[i]);
    }
    cout << bestLen << '\\n';
    return 0;
}`,
    timeComplexity: "$O(N)$",
    spaceComplexity: "$O(N)$",
    keyVariables: [
      { name: "t", role: "Xâu mở rộng `^#a#b#a#$` với 2 sentinel khác nhau ở 2 đầu giúp bỏ kiểm tra biên." },
      { name: "p[i]", role: "Bán kính palindrome tâm `i` trên `t` — đúng bằng độ dài palindrome thật trên `s`." },
    ],
    pitfall: {
      bug: "Dùng hai sentinel giống nhau ở đầu và cuối `t`",
      whyWrong: "Vòng `while` sẽ so sánh khớp sentinel đầu-cuối và chạy vượt biên mảng!",
      fix: "Luôn dùng 2 ký tự khác nhau hoàn toàn ở hai đầu (`'^'` và `'$'`).",
    },
  },

  "aho-corasick": {
    label: "Aho-Corasick Automaton — Tìm đồng thời nhiều mẫu xâu",
    description: "Xây dựng Trie từ tập mẫu rồi chạy BFS nối liên kết thất bại (suffix link) để quét văn bản trong $O(|T| + \\sum |P_i|)$.",
    cpp17Code: `#include <array>
#include <iostream>
#include <queue>
#include <string>
#include <vector>
using namespace std;

struct Node {
    array<int, 26> nxt{};
    int link = 0;
    int outCount = 0;
    Node() { nxt.fill(0); }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    string text;
    int k;
    if (!(cin >> text >> k)) return 0;

    vector<Node> tr(1);
    for (int i = 0; i < k; ++i) {
        string p;
        cin >> p;
        int u = 0;
        for (char c : p) {
            int ch = c - 'a';
            if (!tr[u].nxt[ch]) {
                tr[u].nxt[ch] = static_cast<int>(tr.size());
                tr.emplace_back();
            }
            u = tr[u].nxt[ch];
        }
        tr[u].outCount++;
    }

    queue<int> q;
    for (int c = 0; c < 26; ++c) {
        if (tr[0].nxt[c]) q.push(tr[0].nxt[c]);
    }
    while (!q.empty()) {
        int u = q.front();
        q.pop();
        tr[u].outCount += tr[tr[u].link].outCount;
        for (int c = 0; c < 26; ++c) {
            int v = tr[u].nxt[c];
            if (v) {
                tr[v].link = tr[tr[u].link].nxt[c];
                q.push(v);
            } else {
                tr[u].nxt[c] = tr[tr[u].link].nxt[c];
            }
        }
    }

    long long totalMatches = 0;
    int cur = 0;
    for (char c : text) {
        cur = tr[cur].nxt[c - 'a'];
        totalMatches += tr[cur].outCount;
    }
    cout << totalMatches << '\\n';
    return 0;
}`,
    timeComplexity: "$O((|T| + \\sum |P_i|) \\cdot |\\Sigma|)$",
    spaceComplexity: "$O(\\sum |P_i| \\cdot |\\Sigma|)$",
    keyVariables: [
      { name: "tr[u].link", role: "Suffix link trỏ về hậu tố thực sự dài nhất của `u` có mặt trong Trie." },
      { name: "tr[u].outCount", role: "Tổng số mẫu kết thúc tại `u` hoặc trên chuỗi suffix link của `u`." },
    ],
    pitfall: {
      bug: "Duyệt ngược theo suffix link tại mỗi ký tự của văn bản để đếm từng mẫu riêng lẻ",
      whyWrong: "Có thể tạo vòng lặp độ dài $O(K)$ tại mỗi bước, thoái hóa về $O(|T| \\cdot K)$.",
      fix: "Đếm số lần thăm mỗi nút `cnt[u]` trên văn bản rồi cộng dồn ngược theo cây Suffix Link (thứ tự ngược BFS).",
    },
  },

  "suffix-array": {
    label: "Suffix Array ($O(N \\log N)$) & Mảng LCP (Kasai $O(N)$)",
    description: "Xây dựng mảng hậu tố bằng nhân đôi tiền tố kết hợp Counting Sort và tính LCP bằng thuật toán Kasai.",
    cpp17Code: `#include <algorithm>
#include <iostream>
#include <numeric>
#include <string>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    string s;
    if (!(cin >> s)) return 0;
    s.push_back('$');
    int n = static_cast<int>(s.size());

    vector<int> sa(n), rnk(n), tmp(n);
    iota(sa.begin(), sa.end(), 0);
    for (int i = 0; i < n; ++i) rnk[i] = static_cast<unsigned char>(s[i]);

    for (int k = 1; k < n; k <<= 1) {
        auto cmp = [&](int a, int b) {
            if (rnk[a] != rnk[b]) return rnk[a] < rnk[b];
            int ra = (a + k < n) ? rnk[a + k] : -1;
            int rb = (b + k < n) ? rnk[b + k] : -1;
            return ra < rb;
        };
        sort(sa.begin(), sa.end(), cmp);
        tmp[sa[0]] = 0;
        for (int i = 1; i < n; ++i) tmp[sa[i]] = tmp[sa[i - 1]] + (cmp(sa[i - 1], sa[i]) ? 1 : 0);
        rnk = tmp;
        if (rnk[sa[n - 1]] == n - 1) break;
    }

    // Kasai's algorithm for LCP array
    vector<int> lcp(n, 0);
    int h = 0;
    for (int i = 0; i < n; ++i) {
        int r = rnk[i];
        if (r == 0) { h = 0; continue; }
        int j = sa[r - 1];
        while (i + h < n && j + h < n && s[i + h] == s[j + h]) ++h;
        lcp[r] = h;
        if (h > 0) --h;
    }

    // Số xâu con phân biệt (bỏ sentinel '$')
    long long distinctSubstrings = 0;
    for (int i = 1; i < n; ++i) {
        int lenWithoutSentinel = (n - 1) - sa[i];
        distinctSubstrings += lenWithoutSentinel - lcp[i];
    }
    cout << distinctSubstrings << '\\n';
    return 0;
}`,
    timeComplexity: "$O(N \\log^2 N)$ bản `std::sort` (hoặc $O(N \\log N)$ với Radix/Counting Sort); Kasai LCP $O(N)$",
    spaceComplexity: "$O(N)$",
    keyVariables: [
      { name: "sa[i]", role: "Vị trí bắt đầu của hậu tố đứng thứ `i` theo thứ tự từ điển." },
      { name: "lcp[i]", role: "Độ dài tiền tố chung dài nhất giữa `sa[i]` và `sa[i - 1]`." },
    ],
    pitfall: {
      bug: "Quên nối ký tự sentinel `'$'` nhỏ hơn mọi ký tự chữ cái vào cuối xâu",
      whyWrong: "Hai hậu tố có thể trùng tiền tố mà thiếu phân tách thứ tự chuẩn ở vòng nhân đôi.",
      fix: "Luôn thêm sentinel nhỏ hơn bảng chữ cái và trừ 1 khi tính độ dài xâu con thực.",
    },
  },

  "suffix-automaton": {
    label: "Suffix Automaton (SAM) — Đếm xâu con phân biệt trong $O(N)$",
    description: "Xây dựng Automat hậu tố tối thiểu với tối đa $2N - 1$ trạng thái, mỗi trạng thái đóng góp `len[u] - len[link[u]]` xâu con phân biệt.",
    cpp17Code: `#include <iostream>
#include <map>
#include <string>
#include <vector>
using namespace std;

struct State {
    int len = 0, link = -1;
    map<char, int> next;
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    string s;
    if (!(cin >> s)) return 0;

    vector<State> st(1);
    int last = 0;
    for (char c : s) {
        int cur = static_cast<int>(st.size());
        st.push_back(State{st[last].len + 1, -1, {}});
        int p = last;
        while (p != -1 && !st[p].next.count(c)) {
            st[p].next[c] = cur;
            p = st[p].link;
        }
        if (p == -1) {
            st[cur].link = 0;
        } else {
            int q = st[p].next[c];
            if (st[p].len + 1 == st[q].len) {
                st[cur].link = q;
            } else {
                int clone = static_cast<int>(st.size());
                st.push_back(State{st[p].len + 1, st[q].link, st[q].next});
                while (p != -1 && st[p].next[c] == q) {
                    st[p].next[c] = clone;
                    p = st[p].link;
                }
                st[q].link = st[cur].link = clone;
            }
        }
        last = cur;
    }

    long long distinct = 0;
    for (size_t i = 1; i < st.size(); ++i) {
        distinct += st[i].len - st[st[i].link].len;
    }
    cout << distinct << '\\n';
    return 0;
}`,
    timeComplexity: "$O(N \\log |\\Sigma|)$ (hoặc $O(N)$ với mảng 26 nhánh)",
    spaceComplexity: "$O(2N)$ trạng thái",
    keyVariables: [
      { name: "st[u].len", role: "Độ dài xâu dài nhất trong lớp tương đương `endpos` của trạng thái `u`." },
      { name: "clone", role: "Trạng thái tách ra khi `st[p].len + 1 < st[q].len` để giữ đúng tập `endpos`." },
    ],
    pitfall: {
      bug: "Đánh dấu `cnt[clone] = 1` khi đếm số lần xuất hiện mỗi xâu con",
      whyWrong: "Trạng thái `clone` không phải tiền tố mới của xâu nên không được khởi tạo `cnt = 1`!",
      fix: "Chỉ đặt `cnt[cur] = 1` cho nút gốc của mỗi ký tự mới thêm; giữ `cnt[clone] = 0`.",
    },
  },

  "sqrt-decomposition": {
    label: "SQRT Decomposition (Chia khối $\\sqrt{N}$) — Cập nhật điểm & Tổng đoạn",
    description: "Chia mảng thành các khối cỡ $B = \\lfloor \\sqrt{N} \\rfloor$, cập nhật điểm $O(1)$ và truy vấn đoạn $O(\\sqrt{N})$.",
    cpp17Code: `#include <cmath>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, q;
    if (!(cin >> n >> q)) return 0;
    int B = max(1, static_cast<int>(sqrt(n)));
    vector<long long> a(n), blockSum((n + B - 1) / B, 0);
    for (int i = 0; i < n; ++i) {
        cin >> a[i];
        blockSum[i / B] += a[i];
    }

    while (q--) {
        int type;
        cin >> type;
        if (type == 1) {
            int idx;
            long long val;
            cin >> idx >> val; // 0-based
            blockSum[idx / B] += val - a[idx];
            a[idx] = val;
        } else {
            int l, r; // 0-based
            cin >> l >> r;
            long long sum = 0;
            int bl = l / B, br = r / B;
            if (bl == br) {
                for (int i = l; i <= r; ++i) sum += a[i];
            } else {
                for (int i = l; i < (bl + 1) * B; ++i) sum += a[i];
                for (int b = bl + 1; b < br; ++b) sum += blockSum[b];
                for (int i = br * B; i <= r; ++i) sum += a[i];
            }
            cout << sum << '\\n';
        }
    }
    return 0;
}`,
    timeComplexity: "$O(1)$ cập nhật điểm, $O(\\sqrt{N})$ truy vấn đoạn",
    spaceComplexity: "$O(N)$",
    keyVariables: [
      { name: "B", role: "Kích thước khối $\\approx \\sqrt{N}$ cân bằng chi phí 2 đuôi lẻ và số khối nguyên ở giữa." },
      { name: "bl == br", role: "Trường hợp đặc biệt khi `l` và `r` nằm trong cùng một khối — phải xử lý riêng!" },
    ],
    pitfall: {
      bug: "Quên tách nhánh `if (bl == br)` khi `l` và `r` cùng một khối",
      whyWrong: "Cả hai vòng lặp đuôi trái và đuôi phải sẽ cộng thừa các phần tử nằm ngoài `[l, r]`!",
      fix: "Luôn tách rõ trường hợp `bl == br` trước khi duyệt đuôi trái, khối giữa và đuôi phải.",
    },
  },

  "mos-algorithm": {
    label: "Mo's Algorithm — Đếm số giá trị phân biệt trên đoạn $[L, R]$",
    description: "Sắp xếp truy vấn ngoại tuyến theo khối `l / B` (kết hợp thứ tự zic-zac `r`) để tổng số bước dịch con trỏ là $O((N + Q)\\sqrt{N})$.",
    cpp17Code: `#include <algorithm>
#include <cmath>
#include <iostream>
#include <vector>
using namespace std;

struct Query { int l, r, id; };

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, q;
    if (!(cin >> n >> q)) return 0;
    vector<int> a(n);
    for (int i = 0; i < n; ++i) cin >> a[i];
    vector<int> vals = a;
    sort(vals.begin(), vals.end());
    vals.erase(unique(vals.begin(), vals.end()), vals.end());
    for (int& x : a) x = static_cast<int>(lower_bound(vals.begin(), vals.end(), x) - vals.begin());

    int B = max(1, static_cast<int>(n / max(1.0, sqrt(q))));
    vector<Query> qs(q);
    for (int i = 0; i < q; ++i) {
        cin >> qs[i].l >> qs[i].r; // 0-based
        qs[i].id = i;
    }
    sort(qs.begin(), qs.end(), [&](const Query& x, const Query& y) {
        int bx = x.l / B, by = y.l / B;
        if (bx != by) return bx < by;
        return (bx & 1) ? (x.r > y.r) : (x.r < y.r);
    });

    vector<int> freq(vals.size(), 0), ans(q);
    int distinct = 0, curL = 0, curR = -1;
    auto add = [&](int idx) { if (++freq[a[idx]] == 1) ++distinct; };
    auto rem = [&](int idx) { if (--freq[a[idx]] == 0) --distinct; };

    for (const auto& qr : qs) {
        while (curL > qr.l) add(--curL);
        while (curR < qr.r) add(++curR);
        while (curL < qr.l) rem(curL++);
        while (curR > qr.r) rem(curR--);
        ans[qr.id] = distinct;
    }
    for (int x : ans) cout << x << '\\n';
    return 0;
}`,
    timeComplexity: "$O((N + Q)\\sqrt{N})$",
    spaceComplexity: "$O(N + Q)$",
    keyVariables: [
      { name: "bx & 1", role: "Sắp xếp zic-zac (chẵn tăng `r`, lẻ giảm `r`) giúp giảm gần một nửa bước dịch con trỏ `curR`." },
    ],
    pitfall: {
      bug: "Đặt vòng `rem` trước vòng `add` khi đoạn `[curL, curR]` đang trống hoặc bị đảo lộn",
      whyWrong: "Có thể xóa một phần tử chưa tồn tại trong cửa sổ làm `freq` bị âm!",
      fix: "Luôn mở rộng cửa sổ (`add`: `curL > qr.l` và `curR < qr.r`) trước khi thu hẹp (`rem`).",
    },
  },

  "hld-centroid": {
    label: "Heavy-Light Decomposition (HLD) — Phân rã đường đi thành $O(\\log N)$ đoạn",
    description: "Tách cây thành các chuỗi nặng (Heavy Chains) sao cho mọi đường đi giữa hai đỉnh $(u, v)$ chỉ cắt qua tối đa $O(\\log N)$ chuỗi liên tiếp.",
    cpp17Code: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    if (!(cin >> n)) return 0;
    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < n - 1; ++i) {
        int u, v;
        cin >> u >> v;
        adj[u].push_back(v);
        adj[v].push_back(u);
    }

    vector<int> parent(n + 1, 0), depth(n + 1, 0), sz(n + 1, 1), heavy(n + 1, 0);
    auto dfsSz = [&](auto&& self, int u, int p) -> void {
        parent[u] = p;
        int maxSub = 0;
        for (int v : adj[u]) {
            if (v == p) continue;
            depth[v] = depth[u] + 1;
            self(self, v, u);
            sz[u] += sz[v];
            if (sz[v] > maxSub) { maxSub = sz[v]; heavy[u] = v; }
        }
    };
    dfsSz(dfsSz, 1, 0);

    vector<int> head(n + 1, 0), pos(n + 1, 0);
    int curPos = 0;
    auto dfsHld = [&](auto&& self, int u, int h) -> void {
        head[u] = h;
        pos[u] = ++curPos;
        if (heavy[u]) self(self, heavy[u], h);
        for (int v : adj[u]) {
            if (v != parent[u] && v != heavy[u]) self(self, v, v);
        }
    };
    dfsHld(dfsHld, 1, 1);

    // Đếm số đoạn liên tiếp trên đường đi từ u đến v
    auto countSegments = [&](int u, int v) {
        int segs = 0;
        while (head[u] != head[v]) {
            if (depth[head[u]] < depth[head[v]]) swap(u, v);
            ++segs; // Truy vấn Segment Tree trên [pos[head[u]], pos[u]]
            u = parent[head[u]];
        }
        ++segs; // Đoạn cuối cùng trên cùng chuỗi nặng
        return segs;
    };
    cout << countSegments(1, n) << '\\n';
    return 0;
}`,
    timeComplexity: "$O(N)$ dựng HLD, $O(\\log^2 N)$ truy vấn đường đi kết hợp Segment Tree",
    spaceComplexity: "$O(N)$",
    keyVariables: [
      { name: "heavy[u]", role: "Con có kích thước cây con lớn nhất của `u` — được ưu tiên đánh số `pos[]` liên tiếp." },
      { name: "head[u]", role: "Đỉnh đầu (gần gốc nhất) của chuỗi nặng chứa `u`." },
    ],
    pitfall: {
      bug: "So sánh `depth[u] < depth[v]` thay vì `depth[head[u]] < depth[head[v]]` khi nhảy chuỗi",
      whyWrong: "Nhảy nhầm đỉnh có đầu chuỗi nông hơn vượt qua LCA của hai đỉnh!",
      fix: "Luôn so sánh độ sâu của ĐẦU CHUỖI `depth[head[u]] < depth[head[v]]`.",
    },
  },

  "bipartite-matching": {
    label: "Bipartite Matching — Thuật toán Kuhn (Đường tăng luồng)",
    description: "Tìm cặp ghép cực đại trên đồ thị hai phía $L \\times R$ bằng cách tìm đường tăng luồng DFS từng đỉnh bên trái.",
    cpp17Code: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int nLeft, nRight, m;
    if (!(cin >> nLeft >> nRight >> m)) return 0;
    vector<vector<int>> adj(nLeft + 1);
    for (int i = 0; i < m; ++i) {
        int u, v;
        cin >> u >> v;
        adj[u].push_back(v);
    }

    vector<int> matchR(nRight + 1, 0), seen(nLeft + 1, 0);
    int timer = 0;
    auto dfs = [&](auto&& self, int u) -> bool {
        if (seen[u] == timer) return false;
        seen[u] = timer;
        for (int v : adj[u]) {
            if (!matchR[v] || self(self, matchR[v])) {
                matchR[v] = u;
                return true;
            }
        }
        return false;
    };

    int matched = 0;
    for (int u = 1; u <= nLeft; ++u) {
        ++timer;
        if (dfs(dfs, u)) ++matched;
    }
    cout << matched << '\\n';
    return 0;
}`,
    timeComplexity: "$O(V \\cdot E)$ trường hợp xấu nhất (rất nhanh trong thực tế; dùng Hopcroft-Karp/Dinic $O(E\\sqrt{V})$ nếu lớn)",
    spaceComplexity: "$O(V + E)$",
    keyVariables: [
      { name: "matchR[v]", role: "Đỉnh phía trái hiện đang ghép với đỉnh `v` phía phải." },
      { name: "seen[u] == timer", role: "Dùng dấu thời gian `timer` thay vì `fill(vis, false)` để tăng tốc đáng kể." },
    ],
    pitfall: {
      bug: "Quên reset trạng thái thăm giữa các lần tìm đường tăng từ đỉnh `u` mới",
      whyWrong: "Không tìm thấy đường tăng đi qua đỉnh đã thăm ở lượt trước.",
      fix: "Tăng `++timer` trước mỗi lượt gọi `dfs(u)`.",
    },
  },

  "hungarian-algorithm": {
    label: "Hungarian Algorithm — Phân công Chi phí Cực tiểu $O(N^3)$",
    description: "Giải bài toán Assignment Problem chọn $N$ ô khác hàng/cột có tổng chi phí nhỏ nhất bằng tiềm năng đối ngẫu $(u_i, v_j)$.",
    cpp17Code: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    if (!(cin >> n)) return 0;
    vector<vector<long long>> cost(n + 1, vector<long long>(n + 1, 0));
    for (int i = 1; i <= n; ++i)
        for (int j = 1; j <= n; ++j) cin >> cost[i][j];

    const long long INF = (1LL << 60);
    vector<long long> u(n + 1, 0), v(n + 1, 0);
    vector<int> p(n + 1, 0), way(n + 1, 0);

    for (int i = 1; i <= n; ++i) {
        p[0] = i;
        int j0 = 0;
        vector<long long> minv(n + 1, INF);
        vector<bool> used(n + 1, false);
        do {
            used[j0] = true;
            int i0 = p[j0], j1 = 0;
            long long delta = INF;
            for (int j = 1; j <= n; ++j) {
                if (used[j]) continue;
                long long cur = cost[i0][j] - u[i0] - v[j];
                if (cur < minv[j]) { minv[j] = cur; way[j] = j0; }
                if (minv[j] < delta) { delta = minv[j]; j1 = j; }
            }
            for (int j = 0; j <= n; ++j) {
                if (used[j]) { u[p[j]] += delta; v[j] -= delta; }
                else minv[j] -= delta;
            }
            j0 = j1;
        } while (p[j0] != 0);
        do {
            int j1 = way[j0];
            p[j0] = p[j1];
            j0 = j1;
        } while (j0 != 0);
    }
    cout << -v[0] << '\\n';
    return 0;
}`,
    timeComplexity: "$O(N^3)$",
    spaceComplexity: "$O(N^2)$",
    keyVariables: [
      { name: "u[i], v[j]", role: "Biến tiềm năng đối ngẫu bảo toàn bất đẳng thức $u_i + v_j \\le \\text{cost}[i][j]$." },
      { name: "-v[0]", role: "Tổng chi phí cực tiểu tối ưu ngay khi kết thúc vòng lặp hàng $N$." },
    ],
    pitfall: {
      bug: "Dùng chỉ số 0-based cho ma trận chi phí với bản cài đặt đặt cột giả tại `0`",
      whyWrong: "Cột `0` đóng vai trò nút giả (dummy) theo dõi đường tăng; dùng 0-based sẽ đè mất cột thật đầu tiên.",
      fix: "Luôn đánh chỉ số hàng và cột từ `1..N` với thuật toán Hungarian chuẩn này.",
    },
  },

  "matrix-exp-games": {
    label: "Matrix Exponentiation ($O(K^3 \\log N)$) & Sprague-Grundy (Nim-Sum)",
    description: "Tính số Fibonacci thứ $N \\le 10^{18}$ bằng lũy thừa ma trận $2 \\times 2$ trong $O(\\log N)$.",
    cpp17Code: `#include <array>
#include <iostream>
using namespace std;

static constexpr long long MOD = 1000000007LL;
using Mat = array<array<long long, 2>, 2>;

Mat mul(const Mat& a, const Mat& b) {
    Mat c{};
    for (int i = 0; i < 2; ++i)
        for (int k = 0; k < 2; ++k)
            for (int j = 0; j < 2; ++j)
                c[i][j] = (c[i][j] + a[i][k] * b[k][j]) % MOD;
    return c;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    long long n;
    if (!(cin >> n)) return 0;
    Mat base{{{{1, 1}}, {{1, 0}}}};
    Mat res{{{{1, 0}}, {{0, 1}}}}; // Ma trận đơn vị I
    while (n > 0) {
        if (n & 1) res = mul(res, base);
        base = mul(base, base);
        n >>= 1;
    }
    cout << res[0][1] << '\\n';
    return 0;
}`,
    timeComplexity: "$O(K^3 \\log N)$ với kích thước ma trận $K$",
    spaceComplexity: "$O(K^2)$",
    keyVariables: [
      { name: "res", role: "Khởi tạo bằng ma trận đơn vị $I$ (đường chéo chính bằng 1)." },
      { name: "base", role: "Ma trận chuyển trạng thái tuyến tính." },
    ],
    pitfall: {
      bug: "Khởi tạo `res` toàn số 0 thay vì ma trận đơn vị $I$",
      whyWrong: "Nhân ma trận nào với ma trận 0 cũng ra 0!",
      fix: "Luôn gán `res[i][i] = 1` trước vòng lặp lũy thừa nhị phân.",
    },
  },

  "advanced-number-theory": {
    label: "Euclid Mở rộng (Extended GCD), Nghịch đảo Modulo & Phi hàm Euler",
    description: "Tìm nghiệm nguyên $ax + by = \\gcd(a, b)$ để tính nghịch đảo modulo ngay cả khi $M$ không nguyên tố, cùng tính $\\varphi(N)$.",
    cpp17Code: `#include <iostream>
using namespace std;

long long extGcd(long long a, long long b, long long& x, long long& y) {
    if (b == 0) { x = 1; y = 0; return a; }
    long long x1 = 0, y1 = 0;
    long long g = extGcd(b, a % b, x1, y1);
    x = y1;
    y = x1 - (a / b) * y1;
    return g;
}

long long phi(long long n) {
    long long res = n;
    for (long long p = 2; p * p <= n; ++p) {
        if (n % p == 0) {
            while (n % p == 0) n /= p;
            res -= res / p;
        }
    }
    if (n > 1) res -= res / n;
    return res;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long a, m;
    if (!(cin >> a >> m)) return 0;
    long long x = 0, y = 0;
    long long g = extGcd(a, m, x, y);
    if (g != 1) cout << -1 << ' ' << phi(m) << '\\n';
    else cout << ((x % m + m) % m) << ' ' << phi(m) << '\\n';
    return 0;
}`,
    timeComplexity: "$O(\\log \\min(a, m))$ cho Extended GCD; $O(\\sqrt{N})$ cho $\\varphi(N)$",
    spaceComplexity: "$O(1)$",
    keyVariables: [
      { name: "(x % m + m) % m", role: "Chuẩn hóa nghiệm `x` âm về miền $[0, m - 1]$." },
      { name: "phi(m)", role: "Số lượng số nguyên dương $\\le m$ nguyên tố cùng nhau với $m$." },
    ],
    pitfall: {
      bug: "Không kiểm tra `g == 1` trước khi kết luận tồn tại nghịch đảo modulo",
      whyWrong: "Nghịch đảo $a^{-1} \\bmod m$ chỉ tồn tại khi và chỉ khi $\\gcd(a, m) = 1$.",
      fix: "Luôn kiểm tra `if (g != 1)` và chuẩn hóa `x` sang không âm.",
    },
  },

  "fft-ntt": {
    label: "Number Theoretic Transform (NTT modulo $998244353$)",
    description: "Nhân hai đa thức bậc $N$ chính xác tuyệt đối không sai số dấu phẩy động trong $O(N \\log N)$ bằng căn nguyên thủy $g = 3$.",
    cpp17Code: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

static constexpr long long MOD = 998244353LL;
static constexpr long long ROOT = 3;

long long modPow(long long a, long long e) {
    long long r = 1;
    while (e > 0) {
        if (e & 1) r = r * a % MOD;
        a = a * a % MOD;
        e >>= 1;
    }
    return r;
}

void ntt(vector<long long>& a, bool invert) {
    int n = static_cast<int>(a.size());
    for (int i = 1, j = 0; i < n; ++i) {
        int bit = n >> 1;
        for (; j & bit; bit >>= 1) j ^= bit;
        j ^= bit;
        if (i < j) swap(a[i], a[j]);
    }
    for (int len = 2; len <= n; len <<= 1) {
        long long wlen = modPow(ROOT, (MOD - 1) / len);
        if (invert) wlen = modPow(wlen, MOD - 2);
        for (int i = 0; i < n; i += len) {
            long long w = 1;
            for (int j = 0; j < len / 2; ++j) {
                long long u = a[i + j], v = a[i + j + len / 2] * w % MOD;
                a[i + j] = (u + v < MOD) ? (u + v) : (u + v - MOD);
                a[i + j + len / 2] = (u - v >= 0) ? (u - v) : (u - v + MOD);
                w = w * wlen % MOD;
            }
        }
    }
    if (invert) {
        long long invN = modPow(n, MOD - 2);
        for (long long& x : a) x = x * invN % MOD;
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    if (!(cin >> n >> m)) return 0;
    vector<long long> a(n), b(m);
    for (auto& x : a) cin >> x;
    for (auto& x : b) cin >> x;
    int sz = 1;
    while (sz < n + m - 1) sz <<= 1;
    a.resize(sz, 0); b.resize(sz, 0);
    ntt(a, false); ntt(b, false);
    for (int i = 0; i < sz; ++i) a[i] = a[i] * b[i] % MOD;
    ntt(a, true);
    for (int i = 0; i < n + m - 1; ++i) cout << a[i] << (i + 1 == n + m - 1 ? '\\n' : ' ');
    return 0;
}`,
    timeComplexity: "$O((N + M) \\log(N + M))$",
    spaceComplexity: "$O(N + M)$",
    keyVariables: [
      { name: "sz", role: "Lũy thừa của 2 nhỏ nhất $\\ge N + M - 1$ để không bị gập vòng (cyclic wrap-around)." },
      { name: "MOD = 998244353", role: "Số nguyên tố NTT chuẩn $119 \\times 2^{23} + 1$ hỗ trợ kích thước tới $2^{23}$." },
    ],
    pitfall: {
      bug: "Chọn `sz` chỉ lớn hơn `max(n, m)` thay vì `n + m - 1`",
      whyWrong: "Hệ số bậc cao bị cộng gập vòng sang bậc thấp gây sai kết quả nhân đa thức.",
      fix: "Luôn đệm 0 tới lũy thừa 2 nhỏ nhất $\\ge n + m - 1$.",
    },
  },

  "dp-bitmask-sos-advanced": {
    label: "Sum Over Subsets (SOS DP) — Tổng trên mọi tập con trong $O(N \\cdot 2^N)$",
    description: "Thay vì duyệt $O(3^N)$ từng tập con của mọi mask, lặp từng bit $b = 0..N-1$ để cộng dồn giá trị của mọi submask.",
    cpp17Code: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int bits;
    if (!(cin >> bits) || bits > 20) return 0;
    int full = 1 << bits;
    vector<long long> sos(full, 0);
    for (int mask = 0; mask < full; ++mask) cin >> sos[mask];

    for (int b = 0; b < bits; ++b) {
        for (int mask = 0; mask < full; ++mask) {
            if (mask & (1 << b)) {
                sos[mask] += sos[mask ^ (1 << b)];
            }
        }
    }

    for (int mask = 0; mask < full; ++mask) {
        cout << sos[mask] << (mask + 1 == full ? '\\n' : ' ');
    }
    return 0;
}`,
    timeComplexity: "$O(B \\cdot 2^B)$ (với $B = 20$ chỉ $\\approx 2 \\times 10^7$ phép tính)",
    spaceComplexity: "$O(2^B)$",
    keyVariables: [
      { name: "sos[mask]", role: "Sau bit thứ `b`, lưu tổng `a[sub]` của mọi `sub` chỉ khác `mask` ở các bit $\\le b$." },
    ],
    pitfall: {
      bug: "Đảo ngược thứ tự 2 vòng `for` (đặt `mask` bên ngoài, `b` bên trong)",
      whyWrong: "Đếm trùng một tập con theo nhiều đường chuyển bit khác nhau!",
      fix: "Bắt buộc đặt vòng `for (int b = 0; b < bits; ++b)` ở NGOÀI CÙNG.",
    },
  },

  "hsgqg-proof-design": {
    label: "Kiểm chứng Bất biến & Tham lam Hoán đổi (Exchange Argument)",
    description: "Minh họa bài toán tối thiểu hóa tổng thời gian chờ $\\sum w_i C_i$ chứng minh bằng phép hoán đổi 2 phần tử kề nhau.",
    cpp17Code: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

struct Job { long long duration, weight; };

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    if (!(cin >> n)) return 0;
    vector<Job> jobs(n);
    for (auto& j : jobs) cin >> j.duration >> j.weight;

    // Exchange Argument: xếp a trước b nếu a.duration * b.weight < b.duration * a.weight
    sort(jobs.begin(), jobs.end(), [](const Job& a, const Job& b) {
        return a.duration * b.weight < b.duration * a.weight;
    });

    long long elapsed = 0, weightedSum = 0;
    for (const auto& j : jobs) {
        elapsed += j.duration;
        weightedSum += elapsed * j.weight;
    }
    cout << weightedSum << '\\n';
    return 0;
}`,
    timeComplexity: "$O(N \\log N)$",
    spaceComplexity: "$O(N)$",
    keyVariables: [
      { name: "a.duration * b.weight < b.duration * a.weight", role: "So sánh nhân chéo nguyên hoàn toàn chính xác, tránh sai số số thực `duration / weight`." },
    ],
    pitfall: {
      bug: "Chia số thực `(double)a.duration / a.weight < ...` khi so sánh tỷ lệ",
      whyWrong: "Sai số dấu phẩy động ở giá trị lớn $10^9$ làm sai thứ tự hoặc vi phạm Strict Weak Ordering.",
      fix: "Luôn nhân chéo bằng số nguyên (`long long` hoặc `__int128`).",
    },
  },

  "hsgqg-memory-constant": {
    label: "Tối ưu Bộ nhớ bằng Rolling Array & Mảng phẳng (Cache-Friendly)",
    description: "Cắt bộ nhớ DP 2D từ $O(N \\cdot W)$ xuống $O(W)$ và dùng `reserve()` tránh tái cấp phát nhiều lần.",
    cpp17Code: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, cap;
    if (!(cin >> n >> cap)) return 0;
    vector<long long> prevRow(cap + 1, 0), curRow(cap + 1, 0);
    for (int i = 0; i < n; ++i) {
        int w;
        long long v;
        cin >> w >> v;
        for (int c = 0; c <= cap; ++c) {
            curRow[c] = prevRow[c];
            if (c >= w) curRow[c] = max(curRow[c], prevRow[c - w] + v);
        }
        swap(prevRow, curRow); // O(1) hoán đổi con trỏ buffer!
    }
    cout << prevRow[cap] << '\\n';
    return 0;
}`,
    timeComplexity: "$O(N \\cdot W)$",
    spaceComplexity: "$O(W)$ (tiết kiệm gấp $N$ lần bộ nhớ so với mảng 2D)",
    keyVariables: [
      { name: "swap(prevRow, curRow)", role: "Đổi 2 con trỏ nội bộ của `vector` trong $O(1)$, không sao chép dữ liệu." },
    ],
    pitfall: {
      bug: "Dùng `prevRow = curRow` thay vì `swap(prevRow, curRow)` ở cuối mỗi bước",
      whyWrong: "Phép gán sao chép lại toàn bộ `cap` phần tử làm tăng hằng số thời gian gấp đôi.",
      fix: "Luôn dùng `std::swap(prevRow, curRow)`.",
    },
  },

  "hsgqg-stress-testing": {
    label: "Stress Testing Tự động trong C++17 (mt19937_64 + Checker)",
    description: "Sinh hàng nghìn bộ test nhỏ ngẫu nhiên để đối chiếu lời giải tối ưu với hàm vét cạn `brute()` tìm ngay counterexample.",
    cpp17Code: `#include <algorithm>
#include <iostream>
#include <random>
#include <vector>
using namespace std;

long long solveBrute(const vector<long long>& a) {
    long long best = a[0];
    int n = static_cast<int>(a.size());
    for (int l = 0; l < n; ++l) {
        long long s = 0;
        for (int r = l; r < n; ++r) { s += a[r]; best = max(best, s); }
    }
    return best;
}

long long solveFast(const vector<long long>& a) {
    long long best = a[0], cur = a[0];
    for (size_t i = 1; i < a.size(); ++i) {
        cur = max(a[i], cur + a[i]);
        best = max(best, cur);
    }
    return best;
}

int main() {
    mt19937_64 rng(42);
    for (int tc = 1; tc <= 1000; ++tc) {
        int n = static_cast<int>(rng() % 20 + 1);
        vector<long long> a(n);
        for (int i = 0; i < n; ++i) a[i] = static_cast<long long>(rng() % 41) - 20;
        if (solveBrute(a) != solveFast(a)) {
            cout << "COUNTEREXAMPLE FOUND at test " << tc << '\\n';
            return 1;
        }
    }
    cout << "ALL 1000 RANDOM TESTS PASSED\\n";
    return 0;
}`,
    timeComplexity: "$O(T \\cdot N^2)$ trên test nhỏ ($N \\le 20$)",
    spaceComplexity: "$O(N)$",
    keyVariables: [
      { name: "mt19937_64 rng(42)", role: "Bộ sinh số ngẫu nhiên 64-bit chuẩn C++17 (thay `rand()` yếu 15-bit)." },
    ],
    pitfall: {
      bug: "Chỉ sinh số dương khi Stress Test mà bỏ quên số âm, số 0 và trường hợp $N = 1$",
      whyWrong: "Bỏ sót hoàn toàn các lỗi ở trường hợp toàn số âm hoặc mảng 1 phần tử.",
      fix: "Luôn trộn test biên ($N=1$, toàn âm, toàn bằng nhau) cùng test ngẫu nhiên nhỏ.",
    },
  },

  "hsgqg-editorial-analysis": {
    label: "Tái cấu trúc lời giải chuẩn phong cách thi đấu (Modular Clean Code)",
    description: "Tách rõ giai đoạn Đọc dữ liệu → Tiền xử lý → Giải bài toán, giúp dễ đọc, dễ chứng minh và dễ nâng cấp từ Subtask lên Full.",
    cpp17Code: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

long long solveCase(int n, const vector<long long>& a) {
    vector<long long> pref(n + 1, 0);
    long long minPref = 0, best = a[0];
    for (int i = 1; i <= n; ++i) {
        pref[i] = pref[i - 1] + a[i - 1];
        best = max(best, pref[i] - minPref);
        minPref = min(minPref, pref[i]);
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n) || n <= 0) return 0;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    cout << solveCase(n, a) << '\\n';
    return 0;
}`,
    timeComplexity: "$O(N)$",
    spaceComplexity: "$O(N)$",
    keyVariables: [
      { name: "solveCase(...)", role: "Hàm thuần túy không phụ thuộc biến toàn cục bẩn, dễ gọi lại cho multi-test và Stress Test." },
    ],
    pitfall: {
      bug: "Đọc Editorial rồi chép lại code mà không tự viết lại từ đầu sau 24 giờ",
      whyWrong: "Chỉ tạo ảo giác hiểu bài; vào phòng thi vẫn không nhớ bất biến quan trọng.",
      fix: "Ghi lại 1 câu tóm tắt ý tưởng cốt lõi rồi đóng Editorial và tự cài lại sạch từ đầu.",
    },
  },

  "hsgqg-real-contests": {
    label: "Chiến thuật Partial Scoring — Điều phối Subtask trong Phòng thi",
    description: "Mẫu kiến trúc chia nhánh theo giới hạn $N$ để ăn chắc điểm Subtask 1–2 trước khi tối ưu Subtask Full.",
    cpp17Code: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

long long solveSubtaskSmall(const vector<long long>& a, int L, int R) {
    int n = static_cast<int>(a.size());
    vector<long long> p(n + 1, 0);
    for (int i = 1; i <= n; ++i) p[i] = p[i - 1] + a[i - 1];
    long long best = -(1LL << 60);
    for (int r = L; r <= n; ++r) {
        for (int len = L; len <= R && len <= r; ++len) {
            best = max(best, p[r] - p[r - len]);
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, L, R;
    if (!(cin >> n >> L >> R)) return 0;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;

    if (n <= 2000) {
        cout << solveSubtaskSmall(a, L, R) << '\\n';
    } else {
        // Khi làm xong bản O(N) Monotonic Queue, thay vào nhánh này và giữ SubtaskSmall làm checker!
        cout << solveSubtaskSmall(a, L, R) << '\\n';
    }
    return 0;
}`,
    timeComplexity: "Subtask 1: $O(N^2)$ → Full: $O(N)$",
    spaceComplexity: "$O(N)$",
    keyVariables: [
      { name: "if (n <= 2000)", role: "Tách nhánh Subtask rõ ràng giúp giữ chắc điểm khi thời gian thi cạn dần." },
    ],
    pitfall: {
      bug: "Dành 120 phút đuổi theo Subtask Full 1 bài khó mà bỏ trắng Subtask dễ của 2 bài còn lại",
      whyWrong: "Trong thang điểm VOI 21 điểm, lấy đều Subtask ở cả 3 bài luôn mang lại điểm cao và an toàn hơn.",
      fix: "Chốt trước mục tiêu điểm Subtask trong 60–75 phút đầu rồi mới dồn lực đánh Full.",
    },
  },
};
