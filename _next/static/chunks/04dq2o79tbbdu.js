(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,25979,a=>{"use strict";let b={1:"Level 1: Basic Understanding",2:"Level 2: Application",3:"Level 3: Intermediate",4:"Level 4: Advanced",5:"Level 5: Olympiad Challenge"};function c(a){return{id:a.slug,slug:a.slug,title:a.title,topicSlugs:a.topicSlugs,algorithms:[...a.algorithms,"Debug & Bug-Hunting"],level:a.level,levelLabel:b[a.level],rating:null,prerequisiteTopicSlugs:a.prereqs,skillGoal:a.skillGoal,sourceType:"original_authored",sourceName:"HSG Informatics Academy (Tự biên soạn — Bài tập Tìm & Sửa lỗi)",sourceUrl:null,isBugHunt:!0,buggyStarterCode:a.buggyCode,statement:a.statement,inputSpec:a.inputSpec,outputSpec:a.outputSpec,constraints:a.constraints,samples:[{input:a.sampleIn,output:a.sampleOut}],hints:a.hints,editorial:a.editorial,referenceCodeCpp17:a.fixedCode}}let d=[c({slug:"hsg-bigo-bug-hunt-1",title:"[Tìm lỗi sai] Đếm số lẻ & Tràn số tổ hợp cặp",level:1,topicSlugs:["cpp-big-o"],algorithms:["Signed Modulo","Integer Overflow"],prereqs:["cpp-basics-io"],skillGoal:"Phát hiện lỗi x % 2 == 1 với số âm và lỗi tràn tích int * int.",statement:"Đoạn code bên dưới được viết để đếm số cặp $(i < j)$ có tổng $A[i] + A[j]$ là số chẵn (mảng có thể chứa **số âm** và $N \\le 2 \\times 10^5$). Tuy nhiên chương trình đang cho kết quả SAI! Hãy tìm đúng **2 lỗi chí mạng** và sửa lại để vượt qua bộ test mẫu.",inputSpec:"Dòng 1: $N$. Dòng 2: $N$ số nguyên (có thể âm).",outputSpec:"Số cặp $(i < j)$ có tổng chẵn.",constraints:["1 <= N <= 2×10^5","-10^9 <= A[i] <= 10^9"],sampleIn:"5\n-3 -1 2 4 -5\n",sampleOut:"4\n",buggyCode:`#include <iostream>
using namespace std;

int main() {
    int n;
    if (!(cin >> n)) return 0;
    int evenCnt = 0, oddCnt = 0;
    for (int i = 0; i < n; ++i) {
        int x; cin >> x;
        if (x % 2 == 1) ++oddCnt;
        else ++evenCnt;
    }
    long long ans = evenCnt * (evenCnt - 1) / 2 + oddCnt * (oddCnt - 1) / 2;
    cout << ans << '\\n';
    return 0;
}`,fixedCode:`#include <iostream>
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
}`,hints:["Thử in ra giá trị của (-3) % 2 trong C++17: nó bằng -1 chứ không phải 1!","Kiểm tra kiểu dữ liệu của biến evenCnt và oddCnt khi tính evenCnt * (evenCnt - 1).","Đổi điều kiện thành x % 2 != 0 và khai báo evenCnt, oddCnt là long long."],editorial:"Lỗi 1: Trong C++, phép chia dư số âm giữ dấu số bị chia nên `(-3) % 2 == -1`, làm code xếp nhầm toàn bộ số lẻ âm vào nhóm chẵn! Lỗi 2: `int * int` tính theo 32-bit trước khi gán sang `long long` gây tràn số khi $N > 65536$."}),c({slug:"hsg-sort-comparator-bug",title:"[Tìm lỗi sai] Comparator vi phạm Strict Weak Ordering",level:2,topicSlugs:["cpp-recursion-stl","sorting-compression"],algorithms:["std::sort","Strict Weak Ordering"],prereqs:["cpp-recursion-stl"],skillGoal:"Phát hiện lỗi dùng <= / >= trong comparator của std::sort và sửa tiêu chí phụ.",statement:"Chương trình sau muốn sắp xếp danh sách $N$ học sinh theo điểm GIẢM DẦN; nếu cùng điểm thì tên đứng trước theo thứ tự từ điển (A → Z). Hãy tìm lỗi sai trong comparator và sửa lại.",inputSpec:"Dòng 1: $N$. $N$ dòng sau: `Tên Điểm`.",outputSpec:"$N$ dòng đã sắp xếp đúng.",constraints:["1 <= N <= 10^5"],sampleIn:"4\nMinh 90\nAn 90\nChi 95\nBinh 90\n",sampleOut:"Chi 95\nAn 90\nBinh 90\nMinh 90\n",buggyCode:`#include <algorithm>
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
        if (x.score >= y.score) return true;
        return x.name < y.name;
    });
    for (const auto& s : a) cout << s.name << ' ' << s.score << '\\n';
    return 0;
}`,fixedCode:`#include <algorithm>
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
}`,hints:["Khi x.score == y.score, câu lệnh if (x.score >= y.score) trả về true cho cả (x, y) lẫn (y, x)!","Điều này vừa không bao giờ chạy xuống dòng so sánh tên, vừa có thể gây crash Segmentation Fault với mảng lớn.","Sửa thành: if (x.score != y.score) return x.score > y.score; return x.name < y.name;."],editorial:"Mọi comparator truyền vào `std::sort` phải kiểm tra bất đẳng thức chặt (`!=`, `<`, `>`)."}),c({slug:"hsg-prefix-bug-hunt",title:"[Tìm lỗi sai] Lỗi Off-by-one & Tràn mảng hiệu Difference Array",level:2,topicSlugs:["prefix-sum-diff"],algorithms:["Difference Array","Prefix Sum"],prereqs:["prefix-sum-diff"],skillGoal:"Sửa lỗi đánh chỉ số r vs r+1 và lỗi tràn bộ nhớ mảng hiệu.",statement:"Cho mảng $N$ phần tử ban đầu bằng 0 và $Q$ lệnh cộng $+V$ vào đoạn $[L, R]$ (1-based). Đoạn code dưới bị sai ở công thức đánh dấu biên phải và kích thước mảng. Hãy sửa đúng!",inputSpec:"Dòng 1: $N, Q$. $Q$ dòng sau: $L, R, V$.",outputSpec:"$N$ phần tử sau khi thực hiện tất cả lệnh.",constraints:["1 <= N, Q <= 2×10^5","1 <= L <= R <= N"],sampleIn:"5 2\n1 3 10\n2 5 5\n",sampleOut:"10 15 15 5 5\n",buggyCode:`#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n, q; if (!(cin >> n >> q)) return 0;
    vector<int> diff(n + 1, 0);
    while (q--) {
        int l, r, v; cin >> l >> r >> v;
        diff[l] += v;
        diff[r] -= v;
    }
    int cur = 0;
    for (int i = 1; i <= n; ++i) {
        cur += diff[i];
        cout << cur << (i == n ? '\\n' : ' ');
    }
    return 0;
}`,fixedCode:`#include <iostream>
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
}`,hints:["Muốn đoạn [L..R] (bao gồm cả R) được cộng V thì phải trừ V tại vị trí R + 1.","Khi R == N, truy cập diff[R + 1] yêu cầu vector có kích thước ít nhất n + 2!","Dùng long long cho diff và cur để tránh tràn số."],editorial:"Mảng hiệu 1-based luôn cộng tại `L`, trừ tại `R + 1` và cấp phát `n + 2` phần tử kiểu `long long`."}),c({slug:"hsg-bs-infinite-loop-bug",title:"[Tìm lỗi sai] Vòng lặp vô hạn trong Binary Search tìm Giá trị Lớn nhất",level:2,topicSlugs:["binary-search"],algorithms:["Binary Search"],prereqs:["binary-search"],skillGoal:"Nhận diện và sửa lỗi lặp vô hạn khi gán lo = mid mà lại làm tròn xuống mid.",statement:"Chương trình dưới tìm phần tử LỚN NHẤT trong mảng tăng dần mà $\\le X$ (in `-1` nếu không có). Khi chạy với test mẫu nó bị **Time Limit Exceeded (lặp vô hạn)**! Hãy tìm nguyên nhân và sửa sạch.",inputSpec:"Dòng 1: $N, X$. Dòng 2: $N$ số tăng dần.",outputSpec:"Giá trị lớn nhất $\\le X$, hoặc `-1`.",constraints:["1 <= N <= 2×10^5"],sampleIn:"5 7\n1 3 6 9 12\n",sampleOut:"6\n",buggyCode:`#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n, x; if (!(cin >> n >> x)) return 0;
    vector<int> a(n); for (int i = 0; i < n; ++i) cin >> a[i];
    if (a[0] > x) { cout << -1 << '\\n'; return 0; }
    int lo = 0, hi = n - 1;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] <= x) lo = mid;
        else hi = mid - 1;
    }
    cout << a[lo] << '\\n';
    return 0;
}`,fixedCode:`#include <iostream>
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
}`,hints:["Thử chạy tay khi lo = 2, hi = 3: mid = 2 + (3 - 2)/2 = 2.","Vì a[2] = 6 <= 7, lệnh lo = mid gán lại lo = 2 -> [lo, hi] mãi mãi là [2, 3]!","Khi dùng lo = mid, bắt buộc làm tròn LÊN: mid = lo + (hi - lo + 1) / 2."],editorial:"Quy tắc bất biến: `hi = mid` đi với làm tròn xuống `(lo + hi)/2`; `lo = mid` đi với làm tròn lên `(lo + hi + 1)/2`."}),c({slug:"hsg-tp-negative-bug-hunt",title:"[Tìm lỗi sai] Bẫy Sliding Window trên mảng chứa số âm",level:3,topicSlugs:["two-pointers-sliding-window"],algorithms:["Prefix Sum + Hash Map","Counterexample"],prereqs:["two-pointers-sliding-window","prefix-sum-hashmap"],skillGoal:"Nhận ra Sliding Window sai trên mảng số âm và chuyển đổi đúng sang Prefix Sum + Map.",statement:"Đoạn code dưới dùng Sliding Window để đếm số đoạn con có tổng đúng bằng $K$. Trên mảng có số âm (như test mẫu), code trả về `0` thay vì `2`! Hãy thay bằng thuật toán đúng.",inputSpec:"Dòng 1: $N, K$. Dòng 2: $N$ số nguyên (có thể âm).",outputSpec:"Số đoạn con có tổng bằng $K$.",constraints:["1 <= N <= 2×10^5","-10^9 <= K, A[i] <= 10^9"],sampleIn:"4 3\n5 -4 2 1\n",sampleOut:"2\n",buggyCode:`#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n; long long k; if (!(cin >> n >> k)) return 0;
    vector<long long> a(n); for (int i = 0; i < n; ++i) cin >> a[i];
    int l = 0; long long sum = 0, ans = 0;
    for (int r = 0; r < n; ++r) {
        sum += a[r];
        while (l <= r && sum > k) sum -= a[l++]; // SAI v\xec c\xf3 số \xe2m ph\xeda sau!
        if (sum == k) ++ans;
    }
    cout << ans << '\\n';
    return 0;
}`,fixedCode:`#include <iostream>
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
}`,hints:["Test mẫu [5, -4, 2, 1] có hai đoạn tổng bằng 3: [5, -4, 2] và [2, 1].","Tại r = 0, Sliding Window thấy 5 > 3 liền đẩy l lên 1, vứt mất phần tử 5!","Đếm số tiền tố bằng pref - K bằng map<long long, int> (khởi tạo cnt[0] = 1)."],editorial:"Sliding Window chỉ đúng khi tính chất đơn điệu; khi có số âm phải dùng Prefix Sum + Map."}),c({slug:"hsg-mod-subtract-bug",title:"[Tìm lỗi sai] Phép trừ Modulo cho kết quả âm trong C++",level:1,topicSlugs:["number-theory-mod"],algorithms:["Modular Arithmetic"],prereqs:["number-theory-mod"],skillGoal:"Sửa lỗi hiệu modulo âm (a - b) % MOD trong C++.",statement:"Cho $a, b \\le 10^{18}$. Tính $(a^2 - b^2) \\bmod (10^9 + 7)$ sao cho kết quả luôn nằm trong $[0, 10^9+6]$. Code dưới in ra số ÂM ở test mẫu! Hãy sửa đúng.",inputSpec:"Hai số $a, b$.",outputSpec:"Giá trị $(a^2 - b^2) \\bmod (10^9 + 7)$ không âm.",constraints:["0 <= a, b <= 10^18"],sampleIn:"3 5\n",sampleOut:"999999991\n",buggyCode:`#include <iostream>
using namespace std;
static constexpr long long MOD = 1'000'000'007LL;

int main() {
    long long a, b; if (!(cin >> a >> b)) return 0;
    a %= MOD; b %= MOD;
    long long ans = (a * a % MOD - b * b % MOD) % MOD;
    cout << ans << '\\n';
    return 0;
}`,fixedCode:`#include <iostream>
using namespace std;
static constexpr long long MOD = 1'000'000'007LL;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    long long a, b; if (!(cin >> a >> b)) return 0;
    a %= MOD; b %= MOD;
    long long ans = (a * a % MOD - b * b % MOD + MOD) % MOD;
    cout << ans << '\\n';
    return 0;
}`,hints:["9 - 25 = -16, và (-16) % MOD trong C++ vẫn là -16!","Cộng thêm + MOD trước khi lấy % MOD."],editorial:"Trong C++, luôn viết `((x - y) % MOD + MOD) % MOD` cho mọi phép trừ modulo."}),c({slug:"hsg-bsa-overflow-bug",title:"[Tìm lỗi sai] Tràn số long long bên trong hàm check(mid)",level:3,topicSlugs:["binary-search-answer"],algorithms:["Binary Search on Answer","Overflow Prevention"],prereqs:["binary-search-answer"],skillGoal:"Nhận diện lỗi tràn 64-bit khi cộng dồn sản lượng trong Binary Search on Answer.",statement:"Đoạn code giải bài Factory Machines dưới đây có 1 lỗi tràn số ngầm khi $T = 10^9$ và có nhiều máy tốc độ $k_i = 1$: biến `prod` tràn quá $9.2 \\times 10^{18}$ thành số âm! Hãy sửa lại an toàn.",inputSpec:"Dòng 1: $N, T$. Dòng 2: $k_1..k_N$.",outputSpec:"Thời gian ngắn nhất.",constraints:["1 <= N <= 2×10^5","1 <= T, k_i <= 10^9"],sampleIn:"3 7\n3 2 5\n",sampleOut:"8\n",buggyCode:`#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n; long long t; if (!(cin >> n >> t)) return 0;
    vector<long long> k(n); for (int i = 0; i < n; ++i) cin >> k[i];
    long long lo = 1, hi = 1e18;
    while (lo < hi) {
        long long mid = (lo + hi) / 2;
        long long prod = 0;
        for (long long ki : k) prod += mid / ki;
        if (prod >= t) hi = mid; else lo = mid + 1;
    }
    cout << lo << '\\n';
    return 0;
}`,fixedCode:`#include <algorithm>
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
}`,hints:["Dùng lo + (hi - lo) / 2 và siết cận trên hi = min(k) * t.","Trong vòng lặp cộng prod, thêm if (prod >= t) break; ngay lập tức."],editorial:"Thoát sớm ngay khi đủ ngưỡng `t` loại bỏ hoàn toàn nguy cơ tràn `long long` trong mọi bài Binary Search on Answer."}),c({slug:"hsg-greedy-bug-hunt",title:"[Tìm lỗi sai] Phá bẫy Tham lam sai trên bài Interval Scheduling",level:2,topicSlugs:["greedy-proofs"],algorithms:["Greedy","Counterexample"],prereqs:["greedy-proofs"],skillGoal:"Nhận ra tiêu chí sắp xếp sai (theo độ dài đoạn) và sửa sang sắp xếp theo điểm kết thúc.",statement:"Chương trình dưới chọn nhiều đoạn không giao nhau nhất bằng cách ưu tiên các đoạn NGẮN NHẤT trước. Test mẫu bên dưới là một phản ví dụ khiến code chỉ chọn được 1 đoạn thay vì 2! Hãy sửa tiêu chí tham lam đúng.",inputSpec:"Dòng 1: $N$. $N$ dòng sau: $L_i, R_i$.",outputSpec:"Số đoạn không giao nhau tối đa.",constraints:["1 <= N <= 2×10^5"],sampleIn:"3\n1 5\n4 7\n6 10\n",sampleOut:"2\n",buggyCode:`#include <algorithm>
#include <iostream>
#include <utility>
#include <vector>
using namespace std;

int main() {
    int n; if (!(cin >> n)) return 0;
    vector<pair<int, int>> seg(n);
    for (int i = 0; i < n; ++i) cin >> seg[i].first >> seg[i].second;
    sort(seg.begin(), seg.end(), [](auto a, auto b) { return (a.second - a.first) < (b.second - b.first); });
    int ans = 0, lastEnd = -1;
    for (auto [l, r] : seg) if (l >= lastEnd) { ++ans; lastEnd = r; }
    cout << ans << '\\n';
    return 0;
}`,fixedCode:`#include <algorithm>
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
}`,hints:["Đoạn [4, 7] dài 3 ngắn hơn [1, 5] và [6, 10] (đều dài 4) nhưng lại nằm vắt ngang chặn cả hai!","Sắp xếp theo a.second < b.second (điểm kết thúc tăng dần)."],editorial:"Chỉ sắp xếp theo điểm kết thúc tăng dần mới thỏa tính chất Stay Ahead."}),c({slug:"hsg-bitmask-operator-bug",title:"[Tìm lỗi sai] Bẫy độ ưu tiên toán tử Bit (& thấp hơn ==)",level:2,topicSlugs:["bitmask-mitm"],algorithms:["Bit Manipulation"],prereqs:["bitmask-mitm"],skillGoal:"Phát hiện lỗi kinh điển viết thiếu ngoặc (mask & (1 << i)) == 0.",statement:"Đoạn code dưới đếm số phần tử có bit thứ $k$ đang BẬT (`1`). Nhưng do lỗi độ ưu tiên toán tử trong C++, nó luôn in ra `0`! Hãy tìm và sửa.",inputSpec:"Dòng 1: $N, k$. Dòng 2: $N$ số nguyên không âm.",outputSpec:"Số lượng phần tử có bit thứ $k$ bằng 1.",constraints:["1 <= N <= 10^5","0 <= k <= 60"],sampleIn:"4 2\n4 5 3 12\n",sampleOut:"3\n",buggyCode:`#include <iostream>
using namespace std;

int main() {
    int n, k; if (!(cin >> n >> k)) return 0;
    int cnt = 0;
    for (int i = 0; i < n; ++i) {
        long long x; cin >> x;
        if (x & (1 << k) != 0) ++cnt;
    }
    cout << cnt << '\\n';
    return 0;
}`,fixedCode:`#include <iostream>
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
}`,hints:["Biểu thức x & (1 << k) != 0 bị C++ hiểu thành x & ((1 << k) != 0) = x & 1!","Với k >= 31, 1 << k bị tràn kiểu int 32-bit -> dùng (x >> k) & 1LL."],editorial:"Luôn bọc ngoặc quanh phép toán bit hoặc dùng `(x >> k) & 1LL`."}),c({slug:"hsg-dsu-bug-hunt-size",title:"[Tìm lỗi sai] DSU quên kiểm tra u == v làm nhân đôi kích thước",level:2,topicSlugs:["dsu"],algorithms:["DSU"],prereqs:["dsu"],skillGoal:"Phát hiện lỗi hợp nhất 2 đỉnh cùng tập trong DSU làm sai sz[] và components.",statement:"Đoạn code DSU dưới đếm số thành phần liên thông và kích thước lớn nhất sau mỗi cạnh. Khi gặp cạnh nối 2 đỉnh ĐÃ CÙNG NHÓM (cạnh (2, 3) ở test mẫu), kết quả bị sai hoàn toàn! Hãy sửa lại.",inputSpec:"Dòng 1: $N, M$. $M$ cạnh $u, v$.",outputSpec:"$M$ dòng: `components maxSize`.",constraints:["1 <= N <= 10^5","1 <= M <= 2×10^5"],sampleIn:"4 3\n1 2\n1 3\n2 3\n",sampleOut:"3 2\n2 3\n2 3\n",buggyCode:`#include <algorithm>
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
        p[v] = u; sz[u] += sz[v]; --comp; mx = max(mx, sz[u]);
        cout << comp << ' ' << mx << '\\n';
    }
    return 0;
}`,fixedCode:`#include <algorithm>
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
}`,hints:["Khi thêm cạnh (2, 3), find(2) == find(3) == 1.","Nếu không kiểm tra if (u != v), sz[1] bị cộng với chính nó thành 6 và comp giảm còn 1!"],editorial:"Bổ sung `if (u != v)` và Union by Size `if (sz[u] < sz[v]) swap(u, v)`."}),c({slug:"hsg-bit-zero-index-bug",title:"[Tìm lỗi sai] Fenwick Tree treo vô hạn vì chỉ số 0-based",level:2,topicSlugs:["fenwick-tree"],algorithms:["Fenwick Tree (BIT)"],prereqs:["fenwick-tree"],skillGoal:"Hiểu vì sao lowbit(0) = 0 khiến Fenwick Tree lặp vô hạn và sửa sang 1-based.",statement:"Đoạn code Fenwick Tree dưới khởi tạo chỉ số từ `0` đến `n - 1` nên bị treo TLE ngay lập tức! Hãy sửa về chuẩn 1-based để tính đúng tổng mảng.",inputSpec:"Dòng 1: $N$. Dòng 2: $N$ số nguyên.",outputSpec:"Tổng cả mảng.",constraints:["1 <= N <= 2×10^5"],sampleIn:"5\n1 2 3 4 5\n",sampleOut:"15\n",buggyCode:`#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n; if (!(cin >> n)) return 0;
    vector<long long> bit(n + 1, 0);
    auto add = [&](int i, long long d) {
        for (; i <= n; i += i & -i) bit[i] += d;
    };
    auto sum = [&](int i) {
        long long r = 0; for (; i > 0; i -= i & -i) r += bit[i]; return r;
    };
    for (int i = 0; i < n; ++i) { long long x; cin >> x; add(i, x); }
    cout << sum(n) << '\\n';
    return 0;
}`,fixedCode:`#include <iostream>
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
}`,hints:["0 & (-0) bằng 0, nên i += 0 mãi mãi không bao giờ vượt qua n!","Đổi vòng đọc sang for (int i = 1; i <= n; ++i)."],editorial:"Mọi chỉ số truyền vào `add` của Fenwick Tree chuẩn phải dương (`>= 1`)."}),c({slug:"hsg-segtree-lazy-bug-hunt",title:"[Tìm lỗi sai] Segment Tree Lazy quên push() trong hàm query",level:3,topicSlugs:["segment-tree-lazy"],algorithms:["Segment Tree","Lazy Propagation"],prereqs:["segment-tree-lazy"],skillGoal:"Bắt lỗi quên đẩy nhãn lười trong query() làm sai các truy vấn đoạn con.",statement:"Segment Tree hỗ trợ cộng đoạn `[L, R]` thêm `X` và hỏi tổng `[L, R]`. Code dưới ra đúng tổng cả đoạn `[1, 4]` nhưng sai khi hỏi `[2, 3]` sau khi cộng `[1, 4]`! Hãy tìm và sửa.",inputSpec:"Dòng 1: $N, Q$. Dòng 2: $N$ số. $Q$ lệnh (`1 l r x` cộng, `2 l r` hỏi tổng).",outputSpec:"Kết quả các lệnh loại 2.",constraints:["1 <= N, Q <= 10^5"],sampleIn:"4 2\n1 2 3 4\n1 1 4 10\n2 2 3\n",sampleOut:"25\n",buggyCode:`#include <iostream>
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
}`,fixedCode:`#include <iostream>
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
}`,hints:["Khi cộng +10 trên [1, 4], nhãn +10 chỉ dừng ở nút gốc [1..4].","Trong qry(1, 1, 4, 2, 3), code đi xuống con mà không đẩy +10 xuống -> trả về 2+3=5 thay vì 12+13=25!","Thêm push(id, l, r); vào hàm qry."],editorial:"Bất cứ khi nào rẽ nhánh từ nút cha xuống con (trong cả `upd` lẫn `qry`), bắt buộc gọi `push(id, l, r)`."}),c({slug:"hsg-bfs-mark-on-pop-bug",title:"[Tìm lỗi sai] BFS đánh dấu visited khi pop gây đẩy trùng đỉnh",level:2,topicSlugs:["dfs-bfs-components"],algorithms:["BFS"],prereqs:["dfs-bfs-components"],skillGoal:"Sửa lỗi đánh dấu visited sai thời điểm và lỗi ghi đè dist trong BFS.",statement:"Đoạn code BFS dưới tìm khoảng cách ngắn nhất từ 1 đến $N$, nhưng đánh dấu `vis` khi `pop()` nên vừa có thể ghi đè sai `dist[v]` vừa gây TLE/MLE trên đồ thị dày! Hãy sửa đúng chuẩn BFS.",inputSpec:"Dòng 1: $N, M$. $M$ cạnh vô hướng $u, v$.",outputSpec:"Số cạnh ngắn nhất từ 1 đến $N$ (hoặc `-1`).",constraints:["2 <= N <= 10^5","0 <= M <= 2×10^5"],sampleIn:"4 4\n1 2\n1 3\n2 4\n3 4\n",sampleOut:"2\n",buggyCode:`#include <iostream>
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
        vis[u] = true;
        for (int v : adj[u]) {
            if (!vis[v]) {
                dist[v] = dist[u] + 1;
                q.push(v);
            }
        }
    }
    cout << dist[n] << '\\n';
    return 0;
}`,fixedCode:`#include <iostream>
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
}`,hints:["Nếu kiểm tra dist[v] == -1 và gán dist[v] = dist[u] + 1 NGAY LÚC push, bạn không cần mảng vis[] riêng nữa!","Đảm bảo mỗi đỉnh chỉ được đẩy vào queue tối đa ĐÚNG 1 lần."],editorial:"Bỏ mảng `vis` đánh dấu muộn, chỉ dùng `if (dist[v] == -1)` lúc duyệt kề."}),c({slug:"hsg-lca-missing-equal-bug",title:"[Tìm lỗi sai] LCA thiếu kiểm tra u == v khi một đỉnh là tổ tiên đỉnh kia",level:3,topicSlugs:["lca-binary-lifting"],algorithms:["Binary Lifting","LCA"],prereqs:["lca-binary-lifting"],skillGoal:"Bắt lỗi kinh điển thiếu if (u == v) return u; trong Binary Lifting LCA.",statement:"Chương trình tính LCA của hai đỉnh $u, v$ trên cây gốc 1 bị sai mỗi khi $u$ chính là tổ tiên của $v$ (như truy vấn `LCA(1, 4)` ở test mẫu in ra `0` thay vì `1`!). Hãy tìm và sửa.",inputSpec:"Dòng 1: $N$. Dòng 2: cha của $2..N$. Dòng 3: truy vấn $u, v$.",outputSpec:"LCA(u, v).",constraints:["2 <= N <= 10^5"],sampleIn:"5\n1 1 2 2\n2 4\n",sampleOut:"2\n",buggyCode:`#include <algorithm>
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
    for (int j = LOG - 1; j >= 0; --j) if (up[j][u] != up[j][v]) { u = up[j][u]; v = up[j][v]; }
    cout << up[0][u] << '\\n';
    return 0;
}`,fixedCode:`#include <algorithm>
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
}`,hints:["Sau khi nâng 4 lên 1 bước, u = 2 và v = 2 đã trùng nhau!","Vòng for sau không nhảy lần nào, rồi lệnh cuối in up[0][2] = 1 (sai mất 1 bậc)!"],editorial:"Thêm `if (u == v) { cout << u << '\\n'; return 0; }` ngay sau bước cân bằng độ sâu."}),c({slug:"hsg-dijkstra-stale-bug",title:"[Tìm lỗi sai] Dijkstra quên Lazy Deletion & dùng Max-Heap",level:3,topicSlugs:["dijkstra-shortest-path"],algorithms:["Dijkstra"],prereqs:["dijkstra-shortest-path"],skillGoal:"Sửa lỗi dùng mặc định priority_queue (Max-Heap) và thiếu kiểm tra d > dist[u].",statement:"Đoạn code Dijkstra dưới mắc 2 lỗi cực phổ biến của học sinh mới học: (1) dùng `priority_queue` mặc định là Max-Heap nên lấy đỉnh XA nhất trước; (2) thiếu dòng bỏ trạng thái cũ `if (d > dist[u]) continue;`! Hãy sửa sạch.",inputSpec:"Dòng 1: $N, M$. $M$ cạnh có hướng $u, v, w$.",outputSpec:"Khoảng cách ngắn nhất từ 1 tới $N$.",constraints:["2 <= N <= 10^5","1 <= w <= 10^9"],sampleIn:"4 5\n1 2 4\n1 3 1\n3 2 2\n2 4 1\n3 4 5\n",sampleOut:"4\n",buggyCode:`#include <iostream>
#include <queue>
#include <utility>
#include <vector>
using namespace std;

int main() {
    int n, m; if (!(cin >> n >> m)) return 0;
    vector<vector<pair<int, long long>>> adj(n + 1);
    for (int i = 0; i < m; ++i) { int u, v; long long w; cin >> u >> v >> w; adj[u].push_back({v, w}); }
    vector<long long> d(n + 1, 1e9);
    priority_queue<pair<long long, int>> pq;
    d[1] = 0; pq.push({0, 1});
    while (!pq.empty()) {
        auto [du, u] = pq.top(); pq.pop();
        for (auto [v, w] : adj[u]) if (du + w < d[v]) { d[v] = du + w; pq.push({d[v], v}); }
    }
    cout << d[n] << '\\n';
    return 0;
}`,fixedCode:`#include <functional>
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
}`,hints:["Đổi INF thành 4e18.","Thêm vector<...> và greater<> để thành Min-Heap.","Thêm if (du > d[u]) continue; ngay sau pq.pop()."],editorial:"Ba lỗi kinh điển của Dijkstra: INF 64-bit, Min-Heap và Lazy Deletion."}),c({slug:"hsg-floyd-k-order-bug",title:"[Tìm lỗi sai] Floyd-Warshall đặt sai thứ tự vòng lặp k",level:2,topicSlugs:["dijkstra-shortest-path"],algorithms:["Floyd-Warshall"],prereqs:["dijkstra-shortest-path"],skillGoal:"Thấy tận mắt vì sao đặt k bên trong gây sai đường đi qua nhiều đỉnh trung gian.",statement:"Đoạn code Floyd-Warshall dưới đặt vòng lặp `i, j` ngoài cùng và `k` trong cùng, khiến đường đi 1 -> 2 -> 3 -> 4 bị tính sai! Hãy đảo đúng thứ tự vòng lặp.",inputSpec:"Dòng 1: $N, M$. $M$ cạnh có hướng $u, v, w$.",outputSpec:"Khoảng cách ngắn nhất từ 1 đến $N$.",constraints:["2 <= N <= 200"],sampleIn:"4 3\n1 2 1\n2 3 1\n3 4 1\n",sampleOut:"3\n",buggyCode:`#include <algorithm>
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
            for (int k = 1; k <= n; ++k)
                if (d[i][k] < INF && d[k][j] < INF) d[i][j] = min(d[i][j], d[i][k] + d[k][j]);
    cout << (d[1][n] >= INF ? -1 : d[1][n]) << '\\n';
    return 0;
}`,fixedCode:`#include <algorithm>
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
}`,hints:["Khi tính cặp (i=1, j=4), d[2][4] vẫn đang bằng INF vì chưa chạy tới i=2!","Đưa for (int k = 1; k <= n; ++k) lên ngoài cùng."],editorial:"Trong Quy hoạch động Floyd-Warshall, `k` là chiều tầng trạng thái nên bắt buộc ở vòng ngoài cùng."}),c({slug:"hsg-knapsack-loop-dir-bug",title:"[Tìm lỗi sai] 0/1 Knapsack 1D duyệt xuôi làm chọn 1 vật nhiều lần",level:2,topicSlugs:["dp-knapsack-2d"],algorithms:["0/1 Knapsack"],prereqs:["dp-knapsack-2d"],skillGoal:"Phân biệt chiều vòng lặp ngược (0/1) và xuôi (Unbounded) trong Knapsack 1D.",statement:"Chương trình giải 0/1 Knapsack dưới đây cho phép **mỗi vật chỉ chọn tối đa 1 lần**, nhưng lại đang cho kết quả `9` thay vì `7` trên test mẫu vì chọn trùng vật `(w=2, v=3)` tới 2 lần! Hãy sửa đúng.",inputSpec:"Dòng 1: $N, W$. $N$ dòng: $w_i, v_i$.",outputSpec:"Tổng giá trị lớn nhất.",constraints:["1 <= N <= 100","1 <= W <= 10^5"],sampleIn:"3 5\n2 3\n3 4\n4 5\n",sampleOut:"7\n",buggyCode:`#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n, W; if (!(cin >> n >> W)) return 0;
    vector<long long> dp(W + 1, 0);
    for (int i = 0; i < n; ++i) {
        int w; long long v; cin >> w >> v;
        for (int c = w; c <= W; ++c) {
            dp[c] = max(dp[c], dp[c - w] + v);
        }
    }
    cout << dp[W] << '\\n';
    return 0;
}`,fixedCode:`#include <algorithm>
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
}`,hints:["Khi xét vật (w=2, v=3), duyệt xuôi cập nhật dp[2]=3 rồi tới c=4 lại lấy dp[4-2]+3 = 6!","Đảo vòng for thành for (int c = W; c >= w; --c)."],editorial:"Duyệt ngược đảm bảo `dp[c - w]` vẫn là giá trị của tầng `i - 1`."}),c({slug:"hsg-dp-lis-trace-bug",title:"[Tìm lỗi sai] Dùng upper_bound nhầm cho LIS tăng nghiêm ngặt",level:2,topicSlugs:["dp-foundation-lis"],algorithms:["LIS O(N log N)"],prereqs:["dp-foundation-lis"],skillGoal:"Phân biệt lower_bound (tăng nghiêm ngặt <) vs upper_bound (không giảm <=) trong LIS.",statement:"Đề bài yêu cầu tìm độ dài dãy con **tăng nghiêm ngặt** ($a_{i_1} < a_{i_2} < \\dots < a_{i_k}$). Code dưới lại cho ra `5` thay vì `3` trên mảng `[2, 2, 2, 5, 7]`! Hãy sửa đúng.",inputSpec:"Dòng 1: $N$. Dòng 2: $N$ số nguyên.",outputSpec:"Độ dài LIS tăng nghiêm ngặt.",constraints:["1 <= N <= 2×10^5"],sampleIn:"5\n2 2 2 5 7\n",sampleOut:"3\n",buggyCode:`#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n; if (!(cin >> n)) return 0;
    vector<int> tails;
    for (int i = 0; i < n; ++i) {
        int x; cin >> x;
        auto it = upper_bound(tails.begin(), tails.end(), x);
        if (it == tails.end()) tails.push_back(x);
        else *it = x;
    }
    cout << tails.size() << '\\n';
    return 0;
}`,fixedCode:`#include <algorithm>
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
}`,hints:["upper_bound(2) trả về end() khi tails = [2], nên số 2 thứ hai bị đẩy thêm vào cuối thành [2, 2]!","Đổi upper_bound thành lower_bound."],editorial:"`lower_bound` dùng cho LIS tăng chặt (`<`); `upper_bound` dùng cho LNDS không giảm (`<=`)."}),c({slug:"hsg-dp-rerooting-bug",title:"[Tìm lỗi sai] Rerooting DP sai dấu công thức dời gốc",level:4,topicSlugs:["dp-tree-bitmask"],algorithms:["Rerooting DP"],prereqs:["dp-tree-bitmask"],skillGoal:"Kiểm tra lại công thức đổi gốc ans[u] = ans[p] + (n - 2 * sz[u]).",statement:"Đoạn code Rerooting tính tổng khoảng cách từ mọi đỉnh trên cây có 1 lỗi sai dấu trong công thức Pass 2 khiến kết quả hoàn toàn sai ở các nút con! Hãy sửa đúng.",inputSpec:"Dòng 1: $N$. $N-1$ cạnh $u, v$.",outputSpec:"$N$ số là tổng khoảng cách từ từng đỉnh.",constraints:["1 <= N <= 2×10^5"],sampleIn:"5\n1 2\n1 3\n3 4\n3 5\n",sampleOut:"6 9 5 8 8\n",buggyCode:`#include <iostream>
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
        ans[u] = ans[par[u]] + 2 * sz[u] - n;
    }
    for (int i = 1; i <= n; ++i) cout << ans[i] << (i == n ? '\\n' : ' ');
    return 0;
}`,fixedCode:`#include <iostream>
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
}`,hints:["Khi dời gốc từ p sang u: sz[u] đỉnh trong cây con u giảm khoảng cách đi 1; (n - sz[u]) đỉnh bên ngoài tăng lên 1.","Độ biến thiên = (n - sz[u]) - sz[u] = n - 2 * sz[u]."],editorial:"Sửa biểu thức đổi gốc thành `ans[u] = ans[par[u]] + n - 2 * sz[u]`."}),c({slug:"hsg-hash-single-mod-bug",title:"[Tìm lỗi sai] Rolling Hash trừ modulo âm làm sai so sánh xâu con",level:3,topicSlugs:["string-hashing-kmp"],algorithms:["Rolling Hash","Modular Arithmetic"],prereqs:["string-hashing-kmp"],skillGoal:"Sửa lỗi hiệu Hash âm và nâng cấp lên chuẩn an toàn trong so sánh xâu con.",statement:"Chương trình Rolling Hash dưới kiểm tra 2 xâu con $S[l_1..r_1]$ và $S[l_2..r_2]$ (1-based) có bằng nhau không. Nhưng khi $l_1 > 1$, biểu thức `(h[r] - h[l-1]*p[len]) % MOD` trả ra số âm khác với xâu gốc ở $l_2 = 1$! Hãy sửa đúng.",inputSpec:"Dòng 1: xâu $S$. Dòng 2: $l_1, r_1, l_2, r_2$.",outputSpec:"`YES` hoặc `NO`.",constraints:["1 <= |S| <= 2×10^5"],sampleIn:"abracadabra\n1 4 8 11\n",sampleOut:"YES\n",buggyCode:`#include <iostream>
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
        return (h[r] - h[l - 1] * p[r - l + 1]) % MOD;
    };
    cout << (getHash(l1, r1) == getHash(l2, r2) ? "YES\\n" : "NO\\n");
    return 0;
}`,fixedCode:`#include <iostream>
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
}`,hints:["getHash(1, 4) dương vì h[0] = 0, nhưng getHash(8, 11) âm do h[7]*p[4] lớn hơn h[11]!","Chuẩn hóa: if (res < 0) res += MOD;."],editorial:"Luôn cộng `+ MOD` khi hiệu modulo âm trong Rolling Hash (và dùng Double Hash trong bài thi thực tế)."}),c({slug:"hsg-flow-ptr-bug",title:"[Tìm lỗi sai] Dinic thiếu tham chiếu & ở ptr[u] và sai chỉ số cạnh ngược",level:4,topicSlugs:["max-flow-dinic"],algorithms:["Max Flow","Dinic"],prereqs:["max-flow-dinic"],skillGoal:"Bắt 2 lỗi hay gặp nhất khi cài Dinic trong phòng thi: sai rev khi tự khuyên & thiếu int& cid.",statement:"Đoạn code Dinic dưới tính sai Luồng cực đại vì: (1) tính sai chỉ số cạnh ngược `rev` trong `addEdge`; (2) thiếu dấu `&` ở `int cid = ptr[u]`! Hãy sửa lại chuẩn xác.",inputSpec:"Dòng 1: $N, M$. $M$ cạnh có hướng $u, v, c$.",outputSpec:"Max Flow từ 1 tới $N$.",constraints:["2 <= N <= 500","1 <= M <= 1000"],sampleIn:"4 5\n1 2 3\n2 4 2\n1 3 4\n3 4 5\n4 1 3\n",sampleOut:"6\n",buggyCode:`#include <algorithm>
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
        g[v].push_back({u, (int)g[u].size(), 0});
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
        for (int cid = ptr[u]; cid < (int)g[u].size(); ++cid) {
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
}`,fixedCode:`#include <algorithm>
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
}`,hints:["Sau khi g[u].push_back(...) đã chạy, phần tử vừa thêm ở chỉ số g[u].size() - 1 (chứ không phải g[u].size()!).","Thêm dấu tham chiếu & trong int& cid = ptr[u] để giữ độ phức tạp Dinic."],editorial:"Chỉ số cạnh ngược là `g[u].size() - 1`, và con trỏ current-arc bắt buộc là `int& cid = ptr[u]`."}),c({slug:"hsg-stress-test-bug-hunt",title:"[Tìm lỗi sai] Bẫy Kadane khởi tạo best = 0 khi toàn bộ mảng âm",level:2,topicSlugs:["hsgqg-strategy-partial"],algorithms:["Stress Testing","Edge Cases"],prereqs:["hsgqg-strategy-partial"],skillGoal:"Dùng tư duy biên cực đoan (all-negative array) phát hiện bug khởi tạo best = 0.",statement:"Tìm tổng lớn nhất của một đoạn con liên tiếp KHÁC RỖNG. Code dưới qua hết mọi test có số dương nhưng in ra `0` khi mảng toàn số âm (như `[-5, -2, -8]` đáp án đúng phải là `-2`)! Hãy sửa sạch.",inputSpec:"Dòng 1: $N$. Dòng 2: $N$ số nguyên.",outputSpec:"Tổng đoạn con khác rỗng lớn nhất.",constraints:["1 <= N <= 2×10^5","-10^9 <= A[i] <= 10^9"],sampleIn:"3\n-5 -2 -8\n",sampleOut:"-2\n",buggyCode:`#include <algorithm>
#include <iostream>
using namespace std;

int main() {
    int n; if (!(cin >> n)) return 0;
    long long best = 0, cur = 0;
    for (int i = 0; i < n; ++i) {
        long long x; cin >> x;
        cur = max(0LL, cur + x);
        best = max(best, cur);
    }
    cout << best << '\\n';
    return 0;
}`,fixedCode:`#include <algorithm>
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
}`,hints:["Khi tất cả phần tử đều âm, đoạn con khác rỗng tốt nhất chỉ gồm đúng 1 phần tử lớn nhất!","Khởi tạo cur = a[0], best = a[0] (hoặc -∞) và dùng cur = max(x, cur + x)."],editorial:"Lỗi cực kỳ phổ biến trong phòng thi HSG khi quên sinh test toàn số âm trong Stress Test!"})],e={1:"Level 1: Basic Understanding",2:"Level 2: Application",3:"Level 3: Intermediate",4:"Level 4: Advanced",5:"Level 5: Olympiad Challenge"};function f(a){return{id:a.slug,slug:a.slug,title:a.title,topicSlugs:a.topicSlugs,algorithms:a.algorithms,level:a.level,levelLabel:e[a.level],rating:null,prerequisiteTopicSlugs:a.prereqs,skillGoal:a.skillGoal,sourceType:"original_authored",sourceName:"HSG Informatics Academy (Tự biên soạn)",sourceUrl:null,statement:a.statement,inputSpec:a.inputSpec,outputSpec:a.outputSpec,constraints:a.constraints,samples:[{input:a.sampleIn,output:a.sampleOut}],hints:a.hints,editorial:a.editorial,referenceCodeCpp17:a.code}}let g=a=>`#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // ${a}
    long long n;
    if (!(cin >> n)) return 0;
    cout << n << '\\n';
    return 0;
}`,h=[f({slug:"hsg-even-pairs-overflow",title:"Cặp số tổng chẵn cực lớn",level:1,topicSlugs:["cpp-big-o","cpp-recursion-stl"],algorithms:["Counting","64-bit Arithmetic"],prereqs:["cpp-big-o"],skillGoal:"Đếm số cặp tổng chẵn trong O(N) thời gian, O(1) bộ nhớ và an toàn tràn số 64-bit.",statement:"Cho dãy $N$ số nguyên (có thể âm). Đếm số cặp chỉ số $(i, j)$ với $1 \\le i < j \\le N$ sao cho $A_i + A_j$ chia hết cho 2.",inputSpec:"Dòng 1: $N$. Dòng 2: $N$ số nguyên $A_i$.",outputSpec:"Một số nguyên duy nhất là số cặp thỏa mãn.",constraints:["1 <= N <= 5×10^5","-10^9 <= A_i <= 10^9"],sampleIn:"5\n-2 3 4 -1 6\n",sampleOut:"4\n",hints:["Tổng hai số chẵn khi cả hai cùng chẵn hoặc cả hai cùng lẻ.","Kiểm tra số lẻ an toàn với số âm: x % 2 != 0.","Kết quả = E*(E-1)/2 + O*(O-1)/2 với E, O kiểu long long."],editorial:"Đếm `E` số chẵn và `O` số lẻ trong một lượt duyệt $O(N)$, trả về `E*(E-1)/2 + O*(O-1)/2`.",code:`#include <iostream>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; if (!(cin >> n)) return 0;
    long long e = 0, o = 0;
    for (int i = 0; i < n; ++i) { long long x; cin >> x; if (x % 2 == 0) ++e; else ++o; }
    cout << e * (e - 1) / 2 + o * (o - 1) / 2 << '\\n';
    return 0;
}`}),f({slug:"hsg-divisor-sum-harmonic",title:"Tổng số ước toàn đoạn [1..N] (Harmonic Sum)",level:2,topicSlugs:["cpp-big-o","number-theory-mod"],algorithms:["Harmonic Sum O(N log N)","Number Theory"],prereqs:["cpp-big-o"],skillGoal:"Áp dụng định lý tổng điều hòa ∑⌊N/i⌋ = O(N log N) tính số ước đồng loạt.",statement:"Cho số nguyên dương $N \\le 10^6$. Tính tổng $S = \\sum_{x=1}^{N} d(x)$, với $d(x)$ là số ước nguyên dương của $x$.",inputSpec:"Một số nguyên $N$.",outputSpec:"Giá trị $S$.",constraints:["1 <= N <= 10^6"],sampleIn:"4\n",sampleOut:"8\n",hints:["Thay vì đếm ước của từng x, hãy đếm xem số d xuất hiện làm ước của bao nhiêu số trong [1..N]!","Mỗi số d là ước của đúng floor(N / d) số trong [1..N].","Tổng S = Σ_{d=1..N} floor(N / d) tính ngay trong O(N)!"],editorial:"Đảo thứ tự tổng (Double Counting): $\\sum_{x=1}^N d(x) = \\sum_{d=1}^N \\lfloor N / d \\rfloor$ chỉ mất đúng $O(N)$ (thậm chí $O(\\sqrt{N})$ bằng chia khối thương!).",code:`#include <iostream>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    long long n; if (!(cin >> n)) return 0;
    long long ans = 0;
    for (long long d = 1; d <= n; ++d) ans += n / d;
    cout << ans << '\\n';
    return 0;
}`}),f({slug:"hsg-submatrix-memory-limit",title:"Phân tích Bộ nhớ & Nén hàng bảng 2D",level:3,topicSlugs:["cpp-big-o"],algorithms:["Space Optimization","Rolling Array"],prereqs:["cpp-big-o"],skillGoal:"Tính tổng đường đi lớn nhất trên bảng N×M chỉ dùng O(M) bộ nhớ tránh MLE.",statement:"Cho bảng số nguyên dương $N \\times M$ ($N, M \\le 2000$). Chỉ đi sang phải hoặc xuống dưới, tìm tổng lớn nhất từ $(1,1)$ đến $(N,M)$ với giới hạn bộ nhớ chặt **16 MB**.",inputSpec:"Dòng 1: $N, M$. $N$ dòng tiếp theo mỗi dòng $M$ số.",outputSpec:"Tổng lớn nhất.",constraints:["1 <= N, M <= 2000","1 <= A[i][j] <= 10^9","Memory Limit: 16 MB"],sampleIn:"2 3\n1 2 3\n4 5 6\n",sampleOut:"16\n",hints:["Lưu cả bảng 2000×2000 kiểu long long tốn 32 MB -> MLE!","Ta chỉ cần giữ 1 mảng dp[M] cho hàng hiện tại và đọc từng phần tử trực tiếp.","dp[j] = max(dp[j], dp[j-1]) + x."],editorial:"Kỹ thuật Rolling Array nén bộ nhớ từ $O(NM)$ xuống $O(M)$ (~16 KB!).",code:`#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, m; if (!(cin >> n >> m)) return 0;
    vector<long long> dp(m, 0);
    for (int i = 0; i < n; ++i) {
        for (int j = 0; j < m; ++j) {
            long long x; cin >> x;
            if (i == 0 && j == 0) dp[j] = x;
            else if (i == 0) dp[j] = dp[j - 1] + x;
            else if (j == 0) dp[j] = dp[j] + x;
            else dp[j] = max(dp[j], dp[j - 1]) + x;
        }
    }
    cout << dp[m - 1] << '\\n';
    return 0;
}`}),f({slug:"hsg-triple-sum-reduction",title:"Giảm bậc O(N^3) xuống O(N^2) — Bộ ba Pythagore chỉ số",level:4,topicSlugs:["cpp-big-o"],algorithms:["Meet in the Middle / Frequency","Complexity Reduction"],prereqs:["cpp-big-o"],skillGoal:"Cố định phần tử giữa j để tách vế trái i < j và vế phải k > j độc lập.",statement:"Cho mảng $N \\le 3000$ số nguyên trong $[1, 10^4]$. Đếm số bộ ba $(i < j < k)$ sao cho $A_i + A_k = 2 A_j$.",inputSpec:"Dòng 1: $N$. Dòng 2: $N$ số nguyên.",outputSpec:"Số bộ ba thỏa mãn.",constraints:["3 <= N <= 3000","1 <= A_i <= 10^4"],sampleIn:"5\n1 2 3 4 5\n",sampleOut:"4\n",hints:["Nếu cố định j ở giữa, với mỗi k > j ta cần đếm số i < j có A_i = 2*A_j - A_k.","Duy trì mảng tần suất leftCnt[val] của các phần tử bên trái j.","Khi chuyển j sang j+1, chỉ cần tăng ++leftCnt[A[j]]!"],editorial:"Cố định $j$ ở giữa giúp giảm từ $O(N^3)$ xuống $O(N^2)$ thời gian và $O(\\max A)$ bộ nhớ.",code:`#include <iostream>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; if (!(cin >> n)) return 0;
    vector<int> a(n); for (int i = 0; i < n; ++i) cin >> a[i];
    vector<int> cnt(20005, 0);
    long long ans = 0;
    for (int j = 0; j < n; ++j) {
        for (int k = j + 1; k < n; ++k) {
            int need = 2 * a[j] - a[k];
            if (need >= 0 && need <= 20000) ans += cnt[need];
        }
        ++cnt[a[j]];
    }
    cout << ans << '\\n';
    return 0;
}`}),f({slug:"hsg-olympiad-constant-opt",title:"Tối ưu Hằng số & Phép toán Bitset trên Ma trận Kề",level:5,topicSlugs:["cpp-big-o","hsgqg-strategy-partial"],algorithms:["Bitset Optimization O(N^3 / 64)"],prereqs:["cpp-big-o","bitmask-mitm"],skillGoal:"Đếm tam giác trên đồ thị dày N = 1500 trong < 0.2s bằng std::bitset.",statement:"Cho đồ thị vô hướng đơn $N \\le 1500$ đỉnh biểu diễn bằng ma trận kề $0/1$. Đếm số tam giác $(u < v < w)$ đôi một có cạnh nối.",inputSpec:"Dòng 1: $N$. $N$ dòng sau: xâu nhị phân độ dài $N$.",outputSpec:"Số tam giác.",constraints:["3 <= N <= 1500"],sampleIn:"4\n0111\n1010\n1101\n1010\n",sampleOut:"2\n",hints:["Với mỗi cạnh (u, v), số đỉnh chung w kề cả u và v là popcount(adj[u] & adj[v]).","Lưu mỗi hàng ma trận kề bằng std::bitset<1505>.","Tổng số tam giác bằng tổng số đỉnh chung chia cho 3 (vì mỗi tam giác có 3 cạnh)."],editorial:"Phép `(adj[u] & adj[v]).count()` xử lý 64 bit/lệnh CPU, giảm $O(N^3)$ xuống $O(N^3 / 64) \\approx 1.7 \\times 10^7$ lệnh.",code:`#include <bitset>
#include <iostream>
#include <string>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; if (!(cin >> n)) return 0;
    vector<bitset<1505>> adj(n);
    for (int i = 0; i < n; ++i) {
        string row; cin >> row;
        for (int j = 0; j < n; ++j) if (row[j] == '1') adj[i][j] = 1;
    }
    long long ans = 0;
    for (int u = 0; u < n; ++u)
        for (int v = u + 1; v < n; ++v)
            if (adj[u][v]) ans += (adj[u] & adj[v]).count();
    cout << (ans / 3) << '\\n';
    return 0;
}`}),f({slug:"hsg-subset-sum-backtrack",title:"Đếm tập con có tổng bằng S (Quay lui cắt nhánh)",level:1,topicSlugs:["cpp-recursion-stl"],algorithms:["Recursion","Backtracking"],prereqs:["cpp-recursion-stl"],skillGoal:"Viết hàm đệ quy quay lui sạch với tham chiếu hằng.",statement:"Cho mảng $N \\le 20$ số nguyên dương và mục tiêu $S$. Đếm số tập con có tổng đúng bằng $S$.",inputSpec:"Dòng 1: $N, S$. Dòng 2: $N$ số nguyên dương.",outputSpec:"Số tập con thỏa mãn.",constraints:["1 <= N <= 20","1 <= S, A_i <= 10^9"],sampleIn:"3 5\n2 3 5\n",sampleOut:"2\n",hints:["Hàm dfs(idx, curSum) xét 2 nhánh: bỏ qua A[idx] hoặc cộng A[idx].","Cắt nhánh sớm khi curSum > S.","Truyền const vector<long long>& a."],editorial:"Quay lui $O(2^N)$ với $N \\le 20$.",code:`#include <iostream>
#include <vector>
using namespace std;
long long dfs(int i, long long cur, long long S, const vector<long long>& a) {
    if (cur > S) return 0;
    if (i == (int)a.size()) return cur == S;
    return dfs(i + 1, cur, S, a) + dfs(i + 1, cur + a[i], S, a);
}
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; long long S; if (!(cin >> n >> S)) return 0;
    vector<long long> a(n); for (int i = 0; i < n; ++i) cin >> a[i];
    cout << dfs(0, 0, S, a) << '\\n';
    return 0;
}`}),f({slug:"hsg-hanoi-moves",title:"Tháp Hà Nội — In trình tự di chuyển đệ quy",level:1,topicSlugs:["cpp-recursion-stl"],algorithms:["Recursion","Divide & Conquer"],prereqs:["cpp-recursion-stl"],skillGoal:"Hiểu bản chất quy nạp đệ quy chia bài toán N đĩa về N - 1 đĩa.",statement:"Cho $N \\le 16$ đĩa đặt tại cột 1 theo thứ tự nhỏ ở trên. Tìm số bước ít nhất $2^N - 1$ và in từng bước chuyển toàn bộ sang cột 3 (dùng cột 2 làm trung gian).",inputSpec:"Một số nguyên $N$.",outputSpec:"Dòng 1: số bước $K$. $K$ dòng sau: `from to`.",constraints:["1 <= N <= 16"],sampleIn:"2\n",sampleOut:"3\n1 2\n1 3\n2 3\n",hints:["Để chuyển N đĩa từ A sang C: chuyển N-1 đĩa từ A sang B, chuyển đĩa lớn nhất A -> C, rồi chuyển N-1 đĩa từ B sang C.","Base case: N == 0 thì return."],editorial:"Hàm đệ quy 3 dòng kinh điển với độ phức tạp $O(2^N)$.",code:`#include <iostream>
using namespace std;
void hanoi(int n, int from, int aux, int to) {
    if (n == 0) return;
    hanoi(n - 1, from, to, aux);
    cout << from << ' ' << to << '\\n';
    hanoi(n - 1, aux, from, to);
}
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; if (!(cin >> n)) return 0;
    cout << ((1 << n) - 1) << '\\n';
    hanoi(n, 1, 2, 3);
    return 0;
}`}),f({slug:"hsg-permutation-lex",title:"Sinh hoán vị từ điển bằng std::next_permutation",level:2,topicSlugs:["cpp-recursion-stl","brute-force-enumeration"],algorithms:["STL next_permutation"],prereqs:["cpp-recursion-stl"],skillGoal:"Sử dụng std::sort + do...while(next_permutation) liệt kê mọi hoán vị phân biệt.",statement:"Cho xâu ký tự độ dài $N \\le 8$. In số lượng và toàn bộ các hoán vị phân biệt theo thứ tự từ điển tăng dần.",inputSpec:"Một xâu $S$.",outputSpec:"Dòng 1: số hoán vị phân biệt. Các dòng sau: từng hoán vị.",constraints:["1 <= |S| <= 8"],sampleIn:"aba\n",sampleOut:"3\naab\naba\nbaa\n",hints:["Sắp xếp xâu S tăng dần trước khi gọi next_permutation.","std::next_permutation tự động bỏ qua hoán vị trùng nhau!"],editorial:"`sort` rồi dùng vòng lặp `do { res.push_back(s); } while (next_permutation(s.begin(), s.end()));`.",code:`#include <algorithm>
#include <iostream>
#include <string>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    string s; if (!(cin >> s)) return 0;
    sort(s.begin(), s.end());
    vector<string> ans;
    do { ans.push_back(s); } while (next_permutation(s.begin(), s.end()));
    cout << ans.size() << '\\n';
    for (const auto& x : ans) cout << x << '\\n';
    return 0;
}`}),f({slug:"hsg-n-queens-count",title:"Bài toán N Quân Hậu (Quay lui đánh dấu đường chéo O(1))",level:3,topicSlugs:["cpp-recursion-stl","brute-force-enumeration"],algorithms:["Backtracking","Diagonal Indexing"],prereqs:["cpp-recursion-stl"],skillGoal:"Kiểm tra đe dọa cột và 2 đường chéo trong O(1) bằng r+c và r-c+n.",statement:"Đếm số cách đặt $N$ quân hậu ($N \\le 12$) lên bàn cờ $N \\times N$ sao cho không có 2 quân nào ăn nhau.",inputSpec:"Một số nguyên $N$.",outputSpec:"Số cách đặt hợp lệ.",constraints:["1 <= N <= 12"],sampleIn:"8\n",sampleOut:"92\n",hints:["Đặt lần lượt từng hàng r = 0..N-1.","Các ô trên cùng đường chéo phụ có cùng r + c; đường chéo chính có cùng r - c + N.","Đánh dấu 3 mảng bool col[], d1[], d2[] rồi quay lui."],editorial:"Quay lui từng hàng kết hợp đánh dấu cột & 2 đường chéo trong $O(1)$.",code:`#include <iostream>
#include <vector>
using namespace std;
int n; long long ans = 0;
vector<bool> col, d1, d2;
void dfs(int r) {
    if (r == n) { ++ans; return; }
    for (int c = 0; c < n; ++c) {
        if (col[c] || d1[r + c] || d2[r - c + n]) continue;
        col[c] = d1[r + c] = d2[r - c + n] = true;
        dfs(r + 1);
        col[c] = d1[r + c] = d2[r - c + n] = false;
    }
}
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    if (!(cin >> n)) return 0;
    col.assign(n, false); d1.assign(2 * n, false); d2.assign(2 * n, false);
    dfs(0);
    cout << ans << '\\n';
    return 0;
}`}),f({slug:"hsg-recursion-stack-trace",title:"Lũy thừa nhanh đệ quy & Truy vết độ sâu Call Stack",level:2,topicSlugs:["cpp-recursion-stl"],algorithms:["Divide & Conquer","Recursion"],prereqs:["cpp-recursion-stl"],skillGoal:"Tránh gọi đệ quy 2 lần trùng lặp làm hỏng độ phức tạp từ O(log B) thành O(B).",statement:"Tính $A^B \\bmod 10^9+7$ bằng đệ quy chia để trị với $B \\le 10^{18}$. Lưu ý: gọi `pow(a, b/2) * pow(a, b/2)` hai lần sẽ biến thành $O(B)$ — hãy lưu biến `half`!",inputSpec:"Hai số $A, B$.",outputSpec:"$A^B \\bmod (10^9 + 7)$.",constraints:["0 <= A, B <= 10^18"],sampleIn:"2 10\n",sampleOut:"1024\n",hints:["Lưu long long half = recPow(a, b / 2) vào 1 biến duy nhất!","Bình phương half * half % MOD, nếu b lẻ nhân thêm a."],editorial:"Chỉ gọi đệ quy 1 nhánh con giúp chiều sâu và tổng số lời gọi đều bằng $O(\\log B)$.",code:`#include <iostream>
using namespace std;
static constexpr long long MOD = 1'000'000'007LL;
long long recPow(long long a, long long b) {
    if (b == 0) return 1;
    long long half = recPow(a, b / 2);
    long long res = half * half % MOD;
    if (b & 1) res = res * (a % MOD) % MOD;
    return res;
}
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    long long a, b; if (!(cin >> a >> b)) return 0;
    cout << recPow(a, b) << '\\n';
    return 0;
}`}),f({slug:"hsg-meet-preview-n20",title:"Chia kẹo cân bằng nhất (N <= 20)",level:4,topicSlugs:["cpp-recursion-stl","bitmask-mitm"],algorithms:["Backtracking","Subset Partition"],prereqs:["cpp-recursion-stl"],skillGoal:"Duyệt toàn bộ 2^N cách chia thành 2 nhóm để tối thiểu hóa chênh lệch tổng.",statement:"Cho $N \\le 20$ quả táo có khối lượng $p_i$. Chia thành 2 nhóm sao cho độ chênh lệch tổng khối lượng giữa hai nhóm là NHỎ NHẤT.",inputSpec:"Dòng 1: $N$. Dòng 2: $p_1..p_N$.",outputSpec:"Chênh lệch nhỏ nhất.",constraints:["1 <= N <= 20","1 <= p_i <= 10^9"],sampleIn:"5\n3 2 7 4 1\n",sampleOut:"1\n",hints:["Gọi S là tổng toàn bộ các quả táo.","Với mỗi tập con có tổng s1, nhóm kia có tổng S - s1 -> chênh lệch |S - 2*s1|.","Duyệt đệ quy hoặc bitmask 2^N tìm min |S - 2*s1|."],editorial:"Đệ quy 2 nhánh $O(2^N)$ với $N \\le 20$ (~10^6 thao tác).",code:`#include <algorithm>
#include <cstdlib>
#include <iostream>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; if (!(cin >> n)) return 0;
    vector<long long> a(n); long long total = 0;
    for (int i = 0; i < n; ++i) { cin >> a[i]; total += a[i]; }
    long long best = total;
    auto dfs = [&](auto&& self, int i, long long s) -> void {
        if (i == n) { best = min(best, llabs(total - 2 * s)); return; }
        self(self, i + 1, s); self(self, i + 1, s + a[i]);
    };
    dfs(dfs, 0, 0);
    cout << best << '\\n';
    return 0;
}`}),f({slug:"hsg-diff-array-lights",title:"Bật tắt dãy đèn đường bằng Mảng hiệu",level:1,topicSlugs:["prefix-sum-diff"],algorithms:["Difference Array"],prereqs:["prefix-sum-diff"],skillGoal:"Dùng Difference Array đếm số đèn được chiếu sáng ít nhất K lần trong O(N + Q).",statement:"Có $N$ vị trí từ $1..N$ và $Q$ bóng đèn chiếu sáng đoạn $[L_i, R_i]$. Đếm số vị trí được ít nhất $K$ bóng đèn chiếu tới.",inputSpec:"Dòng 1: $N, Q, K$. $Q$ dòng: $L_i, R_i$.",outputSpec:"Số vị trí thỏa mãn.",constraints:["1 <= N, Q <= 2×10^5","1 <= K <= Q"],sampleIn:"6 3 2\n1 4\n2 5\n4 6\n",sampleOut:"3\n",hints:["Cộng +1 tại diff[L] và -1 tại diff[R + 1].","Tính tổng tiền tố của diff để biết số bóng đèn phủ mỗi vị trí i."],editorial:"Difference Array $O(N + Q)$.",code:`#include <iostream>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, q, k; if (!(cin >> n >> q >> k)) return 0;
    vector<int> d(n + 2, 0);
    while (q--) { int l, r; cin >> l >> r; ++d[l]; --d[r + 1]; }
    int cur = 0, ans = 0;
    for (int i = 1; i <= n; ++i) { cur += d[i]; if (cur >= k) ++ans; }
    cout << ans << '\\n';
    return 0;
}`}),f({slug:"hsg-prefix-2d-forest",title:"Đếm cây trong Khu rừng 2D (Prefix Sum 2D)",level:2,topicSlugs:["prefix-sum-diff"],algorithms:["2D Prefix Sum","Inclusion-Exclusion"],prereqs:["prefix-sum-diff"],skillGoal:"Cài đặt thành thạo Prefix Sum 2D trả lời truy vấn hình chữ nhật trong O(1).",statement:"Cho bản đồ rừng $N \\times N$ gồm `*` (có cây) và `.` (trống) cùng $Q$ truy vấn đếm số cây trong hình chữ nhật $(r_1, c_1) \\to (r_2, c_2)$.",inputSpec:"Dòng 1: $N, Q$. $N$ dòng bản đồ. $Q$ dòng: $r_1, c_1, r_2, c_2$.",outputSpec:"$Q$ dòng kết quả.",constraints:["1 <= N <= 1000","1 <= Q <= 2×10^5"],sampleIn:"4 2\n.*..\n*.**\n**..\n****\n2 2 3 4\n1 1 4 4\n",sampleOut:"3\n10\n",hints:["P[r][c] = (g[r][c]=='*') + P[r-1][c] + P[r][c-1] - P[r-1][c-1].","Sum = P[r2][c2] - P[r1-1][c2] - P[r2][c1-1] + P[r1-1][c1-1]."],editorial:"Prefix Sum 2D $O(N^2 + Q)$.",code:`#include <iostream>
#include <string>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, q; if (!(cin >> n >> q)) return 0;
    vector<vector<int>> p(n + 1, vector<int>(n + 1, 0));
    for (int r = 1; r <= n; ++r) {
        string s; cin >> s;
        for (int c = 1; c <= n; ++c)
            p[r][c] = (s[c - 1] == '*') + p[r - 1][c] + p[r][c - 1] - p[r - 1][c - 1];
    }
    while (q--) {
        int r1, c1, r2, c2; cin >> r1 >> c1 >> r2 >> c2;
        cout << p[r2][c2] - p[r1 - 1][c2] - p[r2][c1 - 1] + p[r1 - 1][c1 - 1] << '\\n';
    }
    return 0;
}`}),f({slug:"hsg-subarray-divisible-k",title:"Đếm đoạn con có tổng chia hết cho N",level:3,topicSlugs:["prefix-sum-diff","prefix-sum-hashmap"],algorithms:["Prefix Sum Modulo","Counting"],prereqs:["prefix-sum-diff"],skillGoal:"Kết hợp Prefix Sum với đồng dư chuẩn hóa dương ((pref % n) + n) % n.",statement:"Cho mảng $N$ số nguyên (có thể âm). Đếm số đoạn con liên tiếp có tổng chia hết cho $N$.",inputSpec:"Dòng 1: $N$. Dòng 2: $N$ số nguyên.",outputSpec:"Số đoạn con chia hết cho $N$.",constraints:["1 <= N <= 2×10^5","-10^9 <= A_i <= 10^9"],sampleIn:"5\n3 1 2 7 4\n",sampleOut:"1\n",hints:["Sum(l, r) chia hết cho N ⇔ P[r] ≡ P[l-1] (mod N).","Chuẩn hóa số dư âm về [0, N-1] bằng ((pref % n) + n) % n.","Mỗi nhóm có c số dư trùng nhau đóng góp c*(c-1)/2 đoạn."],editorial:"Đếm tần suất số dư của `P[0..N]` mod `N` trong $O(N)$.",code:`#include <iostream>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; if (!(cin >> n)) return 0;
    vector<long long> cnt(n, 0);
    cnt[0] = 1;
    long long pref = 0, ans = 0;
    for (int i = 0; i < n; ++i) {
        long long x; cin >> x;
        pref = ((pref + x) % n + n) % n;
        ans += cnt[pref];
        ++cnt[pref];
    }
    cout << ans << '\\n';
    return 0;
}`}),f({slug:"hsg-max-overlap-events",title:"Số lượng khách có mặt đồng thời tối đa (Sweep Line / Diff)",level:3,topicSlugs:["prefix-sum-diff","sweep-line"],algorithms:["Sweep Line","Event Sorting"],prereqs:["prefix-sum-diff","sorting-compression"],skillGoal:"Mở rộng Difference Array sang tọa độ lớn 10^9 bằng sự kiện (time, +1/-1).",statement:"Có $N$ vị khách đến vào thời điểm $a_i$ và rời đi tại $b_i$ ($a_i, b_i \\le 10^9$, đôi một khác nhau). Tìm số khách có mặt trong nhà hàng nhiều nhất tại cùng một thời điểm.",inputSpec:"Dòng 1: $N$. $N$ dòng: $a_i, b_i$.",outputSpec:"Số khách tối đa.",constraints:["1 <= N <= 2×10^5","1 <= a_i < b_i <= 10^9"],sampleIn:"3\n5 8\n2 4\n3 9\n",sampleOut:"2\n",hints:["Vì tọa độ tới 10^9, không tạo mảng diff[] trực tiếp được.","Đẩy sự kiện {a_i, +1} và {b_i, -1} vào vector rồi sort theo thời gian!","Cộng dồn số khách hiện tại và lấy max."],editorial:"Sweep Line $O(N \\log N)$ — chính là dạng nén tọa độ của Difference Array!",code:`#include <algorithm>
#include <iostream>
#include <utility>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; if (!(cin >> n)) return 0;
    vector<pair<int, int>> ev; ev.reserve(2 * n);
    for (int i = 0; i < n; ++i) { int a, b; cin >> a >> b; ev.push_back({a, 1}); ev.push_back({b, -1}); }
    sort(ev.begin(), ev.end());
    int cur = 0, best = 0;
    for (auto [t, d] : ev) { cur += d; best = max(best, cur); }
    cout << best << '\\n';
    return 0;
}`}),f({slug:"hsg-prefix-xor-queries",title:"Truy vấn XOR trên đoạn tĩnh O(1)",level:2,topicSlugs:["prefix-sum-diff"],algorithms:["Prefix XOR"],prereqs:["prefix-sum-diff"],skillGoal:"Vận dụng tính chất tự nghịch đảo x ^ x = 0 của phép XOR để xây Prefix XOR.",statement:"Cho mảng $N$ số nguyên và $Q$ truy vấn tính $A_L \\oplus A_{L+1} \\oplus \\dots \\oplus A_R$.",inputSpec:"Dòng 1: $N, Q$. Dòng 2: $N$ số. $Q$ dòng: $L, R$.",outputSpec:"$Q$ dòng kết quả.",constraints:["1 <= N, Q <= 2×10^5"],sampleIn:"5 2\n3 2 4 5 1\n2 4\n1 5\n",sampleOut:"3\n1\n",hints:["px[i] = px[i-1] ^ a[i].","XOR(L, R) = px[R] ^ px[L - 1] vì đoạn 1..L-1 tự triệt tiêu!"],editorial:"Prefix XOR $O(N + Q)$.",code:`#include <iostream>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, q; if (!(cin >> n >> q)) return 0;
    vector<int> px(n + 1, 0);
    for (int i = 1; i <= n; ++i) { int x; cin >> x; px[i] = px[i - 1] ^ x; }
    while (q--) { int l, r; cin >> l >> r; cout << (px[r] ^ px[l - 1]) << '\\n'; }
    return 0;
}`}),f({slug:"hsg-2d-diff-submatrix",title:"Cập nhật cộng Hình chữ nhật 2D (2D Difference Array)",level:4,topicSlugs:["prefix-sum-diff"],algorithms:["2D Difference Array"],prereqs:["prefix-sum-diff"],skillGoal:"Thực hiện Q lệnh cộng +V lên hình chữ nhật con 2D trong O(1) mỗi lệnh.",statement:"Cho bảng $N \\times M$ ban đầu bằng 0 và $Q$ lệnh cộng $+V$ vào toàn bộ hình chữ nhật $(r_1, c_1) \\to (r_2, c_2)$. In giá trị lớn nhất trên bảng sau $Q$ lệnh.",inputSpec:"Dòng 1: $N, M, Q$. $Q$ dòng: $r_1, c_1, r_2, c_2, V$.",outputSpec:"Giá trị lớn nhất trên bảng.",constraints:["1 <= N, M <= 1000","1 <= Q <= 2×10^5"],sampleIn:"3 3 2\n1 1 2 2 5\n2 2 3 3 4\n",sampleOut:"9\n",hints:["Cộng +V tại (r1, c1), trừ V tại (r2+1, c1) và (r1, c2+1), cộng bù +V tại (r2+1, c2+1).","Tính 2D Prefix Sum một lượt duy nhất ở cuối để khôi phục bảng."],editorial:"2D Difference Array $O(Q + N \\cdot M)$.",code:`#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, m, q; if (!(cin >> n >> m >> q)) return 0;
    vector<vector<long long>> d(n + 2, vector<long long>(m + 2, 0));
    while (q--) {
        int r1, c1, r2, c2; long long v; cin >> r1 >> c1 >> r2 >> c2 >> v;
        d[r1][c1] += v; d[r2 + 1][c1] -= v; d[r1][c2 + 1] -= v; d[r2 + 1][c2 + 1] += v;
    }
    long long mx = -4e18;
    for (int r = 1; r <= n; ++r)
        for (int c = 1; c <= m; ++c) {
            d[r][c] += d[r - 1][c] + d[r][c - 1] - d[r - 1][c - 1];
            mx = max(mx, d[r][c]);
        }
    cout << mx << '\\n';
    return 0;
}`}),f({slug:"hsg-bs-range-count",title:"Đếm phần tử trong đoạn giá trị [L, R]",level:1,topicSlugs:["binary-search","binary-search-answer"],algorithms:["Sorting","lower_bound / upper_bound"],prereqs:["binary-search"],skillGoal:"Dùng upper_bound - lower_bound trả lời Q truy vấn đếm trong đoạn [L, R].",statement:"Cho mảng $N$ số nguyên và $Q$ truy vấn $[L, R]$. Đếm số phần tử $A_i$ thỏa $L \\le A_i \\le R$.",inputSpec:"Dòng 1: $N, Q$. Dòng 2: $N$ số. $Q$ dòng: $L, R$.",outputSpec:"$Q$ dòng kết quả.",constraints:["1 <= N, Q <= 2×10^5"],sampleIn:"5 2\n10 1 10 3 4\n2 9\n10 10\n",sampleOut:"2\n2\n",hints:["Sắp xếp mảng tăng dần.","Dùng upper_bound(R) - lower_bound(L)."],editorial:"Sort $O(N \\log N)$, mỗi truy vấn $O(\\log N)$.",code:`#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, q; if (!(cin >> n >> q)) return 0;
    vector<int> a(n); for (int i = 0; i < n; ++i) cin >> a[i];
    sort(a.begin(), a.end());
    while (q--) {
        int l, r; cin >> l >> r;
        cout << (upper_bound(a.begin(), a.end(), r) - lower_bound(a.begin(), a.end(), l)) << '\\n';
    }
    return 0;
}`}),f({slug:"hsg-bs-sqrt-precision",title:"Căn bậc hai số thực bằng Binary Search cố định vòng lặp",level:2,topicSlugs:["binary-search"],algorithms:["Real-valued Binary Search"],prereqs:["binary-search"],skillGoal:"Dùng vòng lặp cố định 80 bước thay vì while(hi - lo > eps) tránh lặp vô hạn số thực.",statement:"Cho số thực $X \\in [0, 10^{12}]$. Tính $\\sqrt{X}$ chính xác đến 6 chữ số thập phân bằng tìm kiếm nhị phân.",inputSpec:"Một số thực $X$.",outputSpec:"Giá trị $\\sqrt{X}$ in 6 chữ số sau dấu phẩy.",constraints:["0 <= X <= 10^12"],sampleIn:"2\n",sampleOut:"1.414214\n",hints:["Đặt lo = 0, hi = max(1.0, X) (nhớ trường hợp X < 1 thì sqrt(X) > X!).","Lặp cố định 80 lần: mid = (lo + hi) / 2."],editorial:"Chú ý đặt `hi = max(1.0, X)` cho trường hợp $0 < X < 1$ và lặp cố định 80 bước.",code:`#include <algorithm>
#include <iomanip>
#include <iostream>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    double x; if (!(cin >> x)) return 0;
    double lo = 0.0, hi = max(1.0, x);
    for (int it = 0; it < 80; ++it) {
        double mid = (lo + hi) * 0.5;
        if (mid * mid <= x) lo = mid; else hi = mid;
    }
    cout << fixed << setprecision(6) << lo << '\\n';
    return 0;
}`}),f({slug:"hsg-bs-rotated-array",title:"Tìm phần tử nhỏ nhất trong mảng tăng dần bị xoay vòng",level:3,topicSlugs:["binary-search"],algorithms:["Binary Search on Pivot"],prereqs:["binary-search"],skillGoal:"So sánh A[mid] với A[hi] để xác định nửa mảng chứa điểm gãy xoay vòng.",statement:"Cho mảng gồm $N$ số đôi một phân biệt vốn tăng dần nhưng đã bị xoay vòng sang phải $k$ lần. Tìm giá trị nhỏ nhất trong $O(\\log N)$.",inputSpec:"Dòng 1: $N$. Dòng 2: $N$ số.",outputSpec:"Giá trị nhỏ nhất.",constraints:["1 <= N <= 2×10^5"],sampleIn:"7\n4 5 6 7 0 1 2\n",sampleOut:"0\n",hints:["Phần tử nhỏ nhất nằm ở đầu đoạn tăng thứ hai.","Nếu A[mid] > A[hi] -> điểm nhỏ nhất chắc chắn nằm bên phải mid (lo = mid + 1).","Ngược lại nằm ở [lo..mid] (hi = mid)."],editorial:"So sánh `a[mid]` với `a[hi]` tách thành 2 miền đơn điệu `TTT...FFF` chuẩn mực.",code:`#include <iostream>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; if (!(cin >> n)) return 0;
    vector<int> a(n); for (int i = 0; i < n; ++i) cin >> a[i];
    int lo = 0, hi = n - 1;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] > a[hi]) lo = mid + 1; else hi = mid;
    }
    cout << a[lo] << '\\n';
    return 0;
}`}),f({slug:"hsg-bs-kth-pair-sum",title:"Tìm tổng cặp nhỏ thứ K giữa hai mảng (Binary Search + Two Pointers)",level:5,topicSlugs:["binary-search","binary-search-answer"],algorithms:["Binary Search on Answer","Two Pointers"],prereqs:["binary-search-answer","two-pointers-sliding-window"],skillGoal:"Kết hợp Binary Search on Answer với Two Pointers O(N) đếm cặp tổng <= X.",statement:"Cho hai mảng $A, B$ độ dài $N \\le 10^5$ và số $K$ ($1 \\le K \\le N^2$). Tìm giá trị nhỏ thứ $K$ trong $N^2$ tổng $A_i + B_j$.",inputSpec:"Dòng 1: $N, K$. Dòng 2: mảng $A$. Dòng 3: mảng $B$.",outputSpec:"Tổng nhỏ thứ $K$.",constraints:["1 <= N <= 10^5","1 <= K <= N^2","1 <= A_i, B_i <= 10^9"],sampleIn:"3 4\n1 3 5\n2 4 6\n",sampleOut:"7\n",hints:["Sắp xếp cả A và B tăng dần.","Chặt nhị phân đáp án X: đếm số cặp (i, j) có A[i] + B[j] <= X trong O(N) bằng Two Pointers!","Tìm X nhỏ nhất có số cặp <= X đạt >= K."],editorial:"Sort 2 mảng rồi chặt nhị phân trên `[A[0]+B[0], A[n-1]+B[n-1]]` với hàm đếm Two Pointers $O(N)$ -> tổng $O(N \\log(\\max V))$.",code:`#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; long long k; if (!(cin >> n >> k)) return 0;
    vector<long long> a(n), b(n);
    for (int i = 0; i < n; ++i) cin >> a[i];
    for (int i = 0; i < n; ++i) cin >> b[i];
    sort(a.begin(), a.end()); sort(b.begin(), b.end());
    long long lo = a[0] + b[0], hi = a[n - 1] + b[n - 1];
    while (lo < hi) {
        long long mid = lo + (hi - lo) / 2, cnt = 0;
        int j = n - 1;
        for (int i = 0; i < n; ++i) {
            while (j >= 0 && a[i] + b[j] > mid) --j;
            cnt += (j + 1);
        }
        if (cnt >= k) hi = mid; else lo = mid + 1;
    }
    cout << lo << '\\n';
    return 0;
}`}),f({slug:"hsg-tp-at-most-k-distinct",title:"Đoạn con dài nhất có tối đa K giá trị phân biệt",level:2,topicSlugs:["two-pointers-sliding-window"],algorithms:["Sliding Window","Frequency Map"],prereqs:["two-pointers-sliding-window"],skillGoal:"Duy trì số giá trị phân biệt trong cửa sổ trượt bằng map/mảng tần suất.",statement:"Cho mảng $N$ số nguyên và số $K$. Tìm độ dài đoạn con liên tiếp dài nhất chứa không quá $K$ giá trị phân biệt.",inputSpec:"Dòng 1: $N, K$. Dòng 2: $N$ số.",outputSpec:"Độ dài đoạn dài nhất.",constraints:["1 <= K <= N <= 2×10^5"],sampleIn:"5 2\n1 2 3 1 1\n",sampleOut:"3\n",hints:["Dùng map<int, int> freq lưu tần suất phần tử trong [l, r].","Khi freq.size() > K, giảm freq[a[l]] và erase nếu về 0 rồi tăng l."],editorial:"Sliding Window + `map` chạy $O(N \\log N)$ (hoặc $O(N)$ sau rời rạc hóa).",code:`#include <algorithm>
#include <iostream>
#include <map>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, k; if (!(cin >> n >> k)) return 0;
    vector<int> a(n); for (int i = 0; i < n; ++i) cin >> a[i];
    map<int, int> freq;
    int l = 0, best = 0;
    for (int r = 0; r < n; ++r) {
        ++freq[a[r]];
        while ((int)freq.size() > k) {
            if (--freq[a[l]] == 0) freq.erase(a[l]);
            ++l;
        }
        best = max(best, r - l + 1);
    }
    cout << best << '\\n';
    return 0;
}`}),f({slug:"hsg-tp-shortest-subarray-ge-s",title:"Đoạn con ngắn nhất có tổng >= S",level:2,topicSlugs:["two-pointers-sliding-window"],algorithms:["Sliding Window"],prereqs:["two-pointers-sliding-window"],skillGoal:"Co biên trái L tối đa khi tổng đã đạt >= S để tối thiểu hóa độ dài đoạn.",statement:"Cho mảng $N$ số nguyên DƯƠNG và mục tiêu $S$. Tìm độ dài đoạn con liên tiếp NGẮN NHẤT có tổng $\\ge S$ (hoặc `0` nếu không có).",inputSpec:"Dòng 1: $N, S$. Dòng 2: $N$ số nguyên dương.",outputSpec:"Độ dài ngắn nhất hoặc `0`.",constraints:["1 <= N <= 2×10^5","1 <= S <= 10^{14}"],sampleIn:"6 7\n2 3 1 2 4 3\n",sampleOut:"2\n",hints:["Khi mở rộng r làm sum >= S, liên tục cập nhật best = min(best, r - l + 1) và thu hẹp l chừng nào sum vẫn >= S."],editorial:"Cửa sổ trượt $O(N)$.",code:`#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; long long s; if (!(cin >> n >> s)) return 0;
    vector<long long> a(n); for (int i = 0; i < n; ++i) cin >> a[i];
    int l = 0, best = n + 1; long long cur = 0;
    for (int r = 0; r < n; ++r) {
        cur += a[r];
        while (cur >= s) { best = min(best, r - l + 1); cur -= a[l++]; }
    }
    cout << (best > n ? 0 : best) << '\\n';
    return 0;
}`}),f({slug:"hsg-tp-merge-sorted",title:"Trộn hai mảng đã sắp xếp trong O(N + M)",level:1,topicSlugs:["two-pointers-sliding-window"],algorithms:["Two Pointers Merge"],prereqs:["two-pointers-sliding-window"],skillGoal:"Cài đặt bước trộn nền tảng của Merge Sort trong O(N + M).",statement:"Cho hai mảng tăng dần $A$ ($N$ phần tử) và $B$ ($M$ phần tử). Trộn thành một mảng tăng dần duy nhất.",inputSpec:"Dòng 1: $N, M$. Dòng 2: $A$. Dòng 3: $B$.",outputSpec:"$N + M$ số tăng dần.",constraints:["1 <= N, M <= 2×10^5"],sampleIn:"3 4\n1 4 9\n2 3 5 10\n",sampleOut:"1 2 3 4 5 9 10\n",hints:["Dùng 2 chỉ số i = 0, j = 0 so sánh A[i] và B[j].","Đẩy phần tử nhỏ hơn vào kết quả rồi tăng chỉ số tương ứng."],editorial:"Two Pointers trộn tuyến tính $O(N + M)$.",code:`#include <iostream>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, m; if (!(cin >> n >> m)) return 0;
    vector<int> a(n), b(m);
    for (int i = 0; i < n; ++i) cin >> a[i];
    for (int j = 0; j < m; ++j) cin >> b[j];
    int i = 0, j = 0; bool first = true;
    auto emit = [&](int x) { if (!first) cout << ' '; first = false; cout << x; };
    while (i < n || j < m) {
        if (j == m || (i < n && a[i] <= b[j])) emit(a[i++]);
        else emit(b[j++]);
    }
    cout << '\\n';
    return 0;
}`}),f({slug:"hsg-tp-count-pairs-diff",title:"Đếm số cặp có hiệu không vượt quá D",level:3,topicSlugs:["two-pointers-sliding-window"],algorithms:["Sorting","Two Pointers"],prereqs:["two-pointers-sliding-window"],skillGoal:"Đếm số cặp (i < j) thỏa |A[i] - A[j]| <= D trong O(N log N).",statement:"Cho $N$ số nguyên và ngưỡng $D$. Đếm số cặp chỉ số $(i < j)$ sao cho $|A_i - A_j| \\le D$.",inputSpec:"Dòng 1: $N, D$. Dòng 2: $N$ số.",outputSpec:"Số cặp thỏa mãn.",constraints:["1 <= N <= 2×10^5","0 <= D <= 10^9"],sampleIn:"5 2\n1 5 3 4 2\n",sampleOut:"7\n",hints:["Sắp xếp mảng tăng dần.","Với mỗi r, dịch l lên sao cho a[r] - a[l] <= D -> có thêm (r - l) cặp hợp lệ kết thúc ở r!"],editorial:"Sort + Two Pointers $O(N \\log N)$.",code:`#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; long long d; if (!(cin >> n >> d)) return 0;
    vector<long long> a(n); for (int i = 0; i < n; ++i) cin >> a[i];
    sort(a.begin(), a.end());
    int l = 0; long long ans = 0;
    for (int r = 0; r < n; ++r) {
        while (a[r] - a[l] > d) ++l;
        ans += (r - l);
    }
    cout << ans << '\\n';
    return 0;
}`}),f({slug:"hsg-tp-three-arrays-closest",title:"Bộ ba phần tử gần nhau nhất từ 3 mảng (3 Pointers)",level:4,topicSlugs:["two-pointers-sliding-window"],algorithms:["Three Pointers","Sorting"],prereqs:["two-pointers-sliding-window"],skillGoal:"Tổng quát hóa Two Pointers lên 3 mảng: luôn tiến con trỏ đang đứng ở giá trị nhỏ nhất.",statement:"Cho 3 mảng $A, B, C$ có $N$ phần tử. Chọn mỗi mảng 1 phần tử $(x, y, z)$ sao cho $\\max(x, y, z) - \\min(x, y, z)$ là nhỏ nhất.",inputSpec:"Dòng 1: $N$. 3 dòng sau: mảng $A, B, C$.",outputSpec:"Độ lệch nhỏ nhất.",constraints:["1 <= N <= 10^5"],sampleIn:"3\n1 10 20\n4 12 25\n9 14 21\n",sampleOut:"4\n",hints:["Sắp xếp cả 3 mảng tăng dần và đặt 3 con trỏ i, j, k = 0.","Tại mỗi bước, cách duy nhất có cơ hội giảm (max - min) là tăng con trỏ của phần tử ĐANG NHỎ NHẤT!"],editorial:"Ba con trỏ chạy tổng tối đa $3N$ bước -> $O(N \\log N)$ do bước sắp xếp.",code:`#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; if (!(cin >> n)) return 0;
    vector<long long> a(n), b(n), c(n);
    for (int i = 0; i < n; ++i) cin >> a[i];
    for (int i = 0; i < n; ++i) cin >> b[i];
    for (int i = 0; i < n; ++i) cin >> c[i];
    sort(a.begin(), a.end()); sort(b.begin(), b.end()); sort(c.begin(), c.end());
    int i = 0, j = 0, k = 0; long long best = 4e18;
    while (i < n && j < n && k < n) {
        long long mn = min({a[i], b[j], c[k]}), mx = max({a[i], b[j], c[k]});
        best = min(best, mx - mn);
        if (a[i] == mn) ++i; else if (b[j] == mn) ++j; else ++k;
    }
    cout << best << '\\n';
    return 0;
}`}),f({slug:"hsg-sieve-prime-count",title:"Đếm số nguyên tố trong [1..N] bằng Sàng Eratosthenes",level:1,topicSlugs:["number-theory-mod","number-theory-sieve"],algorithms:["Sieve of Eratosthenes"],prereqs:["number-theory-sieve"],skillGoal:"Cài đặt Sàng Eratosthenes O(N log log N) bắt đầu đánh dấu từ i * i.",statement:"Cho $N \\le 10^7$. Đếm số lượng số nguyên tố không vượt quá $N$.",inputSpec:"Một số nguyên $N$.",outputSpec:"Số lượng số nguyên tố $\\le N$.",constraints:["1 <= N <= 10^7"],sampleIn:"20\n",sampleOut:"8\n",hints:["Dùng vector<char> isPrime(n + 1, 1) (tránh vector<bool> chậm hơn chút ở một số thao tác).","Chỉ lặp i đến i * i <= n và đánh dấu bội từ j = i * i."],editorial:"Sàng Eratosthenes $O(N \\log \\log N)$ xử lý $N = 10^7$ trong ~0.08 giây.",code:`#include <iostream>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; if (!(cin >> n)) return 0;
    vector<char> prime(n + 1, 1);
    if (n >= 0) prime[0] = 0; if (n >= 1) prime[1] = 0;
    for (int i = 2; 1LL * i * i <= n; ++i)
        if (prime[i]) for (int j = i * i; j <= n; j += i) prime[j] = 0;
    int cnt = 0; for (int i = 2; i <= n; ++i) cnt += prime[i];
    cout << cnt << '\\n';
    return 0;
}`}),f({slug:"hsg-ncr-mod-queries",title:"Truy vấn tổ hợp C(n, k) mod (10^9 + 7) trong O(1)",level:2,topicSlugs:["number-theory-mod","combinatorics-probability"],algorithms:["Precomputed Factorials","Fermat Inverse"],prereqs:["number-theory-mod"],skillGoal:"Tiền xử lý mảng fact[] và invFact[] trong O(N) để trả lời Q truy vấn C(n, k) trong O(1).",statement:"Cho $Q \\le 2 \\times 10^5$ truy vấn gồm $(n, k)$ với $0 \\le k \\le n \\le 10^6$. Tính $C_n^k \\bmod (10^9 + 7)$.",inputSpec:"Dòng 1: $Q$. $Q$ dòng sau: $n, k$.",outputSpec:"$Q$ dòng kết quả.",constraints:["1 <= Q <= 2×10^5","0 <= k <= n <= 10^6"],sampleIn:"3\n5 2\n10 3\n6 0\n",sampleOut:"10\n120\n1\n",hints:["Tính fact[i] = fact[i-1] * i % MOD.","Chỉ cần tính 1 lần invFact[MAX] = modPow(fact[MAX], MOD - 2), rồi tính ngược invFact[i-1] = invFact[i] * i % MOD trong O(N)!"],editorial:"Tiền xử lý tuyến tính $O(N)$ cực đẹp và trả lời mỗi truy vấn trong $O(1)$.",code:`#include <iostream>
#include <vector>
using namespace std;
static constexpr long long MOD = 1'000'000'007LL;
long long modPow(long long a, long long b) {
    long long r = 1; a %= MOD;
    while (b > 0) { if (b & 1) r = r * a % MOD; a = a * a % MOD; b >>= 1; }
    return r;
}
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    constexpr int MAXN = 1000000;
    vector<long long> fact(MAXN + 1, 1), inv(MAXN + 1, 1);
    for (int i = 1; i <= MAXN; ++i) fact[i] = fact[i - 1] * i % MOD;
    inv[MAXN] = modPow(fact[MAXN], MOD - 2);
    for (int i = MAXN; i >= 1; --i) inv[i - 1] = inv[i] * i % MOD;
    int q; if (!(cin >> q)) return 0;
    while (q--) {
        int n, k; cin >> n >> k;
        cout << fact[n] * inv[k] % MOD * inv[n - k] % MOD << '\\n';
    }
    return 0;
}`}),f({slug:"hsg-gcd-lcm-safe",title:"GCD & LCM an toàn chống tràn số 64-bit",level:1,topicSlugs:["number-theory-mod","number-theory-sieve"],algorithms:["Euclidean Algorithm","Overflow-safe LCM"],prereqs:["number-theory-mod"],skillGoal:"Dùng std::gcd của C++17 và công thức (a / gcd(a, b)) * b.",statement:"Cho $a, b \\le 10^9$. Tính $\\gcd(a, b)$ và $\\text{lcm}(a, b)$.",inputSpec:"Hai số nguyên dương $a, b$.",outputSpec:"Hai số $\\gcd(a, b)$ và $\\text{lcm}(a, b)$.",constraints:["1 <= a, b <= 10^9"],sampleIn:"12 18\n",sampleOut:"6 36\n",hints:["C++17 có sẵn std::gcd trong header <numeric>.","Luôn chia trước khi nhân: (a / g) * b."],editorial:"Thuật toán Euclid $O(\\log \\min(a, b))$.",code:`#include <iostream>
#include <numeric>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    long long a, b; if (!(cin >> a >> b)) return 0;
    long long g = gcd(a, b);
    cout << g << ' ' << (a / g) * b << '\\n';
    return 0;
}`}),f({slug:"hsg-spf-factorization",title:"Phân tích thừa số nguyên tố siêu tốc O(log X) bằng Sàng SPF",level:3,topicSlugs:["number-theory-mod","number-theory-sieve"],algorithms:["Smallest Prime Factor Sieve"],prereqs:["number-theory-sieve"],skillGoal:"Tiền xử lý ước nguyên tố nhỏ nhất spf[x] để phân tích Q = 10^5 số trong O(Q log X).",statement:"Cho $Q \\le 10^5$ số nguyên dương $X \\le 10^6$. Với mỗi số, đếm số ước nguyên tố phân biệt của $X$.",inputSpec:"Dòng 1: $Q$. $Q$ dòng sau: $X$.",outputSpec:"$Q$ dòng kết quả.",constraints:["1 <= Q <= 10^5","2 <= X <= 10^6"],sampleIn:"3\n12\n30\n17\n",sampleOut:"2\n3\n1\n",hints:["Sàng spf[i] lưu ước nguyên tố nhỏ nhất của i.","Để phân tích x, lặp p = spf[x] rồi chia hết mọi thừa số p trong x -> chỉ tốn <= 20 bước!"],editorial:"Sàng SPF $O(M \\log \\log M)$ + phân tích $O(Q \\log M)$.",code:`#include <iostream>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    constexpr int MAXV = 1000000;
    vector<int> spf(MAXV + 1, 0);
    for (int i = 2; i <= MAXV; ++i)
        if (!spf[i]) for (int j = i; j <= MAXV; j += i) if (!spf[j]) spf[j] = i;
    int q; if (!(cin >> q)) return 0;
    while (q--) {
        int x; cin >> x; int cnt = 0;
        while (x > 1) { int p = spf[x]; ++cnt; while (x % p == 0) x /= p; }
        cout << cnt << '\\n';
    }
    return 0;
}`}),f({slug:"hsg-mod-big-mul-128",title:"Lũy thừa Modulo lớn M <= 10^18 bằng __int128",level:4,topicSlugs:["number-theory-mod"],algorithms:["__int128 Modular Multiplication","Binary Exponentiation"],prereqs:["number-theory-mod"],skillGoal:"Tránh tràn 64-bit khi modulo M lên tới 10^18 (nền tảng kiểm tra nguyên tố Miller-Rabin).",statement:"Cho 3 số nguyên không âm $A, B, M$ ($1 \\le M \\le 10^{18}$). Tính $A^B \\bmod M$.",inputSpec:"Ba số $A, B, M$.",outputSpec:"$A^B \\bmod M$.",constraints:["0 <= A, B <= 10^18","1 <= M <= 10^18"],sampleIn:"1000000000000 2 1000000000000000003\n",sampleOut:"999999999999999997\n",hints:["Khi M = 10^18, tích (a * b) đạt 10^36 vượt xa long long (9×10^18)!","Trên GCC 64-bit C++17, dùng (long long)((__int128)a * b % m)."],editorial:"Phép nhân 128-bit `(__int128)` tính chính xác trong $O(1)$.",code:`#include <iostream>
using namespace std;
long long mulMod(long long a, long long b, long long m) {
    return static_cast<long long>((static_cast<__int128>(a % m) * (b % m)) % m);
}
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    long long a, b, m; if (!(cin >> a >> b >> m)) return 0;
    long long res = 1 % m; a %= m;
    while (b > 0) { if (b & 1) res = mulMod(res, a, m); a = mulMod(a, a, m); b >>= 1; }
    cout << res << '\\n';
    return 0;
}`}),f({slug:"hsg-fermat-tower-edge",title:"Tổng cấp số nhân modulo (1 + a + a^2 + ... + a^n) mod M (M bất kỳ)",level:5,topicSlugs:["number-theory-mod"],algorithms:["Divide & Conquer Geometric Series"],prereqs:["number-theory-mod"],skillGoal:"Tính tổng cấp số nhân modulo M hợp số (không tồn tại nghịch đảo của a - 1) trong O(log N).",statement:"Cho $a, n, M$ ($M$ KHÔNG nhất thiết nguyên tố, $n \\le 10^{18}$). Tính $S(n) = (1 + a + a^2 + \\dots + a^{n-1}) \\bmod M$.",inputSpec:"Ba số $a, n, M$.",outputSpec:"$S(n) \\bmod M$.",constraints:["1 <= a, n <= 10^18","1 <= M <= 10^9"],sampleIn:"2 5 100\n",sampleOut:"31\n",hints:["Không thể dùng công thức (a^n - 1)/(a - 1) khi gcd(a - 1, M) > 1!","Chia đôi số hạng: S(2k) = S(k) * (1 + a^k), và S(2k + 1) = 1 + a * S(2k)!","Đệ quy trả về cặp {S(n), a^n} trong O(log n)."],editorial:"Chia để trị đồng thời cặp `(S(n), a^n)` trong $O(\\log n)$ hoạt động với MỌI modulo $M$.",code:`#include <iostream>
#include <utility>
using namespace std;
pair<long long, long long> solve(long long a, long long n, long long m) {
    if (n == 0) return {0, 1 % m};
    if (n % 2 == 1) {
        auto [s, p] = solve(a, n - 1, m);
        return {(1 + a % m * s) % m, p * (a % m) % m};
    }
    auto [s, p] = solve(a, n / 2, m);
    return {s * (1 + p) % m, p * p % m};
}
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    long long a, n, m; if (!(cin >> a >> n >> m)) return 0;
    cout << solve(a, n, m).first << '\\n';
    return 0;
}`}),f({slug:"hsg-bsa-aggressive-cows",title:"Bố trí Trạm phát sóng xa nhau nhất (Max-of-Min)",level:2,topicSlugs:["binary-search-answer"],algorithms:["Binary Search on Answer","Greedy Placement"],prereqs:["binary-search-answer"],skillGoal:"Dạng bài đối ngẫu Max-of-Min: chặt nhị phân tìm khoảng cách tối thiểu lớn nhất.",statement:"Cho $N$ vị trí $x_i$ trên trục số và $C$ trạm phát sóng. Đặt $C$ trạm vào $C$ vị trí sao cho khoảng cách nhỏ nhất giữa 2 trạm bất kỳ là LỚN NHẤT.",inputSpec:"Dòng 1: $N, C$. Dòng 2: $N$ tọa độ $x_i$.",outputSpec:"Khoảng cách nhỏ nhất lớn nhất có thể.",constraints:["2 <= C <= N <= 2×10^5","0 <= x_i <= 10^9"],sampleIn:"5 3\n1 2 8 4 9\n",sampleOut:"3\n",hints:["Sắp xếp x[] tăng dần.","Với ngưỡng D: tham lam đặt trạm đầu tại x[0], mỗi trạm sau đặt tại vị trí đầu tiên >= last + D.","Chặt nhị phân tìm D lớn nhất (nhớ làm tròn LÊN mid = lo + (hi - lo + 1)/2!)."],editorial:"Sort + Binary Search on Answer $O(N \\log(\\max X))$.",code:`#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, c; if (!(cin >> n >> c)) return 0;
    vector<long long> x(n); for (int i = 0; i < n; ++i) cin >> x[i];
    sort(x.begin(), x.end());
    long long lo = 0, hi = x.back() - x.front();
    while (lo < hi) {
        long long mid = lo + (hi - lo + 1) / 2;
        int placed = 1; long long last = x[0];
        for (int i = 1; i < n; ++i) if (x[i] - last >= mid) { ++placed; last = x[i]; }
        if (placed >= c) lo = mid; else hi = mid - 1;
    }
    cout << lo << '\\n';
    return 0;
}`}),f({slug:"hsg-bsa-rope-cutting-real",title:"Cắt K đoạn dây dài nhất (Real Binary Search on Answer)",level:2,topicSlugs:["binary-search-answer"],algorithms:["Real Binary Search on Answer"],prereqs:["binary-search-answer"],skillGoal:"Chặt nhị phân trên đáp án số thực với 80 bước lặp cố định.",statement:"Cho $N$ sợi dây độ dài $a_i$. Cắt ra ít nhất $K$ đoạn dây bằng nhau (không được nối dây). Tìm độ dài lớn nhất mỗi đoạn (chính xác 6 chữ số thập phân).",inputSpec:"Dòng 1: $N, K$. Dòng 2: $a_1..a_N$.",outputSpec:"Độ dài lớn nhất (6 chữ số thập phân).",constraints:["1 <= N, K <= 10^5","1 <= a_i <= 10^7"],sampleIn:"4 11\n802 743 457 539\n",sampleOut:"200.500000\n",hints:["Với độ dài L, tổng số đoạn cắt được là Σ floor(a[i] / L).","Chạy đúng 80 vòng lặp chia đôi [0, max(a)]."],editorial:"Chặt nhị phân số thực 80 bước trong $O(80 \\cdot N)$.",code:`#include <algorithm>
#include <iomanip>
#include <iostream>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; long long k; if (!(cin >> n >> k)) return 0;
    vector<double> a(n); double hi = 0;
    for (int i = 0; i < n; ++i) { cin >> a[i]; hi = max(hi, a[i]); }
    double lo = 0.0;
    for (int it = 0; it < 80; ++it) {
        double mid = (lo + hi) * 0.5;
        long long cnt = 0;
        for (double x : a) { cnt += static_cast<long long>(x / mid); if (cnt >= k) break; }
        if (cnt >= k) lo = mid; else hi = mid;
    }
    cout << fixed << setprecision(6) << lo << '\\n';
    return 0;
}`}),f({slug:"hsg-bsa-kth-multiplication",title:"Số nhỏ thứ K trong bảng cửu chương N × N",level:4,topicSlugs:["binary-search-answer"],algorithms:["Binary Search on Answer","Math Counting"],prereqs:["binary-search-answer"],skillGoal:"Đếm nhanh trong O(N) số phần tử <= X trong bảng tích i * j (1 <= i, j <= N).",statement:"Cho bảng cửu chương kích thước $N \\times N$ ($N \\le 10^6$, $N$ lẻ), ô $(i, j)$ có giá trị $i \\cdot j$. Tìm số nhỏ thứ $K$ (trung vị là $K = (N^2 + 1)/2$).",inputSpec:"Hai số $N, K$.",outputSpec:"Giá trị nhỏ thứ $K$.",constraints:["1 <= N <= 10^6","1 <= K <= N^2"],sampleIn:"3 5\n",sampleOut:"3\n",hints:["Ở hàng thứ i, các phần tử là i, 2i, ..., Ni.","Số phần tử <= X ở hàng i bằng min(N, X / i)!","Tổng đếm chạy trong O(N) -> tổng thuật toán O(N log(N^2))."],editorial:"Chặt nhị phân trên `[1, N*N]` với hàm đếm `Σ min(N, mid / i)`.",code:`#include <algorithm>
#include <iostream>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    long long n, k; if (!(cin >> n >> k)) return 0;
    long long lo = 1, hi = n * n;
    while (lo < hi) {
        long long mid = lo + (hi - lo) / 2, cnt = 0;
        for (long long i = 1; i <= n; ++i) cnt += min(n, mid / i);
        if (cnt >= k) hi = mid; else lo = mid + 1;
    }
    cout << lo << '\\n';
    return 0;
}`}),f({slug:"hsg-bsa-min-max-edge-path",title:"Đường đi có cạnh lớn nhất nhỏ nhất (Binary Search + BFS)",level:4,topicSlugs:["binary-search-answer","dfs-bfs-components"],algorithms:["Binary Search on Answer","BFS"],prereqs:["binary-search-answer","dfs-bfs-components"],skillGoal:"Kết hợp Chặt nhị phân trên đáp án với kiểm tra liên thông đồ thị BFS.",statement:"Cho đồ thị vô hướng có trọng số $N$ đỉnh, $M$ cạnh. Tìm đường đi từ 1 tới $N$ sao cho trọng số cạnh LỚN NHẤT trên đường đi là NHỎ NHẤT có thể.",inputSpec:"Dòng 1: $N, M$. $M$ cạnh $u, v, w$.",outputSpec:"Trọng số cạnh lớn nhất nhỏ nhất, hoặc `-1`.",constraints:["2 <= N <= 10^5","1 <= M <= 2×10^5","1 <= w <= 10^9"],sampleIn:"4 4\n1 2 5\n2 4 2\n1 3 3\n3 4 4\n",sampleOut:"4\n",hints:["Nếu chỉ được đi qua các cạnh có w <= mid, liệu 1 và N có liên thông không?","Kiểm tra bằng BFS trong O(N + M) -> tổng O((N+M) log W)."],editorial:"Binary Search on Answer + BFS (hoặc dùng Kruskal DSU dừng ngay khi `find(1) == find(n)`!).",code:`#include <algorithm>
#include <iostream>
#include <queue>
#include <utility>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, m; if (!(cin >> n >> m)) return 0;
    vector<vector<pair<int, int>>> adj(n + 1);
    int maxW = 0;
    for (int i = 0; i < m; ++i) { int u, v, w; cin >> u >> v >> w; adj[u].push_back({v, w}); adj[v].push_back({u, w}); maxW = max(maxW, w); }
    auto ok = [&](int lim) {
        vector<char> vis(n + 1, 0); queue<int> q; vis[1] = 1; q.push(1);
        while (!q.empty()) {
            int u = q.front(); q.pop();
            if (u == n) return true;
            for (auto [v, w] : adj[u]) if (!vis[v] && w <= lim) { vis[v] = 1; q.push(v); }
        }
        return false;
    };
    if (!ok(maxW)) { cout << -1 << '\\n'; return 0; }
    int lo = 0, hi = maxW;
    while (lo < hi) { int mid = lo + (hi - lo) / 2; if (ok(mid)) hi = mid; else lo = mid + 1; }
    cout << lo << '\\n';
    return 0;
}`}),f({slug:"hsg-bsa-subarray-avg",title:"Trung bình cộng lớn nhất của đoạn độ dài >= L (Olympic)",level:5,topicSlugs:["binary-search-answer","prefix-sum-diff"],algorithms:["Binary Search on Answer","Prefix Sum Transformation"],prereqs:["binary-search-answer","prefix-sum-diff"],skillGoal:"Biến đổi bất đẳng thức trung bình cộng >= X thành tồn tại đoạn tổng >= 0 sau khi trừ X.",statement:"Cho mảng $N$ số nguyên và độ dài tối thiểu $L$. Tìm trung bình cộng lớn nhất của một đoạn con liên tiếp có độ dài $\\ge L$ (in 4 chữ số thập phân).",inputSpec:"Dòng 1: $N, L$. Dòng 2: $A_1..A_N$.",outputSpec:"Trung bình cộng lớn nhất (4 chữ số thập phân).",constraints:["1 <= L <= N <= 10^5","0 <= A_i <= 10^6"],sampleIn:"5 2\n1 5 4 2 3\n",sampleOut:"4.5000\n",hints:["Trung bình đoạn [l, r] >= X ⇔ Σ_{i=l..r} (A[i] - X) >= 0!","Đặt B[i] = A[i] - X và tính Prefix Sum P[i] của B.","Kiểm tra xem có r >= L sao cho P[r] - min_{0 <= j <= r - L} P[j] >= 0 trong O(N)!"],editorial:"Biến đổi thương thành hiệu + Prefix Min + Binary Search 60 bước đạt $O(60 \\cdot N)$.",code:`#include <algorithm>
#include <iomanip>
#include <iostream>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, L; if (!(cin >> n >> L)) return 0;
    vector<double> a(n); for (int i = 0; i < n; ++i) cin >> a[i];
    double lo = 0.0, hi = 1e6;
    vector<double> pref(n + 1, 0);
    for (int it = 0; it < 60; ++it) {
        double mid = (lo + hi) * 0.5;
        for (int i = 1; i <= n; ++i) pref[i] = pref[i - 1] + (a[i - 1] - mid);
        double minP = 0.0; bool ok = false;
        for (int r = L; r <= n; ++r) {
            minP = min(minP, pref[r - L]);
            if (pref[r] - minP >= 0.0) { ok = true; break; }
        }
        if (ok) lo = mid; else hi = mid;
    }
    cout << fixed << setprecision(4) << lo << '\\n';
    return 0;
}`}),f({slug:"hsg-greedy-coin-counterexample",title:"Kiểm chứng Phản ví dụ Tham lam Đổi tiền",level:1,topicSlugs:["greedy-proofs"],algorithms:["Counterexample Analysis","Dynamic Programming"],prereqs:["greedy-proofs"],skillGoal:"So sánh trực tiếp kết quả Tham lam và DP trên hệ mệnh giá {1, 3, 4} để hiểu giới hạn của Tham lam.",statement:"Với hệ mệnh giá `{1, 3, 4}` và số tiền $X \\le 10^5$, in ra chênh lệch `(số đồng xu của Tham lam) - (số đồng xu tối ưu thật)`.",inputSpec:"Một số nguyên dương $X$.",outputSpec:"Độ chênh lệch giữa Tham lam và Tối ưu.",constraints:["1 <= X <= 10^5"],sampleIn:"6\n",sampleOut:"1\n",hints:["Với X = 6: Tham lam lấy 4+1+1 = 3 đồng; Tối ưu lấy 3+3 = 2 đồng -> chênh lệch = 1!","Tính dp[X] cho tối ưu và mô phỏng tham lam lấy mệnh giá lớn nhất <= phần còn lại."],editorial:"Minh họa trực quan khi nào Tham lam thất bại và cần Quy hoạch động.",code:`#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int x; if (!(cin >> x)) return 0;
    int g = x / 4 + (x % 4) / 3 + (x % 4) % 3;
    vector<int> dp(x + 1, 1e9); dp[0] = 0;
    for (int s = 1; s <= x; ++s) for (int c : {1, 3, 4}) if (s >= c) dp[s] = min(dp[s], dp[s - c] + 1);
    cout << (g - dp[x]) << '\\n';
    return 0;
}`}),f({slug:"hsg-greedy-exchange-jobs",title:"Lập lịch công việc có trọng số phạt (Exchange Argument)",level:3,topicSlugs:["greedy-proofs"],algorithms:["Greedy","Exchange Argument"],prereqs:["greedy-proofs"],skillGoal:"Áp dụng bất đẳng thức hoán đổi a_i * w_j < a_j * w_i tránh chia số thực.",statement:"Có $N$ công việc với thời gian xử lý $a_i$ và hệ số phạt $w_i$. Xếp thứ tự thực hiện để tối thiểu hóa $\\sum w_i \\cdot C_i$ ($C_i$ là thời điểm xong việc $i$).",inputSpec:"Dòng 1: $N$. $N$ dòng: $a_i, w_i$.",outputSpec:"Tổng phạt nhỏ nhất.",constraints:["1 <= N <= 10^5","1 <= a_i, w_i <= 10^4"],sampleIn:"2\n3 1\n1 5\n",sampleOut:"9\n",hints:["So sánh xếp i trước j vs j trước i: w_j * a_i < w_i * a_j.","Dùng tích số nguyên long long thay vì so sánh phân số double!"],editorial:"Sort theo `a_i * w_j < a_j * w_i` trong $O(N \\log N)$.",code:`#include <algorithm>
#include <iostream>
#include <utility>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; if (!(cin >> n)) return 0;
    vector<pair<long long, long long>> j(n);
    for (int i = 0; i < n; ++i) cin >> j[i].first >> j[i].second;
    sort(j.begin(), j.end(), [](auto x, auto y) { return x.first * y.second < y.first * x.second; });
    long long t = 0, cost = 0;
    for (auto [a, w] : j) { t += a; cost += t * w; }
    cout << cost << '\\n';
    return 0;
}`}),f({slug:"hsg-greedy-regret-heap",title:"Tham lam có hối hận — Uống thuốc hồi máu (Regret Greedy)",level:5,topicSlugs:["greedy-proofs"],algorithms:["Regret Greedy","Priority Queue"],prereqs:["greedy-proofs","stl-containers"],skillGoal:"Dùng Min-Heap lưu các phần tử âm đã chọn để hoàn tác phần tử tệ nhất khi tổng máu < 0.",statement:"Đi từ trái sang phải qua $N$ bình thuốc có hiệu ứng $a_i$ (dương tăng máu, âm trừ máu). Bắt đầu với 0 máu và không bao giờ để máu < 0. Hỏi uống được tối đa bao nhiêu bình?",inputSpec:"Dòng 1: $N$. Dòng 2: $a_1..a_N$.",outputSpec:"Số bình thuốc tối đa.",constraints:["1 <= N <= 2×10^5","-10^9 <= a_i <= 10^9"],sampleIn:"6\n4 -4 1 -3 1 -3\n",sampleOut:"5\n",hints:["Cứ uống mọi bình gặp phải và đẩy vào Min-Heap.","Nếu tổng máu < 0, lập tức 'hối hận' bằng cách nôn ra bình âm nặng nhất (đỉnh Min-Heap)!"],editorial:"Regret Greedy với `priority_queue<long long, vector<long long>, greater<>>` chạy $O(N \\log N)$.",code:`#include <functional>
#include <iostream>
#include <queue>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; if (!(cin >> n)) return 0;
    priority_queue<long long, vector<long long>, greater<>> pq;
    long long hp = 0;
    for (int i = 0; i < n; ++i) {
        long long x; cin >> x;
        hp += x; pq.push(x);
        if (hp < 0) { hp -= pq.top(); pq.pop(); }
    }
    cout << pq.size() << '\\n';
    return 0;
}`}),f({slug:"hsg-greedy-huffman-merge",title:"Nối các thanh gỗ chi phí nhỏ nhất (Huffman Min-Heap)",level:2,topicSlugs:["greedy-proofs","stl-containers"],algorithms:["Greedy","Huffman Min-Heap"],prereqs:["greedy-proofs"],skillGoal:"Dùng Min-Heap luôn gộp 2 thanh ngắn nhất hiện tại trong O(N log N).",statement:"Cho $N$ thanh gỗ độ dài $a_i$. Mỗi bước nối 2 thanh $x, y$ tốn chi phí $x + y$ tạo thanh mới dài $x + y$. Tìm tổng chi phí nhỏ nhất để nối thành 1 thanh duy nhất.",inputSpec:"Dòng 1: $N$. Dòng 2: $a_1..a_N$.",outputSpec:"Tổng chi phí nhỏ nhất.",constraints:["1 <= N <= 2×10^5","1 <= a_i <= 10^9"],sampleIn:"3\n2 3 4\n",sampleOut:"14\n",hints:["Gộp 2 thanh ngắn nhất luôn làm nhỏ nhất số lần đóng góp của các thanh dài!","Dùng priority_queue Min-Heap kiểu long long."],editorial:"Thuật toán Huffman $O(N \\log N)$.",code:`#include <functional>
#include <iostream>
#include <queue>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; if (!(cin >> n)) return 0;
    priority_queue<long long, vector<long long>, greater<>> pq;
    for (int i = 0; i < n; ++i) { long long x; cin >> x; pq.push(x); }
    long long cost = 0;
    while (pq.size() > 1) {
        long long a = pq.top(); pq.pop();
        long long b = pq.top(); pq.pop();
        cost += a + b; pq.push(a + b);
    }
    cout << cost << '\\n';
    return 0;
}`}),f({slug:"hsg-greedy-min-platforms",title:"Số phòng học tối thiểu (Interval Partitioning)",level:3,topicSlugs:["greedy-proofs","sweep-line"],algorithms:["Greedy","Min-Heap"],prereqs:["greedy-proofs"],skillGoal:"Dùng Min-Heap theo dõi phòng trống sớm nhất để xếp lịch không xung đột.",statement:"Có $N$ lớp học diễn ra trong khoảng $[L_i, R_i]$ (có thể dùng chung phòng nếu $L_j > R_i$). Tìm số phòng ít nhất cần dùng.",inputSpec:"Dòng 1: $N$. $N$ dòng: $L_i, R_i$.",outputSpec:"Số phòng ít nhất.",constraints:["1 <= N <= 2×10^5"],sampleIn:"3\n1 2\n2 4\n4 4\n",sampleOut:"2\n",hints:["Số phòng tối thiểu chính bằng số lớp diễn ra đồng thời lớn nhất!","Dùng Sweep Line {L, +1} và {R+1, -1} (hoặc ưu tiên mở trước đóng)."],editorial:"Sweep Line $O(N \\log N)$.",code:`#include <algorithm>
#include <iostream>
#include <utility>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; if (!(cin >> n)) return 0;
    vector<pair<int, int>> ev;
    for (int i = 0; i < n; ++i) { int l, r; cin >> l >> r; ev.push_back({l, 1}); ev.push_back({r + 1, -1}); }
    sort(ev.begin(), ev.end());
    int cur = 0, ans = 0;
    for (auto [t, d] : ev) { cur += d; ans = max(ans, cur); }
    cout << ans << '\\n';
    return 0;
}`}),f({slug:"hsg-greedy-stick-lengths",title:"Cân bằng độ dài các thanh gỗ về Trung vị",level:2,topicSlugs:["greedy-proofs"],algorithms:["Median Property","Sorting"],prereqs:["greedy-proofs"],skillGoal:"Chứng minh điểm $X$ tối thiểu hóa $\\sum |a_i - X|$ chính là Trung vị (Median).",statement:"Cho $N$ thanh gỗ độ dài $p_i$. Tìm tổng chi phí nhỏ nhất $\\sum |p_i - X|$ để điều chỉnh mọi thanh về cùng một độ dài $X$.",inputSpec:"Dòng 1: $N$. Dòng 2: $p_1..p_N$.",outputSpec:"Tổng chi phí nhỏ nhất.",constraints:["1 <= N <= 2×10^5","1 <= p_i <= 10^9"],sampleIn:"5\n2 3 1 5 2\n",sampleOut:"5\n",hints:["Nếu dịch X sang phải 1 đơn vị, số thanh bên trái tăng chi phí và số thanh bên phải giảm chi phí.","Điểm cân bằng tối ưu là trung vị a[n / 2] sau khi sắp xếp!"],editorial:"Sắp xếp và lấy trung vị `med = a[n / 2]` trong $O(N \\log N)$.",code:`#include <algorithm>
#include <cstdlib>
#include <iostream>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; if (!(cin >> n)) return 0;
    vector<long long> a(n); for (int i = 0; i < n; ++i) cin >> a[i];
    sort(a.begin(), a.end());
    long long med = a[n / 2], ans = 0;
    for (long long x : a) ans += llabs(x - med);
    cout << ans << '\\n';
    return 0;
}`}),f({slug:"hsg-greedy-towers-multiset",title:"Xếp tháp khối lập phương nhỏ nhất (Multiset upper_bound)",level:3,topicSlugs:["greedy-proofs","stl-containers"],algorithms:["Greedy","std::multiset::upper_bound"],prereqs:["greedy-proofs","stl-containers"],skillGoal:"Dùng multiset::upper_bound chọn tháp có đỉnh nhỏ nhất > x (chứng minh tương đương Định lý Dilworth).",statement:"Lần lượt nhận $N$ khối lập phương kích thước $k_i$. Đặt khối mới lên đỉnh một tháp hiện có nếu đỉnh tháp đó $> k_i$, hoặc mở tháp mới. Tìm số tháp ít nhất.",inputSpec:"Dòng 1: $N$. Dòng 2: $k_1..k_N$.",outputSpec:"Số tháp ít nhất.",constraints:["1 <= N <= 2×10^5","1 <= k_i <= 10^9"],sampleIn:"5\n3 8 2 1 5\n",sampleOut:"2\n",hints:["Luôn đặt khối mới lên tháp có đỉnh NHỎ NHẤT mà vẫn > k_i để dành các tháp đỉnh lớn cho khối to về sau!","Dùng multiset<int> tops; auto it = tops.upper_bound(k);."],editorial:"Mỗi khối xử lý trong $O(\\log N)$ bằng `multiset::upper_bound`.",code:`#include <iostream>
#include <set>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; if (!(cin >> n)) return 0;
    multiset<int> tops;
    for (int i = 0; i < n; ++i) {
        int k; cin >> k;
        auto it = tops.upper_bound(k);
        if (it != tops.end()) tops.erase(it);
        tops.insert(k);
    }
    cout << tops.size() << '\\n';
    return 0;
}`}),f({slug:"hsg-bit-single-number-xor",title:"Tìm số xuất hiện lẻ lần bằng XOR O(1) bộ nhớ",level:1,topicSlugs:["bitmask-mitm"],algorithms:["Bitwise XOR"],prereqs:["bitmask-mitm"],skillGoal:"Dùng tính chất a ^ a = 0 và a ^ 0 = a.",statement:"Cho mảng $N$ số nguyên trong đó mọi giá trị đều xuất hiện chẵn lần ngoại trừ đúng 1 giá trị xuất hiện lẻ lần. Tìm giá trị đó với $O(1)$ bộ nhớ.",inputSpec:"Dòng 1: $N$. Dòng 2: $N$ số.",outputSpec:"Giá trị xuất hiện lẻ lần.",constraints:["1 <= N <= 5×10^5"],sampleIn:"5\n4 1 2 1 2\n",sampleOut:"4\n",hints:["XOR toàn bộ N phần tử với nhau."],editorial:"Các cặp giống nhau tự triệt tiêu về 0, còn lại đúng phần tử duy nhất.",code:`#include <iostream>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; if (!(cin >> n)) return 0;
    long long x = 0;
    while (n--) { long long v; cin >> v; x ^= v; }
    cout << x << '\\n';
    return 0;
}`}),f({slug:"hsg-bitmask-subset-xor",title:"Đếm tập con có XOR bằng K (N <= 20)",level:2,topicSlugs:["bitmask-mitm"],algorithms:["Bitmask Enumeration"],prereqs:["bitmask-mitm"],skillGoal:"Duyệt mọi tập con bằng vòng lặp mask 0..(1<<N)-1.",statement:"Cho $N \\le 20$ số nguyên và số $K$. Đếm số tập con (kể cả rỗng) có XOR toàn bộ phần tử bằng $K$.",inputSpec:"Dòng 1: $N, K$. Dòng 2: $N$ số.",outputSpec:"Số tập con thỏa mãn.",constraints:["1 <= N <= 20"],sampleIn:"3 3\n1 2 3\n",sampleOut:"2\n",hints:["Dùng mảng dpXor[mask] = dpXor[mask ^ lowbit] ^ a[bit] để tính XOR mọi mask trong O(2^N) thay vì O(N · 2^N)!"],editorial:"Bitmask $O(2^N)$ không cần vòng lặp trong.",code:`#include <iostream>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, k; if (!(cin >> n >> k)) return 0;
    vector<int> a(n); for (int i = 0; i < n; ++i) cin >> a[i];
    int full = 1 << n, ans = 0;
    vector<int> xr(full, 0);
    for (int m = 0; m < full; ++m) {
        if (m > 0) { int b = __builtin_ctz(m); xr[m] = xr[m ^ (1 << b)] ^ a[b]; }
        if (xr[m] == k) ++ans;
    }
    cout << ans << '\\n';
    return 0;
}`}),f({slug:"hsg-mitm-max-sum-mod-m",title:"Tổng tập con lớn nhất theo Modulo M (Meet in the Middle)",level:4,topicSlugs:["bitmask-mitm"],algorithms:["Meet in the Middle","Binary Search"],prereqs:["bitmask-mitm"],skillGoal:"Dùng Meet in the Middle tìm max((sumL + sumR) % M) cho N <= 36.",statement:"Cho mảng $N \\le 36$ số nguyên và số $M \\le 10^9$. Tìm giá trị lớn nhất của $(\\sum_{i \\in S} A_i) \\bmod M$ trên mọi tập con $S$.",inputSpec:"Dòng 1: $N, M$. Dòng 2: $N$ số.",outputSpec:"Giá trị modulo lớn nhất.",constraints:["1 <= N <= 36","1 <= M <= 10^9"],sampleIn:"4 4\n5 2 4 1\n",sampleOut:"3\n",hints:["Sinh tập L (mod M) và R (mod M), sort R.","Với mỗi x ∈ L, có 2 ứng viên tốt nhất trong R: (1) giá trị lớn nhất trong R mà < M - x (tìm bằng lower_bound - 1); (2) phần tử lớn nhất R.back()."],editorial:"Meet in the Middle $O(N \\cdot 2^{N/2})$.",code:`#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;
void gen(int i, int e, long long cur, long long m, const vector<long long>& a, vector<long long>& out) {
    if (i == e) { out.push_back(cur); return; }
    gen(i + 1, e, cur, m, a, out);
    gen(i + 1, e, (cur + a[i]) % m, m, a, out);
}
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; long long m; if (!(cin >> n >> m)) return 0;
    vector<long long> a(n); for (int i = 0; i < n; ++i) { cin >> a[i]; a[i] %= m; }
    vector<long long> L, R;
    gen(0, n / 2, 0, m, a, L); gen(n / 2, n, 0, m, a, R);
    sort(R.begin(), R.end()); R.erase(unique(R.begin(), R.end()), R.end());
    long long best = 0;
    for (long long x : L) {
        best = max(best, (x + R.back()) % m);
        auto it = lower_bound(R.begin(), R.end(), m - x);
        if (it != R.begin()) best = max(best, x + *prev(it));
    }
    cout << best << '\\n';
    return 0;
}`}),f({slug:"hsg-bit-popcount-pairs",title:"Tổng XOR mọi cặp phần tử trong O(N · 30)",level:3,topicSlugs:["bitmask-mitm"],algorithms:["Bit-by-bit Contribution"],prereqs:["bitmask-mitm"],skillGoal:"Kỹ thuật tách đóng góp độc lập từng bit (Bitwise Contribution Technique).",statement:"Cho mảng $N \\le 2 \\times 10^5$ số nguyên không âm $< 2^{30}$. Tính tổng $\\sum_{1 \\le i < j \\le N} (A_i \\oplus A_j)$ theo modulo $10^9 + 7$.",inputSpec:"Dòng 1: $N$. Dòng 2: $N$ số.",outputSpec:"Tổng XOR mọi cặp modulo $10^9 + 7$.",constraints:["1 <= N <= 2×10^5","0 <= A_i < 2^{30}"],sampleIn:"3\n1 2 3\n",sampleOut:"6\n",hints:["Các bit độc lập hoàn toàn với phép XOR!","Ở bit thứ b, nếu có c1 số có bit b = 1 và c0 = N - c1 số có bit b = 0, thì có đúng c1 * c0 cặp tạo ra bit 1 ở vị trí b!","Đóng góp của bit b là c1 * c0 * (1 << b) mod MOD."],editorial:"Tách đóng góp theo 30 bit giảm từ $O(N^2)$ xuống $O(30 N)$.",code:`#include <iostream>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    static constexpr long long MOD = 1'000'000'007LL;
    int n; if (!(cin >> n)) return 0;
    vector<int> a(n); for (int i = 0; i < n; ++i) cin >> a[i];
    long long ans = 0;
    for (int b = 0; b < 30; ++b) {
        long long c1 = 0;
        for (int x : a) if ((x >> b) & 1) ++c1;
        long long c0 = n - c1;
        ans = (ans + (c1 * c0 % MOD) * ((1LL << b) % MOD)) % MOD;
    }
    cout << ans << '\\n';
    return 0;
}`}),f({slug:"hsg-mitm-4sum-zero",title:"Đếm bộ 4 phần tử từ 4 mảng có tổng bằng 0 (Meet in the Middle)",level:3,topicSlugs:["bitmask-mitm"],algorithms:["Meet in the Middle","Sorting / equal_range"],prereqs:["bitmask-mitm"],skillGoal:"Ghép cặp mảng (A+B) và (C+D) giảm O(N^4) xuống O(N^2 log N).",statement:"Cho 4 mảng $A, B, C, D$ kích thước $N \\le 500$. Đếm số bộ chỉ số $(i, j, k, l)$ sao cho $A_i + B_j + C_k + D_l = 0$.",inputSpec:"Dòng 1: $N$. 4 dòng tiếp theo: mảng $A, B, C, D$.",outputSpec:"Số bộ 4 thỏa mãn.",constraints:["1 <= N <= 500"],sampleIn:"2\n1 -1\n-1 1\n0 2\n0 -2\n",sampleOut:"4\n",hints:["Sinh toàn bộ N^2 tổng A[i] + B[j] vào vector AB và C[k] + D[l] vào CD.","Sort CD và dùng equal_range tìm -x cho mỗi x ∈ AB."],editorial:"Meet in the Middle 2 nhóm mảng $O(N^2 \\log N)$.",code:`#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; if (!(cin >> n)) return 0;
    vector<long long> a(n), b(n), c(n), d(n);
    for (int i = 0; i < n; ++i) cin >> a[i];
    for (int i = 0; i < n; ++i) cin >> b[i];
    for (int i = 0; i < n; ++i) cin >> c[i];
    for (int i = 0; i < n; ++i) cin >> d[i];
    vector<long long> ab, cd; ab.reserve(n * n); cd.reserve(n * n);
    for (int i = 0; i < n; ++i) for (int j = 0; j < n; ++j) { ab.push_back(a[i] + b[j]); cd.push_back(c[i] + d[j]); }
    sort(cd.begin(), cd.end());
    long long ans = 0;
    for (long long x : ab) { auto r = equal_range(cd.begin(), cd.end(), -x); ans += r.second - r.first; }
    cout << ans << '\\n';
    return 0;
}`}),f({slug:"hsg-submask-count-3n",title:"Tổng trọng số mọi cặp tập con lồng nhau O(3^N)",level:4,topicSlugs:["bitmask-mitm"],algorithms:["Submask Enumeration O(3^N)"],prereqs:["bitmask-mitm"],skillGoal:"Duyệt mọi submask bằng vòng lặp sub = (sub - 1) & mask.",statement:"Cho mảng giá trị $val[0..2^N-1]$ ($N \\le 12$). Với mỗi `mask`, tính tổng $\\sum_{\\text{sub} \\subseteq \\text{mask}} val[\\text{sub}]$ và in ra XOR của tất cả các tổng đó.",inputSpec:"Dòng 1: $N$. Dòng 2: $2^N$ số nguyên.",outputSpec:"XOR của tất cả $2^N$ tổng tập con.",constraints:["1 <= N <= 12"],sampleIn:"2\n1 2 3 4\n",sampleOut:"14\n",hints:["Dùng for (int sub = mask; ; sub = (sub - 1) & mask) { sum += val[sub]; if (sub == 0) break; }."],editorial:"Duyệt submask trong $O(3^N)$ (hoặc tối ưu lên $O(N \\cdot 2^N)$ bằng SOS DP ở Phase 6!).",code:`#include <iostream>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; if (!(cin >> n)) return 0;
    int full = 1 << n;
    vector<long long> val(full); for (int i = 0; i < full; ++i) cin >> val[i];
    long long xr = 0;
    for (int mask = 0; mask < full; ++mask) {
        long long s = 0;
        for (int sub = mask; ; sub = (sub - 1) & mask) { s += val[sub]; if (sub == 0) break; }
        xr ^= s;
    }
    cout << xr << '\\n';
    return 0;
}`}),f({slug:"hsg-bitmask-lights-toggle",title:"Bật sáng toàn bộ ma trận đèn (Bitmask Hàng đầu + Tham lam hàng dưới)",level:4,topicSlugs:["bitmask-mitm"],algorithms:["Bitmask First Row","Deterministic Propagation"],prereqs:["bitmask-mitm"],skillGoal:"Chỉ cần vét cạn 2^C cách bấm hàng 1; mọi hàng sau bị ép cố định hoàn toàn!",statement:"Cho bảng $R \\times C$ ($R, C \\le 15$) gồm `0` (tắt) và `1` (bật). Bấm ô $(r, c)$ đảo trạng thái chính nó và 4 ô kề cạnh. Tìm số lần bấm ít nhất để toàn bảng đều là `1` (hoặc `-1`).",inputSpec:"Dòng 1: $R, C$. $R$ dòng xâu nhị phân độ dài $C$.",outputSpec:"Số lần bấm ít nhất hoặc `-1`.",constraints:["1 <= R, C <= 15"],sampleIn:"2 2\n01\n10\n",sampleOut:"2\n",hints:["Khi đã cố định cách bấm hàng 0 (2^C lựa chọn), ở hàng r > 0 ta BẮT BUỘC bấm ô (r, c) khi và chỉ khi ô ngay phía trên (r-1, c) vẫn đang là 0!","Kiểm tra hàng cuối cùng có toàn bit 1 không."],editorial:"Vét bitmask hàng đầu + lan truyền bằng phép toán bit từng hàng trong $O(R \\cdot 2^C)$.",code:`#include <algorithm>
#include <iostream>
#include <string>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int R, C; if (!(cin >> R >> C)) return 0;
    vector<int> grid(R, 0);
    for (int r = 0; r < R; ++r) {
        string s; cin >> s;
        for (int c = 0; c < C; ++c) if (s[c] == '1') grid[r] |= (1 << c);
    }
    int full = (1 << C) - 1, best = 1e9;
    for (int firstPress = 0; firstPress <= full; ++firstPress) {
        vector<int> cur = grid;
        int press = firstPress, moves = 0;
        for (int r = 0; r < R; ++r) {
            moves += __builtin_popcount(press);
            cur[r] ^= press ^ ((press << 1) & full) ^ (press >> 1);
            if (r + 1 < R) cur[r + 1] ^= press;
            press = (~cur[r]) & full;
        }
        if (cur[R - 1] == full) best = min(best, moves);
    }
    cout << (best >= 1e9 ? -1 : best) << '\\n';
    return 0;
}`}),f({slug:"hsg-mitm-knapsack-big-w",title:"0/1 Knapsack với W = 10^9 và V = 10^9 (N <= 36 — MITM + Prefix Max)",level:5,topicSlugs:["bitmask-mitm","dp-knapsack-2d"],algorithms:["Meet in the Middle","Prefix Maximum + Binary Search"],prereqs:["bitmask-mitm"],skillGoal:"Giải 0/1 Knapsack khi cả W lẫn V đều 10^9 nhưng N <= 36 bằng MITM + lọc đơn điệu.",statement:"Cho $N \\le 36$ đồ vật $(w_i, v_i)$ với $w_i, v_i \\le 10^9$ và túi sức chứa $W \\le 10^{10}$. Tìm tổng giá trị lớn nhất có tổng trọng lượng $\\le W$.",inputSpec:"Dòng 1: $N, W$. $N$ dòng: $w_i, v_i$.",outputSpec:"Tổng giá trị lớn nhất.",constraints:["1 <= N <= 36","1 <= W <= 10^10"],sampleIn:"4 5\n2 3\n3 4\n4 5\n5 6\n",sampleOut:"7\n",hints:["Sinh 2 danh sách cặp (weight, value) của nửa trái và nửa phải.","Sort nửa phải theo weight tăng dần rồi tính prefixMaxVal[i] = max value trong [0..i]!","Với mỗi (wL, vL) nửa trái, dùng upper_bound tìm vị trí cuối cùng có wR <= W - wL và cộng prefixMaxVal."],editorial:"Meet in the Middle kết hợp Prefix Max trên nửa phải chạy $O(N \\cdot 2^{N/2})$.",code:`#include <algorithm>
#include <iostream>
#include <utility>
#include <vector>
using namespace std;
void gen(int i, int e, long long cw, long long cv, long long W,
         const vector<long long>& w, const vector<long long>& v, vector<pair<long long, long long>>& out) {
    if (cw > W) return;
    if (i == e) { out.push_back({cw, cv}); return; }
    gen(i + 1, e, cw, cv, W, w, v, out);
    gen(i + 1, e, cw + w[i], cv + v[i], W, w, v, out);
}
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; long long W; if (!(cin >> n >> W)) return 0;
    vector<long long> w(n), v(n); for (int i = 0; i < n; ++i) cin >> w[i] >> v[i];
    vector<pair<long long, long long>> L, R;
    gen(0, n / 2, 0, 0, W, w, v, L); gen(n / 2, n, 0, 0, W, w, v, R);
    sort(R.begin(), R.end());
    for (size_t i = 1; i < R.size(); ++i) R[i].second = max(R[i].second, R[i - 1].second);
    long long best = 0;
    for (auto [wl, vl] : L) {
        auto it = upper_bound(R.begin(), R.end(), make_pair(W - wl, (long long)4e18));
        if (it != R.begin()) best = max(best, vl + prev(it)->second);
    }
    cout << best << '\\n';
    return 0;
}`}),f({slug:"hsg-dsu-offline-delete",title:"Phá hủy mảng Offline — Đảo ngược thời gian với DSU",level:4,topicSlugs:["dsu","offline-queries"],algorithms:["Offline Time Reversal","DSU"],prereqs:["dsu"],skillGoal:"Biến bài toán XÓA phần tử thành bài toán THÊM phần tử bằng cách duyệt ngược thời gian.",statement:"Cho mảng $N$ số dương và hoán vị thứ tự phá hủy $p_1..p_N$. Sau mỗi lần phá hủy phần tử $p_k$, tìm tổng lớn nhất của một đoạn liên tiếp chưa bị phá hủy còn lại.",inputSpec:"Dòng 1: $N$. Dòng 2: $A_1..A_N$. Dòng 3: $p_1..p_N$.",outputSpec:"$N$ dòng là tổng đoạn lớn nhất sau mỗi bước phá hủy.",constraints:["1 <= N <= 10^5","0 <= A_i <= 10^9"],sampleIn:"4\n1 3 2 5\n3 4 1 2\n",sampleOut:"5\n4\n3\n0\n",hints:["Nếu duyệt ngược từ k = N về 1, mỗi bước là KHÔI PHỤC phần tử p_k!","Khi khôi phục pos = p_k, gộp DSU với pos-1 và pos+1 nếu chúng đã hoạt động, cộng dồn tổng đoạn sum[root]."],editorial:"Đảo ngược thời gian + DSU lưu tổng mỗi thành phần chạy $O(N \\alpha(N))$.",code:`#include <algorithm>
#include <iostream>
#include <numeric>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; if (!(cin >> n)) return 0;
    vector<long long> a(n + 1), sum(n + 1, 0), ans(n);
    vector<int> ord(n), p(n + 1); vector<char> active(n + 2, 0);
    for (int i = 1; i <= n; ++i) cin >> a[i];
    for (int i = 0; i < n; ++i) cin >> ord[i];
    iota(p.begin(), p.end(), 0);
    auto find = [&](auto&& self, int u) -> int { return p[u] == u ? u : p[u] = self(self, p[u]); };
    auto unite = [&](int u, int v) { u = find(find, u); v = find(find, v); if (u != v) { p[v] = u; sum[u] += sum[v]; } };
    long long best = 0;
    for (int i = n - 1; i >= 0; --i) {
        ans[i] = best;
        int pos = ord[i]; active[pos] = 1; sum[pos] = a[pos];
        if (active[pos - 1]) unite(pos, pos - 1);
        if (active[pos + 1]) unite(pos, pos + 1);
        best = max(best, sum[find(find, pos)]);
    }
    for (int i = 0; i < n; ++i) cout << ans[i] << '\\n';
    return 0;
}`}),f({slug:"hsg-dsu-bipartite-check",title:"Kiểm tra Đồ thị Hai phía Online bằng DSU 2*N đỉnh",level:4,topicSlugs:["dsu"],algorithms:["2-Layer Bipartite DSU"],prereqs:["dsu"],skillGoal:"Dùng kỹ thuật nhân đôi đỉnh (u và u + N đại diện 2 màu) để kiểm tra Bipartite online.",statement:"Lần lượt thêm $M$ cạnh $(u, v)$ vào đồ thị $N$ đỉnh. Tìm chỉ số cạnh ĐẦU TIÊN làm đồ thị mất tính hai phía (tạo chu trình lẻ), hoặc in `-1`.",inputSpec:"Dòng 1: $N, M$. $M$ dòng: $u, v$.",outputSpec:"Chỉ số cạnh (1-based) đầu tiên gây mâu thuẫn, hoặc `-1`.",constraints:["2 <= N <= 10^5","1 <= M <= 2×10^5"],sampleIn:"3 3\n1 2\n2 3\n1 3\n",sampleOut:"3\n",hints:["Tạo DSU kích thước 2*N: u đại diện 'u màu 0', u+N đại diện 'u màu 1'.","Cạnh (u, v) yêu cầu u khác màu v -> nối (u, v+N) và (u+N, v).","Mâu thuẫn xảy ra khi find(u) == find(v)!"],editorial:"2-Layer DSU giải online trong $O(M \\alpha(N))$.",code:`#include <iostream>
#include <numeric>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, m; if (!(cin >> n >> m)) return 0;
    vector<int> p(2 * n + 1); iota(p.begin(), p.end(), 0);
    auto find = [&](auto&& self, int u) -> int { return p[u] == u ? u : p[u] = self(self, p[u]); };
    auto unite = [&](int u, int v) { u = find(find, u); v = find(find, v); if (u != v) p[v] = u; };
    for (int i = 1; i <= m; ++i) {
        int u, v; cin >> u >> v;
        if (find(find, u) == find(find, v)) { cout << i << '\\n'; return 0; }
        unite(u, v + n); unite(u + n, v);
    }
    cout << -1 << '\\n';
    return 0;
}`}),f({slug:"hsg-dsu-next-unpainted",title:"Tô màu đoạn thẳng 1 lần duy nhất bằng DSU nhảy phải",level:3,topicSlugs:["dsu"],algorithms:["DSU Next-Unpainted Pointer"],prereqs:["dsu"],skillGoal:"Dùng DSU duy trì ô chưa tô tiếp theo bên phải để tô Q đoạn trong tổng O(N + Q).",statement:"Có $N$ ô trắng và $Q$ lệnh tô đoạn $[L_i, R_i]$ bằng màu $C_i$ (màu sau ghi đè màu trước). In màu cuối cùng của từng ô.",inputSpec:"Dòng 1: $N, Q$. $Q$ dòng: $L, R, C$.",outputSpec:"$N$ số là màu cuối của từng ô (0 nếu vẫn trắng).",constraints:["1 <= N, Q <= 2×10^5"],sampleIn:"5 2\n1 4 3\n2 3 7\n",sampleOut:"3 7 7 3 0\n",hints:["Duyệt ngược các lệnh tô từ Q về 1: ô nào tô trước (tức lệnh muộn nhất) thì chốt vĩnh viễn màu đó!","Khi tô xong ô x, gán parent[x] = find(x + 1) để lần sau nhảy thẳng qua mọi ô đã tô!"],editorial:"Mỗi ô chỉ bị tô đúng 1 lần -> tổng $O((N+Q)\\alpha(N))$.",code:`#include <iostream>
#include <numeric>
#include <tuple>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, q; if (!(cin >> n >> q)) return 0;
    vector<tuple<int, int, int>> ops(q);
    for (int i = 0; i < q; ++i) { int l, r, c; cin >> l >> r >> c; ops[i] = {l, r, c}; }
    vector<int> nxt(n + 2), col(n + 1, 0); iota(nxt.begin(), nxt.end(), 0);
    auto find = [&](auto&& self, int u) -> int { return nxt[u] == u ? u : nxt[u] = self(self, nxt[u]); };
    for (int i = q - 1; i >= 0; --i) {
        auto [l, r, c] = ops[i];
        for (int x = find(find, l); x <= r; x = find(find, x)) {
            col[x] = c; nxt[x] = x + 1;
        }
    }
    for (int i = 1; i <= n; ++i) cout << col[i] << (i == n ? '\\n' : ' ');
    return 0;
}`}),f({slug:"hsg-dsu-weighted-diff",title:"Weighted DSU — Hệ phương trình hiệu A[v] - A[u] = w",level:5,topicSlugs:["dsu"],algorithms:["Weighted DSU (Potential DSU)"],prereqs:["dsu"],skillGoal:"Duy trì khoảng cách tiềm năng diff[u] = val[u] - val[parent[u]] trong Path Compression.",statement:"Xử lý $Q$ truy vấn trên $N$ biến ẩn: loại 1 khẳng định $A_v - A_u = w$; loại 2 hỏi hiệu $A_v - A_u$ (in `?` nếu chưa xác định được).",inputSpec:"Dòng 1: $N, Q$. $Q$ dòng: `1 u v w` hoặc `2 u v`.",outputSpec:"Kết quả các truy vấn loại 2.",constraints:["1 <= N, Q <= 2×10^5"],sampleIn:"4 4\n1 1 2 5\n1 2 3 3\n2 1 3\n2 1 4\n",sampleOut:"8\n?\n",hints:["Lưu pot[u] = A[u] - A[parent[u]]. Khi nén đường, cộng dồn pot[u] += pot[oldParent]!","Khi gộp u và v với A[v] - A[u] = w, tính pot[rv] theo ru = find(u), rv = find(v)."],editorial:"Potential DSU $O(Q \\alpha(N))$.",code:`#include <iostream>
#include <numeric>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, q; if (!(cin >> n >> q)) return 0;
    vector<int> p(n + 1); vector<long long> pot(n + 1, 0);
    iota(p.begin(), p.end(), 0);
    auto find = [&](auto&& self, int u) -> int {
        if (p[u] == u) return u;
        int r = self(self, p[u]);
        pot[u] += pot[p[u]];
        return p[u] = r;
    };
    while (q--) {
        int t, u, v; cin >> t >> u >> v;
        if (t == 1) {
            long long w; cin >> w;
            int ru = find(find, u), rv = find(find, v);
            if (ru != rv) { p[rv] = ru; pot[rv] = pot[u] + w - pot[v]; }
        } else {
            if (find(find, u) != find(find, v)) cout << "?\\n";
            else cout << (pot[v] - pot[u]) << '\\n';
        }
    }
    return 0;
}`}),f({slug:"hsg-dsu-grid-islands",title:"Đếm số hòn đảo tăng dần trên lưới 2D (Online Grid DSU)",level:3,topicSlugs:["dsu"],algorithms:["2D Grid DSU"],prereqs:["dsu"],skillGoal:"Ánh xạ tọa độ 2D (r, c) thành chỉ số 1D r*M + c cho DSU.",statement:"Biển ban đầu $N \\times M$ toàn nước. Lần lượt có $K$ ô $(r, c)$ nổi thành đất liền. Sau mỗi lần, in số hòn đảo (liên thông 4 cạnh) hiện có.",inputSpec:"Dòng 1: $N, M, K$. $K$ dòng: $r, c$ (0-based).",outputSpec:"$K$ dòng là số hòn đảo hiện tại.",constraints:["1 <= N, M <= 500","1 <= K <= 10^5"],sampleIn:"3 3 4\n0 0\n0 1\n1 2\n0 2\n",sampleOut:"1\n1\n2\n1\n",hints:["Khi 1 ô mới nổi lên, tăng islands++ rồi thử gộp với 4 ô lân cận đã là đất; mỗi lần gộp thành công giảm islands--."],editorial:"Grid DSU $O(K \\alpha(NM))$.",code:`#include <iostream>
#include <numeric>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, m, k; if (!(cin >> n >> m >> k)) return 0;
    vector<int> p(n * m); iota(p.begin(), p.end(), 0);
    vector<char> land(n * m, 0);
    auto find = [&](auto&& self, int u) -> int { return p[u] == u ? u : p[u] = self(self, p[u]); };
    const int dr[4] = {-1, 1, 0, 0}, dc[4] = {0, 0, -1, 1};
    int islands = 0;
    while (k--) {
        int r, c; cin >> r >> c; int id = r * m + c;
        if (!land[id]) {
            land[id] = 1; ++islands;
            for (int d = 0; d < 4; ++d) {
                int nr = r + dr[d], nc = c + dc[d];
                if (nr >= 0 && nr < n && nc >= 0 && nc < m && land[nr * m + nc]) {
                    int a = find(find, id), b = find(find, nr * m + nc);
                    if (a != b) { p[b] = a; --islands; }
                }
            }
        }
        cout << islands << '\\n';
    }
    return 0;
}`}),f({slug:"hsg-dsu-minimum-max-edge",title:"Cạnh lớn nhất nhỏ nhất nối thông u và v (Kruskal DSU)",level:3,topicSlugs:["dsu"],algorithms:["DSU","Sorting Edges"],prereqs:["dsu"],skillGoal:"Giải bài Min-Max Edge nhanh hơn Binary Search + BFS bằng cách sort cạnh và thêm dần vào DSU.",statement:"Cho đồ thị vô hướng có trọng số $N$ đỉnh, $M$ cạnh. Tìm giá trị cạnh lớn nhất nhỏ nhất để đi từ 1 tới $N$.",inputSpec:"Dòng 1: $N, M$. $M$ dòng: $u, v, w$.",outputSpec:"Trọng số tối ưu hoặc `-1`.",constraints:["2 <= N <= 10^5","1 <= M <= 2×10^5"],sampleIn:"4 4\n1 2 5\n2 4 2\n1 3 3\n3 4 4\n",sampleOut:"4\n",hints:["Sắp xếp các cạnh theo w tăng dần và unite lần lượt.","Ngay khi find(1) == find(n), trọng số cạnh vừa thêm chính là đáp án!"],editorial:"Sort + DSU $O(M \\log M)$ — nhanh và gọn hơn Binary Search + BFS.",code:`#include <algorithm>
#include <iostream>
#include <numeric>
#include <tuple>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, m; if (!(cin >> n >> m)) return 0;
    vector<tuple<int, int, int>> e(m);
    for (int i = 0; i < m; ++i) { int u, v, w; cin >> u >> v >> w; e[i] = {w, u, v}; }
    sort(e.begin(), e.end());
    vector<int> p(n + 1); iota(p.begin(), p.end(), 0);
    auto find = [&](auto&& self, int u) -> int { return p[u] == u ? u : p[u] = self(self, p[u]); };
    for (auto [w, u, v] : e) {
        p[find(find, v)] = find(find, u);
        if (find(find, 1) == find(find, n)) { cout << w << '\\n'; return 0; }
    }
    cout << -1 << '\\n';
    return 0;
}`}),f({slug:"hsg-bit-inversion-count",title:"Đếm số cặp nghịch thế (Fenwick Tree + Rời rạc hóa)",level:2,topicSlugs:["fenwick-tree"],algorithms:["Fenwick Tree","Coordinate Compression"],prereqs:["fenwick-tree","sorting-compression"],skillGoal:"Kết hợp Rời rạc hóa + BIT đếm cặp (i < j, A[i] > A[j]) trong O(N log N).",statement:"Cho mảng $N$ số nguyên ($|A_i| \\le 10^9$). Đếm số cặp nghịch thế $(i < j)$ thỏa $A_i > A_j$.",inputSpec:"Dòng 1: $N$. Dòng 2: $N$ số.",outputSpec:"Số cặp nghịch thế.",constraints:["1 <= N <= 2×10^5"],sampleIn:"5\n2 4 1 3 5\n",sampleOut:"3\n",hints:["Rời rạc hóa A về [1..N].","Duyệt i = 0..N-1: cộng i - bit.sum(id) rồi bit.add(id, 1)."],editorial:"Xem cài đặt chuẩn Mục D bài học Fenwick Tree.",code:`#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; if (!(cin >> n)) return 0;
    vector<int> a(n); for (int i = 0; i < n; ++i) cin >> a[i];
    vector<int> c = a; sort(c.begin(), c.end()); c.erase(unique(c.begin(), c.end()), c.end());
    int m = (int)c.size(); vector<int> bit(m + 1, 0);
    auto add = [&](int i) { for (; i <= m; i += i & -i) ++bit[i]; };
    auto sum = [&](int i) { int r = 0; for (; i > 0; i -= i & -i) r += bit[i]; return r; };
    long long inv = 0;
    for (int i = 0; i < n; ++i) {
        int id = (int)(lower_bound(c.begin(), c.end(), a[i]) - c.begin()) + 1;
        inv += i - sum(id); add(id);
    }
    cout << inv << '\\n';
    return 0;
}`}),f({slug:"hsg-bit-kth-order-walk",title:"Tìm phần tử nhỏ thứ K động bằng Walk on BIT O(log N)",level:4,topicSlugs:["fenwick-tree"],algorithms:["Binary Lifting on Fenwick Tree"],prereqs:["fenwick-tree"],skillGoal:"Nhảy trực tiếp trên mảng BIT trong O(log N) thay vì Binary Search O(log^2 N).",statement:"Duy trì tập hợp động các số nguyên trong $[1, N]$ qua $Q$ lệnh: `1 x` thêm $x$, `2 x` xóa 1 bản sao $x$, `3 k` in phần tử nhỏ thứ $k$.",inputSpec:"Dòng 1: $N, Q$. $Q$ dòng lệnh.",outputSpec:"Kết quả các lệnh loại 3.",constraints:["1 <= N, Q <= 2×10^5"],sampleIn:"10 6\n1 5\n1 2\n1 8\n3 2\n2 5\n3 2\n",sampleOut:"5\n8\n",hints:["Lưu tần suất trong BIT.","Nhảy pos từ bit cao nhất 2^17 xuống 2^0: nếu pos + step <= N và bit[pos + step] < k thì tiến sang phải và trừ k -= bit[pos].","Đáp án là pos + 1!"],editorial:"Binary Lifting trên BIT đạt $O(\\log N)$ cho mỗi lệnh tìm nhỏ thứ $K$.",code:`#include <iostream>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, q; if (!(cin >> n >> q)) return 0;
    vector<int> bit(n + 1, 0);
    auto add = [&](int i, int d) { for (; i <= n; i += i & -i) bit[i] += d; };
    auto kth = [&](int k) {
        int pos = 0;
        for (int step = 1 << 18; step > 0; step >>= 1)
            if (pos + step <= n && bit[pos + step] < k) { pos += step; k -= bit[pos]; }
        return pos + 1;
    };
    while (q--) {
        int t, x; cin >> t >> x;
        if (t == 1) add(x, 1);
        else if (t == 2) add(x, -1);
        else cout << kth(x) << '\\n';
    }
    return 0;
}`}),f({slug:"hsg-bit-2d-sum",title:"Fenwick Tree 2D — Cập nhật điểm & Tổng hình chữ nhật O(log^2 N)",level:4,topicSlugs:["fenwick-tree"],algorithms:["2D Fenwick Tree"],prereqs:["fenwick-tree","prefix-sum-diff"],skillGoal:"Mở rộng Fenwick Tree lên 2 chiều cho bảng N×N động.",statement:"Cho bảng $N \\times N$ ($N \\le 1000$) ban đầu bằng 0 và $Q$ lệnh: `1 r c v` cộng $+v$ vào ô $(r, c)$; `2 r1 c1 r2 c2` tính tổng hình chữ nhật.",inputSpec:"Dòng 1: $N, Q$. $Q$ dòng lệnh.",outputSpec:"Kết quả các lệnh loại 2.",constraints:["1 <= N <= 1000","1 <= Q <= 2×10^5"],sampleIn:"3 3\n1 1 2 5\n1 2 2 3\n2 1 1 2 2\n",sampleOut:"8\n",hints:["Lồng 2 vòng lặp lowbit theo hàng r và cột c.","Kết hợp công thức Bao hàm - Loại trừ 4 góc."],editorial:"2D BIT cực gọn chỉ 12 dòng code, chạy $O(Q \\log^2 N)$.",code:`#include <iostream>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, q; if (!(cin >> n >> q)) return 0;
    vector<vector<long long>> bit(n + 1, vector<long long>(n + 1, 0));
    auto add = [&](int r, int c, long long v) {
        for (int i = r; i <= n; i += i & -i)
            for (int j = c; j <= n; j += j & -j) bit[i][j] += v;
    };
    auto sum = [&](int r, int c) {
        long long s = 0;
        for (int i = r; i > 0; i -= i & -i)
            for (int j = c; j > 0; j -= j & -j) s += bit[i][j];
        return s;
    };
    while (q--) {
        int t; cin >> t;
        if (t == 1) { int r, c; long long v; cin >> r >> c >> v; add(r, c, v); }
        else { int r1, c1, r2, c2; cin >> r1 >> c1 >> r2 >> c2; cout << sum(r2, c2) - sum(r1 - 1, c2) - sum(r2, c1 - 1) + sum(r1 - 1, c1 - 1) << '\\n'; }
    }
    return 0;
}`}),f({slug:"hsg-bit-range-add-range-sum",title:"Range Add + Range Sum bằng 2 Fenwick Tree",level:4,topicSlugs:["fenwick-tree"],algorithms:["Dual Fenwick Tree"],prereqs:["fenwick-tree"],skillGoal:"Dùng công thức P[x] = (x+1)∑D[i] - ∑i·D[i] xử lý Range Add & Range Sum chỉ bằng 2 BIT.",statement:"Cho mảng $N$ số bằng 0 và $Q$ lệnh: `1 l r x` cộng $+x$ lên $[l, r]$; `2 l r` hỏi tổng đoạn $[l, r]$.",inputSpec:"Dòng 1: $N, Q$. $Q$ dòng lệnh.",outputSpec:"Tổng các truy vấn loại 2.",constraints:["1 <= N, Q <= 2×10^5"],sampleIn:"5 3\n1 1 3 2\n1 2 5 3\n2 2 4\n",sampleOut:"13\n",hints:["Lưu D[i] trên BIT1 và i*D[i] trên BIT2.","Tổng tiền tố [1..x] = (x + 1) * sum1(x) - sum2(x)."],editorial:"2 Fenwick Tree đạt tốc độ nhanh gấp 3 lần Segment Tree Lazy cho bài Range Add + Range Sum.",code:`#include <iostream>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, q; if (!(cin >> n >> q)) return 0;
    vector<long long> b1(n + 2, 0), b2(n + 2, 0);
    auto add = [&](vector<long long>& b, int i, long long v) { for (; i <= n; i += i & -i) b[i] += v; };
    auto sum = [&](const vector<long long>& b, int i) { long long r = 0; for (; i > 0; i -= i & -i) r += b[i]; return r; };
    auto pref = [&](int x) { return (x + 1LL) * sum(b1, x) - sum(b2, x); };
    while (q--) {
        int t, l, r; cin >> t >> l >> r;
        if (t == 1) {
            long long x; cin >> x;
            add(b1, l, x); add(b1, r + 1, -x);
            add(b2, l, x * l); add(b2, r + 1, -x * (r + 1));
        } else cout << pref(r) - pref(l - 1) << '\\n';
    }
    return 0;
}`}),f({slug:"hsg-bit-lis-count",title:"Đếm số lượng Dãy con tăng dài nhất (BIT lưu cặp {len, ways})",level:5,topicSlugs:["fenwick-tree","dp-foundation-lis"],algorithms:["Fenwick Tree","DP Counting LIS"],prereqs:["fenwick-tree","dp-foundation-lis"],skillGoal:"Dùng BIT lưu trạng thái {độ dài max, số cách} giải quyết bài toán mảng tails[] không làm được.",statement:"Cho mảng $N \\le 2 \\times 10^5$ số nguyên. Đếm số lượng dãy con tăng nghiêm ngặt có độ dài lớn nhất (modulo $10^9 + 7$).",inputSpec:"Dòng 1: $N$. Dòng 2: $N$ số.",outputSpec:"Số lượng LIS modulo $10^9 + 7$.",constraints:["1 <= N <= 2×10^5"],sampleIn:"5\n1 3 5 4 7\n",sampleOut:"2\n",hints:["Rời rạc hóa mảng về [1..M].","Mỗi nút BIT lưu cặp {maxLen, ways} và phép gộp lấy len lớn hơn hoặc cộng ways nếu len bằng nhau.","Tại a[i] (chỉ số nén id), truy vấn tiền tố [1..id - 1] trên BIT!"],editorial:"BIT lưu cặp `{maxLen, ways}` chạy $O(N \\log N)$.",code:`#include <algorithm>
#include <iostream>
#include <utility>
#include <vector>
using namespace std;
static constexpr int MOD = 1'000'000'007;
pair<int, int> mergeNode(pair<int, int> a, pair<int, int> b) {
    if (a.first != b.first) return a.first > b.first ? a : b;
    int w = a.second + b.second; if (w >= MOD) w -= MOD;
    return {a.first, w};
}
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; if (!(cin >> n)) return 0;
    vector<int> a(n); for (int i = 0; i < n; ++i) cin >> a[i];
    vector<int> c = a; sort(c.begin(), c.end()); c.erase(unique(c.begin(), c.end()), c.end());
    int m = (int)c.size();
    vector<pair<int, int>> bit(m + 1, {0, 0});
    auto upd = [&](int i, pair<int, int> v) { for (; i <= m; i += i & -i) bit[i] = mergeNode(bit[i], v); };
    auto qry = [&](int i) { pair<int, int> r = {0, 1}; for (; i > 0; i -= i & -i) if (bit[i].first) r = mergeNode(r, bit[i]); return r; };
    pair<int, int> best = {0, 0};
    for (int x : a) {
        int id = (int)(lower_bound(c.begin(), c.end(), x) - c.begin()) + 1;
        auto prev = qry(id - 1);
        pair<int, int> cur = {prev.first + 1, prev.second};
        upd(id, cur); best = mergeNode(best, cur);
    }
    cout << best.second << '\\n';
    return 0;
}`}),f({slug:"hsg-bit-offline-distinct",title:"Đếm số giá trị phân biệt trên đoạn [L, R] (Offline + Fenwick Tree)",level:5,topicSlugs:["fenwick-tree","offline-queries"],algorithms:["Offline Queries","Fenwick Tree"],prereqs:["fenwick-tree","offline-queries"],skillGoal:"Sắp xếp truy vấn theo biên phải R và chỉ bật bit tại vị trí xuất hiện cuối cùng của mỗi giá trị.",statement:"Cho mảng $N$ số nguyên và $Q$ truy vấn $[L, R]$. Đếm số giá trị phân biệt nằm trong đoạn $[L, R]$.",inputSpec:"Dòng 1: $N, Q$. Dòng 2: $N$ số. $Q$ dòng: $L, R$.",outputSpec:"$Q$ dòng kết quả.",constraints:["1 <= N, Q <= 2×10^5"],sampleIn:"5 2\n1 2 1 3 2\n1 3\n2 5\n",sampleOut:"2\n3\n",hints:["Sắp xếp truy vấn theo R tăng dần.","Khi quét r từ 1..N: nếu giá trị a[r] đã từng xuất hiện ở last[val], tắt bit ở last[val] (-1) và bật bit ở r (+1)!","Đáp án của [L, R] là tổng đoạn [L, R] trên BIT tại thời điểm r == R."],editorial:"Offline Queries + Fenwick Tree chạy $O((N+Q)\\log N)$ — nhanh hơn nhiều so với Mo's Algorithm!",code:`#include <algorithm>
#include <iostream>
#include <map>
#include <tuple>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, q; if (!(cin >> n >> q)) return 0;
    vector<int> a(n + 1); for (int i = 1; i <= n; ++i) cin >> a[i];
    vector<tuple<int, int, int>> qs(q);
    for (int i = 0; i < q; ++i) { int l, r; cin >> l >> r; qs[i] = {r, l, i}; }
    sort(qs.begin(), qs.end());
    vector<int> bit(n + 1, 0), ans(q);
    auto add = [&](int i, int d) { for (; i <= n; i += i & -i) bit[i] += d; };
    auto sum = [&](int i) { int s = 0; for (; i > 0; i -= i & -i) s += bit[i]; return s; };
    map<int, int> last; int curR = 0;
    for (auto [r, l, idx] : qs) {
        while (curR < r) {
            ++curR;
            if (last.count(a[curR])) add(last[a[curR]], -1);
            last[a[curR]] = curR; add(curR, 1);
        }
        ans[idx] = sum(r) - sum(l - 1);
    }
    for (int x : ans) cout << x << '\\n';
    return 0;
}`}),f({slug:"hsg-segtree-max-subarray",title:"Tổng đoạn con lớn nhất trên đoạn động (Segment Tree Node Merge)",level:4,topicSlugs:["segment-tree-lazy","segment-tree-basic"],algorithms:["Segment Tree","Custom Node Merge"],prereqs:["segment-tree-lazy"],skillGoal:"Thiết kế struct Node {sum, pref, suff, best} cho Segment Tree.",statement:"Cho mảng $N$ số (có thể âm) và $Q$ cập nhật gán $A[k] = x$. Sau mỗi cập nhật, in tổng đoạn con liên tiếp lớn nhất của cả mảng (cho phép đoạn rỗng = 0).",inputSpec:"Dòng 1: $N, Q$. Dòng 2: $N$ số. $Q$ dòng: $k, x$.",outputSpec:"$Q$ dòng kết quả.",constraints:["1 <= N, Q <= 2×10^5","-10^9 <= A_i, x <= 10^9"],sampleIn:"5 2\n1 2 -3 5 -1\n2 6\n3 1\n",sampleOut:"9\n13\n",hints:["Mỗi nút lưu 4 đại lượng: tổng đoạn (sum), tiền tố max (pref), hậu tố max (suff), đoạn con max (best).","merge(L, R): best = max({L.best, R.best, L.suff + R.pref})."],editorial:"Segment Tree Node Merge $O((N+Q)\\log N)$.",code:`#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;
struct Node { long long sum, pref, suff, best; };
Node makeNode(long long v) { long long p = max(0LL, v); return {v, p, p, p}; }
Node mergeNode(const Node& L, const Node& R) {
    return {L.sum + R.sum, max(L.pref, L.sum + R.pref), max(R.suff, R.sum + L.suff), max({L.best, R.best, L.suff + R.pref})};
}
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, q; if (!(cin >> n >> q)) return 0;
    int sz = 1; while (sz < n) sz <<= 1;
    vector<Node> seg(2 * sz, makeNode(0));
    for (int i = 0; i < n; ++i) { long long x; cin >> x; seg[sz + i] = makeNode(x); }
    for (int i = sz - 1; i >= 1; --i) seg[i] = mergeNode(seg[i << 1], seg[i << 1 | 1]);
    while (q--) {
        int k; long long x; cin >> k >> x;
        int pos = sz + k - 1; seg[pos] = makeNode(x);
        for (pos >>= 1; pos >= 1; pos >>= 1) seg[pos] = mergeNode(seg[pos << 1], seg[pos << 1 | 1]);
        cout << seg[1].best << '\\n';
    }
    return 0;
}`}),f({slug:"hsg-segtree-walk-first-ge",title:"Tìm phòng khách sạn đầu tiên đủ chỗ (Walk on Segment Tree O(log N))",level:4,topicSlugs:["segment-tree-lazy"],algorithms:["Walk on Segment Tree"],prereqs:["segment-tree-lazy"],skillGoal:"Đi bộ trực tiếp trên Segment Tree tìm chỉ số nhỏ nhất có A[i] >= X trong O(log N).",statement:"Có $N$ khách sạn có $h_i$ phòng trống và $M$ đoàn khách cần $r_j$ phòng. Mỗi đoàn chọn khách sạn ĐẦU TIÊN (chỉ số nhỏ nhất) có $h_i \\ge r_j$ rồi trừ $h_i \\mathrel{-}= r_j$. In chỉ số khách sạn (0 nếu không có).",inputSpec:"Dòng 1: $N, M$. Dòng 2: $h_1..h_N$. Dòng 3: $r_1..r_M$.",outputSpec:"$M$ chỉ số trên 1 dòng.",constraints:["1 <= N, M <= 2×10^5"],sampleIn:"4 3\n3 2 4 1\n4 2 2\n",sampleOut:"3 1 2\n",hints:["Lưu max trên Segment Tree.","Hàm walk(id, l, r, need): nếu tree[id] < need trả 0; nếu con trái >= need đi sang trái, ngược lại sang phải!"],editorial:"Walk on Segment Tree $O((N+M)\\log N)$.",code:`#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;
int n; vector<int> tr;
void build(int id, int l, int r, const vector<int>& a) {
    if (l == r) { tr[id] = a[l]; return; }
    int m = (l + r) / 2; build(id * 2, l, m, a); build(id * 2 + 1, m + 1, r, a);
    tr[id] = max(tr[id * 2], tr[id * 2 + 1]);
}
int takeFirst(int id, int l, int r, int need) {
    if (tr[id] < need) return 0;
    if (l == r) { tr[id] -= need; return l; }
    int m = (l + r) / 2;
    int res = (tr[id * 2] >= need) ? takeFirst(id * 2, l, m, need) : takeFirst(id * 2 + 1, m + 1, r, need);
    tr[id] = max(tr[id * 2], tr[id * 2 + 1]);
    return res;
}
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int m; if (!(cin >> n >> m)) return 0;
    vector<int> a(n + 1); for (int i = 1; i <= n; ++i) cin >> a[i];
    tr.assign(4 * n + 5, 0); build(1, 1, n, a);
    for (int i = 0; i < m; ++i) { int r; cin >> r; cout << takeFirst(1, 1, n, r) << (i + 1 == m ? '\\n' : ' '); }
    return 0;
}`}),f({slug:"hsg-segtree-range-min-add",title:"Cộng đoạn & Truy vấn Min đoạn (Lazy Segment Tree RMQ)",level:3,topicSlugs:["segment-tree-lazy"],algorithms:["Segment Tree","Lazy Propagation"],prereqs:["segment-tree-lazy"],skillGoal:"Áp dụng Lazy Propagation cho truy vấn Range Min thay vì Range Sum.",statement:"Cho mảng $N$ số và $Q$ lệnh: `1 l r x` cộng $+x$ lên $[l, r]$; `2 l r` tìm giá trị nhỏ nhất trên $[l, r]$.",inputSpec:"Dòng 1: $N, Q$. Dòng 2: $N$ số. $Q$ dòng lệnh.",outputSpec:"Giá trị min của từng lệnh loại 2.",constraints:["1 <= N, Q <= 2×10^5"],sampleIn:"5 3\n5 2 8 1 4\n2 1 3\n1 2 4 5\n2 2 5\n",sampleOut:"2\n4\n",hints:["Khi cộng +x lên cả đoạn [l, r], giá trị min của đoạn đó tăng đúng +x (KHÔNG nhân độ dài đoạn như Range Sum!)."],editorial:"Lazy RMQ Segment Tree $O((N+Q)\\log N)$.",code:`#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;
struct LazyMin {
    int n; vector<long long> tr, lz;
    LazyMin(const vector<long long>& a) : n((int)a.size() - 1), tr(4 * n + 5), lz(4 * n + 5, 0) { build(1, 1, n, a); }
    void build(int id, int l, int r, const vector<long long>& a) {
        if (l == r) { tr[id] = a[l]; return; }
        int m = (l + r) / 2; build(id * 2, l, m, a); build(id * 2 + 1, m + 1, r, a);
        tr[id] = min(tr[id * 2], tr[id * 2 + 1]);
    }
    void push(int id) {
        if (!lz[id]) return;
        tr[id * 2] += lz[id]; lz[id * 2] += lz[id];
        tr[id * 2 + 1] += lz[id]; lz[id * 2 + 1] += lz[id];
        lz[id] = 0;
    }
    void upd(int id, int l, int r, int ql, int qr, long long v) {
        if (qr < l || r < ql) return;
        if (ql <= l && r <= qr) { tr[id] += v; lz[id] += v; return; }
        push(id); int m = (l + r) / 2;
        upd(id * 2, l, m, ql, qr, v); upd(id * 2 + 1, m + 1, r, ql, qr, v);
        tr[id] = min(tr[id * 2], tr[id * 2 + 1]);
    }
    long long qry(int id, int l, int r, int ql, int qr) {
        if (qr < l || r < ql) return 4e18;
        if (ql <= l && r <= qr) return tr[id];
        push(id); int m = (l + r) / 2;
        return min(qry(id * 2, l, m, ql, qr), qry(id * 2 + 1, m + 1, r, ql, qr));
    }
};
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, q; if (!(cin >> n >> q)) return 0;
    vector<long long> a(n + 1); for (int i = 1; i <= n; ++i) cin >> a[i];
    LazyMin st(a);
    while (q--) {
        int t, l, r; cin >> t >> l >> r;
        if (t == 1) { long long x; cin >> x; st.upd(1, 1, n, l, r, x); }
        else cout << st.qry(1, 1, n, l, r) << '\\n';
    }
    return 0;
}`}),f({slug:"hsg-segtree-brackets-query",title:"Dãy ngoặc đúng dài nhất trên đoạn [L, R] (Segment Tree)",level:5,topicSlugs:["segment-tree-lazy"],algorithms:["Segment Tree","Bracket Merge"],prereqs:["segment-tree-lazy"],skillGoal:"Ghép 2 đoạn ngoặc bằng cách khử cặp ngoặc mở thừa bên trái với ngoặc đóng thừa bên phải.",statement:"Cho xâu ngoặc `(` và `)` độ dài $N \\le 2 \\times 10^5$ và $Q$ truy vấn $[L, R]$ tìm độ dài dãy con (không nhất thiết liên tiếp) ngoặc đúng dài nhất.",inputSpec:"Dòng 1: xâu $S$. Dòng 2: $Q$. $Q$ dòng: $L, R$.",outputSpec:"$Q$ dòng kết quả.",constraints:["1 <= N, Q <= 2×10^5"],sampleIn:"())(())((\n2\n1 9\n2 7\n",sampleOut:"6\n4\n",hints:["Mỗi nút lưu {matchedPairs, openLeft, closeLeft}.","Khi ghép L và R: cặp mới ghép được thêm là t = min(L.openLeft, R.closeLeft)!"],editorial:"Segment Tree Node Merge $O((N+Q)\\log N)$.",code:`#include <algorithm>
#include <iostream>
#include <string>
#include <vector>
using namespace std;
struct Node { int match = 0, open = 0, close = 0; };
Node mergeN(const Node& a, const Node& b) {
    int t = min(a.open, b.close);
    return {a.match + b.match + t, a.open + b.open - t, a.close + b.close - t};
}
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    string s; int q; if (!(cin >> s >> q)) return 0;
    int n = (int)s.size(), sz = 1; while (sz < n) sz <<= 1;
    vector<Node> seg(2 * sz);
    for (int i = 0; i < n; ++i) seg[sz + i] = (s[i] == '(') ? Node{0, 1, 0} : Node{0, 0, 1};
    for (int i = sz - 1; i >= 1; --i) seg[i] = mergeN(seg[i << 1], seg[i << 1 | 1]);
    while (q--) {
        int l, r; cin >> l >> r; --l;
        Node resL, resR;
        for (l += sz, r += sz; l < r; l >>= 1, r >>= 1) {
            if (l & 1) resL = mergeN(resL, seg[l++]);
            if (r & 1) resR = mergeN(seg[--r], resR);
        }
        cout << 2 * mergeN(resL, resR).match << '\\n';
    }
    return 0;
}`}),f({slug:"hsg-segtree-sweep-area",title:"Diện tích Hợp các Hình chữ nhật (Sweep Line + Segment Tree)",level:5,topicSlugs:["segment-tree-lazy","sweep-line"],algorithms:["Sweep Line","Segment Tree Cover Count"],prereqs:["segment-tree-lazy","sweep-line"],skillGoal:"Dùng Segment Tree đếm số hình phủ (cover count) không cần push lazy cho Sweep Line 2D.",statement:"Cho $N \\le 10^5$ hình chữ nhật $(x_1, y_1, x_2, y_2)$ với tọa độ nguyên trong $[0, 10^5]$. Tính tổng diện tích hợp của chúng.",inputSpec:"Dòng 1: $N$. $N$ dòng: $x_1, y_1, x_2, y_2$.",outputSpec:"Tổng diện tích hợp.",constraints:["1 <= N <= 10^5","0 <= x_1 < x_2 <= 10^5","0 <= y_1 < y_2 <= 10^5"],sampleIn:"2\n0 0 2 2\n1 1 3 3\n",sampleOut:"7\n",hints:["Quét dọc theo trục X với sự kiện mở {x1, +1, y1, y2} và đóng {x2, -1, y1, y2}.","Segment Tree trên trục Y lưu cnt[id] (số hình đang phủ trọn nút) và len[id] (độ dài phần đang được phủ)."],editorial:"Sweep Line + Segment Tree Cover Count chạy $O(N \\log Y)$.",code:`#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;
struct Ev { int x, d, y1, y2; };
constexpr int MAXY = 100005;
int cnt[4 * MAXY], len[4 * MAXY];
void upd(int id, int l, int r, int ql, int qr, int d) {
    if (qr <= l || r <= ql) return;
    if (ql <= l && r <= qr) cnt[id] += d;
    else { int m = (l + r) / 2; upd(id * 2, l, m, ql, qr, d); upd(id * 2 + 1, m, r, ql, qr, d); }
    if (cnt[id] > 0) len[id] = r - l;
    else len[id] = (r - l == 1) ? 0 : len[id * 2] + len[id * 2 + 1];
}
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; if (!(cin >> n)) return 0;
    vector<Ev> ev; ev.reserve(2 * n);
    for (int i = 0; i < n; ++i) { int x1, y1, x2, y2; cin >> x1 >> y1 >> x2 >> y2; ev.push_back({x1, 1, y1, y2}); ev.push_back({x2, -1, y1, y2}); }
    sort(ev.begin(), ev.end(), [](const Ev& a, const Ev& b) { return a.x < b.x; });
    long long area = 0;
    for (size_t i = 0; i < ev.size(); ++i) {
        if (i > 0) area += 1LL * len[1] * (ev[i].x - ev[i - 1].x);
        upd(1, 0, MAXY, ev[i].y1, ev[i].y2, ev[i].d);
    }
    cout << area << '\\n';
    return 0;
}`}),f({slug:"hsg-bfs-multi-source-fire",title:"Đám cháy lan trên lưới 2D (Multi-source BFS)",level:3,topicSlugs:["dfs-bfs-components"],algorithms:["Multi-source BFS"],prereqs:["dfs-bfs-components"],skillGoal:"Đẩy đồng thời tất cả nguồn cháy vào hàng đợi BFS ở thời điểm t = 0.",statement:"Cho lưới $N \\times M$ gồm ô trống `.`, tường `#` và nhiều nguồn cháy `F`. Mỗi giây lửa lan 4 hướng sang ô trống. Tìm thời gian muộn nhất để lửa chạm tới tất cả các ô trống có thể cháy.",inputSpec:"Dòng 1: $N, M$. $N$ dòng bản đồ.",outputSpec:"Số giây tối đa.",constraints:["1 <= N, M <= 1000"],sampleIn:"3 4\nF..#\n....\n...F\n",sampleOut:"2\n",hints:["Đẩy TẤT CẢ ô 'F' vào queue ngay từ đầu với dist = 0.","Chạy đúng 1 lượt BFS duy nhất -> O(N · M)!"],editorial:"Multi-source BFS $O(NM)$.",code:`#include <algorithm>
#include <iostream>
#include <queue>
#include <string>
#include <utility>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, m; if (!(cin >> n >> m)) return 0;
    vector<string> g(n); vector<vector<int>> d(n, vector<int>(m, -1));
    queue<pair<int, int>> q;
    for (int i = 0; i < n; ++i) {
        cin >> g[i];
        for (int j = 0; j < m; ++j) if (g[i][j] == 'F') { d[i][j] = 0; q.push({i, j}); }
    }
    const int dr[4] = {-1, 1, 0, 0}, dc[4] = {0, 0, -1, 1};
    int ans = 0;
    while (!q.empty()) {
        auto [r, c] = q.front(); q.pop(); ans = max(ans, d[r][c]);
        for (int k = 0; k < 4; ++k) {
            int nr = r + dr[k], nc = c + dc[k];
            if (nr >= 0 && nr < n && nc >= 0 && nc < m && g[nr][nc] != '#' && d[nr][nc] == -1) {
                d[nr][nc] = d[r][c] + 1; q.push({nr, nc});
            }
        }
    }
    cout << ans << '\\n';
    return 0;
}`}),f({slug:"hsg-bfs-01-deque",title:"0-1 BFS với Deque (Trọng số cạnh chỉ gồm 0 và 1)",level:4,topicSlugs:["dfs-bfs-components","dijkstra-shortest-path"],algorithms:["0-1 BFS","std::deque"],prereqs:["dfs-bfs-components"],skillGoal:"Dùng push_front cho cạnh trọng số 0 và push_back cho cạnh trọng số 1 để đạt O(V + E).",statement:"Cho đồ thị vô hướng $N$ đỉnh, $M$ cạnh có trọng số chỉ là `0` hoặc `1`. Tìm đường đi ngắn nhất từ 1 tới $N$ trong $O(N + M)$.",inputSpec:"Dòng 1: $N, M$. $M$ dòng: $u, v, w \\in \\{0, 1\\}$.",outputSpec:"Khoảng cách ngắn nhất hoặc `-1`.",constraints:["2 <= N <= 2×10^5","1 <= M <= 4×10^5"],sampleIn:"4 4\n1 2 0\n2 3 1\n1 3 1\n3 4 0\n",sampleOut:"1\n",hints:["Khi đi qua cạnh trọng số 0, đẩy đỉnh kề lên ĐẦU deque (push_front).","Khi đi qua cạnh trọng số 1, đẩy xuống CUỐI deque (push_back)."],editorial:"0-1 BFS duy trì hàng đợi luôn sắp xếp không giảm mà không cần log factor của Priority Queue.",code:`#include <deque>
#include <iostream>
#include <utility>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, m; if (!(cin >> n >> m)) return 0;
    vector<vector<pair<int, int>>> adj(n + 1);
    for (int i = 0; i < m; ++i) { int u, v, w; cin >> u >> v >> w; adj[u].push_back({v, w}); adj[v].push_back({u, w}); }
    constexpr int INF = 1e9;
    vector<int> d(n + 1, INF); deque<int> dq;
    d[1] = 0; dq.push_front(1);
    while (!dq.empty()) {
        int u = dq.front(); dq.pop_front();
        for (auto [v, w] : adj[u]) if (d[u] + w < d[v]) {
            d[v] = d[u] + w;
            if (w == 0) dq.push_front(v); else dq.push_back(v);
        }
    }
    cout << (d[n] >= INF ? -1 : d[n]) << '\\n';
    return 0;
}`}),f({slug:"hsg-dfs-cycle-directed",title:"Phát hiện Chu trình trên Đồ thị có hướng (DFS 3 màu)",level:3,topicSlugs:["dfs-bfs-components"],algorithms:["DFS 3-Color Cycle Detection"],prereqs:["dfs-bfs-components"],skillGoal:"Phân biệt 3 trạng thái: 0 (chưa thăm), 1 (đang trên ngăn xếp DFS), 2 (đã xong).",statement:"Cho đồ thị có hướng $N$ đỉnh, $M$ cạnh. Kiểm tra xem đồ thị có tồn tại chu trình có hướng nào không (`YES` / `NO`).",inputSpec:"Dòng 1: $N, M$. $M$ cạnh có hướng $u \\to v$.",outputSpec:"`YES` hoặc `NO`.",constraints:["1 <= N <= 10^5","0 <= M <= 2×10^5"],sampleIn:"4 4\n1 2\n2 3\n3 1\n3 4\n",sampleOut:"YES\n",hints:["Trên đồ thị có hướng, gặp đỉnh đã thăm chưa chắc là chu trình (có thể là cross-edge)!","Chỉ khi gặp đỉnh đang có màu 1 (nằm trên đường DFS hiện tại) mới là chu trình thật!"],editorial:"DFS 3 màu (hoặc Kahn Topo Sort kiểm tra `count < n`) chạy $O(N + M)$.",code:`#include <iostream>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, m; if (!(cin >> n >> m)) return 0;
    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < m; ++i) { int u, v; cin >> u >> v; adj[u].push_back(v); }
    vector<int> st(n + 1, 0);
    bool hasCycle = false;
    auto dfs = [&](auto&& self, int u) -> void {
        st[u] = 1;
        for (int v : adj[u]) {
            if (st[v] == 1) { hasCycle = true; return; }
            if (st[v] == 0) { self(self, v); if (hasCycle) return; }
        }
        st[u] = 2;
    };
    for (int i = 1; i <= n && !hasCycle; ++i) if (st[i] == 0) dfs(dfs, i);
    cout << (hasCycle ? "YES\\n" : "NO\\n");
    return 0;
}`}),f({slug:"hsg-lca-tree-distance",title:"Khoảng cách giữa 2 đỉnh trên Cây có trọng số bằng LCA",level:2,topicSlugs:["lca-binary-lifting"],algorithms:["LCA","Tree Depth Prefix"],prereqs:["lca-binary-lifting"],skillGoal:"Dùng công thức dist(u, v) = d[u] + d[v] - 2 * d[LCA(u, v)].",statement:"Cho cây có trọng số $N$ đỉnh và $Q$ truy vấn tìm tổng trọng số đường đi giữa $u$ và $v$.",inputSpec:"Dòng 1: $N, Q$. $N-1$ cạnh $u, v, w$. $Q$ truy vấn $u, v$.",outputSpec:"$Q$ dòng kết quả.",constraints:["1 <= N, Q <= 2×10^5","1 <= w <= 10^9"],sampleIn:"4 2\n1 2 5\n1 3 2\n2 4 3\n4 3\n2 4\n",sampleOut:"10\n3\n",hints:["Lưu distRoot[u] là tổng trọng số từ gốc 1 tới u (long long).","dist(u, v) = distRoot[u] + distRoot[v] - 2 * distRoot[lca(u, v)]."],editorial:"BFS dựng bảng Binary Lifting + `distRoot[]` trong $O((N+Q)\\log N)$.",code:`#include <algorithm>
#include <iostream>
#include <queue>
#include <utility>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, q; if (!(cin >> n >> q)) return 0;
    vector<vector<pair<int, long long>>> adj(n + 1);
    for (int i = 0; i < n - 1; ++i) { int u, v; long long w; cin >> u >> v >> w; adj[u].push_back({v, w}); adj[v].push_back({u, w}); }
    constexpr int LOG = 19;
    vector<vector<int>> up(LOG, vector<int>(n + 1, 0));
    vector<int> dep(n + 1, -1); vector<long long> distR(n + 1, 0);
    queue<int> bfs; dep[1] = 0; bfs.push(1);
    while (!bfs.empty()) {
        int u = bfs.front(); bfs.pop();
        for (auto [v, w] : adj[u]) if (dep[v] == -1) {
            dep[v] = dep[u] + 1; distR[v] = distR[u] + w; up[0][v] = u;
            for (int j = 1; j < LOG; ++j) up[j][v] = up[j - 1][up[j - 1][v]];
            bfs.push(v);
        }
    }
    auto lca = [&](int u, int v) {
        if (dep[u] < dep[v]) swap(u, v);
        int d = dep[u] - dep[v];
        for (int j = 0; j < LOG; ++j) if ((d >> j) & 1) u = up[j][u];
        if (u == v) return u;
        for (int j = LOG - 1; j >= 0; --j) if (up[j][u] != up[j][v]) { u = up[j][u]; v = up[j][v]; }
        return up[0][u];
    };
    while (q--) { int u, v; cin >> u >> v; int c = lca(u, v); cout << distR[u] + distR[v] - 2 * distR[c] << '\\n'; }
    return 0;
}`}),f({slug:"hsg-lca-max-edge-path",title:"Cạnh lớn nhất trên đường đi (u, v) trên Cây (Binary Lifting Max)",level:4,topicSlugs:["lca-binary-lifting"],algorithms:["Binary Lifting Aggregate"],prereqs:["lca-binary-lifting"],skillGoal:"Mở rộng bảng nhảy lưu kèm maxEdge[j][u] để truy vấn max trọng số trên đường đi O(log N).",statement:"Cho cây có trọng số $N$ đỉnh và $Q$ truy vấn tìm cạnh có trọng số lớn nhất trên đường đi từ $u$ tới $v$.",inputSpec:"Dòng 1: $N, Q$. $N-1$ cạnh $u, v, w$. $Q$ truy vấn $u, v$.",outputSpec:"$Q$ dòng kết quả.",constraints:["2 <= N, Q <= 2×10^5"],sampleIn:"4 2\n1 2 5\n1 3 2\n2 4 8\n4 3\n2 3\n",sampleOut:"8\n5\n",hints:["mx[j][u] = max(mx[j-1][u], mx[j-1][up[j-1][u]]).","Trong quá trình nhảy LCA, liên tục lấy ans = max(ans, mx[j][u])."],editorial:"Binary Lifting kết hợp tổng hợp max cạnh trong $O((N+Q)\\log N)$.",code:`#include <algorithm>
#include <iostream>
#include <queue>
#include <utility>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, q; if (!(cin >> n >> q)) return 0;
    vector<vector<pair<int, int>>> adj(n + 1);
    for (int i = 0; i < n - 1; ++i) { int u, v, w; cin >> u >> v >> w; adj[u].push_back({v, w}); adj[v].push_back({u, w}); }
    constexpr int LOG = 19;
    vector<vector<int>> up(LOG, vector<int>(n + 1, 0)), mx(LOG, vector<int>(n + 1, 0));
    vector<int> dep(n + 1, -1); queue<int> bfs; dep[1] = 0; bfs.push(1);
    while (!bfs.empty()) {
        int u = bfs.front(); bfs.pop();
        for (auto [v, w] : adj[u]) if (dep[v] == -1) {
            dep[v] = dep[u] + 1; up[0][v] = u; mx[0][v] = w;
            for (int j = 1; j < LOG; ++j) {
                up[j][v] = up[j - 1][up[j - 1][v]];
                mx[j][v] = max(mx[j - 1][v], mx[j - 1][up[j - 1][v]]);
            }
            bfs.push(v);
        }
    }
    while (q--) {
        int u, v; cin >> u >> v;
        if (dep[u] < dep[v]) swap(u, v);
        int ans = 0, d = dep[u] - dep[v];
        for (int j = 0; j < LOG; ++j) if ((d >> j) & 1) { ans = max(ans, mx[j][u]); u = up[j][u]; }
        if (u != v) {
            for (int j = LOG - 1; j >= 0; --j) if (up[j][u] != up[j][v]) {
                ans = max({ans, mx[j][u], mx[j][v]}); u = up[j][u]; v = up[j][v];
            }
            ans = max({ans, mx[0][u], mx[0][v]});
        }
        cout << ans << '\\n';
    }
    return 0;
}`}),f({slug:"hsg-lca-tree-diff-paths",title:"Đếm số đường đi phủ mỗi đỉnh trên Cây (Tree Difference Array + LCA)",level:4,topicSlugs:["lca-binary-lifting","prefix-sum-diff"],algorithms:["Tree Difference Array","LCA"],prereqs:["lca-binary-lifting","prefix-sum-diff"],skillGoal:"Áp dụng kỹ thuật +1 tại u, +1 tại v, -1 tại lca, -1 tại parent[lca] rồi cộng dồn bottom-up.",statement:"Cho cây $N$ đỉnh và $M$ đường đi $(u_i, v_i)$. Sau cùng, in ra số đường đi đi qua từng đỉnh $1..N$.",inputSpec:"Dòng 1: $N, M$. $N-1$ cạnh. $M$ cặp $(u, v)$.",outputSpec:"$N$ số nguyên.",constraints:["1 <= N, M <= 2×10^5"],sampleIn:"5 2\n1 2\n1 3\n3 4\n3 5\n2 4\n4 5\n",sampleOut:"1 1 2 2 1\n",hints:["Với mỗi đường (u, v) có c = LCA(u, v): ++diff[u]; ++diff[v]; --diff[c]; if (par[c]) --diff[par[c]];.","Tính tổng cây con (bottom-up) của diff[] để ra đáp án!"],editorial:"Tree Difference Array + LCA chạy $O((N+M)\\log N)$.",code:`#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, m; if (!(cin >> n >> m)) return 0;
    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < n - 1; ++i) { int u, v; cin >> u >> v; adj[u].push_back(v); adj[v].push_back(u); }
    constexpr int LOG = 19;
    vector<vector<int>> up(LOG, vector<int>(n + 1, 0));
    vector<int> dep(n + 1, -1), ord = {1}; dep[1] = 0;
    for (int i = 0; i < n; ++i) {
        int u = ord[i];
        for (int v : adj[u]) if (dep[v] == -1) {
            dep[v] = dep[u] + 1; up[0][v] = u;
            for (int j = 1; j < LOG; ++j) up[j][v] = up[j - 1][up[j - 1][v]];
            ord.push_back(v);
        }
    }
    auto lca = [&](int u, int v) {
        if (dep[u] < dep[v]) swap(u, v);
        int d = dep[u] - dep[v];
        for (int j = 0; j < LOG; ++j) if ((d >> j) & 1) u = up[j][u];
        if (u == v) return u;
        for (int j = LOG - 1; j >= 0; --j) if (up[j][u] != up[j][v]) { u = up[j][u]; v = up[j][v]; }
        return up[0][u];
    };
    vector<int> diff(n + 1, 0);
    while (m--) {
        int u, v; cin >> u >> v; int c = lca(u, v);
        ++diff[u]; ++diff[v]; --diff[c]; if (up[0][c]) --diff[up[0][c]];
    }
    for (int i = n - 1; i >= 1; --i) diff[up[0][ord[i]]] += diff[ord[i]];
    for (int i = 1; i <= n; ++i) cout << diff[i] << (i == n ? '\\n' : ' ');
    return 0;
}`}),f({slug:"hsg-lca-kth-on-path",title:"Đỉnh thứ K trên đường đi từ u đến v trên Cây",level:5,topicSlugs:["lca-binary-lifting"],algorithms:["Binary Lifting","LCA"],prereqs:["lca-binary-lifting"],skillGoal:"Chia đường đi (u, v) tại LCA(u, v) để chuyển sang bài toán nhảy tổ tiên bậc K.",statement:"Cho cây $N$ đỉnh và truy vấn $(u, v, k)$: tìm đỉnh thứ $k$ (0-based, tức $k=0$ là $u$) trên đường đi đơn từ $u$ đến $v$.",inputSpec:"Dòng 1: $N, Q$. $N-1$ cạnh. $Q$ dòng: $u, v, k$.",outputSpec:"$Q$ dòng kết quả.",constraints:["1 <= N, Q <= 2×10^5"],sampleIn:"5 2\n1 2\n1 3\n3 4\n3 5\n2 4 2\n4 2 1\n",sampleOut:"3\n3\n",hints:["Tính c = LCA(u, v) và lenU = dep[u] - dep[c], lenV = dep[v] - dep[c].","Nếu k <= lenU: đáp án là tổ tiên bậc k của u!","Ngược lại: đáp án là tổ tiên bậc (lenU + lenV - k) của v!"],editorial:"Kết hợp LCA + K-th Ancestor trong $O(\\log N)$ mỗi truy vấn.",code:`#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, q; if (!(cin >> n >> q)) return 0;
    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < n - 1; ++i) { int u, v; cin >> u >> v; adj[u].push_back(v); adj[v].push_back(u); }
    constexpr int LOG = 19;
    vector<vector<int>> up(LOG, vector<int>(n + 1, 0));
    vector<int> dep(n + 1, -1), ord = {1}; dep[1] = 0;
    for (int i = 0; i < n; ++i) {
        int u = ord[i];
        for (int v : adj[u]) if (dep[v] == -1) {
            dep[v] = dep[u] + 1; up[0][v] = u;
            for (int j = 1; j < LOG; ++j) up[j][v] = up[j - 1][up[j - 1][v]];
            ord.push_back(v);
        }
    }
    auto jump = [&](int u, int k) { for (int j = 0; j < LOG; ++j) if ((k >> j) & 1) u = up[j][u]; return u; };
    auto lca = [&](int u, int v) {
        if (dep[u] < dep[v]) swap(u, v);
        u = jump(u, dep[u] - dep[v]); if (u == v) return u;
        for (int j = LOG - 1; j >= 0; --j) if (up[j][u] != up[j][v]) { u = up[j][u]; v = up[j][v]; }
        return up[0][u];
    };
    while (q--) {
        int u, v, k; cin >> u >> v >> k;
        int c = lca(u, v), lu = dep[u] - dep[c], lv = dep[v] - dep[c];
        cout << (k <= lu ? jump(u, k) : jump(v, lu + lv - k)) << '\\n';
    }
    return 0;
}`}),f({slug:"hsg-dijkstra-discount-state",title:"Vé giảm giá 50% (State-Space Dijkstra 2 tầng)",level:4,topicSlugs:["dijkstra-shortest-path"],algorithms:["State-Space Dijkstra"],prereqs:["dijkstra-shortest-path"],skillGoal:"Nhân đôi không gian đỉnh thành (u, used=0/1) giải bài toán có 1 phiếu giảm giá.",statement:"Cho mạng bay có hướng $N$ thành phố, $M$ chuyến bay giá $w$. Bạn có 1 phiếu giảm nửa giá (`floor(w / 2)`) cho đúng 1 chuyến bay. Tìm chi phí nhỏ nhất từ 1 tới $N$.",inputSpec:"Dòng 1: $N, M$. $M$ chuyến bay $u, v, w$.",outputSpec:"Chi phí nhỏ nhất.",constraints:["2 <= N <= 10^5","1 <= M <= 2×10^5","1 <= w <= 10^9"],sampleIn:"3 4\n1 2 3\n2 3 1\n1 3 7\n2 1 5\n",sampleOut:"2\n",hints:["Đặt dist[u][0] (chưa dùng phiếu) và dist[u][1] (đã dùng phiếu).","Từ (u, 0) đi qua cạnh w: tới (v, 0) tốn +w, hoặc tới (v, 1) tốn +w/2."],editorial:"State-Space Dijkstra trên đồ thị $2N$ đỉnh chạy $O((N+M)\\log N)$.",code:`#include <functional>
#include <iostream>
#include <queue>
#include <tuple>
#include <utility>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, m; if (!(cin >> n >> m)) return 0;
    vector<vector<pair<int, long long>>> adj(n + 1);
    for (int i = 0; i < m; ++i) { int u, v; long long w; cin >> u >> v >> w; adj[u].push_back({v, w}); }
    constexpr long long INF = 4e18;
    vector<vector<long long>> d(n + 1, vector<long long>(2, INF));
    using S = tuple<long long, int, int>;
    priority_queue<S, vector<S>, greater<S>> pq;
    d[1][0] = 0; pq.push({0, 1, 0});
    while (!pq.empty()) {
        auto [du, u, used] = pq.top(); pq.pop();
        if (du > d[u][used]) continue;
        for (auto [v, w] : adj[u]) {
            if (du + w < d[v][used]) { d[v][used] = du + w; pq.push({d[v][used], v, used}); }
            if (used == 0 && du + w / 2 < d[v][1]) { d[v][1] = du + w / 2; pq.push({d[v][1], v, 1}); }
        }
    }
    cout << min(d[n][0], d[n][1]) << '\\n';
    return 0;
}`}),f({slug:"hsg-dijkstra-count-paths",title:"Đếm số đường đi ngắn nhất bằng Dijkstra",level:3,topicSlugs:["dijkstra-shortest-path"],algorithms:["Dijkstra","Shortest Path Counting"],prereqs:["dijkstra-shortest-path"],skillGoal:"Duy trì thêm mảng ways[u] đồng bộ ngay trong bước nới lỏng của Dijkstra.",statement:"Cho đồ thị có hướng trọng số dương $N$ đỉnh, $M$ cạnh. Đếm số đường đi ngắn nhất từ 1 tới $N$ (modulo $10^9 + 7$).",inputSpec:"Dòng 1: $N, M$. $M$ cạnh $u, v, w$.",outputSpec:"Độ dài ngắn nhất và số cách (mod $10^9+7$).",constraints:["2 <= N <= 10^5","1 <= M <= 2×10^5"],sampleIn:"4 5\n1 2 1\n1 3 1\n2 4 1\n3 4 1\n1 4 2\n",sampleOut:"2 3\n",hints:["Nếu dist[u] + w < dist[v]: gán mới ways[v] = ways[u].","Nếu dist[u] + w == dist[v]: cộng dồn ways[v] = (ways[v] + ways[u]) % MOD!"],editorial:"Dijkstra + đếm đường đi trong $O((N+M)\\log N)$.",code:`#include <functional>
#include <iostream>
#include <queue>
#include <utility>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    constexpr int MOD = 1'000'000'007;
    int n, m; if (!(cin >> n >> m)) return 0;
    vector<vector<pair<int, long long>>> adj(n + 1);
    for (int i = 0; i < m; ++i) { int u, v; long long w; cin >> u >> v >> w; adj[u].push_back({v, w}); }
    vector<long long> d(n + 1, 4e18); vector<int> ways(n + 1, 0);
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<>> pq;
    d[1] = 0; ways[1] = 1; pq.push({0, 1});
    while (!pq.empty()) {
        auto [du, u] = pq.top(); pq.pop();
        if (du > d[u]) continue;
        for (auto [v, w] : adj[u]) {
            if (du + w < d[v]) { d[v] = du + w; ways[v] = ways[u]; pq.push({d[v], v}); }
            else if (du + w == d[v]) { ways[v] = (ways[v] + ways[u]) % MOD; }
        }
    }
    cout << d[n] << ' ' << ways[n] << '\\n';
    return 0;
}`}),f({slug:"hsg-dijkstra-multi-source",title:"Khoảng cách tới Trạm cứu hỏa gần nhất (Multi-source Dijkstra)",level:3,topicSlugs:["dijkstra-shortest-path"],algorithms:["Multi-source Dijkstra"],prereqs:["dijkstra-shortest-path"],skillGoal:"Đẩy cùng lúc K đỉnh nguồn vào Min-Heap với khoảng cách 0.",statement:"Cho đồ thị vô hướng có trọng số $N$ đỉnh, $M$ cạnh và $K$ đỉnh có trạm cứu hỏa. Tìm khoảng cách ngắn nhất từ MỖI đỉnh $1..N$ tới trạm gần nhất.",inputSpec:"Dòng 1: $N, M, K$. Dòng 2: $K$ đỉnh nguồn. $M$ cạnh $u, v, w$.",outputSpec:"$N$ số là khoảng cách ngắn nhất tới trạm gần nhất.",constraints:["1 <= K <= N <= 10^5","1 <= M <= 2×10^5"],sampleIn:"4 3 2\n1 4\n1 2 5\n2 3 2\n3 4 4\n",sampleOut:"0 5 4 0\n",hints:["Gán dist[s] = 0 và push({0, s}) cho cả K trạm ngay lúc khởi tạo, sau đó chạy đúng 1 lần Dijkstra!"],editorial:"Tương đương nối 1 siêu nguồn $S$ trọng số 0 tới cả $K$ trạm -> $O((N+M)\\log N)$.",code:`#include <functional>
#include <iostream>
#include <queue>
#include <utility>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, m, k; if (!(cin >> n >> m >> k)) return 0;
    vector<long long> d(n + 1, 4e18);
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<>> pq;
    for (int i = 0; i < k; ++i) { int s; cin >> s; d[s] = 0; pq.push({0, s}); }
    vector<vector<pair<int, long long>>> adj(n + 1);
    for (int i = 0; i < m; ++i) { int u, v; long long w; cin >> u >> v >> w; adj[u].push_back({v, w}); adj[v].push_back({u, w}); }
    while (!pq.empty()) {
        auto [du, u] = pq.top(); pq.pop();
        if (du > d[u]) continue;
        for (auto [v, w] : adj[u]) if (du + w < d[v]) { d[v] = du + w; pq.push({d[v], v}); }
    }
    for (int i = 1; i <= n; ++i) cout << d[i] << (i == n ? '\\n' : ' ');
    return 0;
}`}),f({slug:"hsg-dijkstra-k-shortest",title:"K Đường đi ngắn nhất (K-Shortest Paths Dijkstra)",level:5,topicSlugs:["dijkstra-shortest-path"],algorithms:["K-Shortest Paths Dijkstra"],prereqs:["dijkstra-shortest-path"],skillGoal:"Mở rộng Dijkstra cho phép mỗi đỉnh được lấy ra tối đa K lần.",statement:"Cho đồ thị có hướng trọng số dương $N$ đỉnh, $M$ cạnh và $K \\le 10$. In ra độ dài của $K$ đường đi ngắn nhất từ 1 tới $N$ (cho phép lặp đỉnh/cạnh).",inputSpec:"Dòng 1: $N, M, K$. $M$ cạnh $u, v, w$.",outputSpec:"$K$ số tăng dần.",constraints:["2 <= N <= 10^5","1 <= K <= 10"],sampleIn:"4 6 3\n1 2 1\n1 3 3\n2 3 2\n2 4 6\n3 2 8\n3 4 1\n",sampleOut:"4 4 7\n",hints:["Đếm cnt[u] số lần đỉnh u đã được pop từ Min-Heap.","Nếu cnt[u] >= K thì bỏ qua; ngược lại tăng cnt[u] và đẩy mọi kề {du + w, v} vào heap!"],editorial:"Mỗi đỉnh pop tối đa $K$ lần -> tổng $O(K(N + M) \\log(KM))$.",code:`#include <functional>
#include <iostream>
#include <queue>
#include <utility>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, m, k; if (!(cin >> n >> m >> k)) return 0;
    vector<vector<pair<int, long long>>> adj(n + 1);
    for (int i = 0; i < m; ++i) { int u, v; long long w; cin >> u >> v >> w; adj[u].push_back({v, w}); }
    vector<int> cnt(n + 1, 0);
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<>> pq;
    pq.push({0, 1});
    vector<long long> ans;
    while (!pq.empty() && (int)ans.size() < k) {
        auto [du, u] = pq.top(); pq.pop();
        if (cnt[u] >= k) continue;
        ++cnt[u];
        if (u == n) ans.push_back(du);
        for (auto [v, w] : adj[u]) if (cnt[v] < k) pq.push({du + w, v});
    }
    for (size_t i = 0; i < ans.size(); ++i) cout << ans[i] << (i + 1 == ans.size() ? '\\n' : ' ');
    return 0;
}`}),f({slug:"hsg-knapsack-bitset-subset",title:"Kiểm tra Chia mảng thành 2 tập bằng tổng (Bitset Subset Sum)",level:3,topicSlugs:["dp-knapsack-2d"],algorithms:["Subset Sum","std::bitset"],prereqs:["dp-knapsack-2d"],skillGoal:"Giải Subset Sum siêu nhanh bằng phép dịch bit bs |= (bs << x).",statement:"Cho mảng $N \\le 1000$ số nguyên dương có tổng $\\le 2 \\times 10^5$. Kiểm tra xem có thể chia thành 2 tập con tổng bằng nhau không (`YES` / `NO`).",inputSpec:"Dòng 1: $N$. Dòng 2: $A_1..A_N$.",outputSpec:"`YES` hoặc `NO`.",constraints:["1 <= N <= 1000","Σ A_i <= 2×10^5"],sampleIn:"4\n1 5 11 5\n",sampleOut:"YES\n",hints:["Nếu tổng S lẻ thì chắc chắn NO.","Dùng bitset<100005> bs; bs[0] = 1; cập nhật bs |= (bs << x) rồi kiểm tra bs[S / 2]."],editorial:"Bitset Subset Sum $O(N \\cdot S / 64)$.",code:`#include <bitset>
#include <iostream>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; if (!(cin >> n)) return 0;
    bitset<100005> bs; bs[0] = 1; int s = 0;
    for (int i = 0; i < n; ++i) { int x; cin >> x; s += x; bs |= (bs << x); }
    cout << (s % 2 == 0 && bs[s / 2] ? "YES\\n" : "NO\\n");
    return 0;
}`}),f({slug:"hsg-knapsack-bounded-binary",title:"Bounded Knapsack — Tách số lượng theo lũy thừa của 2",level:4,topicSlugs:["dp-knapsack-2d"],algorithms:["Binary Splitting Knapsack"],prereqs:["dp-knapsack-2d"],skillGoal:"Biến loại đồ vật có số lượng C_i thành O(log C_i) gói đồ 0/1 Knapsack.",statement:"Cho $N \\le 100$ loại đồ vật, loại $i$ có trọng lượng $w_i$, giá trị $v_i$ và tối đa $c_i$ món. Tìm tổng giá trị lớn nhất với sức chứa $W \\le 10^4$.",inputSpec:"Dòng 1: $N, W$. $N$ dòng: $w_i, v_i, c_i$.",outputSpec:"Tổng giá trị lớn nhất.",constraints:["1 <= N <= 100","1 <= W <= 10^4","1 <= c_i <= 10^4"],sampleIn:"2 7\n2 3 2\n3 5 2\n",sampleOut:"11\n",hints:["Tách số lượng c thành các bó 1, 2, 4, 8, ..., phần dư.","Mọi số nguyên trong [0..c] đều biểu diễn được từ các bó này -> đưa về 0/1 Knapsack chuẩn!"],editorial:"Binary Splitting giảm độ phức tạp từ $O(W \\sum c_i)$ xuống $O(W \\sum \\log c_i)$.",code:`#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, W; if (!(cin >> n >> W)) return 0;
    vector<long long> dp(W + 1, 0);
    for (int i = 0; i < n; ++i) {
        int w, c; long long v; cin >> w >> v >> c;
        for (int k = 1; c > 0; k <<= 1) {
            int take = min(k, c); c -= take;
            int bw = w * take; long long bv = v * take;
            for (int cap = W; cap >= bw; --cap) dp[cap] = max(dp[cap], dp[cap - bw] + bv);
        }
    }
    cout << dp[W] << '\\n';
    return 0;
}`}),f({slug:"hsg-dp-tree-max-matching",title:"Cặp ghép cực đại trên Cây (Tree Matching DP O(N))",level:3,topicSlugs:["dp-tree-bitmask"],algorithms:["Tree DP"],prereqs:["dp-tree-bitmask"],skillGoal:"Tree DP 2 trạng thái dp[u][0/1] (u chưa ghép / u đã ghép với 1 con).",statement:"Cho cây $N$ đỉnh. Chọn nhiều cạnh nhất sao cho không có 2 cạnh nào chung đỉnh.",inputSpec:"Dòng 1: $N$. $N-1$ cạnh $u, v$.",outputSpec:"Số cạnh tối đa.",constraints:["1 <= N <= 2×10^5"],sampleIn:"5\n1 2\n1 3\n3 4\n3 5\n",sampleOut:"2\n",hints:["dp[u][0] = Σ max(dp[v][0], dp[v][1]).","dp[u][1] = chọn 1 con v ghép với u: dp[u][0] - max(dp[v][0], dp[v][1]) + dp[v][0] + 1."],editorial:"Tree DP $O(N)$ chuẩn mực (có thể cài không đệ quy theo thứ tự BFS đảo ngược).",code:`#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; if (!(cin >> n)) return 0;
    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < n - 1; ++i) { int u, v; cin >> u >> v; adj[u].push_back(v); adj[v].push_back(u); }
    vector<int> par(n + 1, 0), ord = {1};
    for (int i = 0; i < n; ++i) { int u = ord[i]; for (int v : adj[u]) if (v != par[u]) { par[v] = u; ord.push_back(v); } }
    vector<int> dp0(n + 1, 0), dp1(n + 1, 0);
    for (int i = n - 1; i >= 0; --i) {
        int u = ord[i];
        int sumBest = 0;
        for (int v : adj[u]) if (v != par[u]) sumBest += max(dp0[v], dp1[v]);
        dp0[u] = sumBest;
        for (int v : adj[u]) if (v != par[u])
            dp1[u] = max(dp1[u], sumBest - max(dp0[v], dp1[v]) + dp0[v] + 1);
    }
    cout << max(dp0[1], dp1[1]) << '\\n';
    return 0;
}`}),f({slug:"hsg-kmp-min-period",title:"Chu kỳ nhỏ nhất của xâu (KMP Border Property)",level:2,topicSlugs:["string-hashing-kmp"],algorithms:["KMP Prefix Function"],prereqs:["string-hashing-kmp"],skillGoal:"Vận dụng công thức kinh điển: chu kỳ nhỏ nhất của S là p = N - π[N - 1].",statement:"Cho xâu $S$ độ dài $N \\le 10^6$. Tìm độ dài tiền tố ngắn nhất $p$ sao cho $S$ là tiền tố của chuỗi lặp vô hạn tiền tố đó.",inputSpec:"Một xâu $S$.",outputSpec:"Độ dài chu kỳ nhỏ nhất $p$.",constraints:["1 <= |S| <= 10^6"],sampleIn:"abcabca\n",sampleOut:"3\n",hints:["Tính mảng prefix function pi[] của KMP.","p = N - pi[N - 1] luôn là độ dài chu kỳ nhỏ nhất!"],editorial:"Chứng minh trực tiếp từ định nghĩa border dài nhất $\\pi[N - 1]$ trong $O(N)$.",code:`#include <iostream>
#include <string>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    string s; if (!(cin >> s)) return 0;
    int n = (int)s.size(); vector<int> pi(n, 0);
    for (int i = 1; i < n; ++i) {
        int j = pi[i - 1];
        while (j > 0 && s[i] != s[j]) j = pi[j - 1];
        if (s[i] == s[j]) ++j;
        pi[i] = j;
    }
    cout << (n - pi[n - 1]) << '\\n';
    return 0;
}`}),f({slug:"hsg-hash-longest-palindrome-bs",title:"Xâu con đối xứng dài nhất (Double Hash + Binary Search)",level:4,topicSlugs:["string-hashing-kmp","manacher"],algorithms:["Rolling Hash","Binary Search"],prereqs:["string-hashing-kmp","binary-search"],skillGoal:"Dùng Rolling Hash xuôi & ngược kiểm tra Palindrome trong O(1), chặt nhị phân bán kính.",statement:"Cho xâu $S$ độ dài $N \\le 10^5$. Tìm độ dài xâu con liên tiếp đối xứng dài nhất.",inputSpec:"Một xâu $S$.",outputSpec:"Độ dài Palindrome dài nhất.",constraints:["1 <= |S| <= 10^5"],sampleIn:"aybabtu\n",sampleOut:"3\n",hints:["Xây Rolling Hash cho cả S lẫn xâu đảo ngược revS.","Với mỗi tâm (lẻ và chẵn), chặt nhị phân bán kính lớn nhất mà hash xuôi == hash ngược!"],editorial:"Rolling Hash + Binary Search chạy $O(N \\log N)$ (hoặc Manacher $O(N)$).",code:`#include <algorithm>
#include <iostream>
#include <string>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    string s; if (!(cin >> s)) return 0;
    int n = (int)s.size();
    string r = s; reverse(r.begin(), r.end());
    static constexpr long long MOD = 1'000'000'007LL, B = 311;
    vector<long long> h1(n + 1, 0), h2(n + 1, 0), p(n + 1, 1);
    for (int i = 0; i < n; ++i) {
        h1[i + 1] = (h1[i] * B + s[i]) % MOD;
        h2[i + 1] = (h2[i] * B + r[i]) % MOD;
        p[i + 1] = p[i] * B % MOD;
    }
    auto get = [&](const vector<long long>& h, int l, int ri) {
        long long v = (h[ri] - h[l - 1] * p[ri - l + 1]) % MOD; return v < 0 ? v + MOD : v;
    };
    auto isPal = [&](int l, int ri) { return get(h1, l, ri) == get(h2, n - ri + 1, n - l + 1); };
    int best = 1;
    for (int i = 1; i <= n; ++i) {
        int lo = 0, hi = min(i - 1, n - i);
        while (lo < hi) { int m = (lo + hi + 1) / 2; if (isPal(i - m, i + m)) lo = m; else hi = m - 1; }
        best = max(best, 2 * lo + 1);
        if (i < n && s[i - 1] == s[i]) {
            lo = 0; hi = min(i - 1, n - i - 1);
            while (lo < hi) { int m = (lo + hi + 1) / 2; if (isPal(i - m, i + 1 + m)) lo = m; else hi = m - 1; }
            best = max(best, 2 * lo + 2);
        }
    }
    cout << best << '\\n';
    return 0;
}`}),f({slug:"hsg-hash-distinct-substrings",title:"Đếm số xâu con phân biệt độ dài K (Double Hash)",level:3,topicSlugs:["string-hashing-kmp"],algorithms:["Double Rolling Hash","Sorting Unique"],prereqs:["string-hashing-kmp"],skillGoal:"Dùng cặp Double Hash (h1, h2) đếm chính xác số xâu con phân biệt độ dài K.",statement:"Cho xâu $S$ độ dài $N \\le 2 \\times 10^5$ và số nguyên $K$. Đếm số xâu con liên tiếp độ dài $K$ đôi một phân biệt.",inputSpec:"Dòng 1: $K$. Dòng 2: xâu $S$.",outputSpec:"Số xâu con phân biệt độ dài $K$.",constraints:["1 <= K <= |S| <= 2×10^5"],sampleIn:"2\nababa\n",sampleOut:"2\n",hints:["Sinh tất cả N - K + 1 cặp Double Hash {h1, h2} đưa vào vector.","Sort + unique để đếm số cặp phân biệt trong O(N log N)."],editorial:"Double Hash + Sort Unique chạy $O(N \\log N)$ an toàn chống va chạm.",code:`#include <algorithm>
#include <iostream>
#include <string>
#include <utility>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int k; string s; if (!(cin >> k >> s)) return 0;
    int n = (int)s.size();
    static constexpr long long M1 = 1e9 + 7, M2 = 1e9 + 9, B1 = 311, B2 = 313;
    vector<long long> h1(n + 1, 0), h2(n + 1, 0), p1(n + 1, 1), p2(n + 1, 1);
    for (int i = 0; i < n; ++i) {
        h1[i + 1] = (h1[i] * B1 + s[i]) % M1; p1[i + 1] = p1[i] * B1 % M1;
        h2[i + 1] = (h2[i] * B2 + s[i]) % M2; p2[i + 1] = p2[i] * B2 % M2;
    }
    vector<pair<long long, long long>> v;
    for (int i = 1; i + k - 1 <= n; ++i) {
        long long x1 = (h1[i + k - 1] - h1[i - 1] * p1[k]) % M1; if (x1 < 0) x1 += M1;
        long long x2 = (h2[i + k - 1] - h2[i - 1] * p2[k]) % M2; if (x2 < 0) x2 += M2;
        v.push_back({x1, x2});
    }
    sort(v.begin(), v.end()); v.erase(unique(v.begin(), v.end()), v.end());
    cout << v.size() << '\\n';
    return 0;
}`}),f({slug:"hsg-kmp-automaton-dp",title:"Đếm xâu không chứa mẫu cấm (KMP Automaton + DP)",level:5,topicSlugs:["string-hashing-kmp","dp-foundation-lis"],algorithms:["KMP Automaton","Dynamic Programming"],prereqs:["string-hashing-kmp","dp-foundation-lis"],skillGoal:"Dựng bảng chuyển trạng thái aut[j][c] của KMP kết hợp DP đếm xâu độ dài N.",statement:"Đếm số xâu nhị phân (`0`/`1`) độ dài $N \\le 1000$ KHÔNG chứa xâu mẫu $P$ ($|P| \\le 50$) làm xâu con liên tiếp (modulo $10^9 + 7$).",inputSpec:"Dòng 1: $N$. Dòng 2: xâu nhị phân $P$.",outputSpec:"Số xâu thỏa mãn modulo $10^9 + 7$.",constraints:["1 <= N <= 1000","1 <= |P| <= 50"],sampleIn:"3\n11\n",sampleOut:"5\n",hints:["Xây bảng chuyển trạng thái KMP aut[j][bit]: đang khớp j ký tự đầu của P, thêm ký tự bit sẽ nhảy sang khớp bao nhiêu ký tự?","DP dp[len][j] tránh hoàn toàn trạng thái j == |P|!"],editorial:"KMP Automaton + DP chạy $O(N \\cdot |P| \\cdot 2)$.",code:`#include <iostream>
#include <string>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    constexpr int MOD = 1'000'000'007;
    int n; string p; if (!(cin >> n >> p)) return 0;
    int m = (int)p.size();
    vector<int> pi(m, 0);
    for (int i = 1; i < m; ++i) { int j = pi[i - 1]; while (j > 0 && p[i] != p[j]) j = pi[j - 1]; if (p[i] == p[j]) ++j; pi[i] = j; }
    vector<vector<int>> aut(m, vector<int>(2, 0));
    for (int j = 0; j < m; ++j)
        for (int b = 0; b < 2; ++b) {
            char ch = char('0' + b);
            if (j > 0 && ch != p[j]) aut[j][b] = aut[pi[j - 1]][b];
            else aut[j][b] = j + (ch == p[j]);
        }
    vector<int> dp(m, 0); dp[0] = 1;
    for (int step = 0; step < n; ++step) {
        vector<int> ndp(m, 0);
        for (int j = 0; j < m; ++j) if (dp[j])
            for (int b = 0; b < 2; ++b) {
                int nj = aut[j][b];
                if (nj < m && (ndp[nj] += dp[j]) >= MOD) ndp[nj] -= MOD;
            }
        dp.swap(ndp);
    }
    int ans = 0; for (int x : dp) if ((ans += x) >= MOD) ans -= MOD;
    cout << ans << '\\n';
    return 0;
}`}),f({slug:"hsg-z-function-matching",title:"Cài đặt Hàm Z (Z-Function) trong O(N)",level:2,topicSlugs:["string-hashing-kmp","z-function"],algorithms:["Z-Algorithm"],prereqs:["string-hashing-kmp"],skillGoal:"Duy trì Z-box [L, R] tính đồng thời LCP của S với mọi hậu tố trong O(N).",statement:"Cho xâu $S$ độ dài $N \\le 10^6$. Tính tổng $\\sum_{i=1}^{N-1} Z[i]$ với $Z[i]$ là độ dài tiền tố chung dài nhất của $S$ và $S[i..N-1]$.",inputSpec:"Một xâu $S$.",outputSpec:"Tổng các giá trị $Z[1..N-1]$.",constraints:["1 <= |S| <= 10^6"],sampleIn:"abacaba\n",sampleOut:"5\n",hints:["Nếu i <= R, khởi tạo z[i] = min(R - i + 1, z[i - L]).","Mở rộng trực tiếp bằng while và cập nhật [L, R] nếu i + z[i] - 1 > R."],editorial:"Thuật toán Z chuẩn $O(N)$.",code:`#include <algorithm>
#include <iostream>
#include <string>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    string s; if (!(cin >> s)) return 0;
    int n = (int)s.size(); vector<int> z(n, 0);
    long long sum = 0;
    for (int i = 1, l = 0, r = 0; i < n; ++i) {
        if (i <= r) z[i] = min(r - i + 1, z[i - l]);
        while (i + z[i] < n && s[z[i]] == s[i + z[i]]) ++z[i];
        if (i + z[i] - 1 > r) { l = i; r = i + z[i] - 1; }
        sum += z[i];
    }
    cout << sum << '\\n';
    return 0;
}`}),f({slug:"hsg-hash-lex-compare-sub",title:"So sánh thứ tự từ điển 2 xâu con trong O(log N)",level:4,topicSlugs:["string-hashing-kmp"],algorithms:["Rolling Hash","Binary Search LCP"],prereqs:["string-hashing-kmp","binary-search"],skillGoal:"Chặt nhị phân tìm LCP của 2 xâu con rồi so sánh ký tự khác nhau đầu tiên.",statement:"Cho xâu $S$ và $Q$ truy vấn so sánh 2 xâu con $S[l_1..r_1]$ và $S[l_2..r_2]$ (`<`, `=`, `>`).",inputSpec:"Dòng 1: $S$. Dòng 2: $Q$. $Q$ dòng: $l_1, r_1, l_2, r_2$ (1-based).",outputSpec:"$Q$ dòng gồm `<`, `=` hoặc `>`.",constraints:["1 <= |S|, Q <= 10^5"],sampleIn:"banana\n2\n2 4 4 6\n1 3 4 6\n",sampleOut:"=\n>\n",hints:["Chặt nhị phân độ dài tiền tố chung dài nhất lcp <= min(len1, len2) dùng Rolling Hash O(1).","Nếu lcp == min(len1, len2) thì so sánh độ dài; ngược lại so sánh s[l1 + lcp - 1] và s[l2 + lcp - 1]!"],editorial:"Hash + Binary Search LCP trong $O(Q \\log N)$.",code:`#include <algorithm>
#include <iostream>
#include <string>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    string s; int q; if (!(cin >> s >> q)) return 0;
    int n = (int)s.size(); static constexpr long long M = 1e9 + 7, B = 311;
    vector<long long> h(n + 1, 0), p(n + 1, 1);
    for (int i = 0; i < n; ++i) { h[i + 1] = (h[i] * B + s[i]) % M; p[i + 1] = p[i] * B % M; }
    auto get = [&](int l, int r) { long long v = (h[r] - h[l - 1] * p[r - l + 1]) % M; return v < 0 ? v + M : v; };
    while (q--) {
        int l1, r1, l2, r2; cin >> l1 >> r1 >> l2 >> r2;
        int len1 = r1 - l1 + 1, len2 = r2 - l2 + 1;
        int lo = 0, hi = min(len1, len2);
        while (lo < hi) {
            int mid = (lo + hi + 1) / 2;
            if (get(l1, l1 + mid - 1) == get(l2, l2 + mid - 1)) lo = mid; else hi = mid - 1;
        }
        if (lo == min(len1, len2)) cout << (len1 == len2 ? '=' : (len1 < len2 ? '<' : '>')) << '\\n';
        else cout << (s[l1 + lo - 1] < s[l2 + lo - 1] ? '<' : '>') << '\\n';
    }
    return 0;
}`}),f({slug:"hsg-kmp-two-patterns",title:"Tìm xâu ngắn nhất chứa đồng thời 2 xâu S1 và S2",level:3,topicSlugs:["string-hashing-kmp"],algorithms:["KMP Overlap"],prereqs:["string-hashing-kmp"],skillGoal:"Dùng KMP tìm phần gối đầu (hậu tố của S1 = tiền tố của S2) dài nhất.",statement:"Cho hai xâu $A, B$. Tìm độ dài ngắn nhất của một xâu chứa cả $A$ và $B$ làm xâu con liên tiếp.",inputSpec:"Hai dòng chứa $A$ và $B$.",outputSpec:"Độ dài ngắn nhất.",constraints:["1 <= |A|, |B| <= 2×10^5"],sampleIn:"ababa\nbabac\n",sampleOut:"6\n",hints:["Kiểm tra xem xâu này đã nằm trọn trong xâu kia chưa bằng KMP.","Nếu chưa, độ dài gối đầu lớn nhất khi xếp A trước B là pi.back() của xâu B + '#' + A."],editorial:"Thử cả 2 thứ tự `A -> B` và `B -> A` bằng KMP trong $O(|A| + |B|)$.",code:`#include <algorithm>
#include <iostream>
#include <string>
#include <vector>
using namespace std;
int overlap(const string& a, const string& b) {
    string s = b + '#' + a;
    vector<int> pi(s.size(), 0);
    int m = (int)b.size();
    for (size_t i = 1; i < s.size(); ++i) {
        int j = pi[i - 1];
        while (j > 0 && s[i] != s[j]) j = pi[j - 1];
        if (s[i] == s[j]) ++j;
        pi[i] = j;
        if ((int)i > m && j == m) return m;
    }
    return pi.back();
}
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    string a, b; if (!(cin >> a >> b)) return 0;
    int best = (int)(a.size() + b.size()) - max(overlap(a, b), overlap(b, a));
    cout << best << '\\n';
    return 0;
}`}),f({slug:"hsg-flow-vertex-capacity",title:"Luồng cực đại có Giới hạn dung lượng tại Đỉnh (Vertex Splitting)",level:4,topicSlugs:["max-flow-dinic"],algorithms:["Vertex Splitting","Dinic Max Flow"],prereqs:["max-flow-dinic"],skillGoal:"Tách mỗi đỉnh u thành u_in -> u_out có dung lượng cap[u] để mô hình hóa giới hạn đỉnh.",statement:"Mạng $N$ đỉnh, mỗi đỉnh trung gian $2..N-1$ chỉ chịu được tối đa $C_u$ đơn vị luồng đi qua; các cạnh có dung lượng vô hạn. Tìm luồng cực đại từ 1 tới $N$.",inputSpec:"Dòng 1: $N, M$. Dòng 2: $C_1..C_N$. $M$ cạnh có hướng $u, v$.",outputSpec:"Luồng cực đại.",constraints:["2 <= N <= 300","1 <= M <= 2000"],sampleIn:"4 4\n100 5 3 100\n1 2\n1 3\n2 4\n3 4\n",sampleOut:"8\n",hints:["Tách mỗi đỉnh u thành u_in = u và u_out = u + N, nối cạnh (u_in -> u_out) dung lượng C_u.","Mỗi cạnh gốc (u -> v) nối từ u_out -> v_in với dung lượng INF."],editorial:"Kỹ thuật Vertex Splitting kinh điển + Dinic.",code:g("Vertex Splitting: nối u_in -> u_out (cap C_u) và u_out -> v_in (INF), chạy Dinic từ 1_in tới N_out.")}),f({slug:"hsg-flow-project-selection",title:"Chọn Dự án Phụ thuộc Lợi nhuận Lớn nhất (Min Cut Closure)",level:5,topicSlugs:["max-flow-dinic"],algorithms:["Project Selection Min-Cut","Dinic"],prereqs:["max-flow-dinic"],skillGoal:"Mô hình hóa bài toán chọn tập đóng (Maximum Weight Closure) thành Min Cut.",statement:"Có $N$ dự án mang lợi nhuận $p_i$ (dương là lãi, âm là chi phí) và $M$ ràng buộc chọn $u$ thì PHẢI chọn $v$. Tìm tổng lợi nhuận lớn nhất.",inputSpec:"Dòng 1: $N, M$. Dòng 2: $p_1..p_N$. $M$ ràng buộc $u, v$.",outputSpec:"Tổng lợi nhuận lớn nhất.",constraints:["1 <= N <= 300","0 <= M <= 2000"],sampleIn:"3 2\n10 -4 -3\n1 2\n1 3\n",sampleOut:"3\n",hints:["Nối S -> u (cap p_u) với dự án lãi p_u > 0; nối u -> T (cap -p_u) với dự án lỗ p_u < 0.","Mỗi ràng buộc u -> v thêm cạnh dung lượng INF.","Đáp án = Tổng mọi p_u > 0 trừ đi MinCut(S, T)!"],editorial:"Mô hình Project Selection Min-Cut nổi tiếng của Olympic Tin học.",code:`#include <algorithm>
#include <iostream>
#include <queue>
#include <vector>
using namespace std;
struct Dinic {
    struct E { int to, rev; long long cap; };
    int n; vector<vector<E>> g; vector<int> lvl, ptr;
    Dinic(int n) : n(n), g(n), lvl(n), ptr(n) {}
    void add(int u, int v, long long c) { g[u].push_back({v, (int)g[v].size(), c}); g[v].push_back({u, (int)g[u].size() - 1, 0}); }
    bool bfs(int s, int t) {
        fill(lvl.begin(), lvl.end(), -1); queue<int> q; lvl[s] = 0; q.push(s);
        while (!q.empty()) { int u = q.front(); q.pop(); for (auto& e : g[u]) if (e.cap > 0 && lvl[e.to] == -1) { lvl[e.to] = lvl[u] + 1; q.push(e.to); } }
        return lvl[t] != -1;
    }
    long long dfs(int u, int t, long long p) {
        if (!p || u == t) return p;
        for (int& c = ptr[u]; c < (int)g[u].size(); ++c) {
            auto& e = g[u][c]; if (!e.cap || lvl[e.to] != lvl[u] + 1) continue;
            long long tr = dfs(e.to, t, min(p, e.cap));
            if (tr) { e.cap -= tr; g[e.to][e.rev].cap += tr; return tr; }
        }
        return 0;
    }
    long long flow(int s, int t) { long long r = 0; while (bfs(s, t)) { fill(ptr.begin(), ptr.end(), 0); while (long long p = dfs(s, t, 4e18)) r += p; } return r; }
};
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, m; if (!(cin >> n >> m)) return 0;
    int S = 0, T = n + 1; Dinic d(n + 2); long long posSum = 0;
    for (int i = 1; i <= n; ++i) { long long p; cin >> p; if (p > 0) { posSum += p; d.add(S, i, p); } else d.add(i, T, -p); }
    for (int i = 0; i < m; ++i) { int u, v; cin >> u >> v; d.add(u, v, 1e15); }
    cout << (posSum - d.flow(S, T)) << '\\n';
    return 0;
}`}),f({slug:"hsg-flow-disjoint-paths",title:"Số đường đi không chung cạnh tối đa (Edge-Disjoint Paths)",level:3,topicSlugs:["max-flow-dinic"],algorithms:["Max Flow Unit Capacity"],prereqs:["max-flow-dinic"],skillGoal:"Đặt dung lượng mọi cạnh bằng 1 để đếm số đường đi không chung cạnh theo định lý Menger.",statement:"Cho đồ thị có hướng $N$ đỉnh, $M$ cạnh. Tìm số đường đi từ 1 tới $N$ nhiều nhất sao cho không có 2 đường nào đi chung cùng một cạnh.",inputSpec:"Dòng 1: $N, M$. $M$ cạnh có hướng $u, v$.",outputSpec:"Số đường đi tối đa.",constraints:["2 <= N <= 500","1 <= M <= 1000"],sampleIn:"4 5\n1 2\n1 3\n2 4\n3 4\n2 3\n",sampleOut:"2\n",hints:["Gán cap = 1 cho mọi cạnh rồi chạy Dinic(1, N)."],editorial:"Định lý Menger: số đường đi rời cạnh tối đa bằng Max Flow khi mọi cạnh có `cap = 1`.",code:g("Gán cap = 1 cho mọi cạnh có hướng và gọi Dinic::maxFlow(1, n).")}),f({slug:"hsg-flow-grid-min-cut",title:"Cắt lưới 2D tách hai tập ô với chi phí nhỏ nhất (Grid Min Cut)",level:5,topicSlugs:["max-flow-dinic"],algorithms:["Grid Min Cut","Dinic"],prereqs:["max-flow-dinic"],skillGoal:"Mô hình hóa gán nhãn 2 màu trên lưới 2D có thưởng/phạt ô kề nhau thành Min Cut.",statement:"Cho $N$ phần tử, chọn nhóm A nhận $a_i$, chọn nhóm B nhận $b_i$; nếu hai phần tử $(u, v)$ khác nhóm bị phạt $c_{uv}$. Tìm tổng lợi ích lớn nhất.",inputSpec:"Dòng 1: $N, M$. $N$ cặp $(a_i, b_i)$. $M$ cặp $(u, v, c)$.",outputSpec:"Tổng lợi ích lớn nhất.",constraints:["1 <= N <= 300"],sampleIn:"2 1\n10 2\n3 9\n1 2 4\n",sampleOut:"15\n",hints:["Tổng tối đa lý thuyết = Σ(a_i + b_i). Nối S->i (cap a_i), i->T (cap b_i), cạnh 2 chiều u<->v (cap c).","Đáp án = Σ(a_i + b_i) - MinCut(S, T) - ... (chú ý tổng chọn 1 trong 2 là Σ max hoặc trừ trực tiếp min cut trên mạng 2 chiều)!"],editorial:"Nếu cắt S->i (mất a_i nghĩa là i về B), cắt i->T (mất b_i nghĩa là i về A), cắt u<->v (mất c vì khác nhóm) -> Đáp án = $\\sum (a_i + b_i) - \\text{MinCut}(S, T)$!",code:`#include <algorithm>
#include <iostream>
#include <queue>
#include <vector>
using namespace std;
struct Dinic {
    struct E { int to, rev; long long cap; };
    int n; vector<vector<E>> g; vector<int> lvl, ptr;
    Dinic(int n) : n(n), g(n), lvl(n), ptr(n) {}
    void add(int u, int v, long long c, long long rc = 0) { g[u].push_back({v, (int)g[v].size(), c}); g[v].push_back({u, (int)g[u].size() - 1, rc}); }
    bool bfs(int s, int t) {
        fill(lvl.begin(), lvl.end(), -1); queue<int> q; lvl[s] = 0; q.push(s);
        while (!q.empty()) { int u = q.front(); q.pop(); for (auto& e : g[u]) if (e.cap > 0 && lvl[e.to] == -1) { lvl[e.to] = lvl[u] + 1; q.push(e.to); } }
        return lvl[t] != -1;
    }
    long long dfs(int u, int t, long long p) {
        if (!p || u == t) return p;
        for (int& c = ptr[u]; c < (int)g[u].size(); ++c) {
            auto& e = g[u][c]; if (!e.cap || lvl[e.to] != lvl[u] + 1) continue;
            long long tr = dfs(e.to, t, min(p, e.cap));
            if (tr) { e.cap -= tr; g[e.to][e.rev].cap += tr; return tr; }
        }
        return 0;
    }
    long long flow(int s, int t) { long long r = 0; while (bfs(s, t)) { fill(ptr.begin(), ptr.end(), 0); while (long long p = dfs(s, t, 4e18)) r += p; } return r; }
};
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, m; if (!(cin >> n >> m)) return 0;
    int S = 0, T = n + 1; Dinic d(n + 2); long long tot = 0;
    for (int i = 1; i <= n; ++i) { long long a, b; cin >> a >> b; tot += a + b; d.add(S, i, a); d.add(i, T, b); }
    for (int i = 0; i < m; ++i) { int u, v; long long c; cin >> u >> v >> c; d.add(u, v, c, c); }
    cout << (tot - d.flow(S, T)) << '\\n';
    return 0;
}`}),f({slug:"hsg-flow-circulation-demand",title:"Kiểm tra tồn tại Luồng có Cận dưới (Lower Bound Flow)",level:5,topicSlugs:["max-flow-dinic"],algorithms:["Lower Bound Max Flow","Super Source / Super Sink"],prereqs:["max-flow-dinic"],skillGoal:"Biến cạnh có cận dưới [low, high] thành cạnh dư (high - low) và cân bằng dòng vào/ra tại mỗi đỉnh.",statement:"Mạng có hướng $N$ đỉnh, $M$ cạnh $(u, v)$ yêu cầu luồng nằm trong $[L_i, R_i]$. Kiểm tra xem có tồn tại luồng tuần hoàn hợp lệ thỏa mãn bảo toàn luồng tại mọi đỉnh không (`YES` / `NO`).",inputSpec:"Dòng 1: $N, M$. $M$ dòng: $u, v, L, R$.",outputSpec:"`YES` hoặc `NO`.",constraints:["2 <= N <= 200","1 <= M <= 1000"],sampleIn:"3 3\n1 2 2 5\n2 3 2 5\n3 1 2 5\n",sampleOut:"YES\n",hints:["Gửi bắt buộc L đơn vị qua mỗi cạnh, cạnh còn lại dung lượng R - L.","Tính độ chênh lệch balance[u] = ΣL_in - ΣL_out; nối siêu nguồn SS tới đỉnh dư (balance > 0) và đỉnh thiếu tới siêu đích TT.","Tồn tại lời giải ⇔ MaxFlow(SS, TT) == tổng balance dương!"],editorial:"Kỹ thuật Lower Bound Circulation kinh điển cấp HSGQG/IOI.",code:g("Xây SS/TT từ balance[u] = inLow - outLow và kiểm tra Dinic(SS, TT) == totalNeed.")}),f({slug:"hsg-flow-matching-konig",title:"Phủ đỉnh nhỏ nhất trên Lưới 2D bằng Định lý König",level:4,topicSlugs:["max-flow-dinic","bipartite-matching"],algorithms:["König Theorem","Bipartite Matching"],prereqs:["max-flow-dinic"],skillGoal:"Quy bài toán quét sạch mọi ô `*` bằng số hàng + cột ít nhất thành Minimum Vertex Cover = Max Matching.",statement:"Cho bảng $N \\times N$ ($N \\le 300$) chứa các chướng ngại vật `*`. Mỗi lần bắn laser phá hủy toàn bộ 1 hàng hoặc 1 cột. Tìm số lần bắn ít nhất để phá hết mọi `*`.",inputSpec:"Dòng 1: $N$. $N$ dòng bản đồ.",outputSpec:"Số lần bắn ít nhất.",constraints:["1 <= N <= 300"],sampleIn:"3\n*.*\n.*.\n*..\n",sampleOut:"2\n",hints:["Mỗi hàng r là 1 đỉnh trái, mỗi cột c là 1 đỉnh phải; mỗi ô '*' ở (r, c) là cạnh nối r - c!","Chọn ít hàng + cột nhất phủ hết mọi cạnh chính là Minimum Vertex Cover!","Theo Định lý König trên đồ thị hai phía: Min Vertex Cover == Max Matching!"],editorial:"Dựng đồ thị hai phía hàng-cột và chạy Dinic $O(E \\sqrt{N})$.",code:g("Nối S -> hàng r (1), cột c -> T (1), ô '*' nối hàng r -> cột c (1); đáp án = MaxFlow(S, T).")}),f({slug:"hsg-subtask-bridge-toll",title:"[Chiến lược HSGQG] Phân rã Subtask — Thu phí đoạn đường cực đại",level:4,topicSlugs:["hsgqg-strategy-partial"],algorithms:["Partial Scoring","Prefix Sum / Binary Search / Segment Tree"],prereqs:["prefix-sum-diff","segment-tree-lazy"],skillGoal:"Thực hành thiết kế từ Subtask 1 O(N^2) lên Subtask Full O(N log N) trong cùng 1 bài thi.",statement:"Cho dãy $N$ trạm có lợi nhuận $A_i$ (có thể âm) và độ dài tối thiểu $L$, tối đa $R$ ($1 \\le L \\le R \\le N$). Tìm tổng lớn nhất của một đoạn con liên tiếp có độ dài nằm trong $[L, R]$.\n• Subtask 1 (30%): $N \\le 2000$.\n• Subtask 2 (70%): $N \\le 2 \\times 10^5$.",inputSpec:"Dòng 1: $N, L, R$. Dòng 2: $A_1..A_N$.",outputSpec:"Tổng đoạn con lớn nhất có độ dài trong $[L, R]$.",constraints:["1 <= L <= R <= N <= 2×10^5","-10^9 <= A_i <= 10^9"],sampleIn:"6 2 3\n-2 5 -1 4 -3 6\n",sampleOut:"8\n",hints:["Tổng đoạn [j+1..i] là P[i] - P[j] với j ∈ [i - R, i - L].","Subtask 1 (30%): 2 vòng for duyệt mọi (i, j) trong O(N^2).","Full (100%): Duy trì min(P[j]) trên cửa sổ trượt [i - R, i - L] bằng Monotonic Deque trong O(N)!"],editorial:"Bài toán mẫu mực cho tư duy HSGQG: dùng Subtask 1 $O(N^2)$ làm `brute` để Stress Test lời giải Full **Prefix Sum + Monotonic Queue $O(N)$**!",code:`#include <algorithm>
#include <deque>
#include <iostream>
#include <limits>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, L, R; if (!(cin >> n >> L >> R)) return 0;
    vector<long long> pref(n + 1, 0);
    for (int i = 1; i <= n; ++i) { long long x; cin >> x; pref[i] = pref[i - 1] + x; }
    deque<int> dq;
    long long best = numeric_limits<long long>::min();
    for (int i = L; i <= n; ++i) {
        int addIdx = i - L;
        while (!dq.empty() && pref[dq.back()] >= pref[addIdx]) dq.pop_back();
        dq.push_back(addIdx);
        while (!dq.empty() && dq.front() < i - R) dq.pop_front();
        best = max(best, pref[i] - pref[dq.front()]);
    }
    cout << best << '\\n';
    return 0;
}`}),f({slug:"hsg-max-test-overflow-trap",title:"[Chiến lược HSGQG] Bẫy Max-Test: Tràn số ở Subtask cuối",level:3,topicSlugs:["hsgqg-strategy-partial"],algorithms:["Overflow Audit","Max-Test Verification"],prereqs:["hsgqg-strategy-partial"],skillGoal:"Tính chính xác tổng bình phương độ lệch modulo 10^9 + 7 không tràn int/long long.",statement:"Cho mảng $N \\le 2 \\times 10^5$ số nguyên $A_i \\le 10^9$. Tính $\\sum_{1 \\le i < j \\le N} (A_i - A_j)^2 \\bmod (10^9 + 7)$.",inputSpec:"Dòng 1: $N$. Dòng 2: $A_1..A_N$.",outputSpec:"Kết quả modulo $10^9 + 7$.",constraints:["2 <= N <= 2×10^5","0 <= A_i <= 10^9"],sampleIn:"3\n1 3 5\n",sampleOut:"24\n",hints:["Khai triển Σ_{i<j}(A_i - A_j)^2 = N · Σ(A_i^2) - (Σ A_i)^2!","Phải lấy modulo ở TỪNG bước cộng/nhân và cộng thêm + MOD khi thực hiện phép trừ!"],editorial:"Công thức đại số giảm $O(N^2) \\to O(N)$ với xử lý modulo an toàn tuyệt đối.",code:`#include <iostream>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    static constexpr long long MOD = 1'000'000'007LL;
    long long n; if (!(cin >> n)) return 0;
    long long sum = 0, sumSq = 0;
    for (int i = 0; i < n; ++i) {
        long long x; cin >> x; x %= MOD;
        sum = (sum + x) % MOD;
        sumSq = (sumSq + x * x % MOD) % MOD;
    }
    long long ans = ((n % MOD) * sumSq % MOD - sum * sum % MOD + MOD) % MOD;
    cout << ans << '\\n';
    return 0;
}`}),f({slug:"hsg-partial-tree-to-line",title:"[Chiến lược HSGQG] Từ Đường thẳng (Subtask 1) lên Cây (Full Euler Tour)",level:4,topicSlugs:["hsgqg-strategy-partial","euler-tour"],algorithms:["Euler Tour","Difference Array on Tree"],prereqs:["lca-binary-lifting"],skillGoal:"Dùng Subtask 'cây là đường thẳng' để nhìn ra lời giải tổng quát trên cây bằng Euler Tour.",statement:"Cho cây $N$ đỉnh gốc 1 (ban đầu giá trị 0) và $Q$ lệnh cộng $+V$ vào TOÀN BỘ cây con gốc $u$. Sau $Q$ lệnh, in giá trị của $N$ đỉnh.",inputSpec:"Dòng 1: $N, Q$. $N-1$ cạnh. $Q$ dòng: $u, V$.",outputSpec:"$N$ số là giá trị cuối cùng của các đỉnh.",constraints:["1 <= N, Q <= 2×10^5"],sampleIn:"4 2\n1 2\n1 3\n3 4\n1 5\n3 2\n",sampleOut:"5 5 7 7\n",hints:["Khi tất cả lệnh cộng diễn ra trước khi in, chỉ cần cộng dồn add[u] += V rồi lan truyền Top-Down từ gốc xuống con trong O(N)!"],editorial:"Nhận xét bản chất Top-Down giúp giải bài trong $O(N + Q)$ không cần đến Segment Tree!",code:`#include <iostream>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, q; if (!(cin >> n >> q)) return 0;
    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < n - 1; ++i) { int u, v; cin >> u >> v; adj[u].push_back(v); adj[v].push_back(u); }
    vector<long long> add(n + 1, 0);
    while (q--) { int u; long long v; cin >> u >> v; add[u] += v; }
    vector<int> par(n + 1, 0), ord = {1};
    for (int i = 0; i < n; ++i) {
        int u = ord[i];
        for (int v : adj[u]) if (v != par[u]) { par[v] = u; add[v] += add[u]; ord.push_back(v); }
    }
    for (int i = 1; i <= n; ++i) cout << add[i] << (i == n ? '\\n' : ' ');
    return 0;
}`}),f({slug:"hsg-memory-rolling-256mb",title:"[Chiến lược HSGQG] Nén bộ nhớ DP 2D dưới ngưỡng 64 MB",level:3,topicSlugs:["hsgqg-strategy-partial","dp-knapsack-2d"],algorithms:["Rolling Array DP","Memory Optimization"],prereqs:["dp-knapsack-2d"],skillGoal:"Tính độ dài xâu con chung dài nhất (LCS) của 2 xâu độ dài 5000 chỉ dùng 2 hàng O(M).",statement:"Cho 2 xâu $S, T$ độ dài $\\le 5000$. Tính ĐỘ DÀI LCS với giới hạn bộ nhớ chỉ **16 MB** (mảng `int dp[5005][5005]` tốn 100 MB sẽ bị MLE!).",inputSpec:"Hai dòng $S$ và $T$.",outputSpec:"Độ dài LCS.",constraints:["1 <= |S|, |T| <= 5000","Memory Limit: 16 MB"],sampleIn:"abcbdab\nbdcaba\n",sampleOut:"4\n",hints:["Hàng i của bảng LCS chỉ phụ thuộc duy nhất hàng i - 1!","Chỉ giữ vector<int> prev(m+1), cur(m+1) rồi swap(prev, cur) sau mỗi hàng."],editorial:"Rolling Array giảm bộ nhớ từ 100 MB xuống 40 KB.",code:`#include <algorithm>
#include <iostream>
#include <string>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    string s, t; if (!(cin >> s >> t)) return 0;
    int m = (int)t.size();
    vector<int> prev(m + 1, 0), cur(m + 1, 0);
    for (char ch : s) {
        for (int j = 1; j <= m; ++j)
            cur[j] = (ch == t[j - 1]) ? prev[j - 1] + 1 : max(prev[j], cur[j - 1]);
        swap(prev, cur);
    }
    cout << prev[m] << '\\n';
    return 0;
}`}),f({slug:"hsg-constant-factor-cache",title:"[Chiến lược HSGQG] Tối ưu Cache Locality trong Nhân Ma trận",level:4,topicSlugs:["hsgqg-strategy-partial"],algorithms:["Cache-Friendly i-k-j Matrix Multiplication"],prereqs:["hsgqg-strategy-partial"],skillGoal:"Đổi thứ tự vòng lặp nhân ma trận từ i-j-k sang i-k-j tăng tốc gấp 4 lần nhờ CPU Cache.",statement:"Cho hai ma trận vuông $A, B$ kích thước $N \\times N$ ($N \\le 400$). Tính ma trận tích $C = A \\times B \\bmod (10^9 + 7)$ và in tổng toàn bộ phần tử của $C$ (mod $10^9 + 7$).",inputSpec:"Dòng 1: $N$. $N$ dòng ma trận $A$, tiếp theo $N$ dòng ma trận $B$.",outputSpec:"Tổng phần tử ma trận $C$ modulo $10^9 + 7$.",constraints:["1 <= N <= 400"],sampleIn:"2\n1 2\n3 4\n5 6\n7 8\n",sampleOut:"134\n",hints:["Trong thứ tự i-j-k, B[k][j] nhảy cóc qua từng hàng -> cache miss liên tục!","Đổi sang thứ tự i-k-j: cố định a_ik = A[i][k], quét tuyến tính C[i][j] += a_ik * B[k][j] trên hàng liên tiếp!"],editorial:"Thứ tự `i -> k -> j` khai thác tối đa CPU L1/L2 Cache trong C++17.",code:`#include <iostream>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    static constexpr long long MOD = 1'000'000'007LL;
    int n; if (!(cin >> n)) return 0;
    vector<vector<long long>> A(n, vector<long long>(n)), B(n, vector<long long>(n)), C(n, vector<long long>(n, 0));
    for (int i = 0; i < n; ++i) for (int j = 0; j < n; ++j) cin >> A[i][j];
    for (int i = 0; i < n; ++i) for (int j = 0; j < n; ++j) cin >> B[i][j];
    for (int i = 0; i < n; ++i)
        for (int k = 0; k < n; ++k) {
            long long aik = A[i][k];
            if (!aik) continue;
            for (int j = 0; j < n; ++j) C[i][j] = (C[i][j] + aik * B[k][j]) % MOD;
        }
    long long sum = 0;
    for (int i = 0; i < n; ++i) for (int j = 0; j < n; ++j) sum = (sum + C[i][j]) % MOD;
    cout << sum << '\\n';
    return 0;
}`})],i={1:"Level 1: Basic Understanding",2:"Level 2: Application",3:"Level 3: Intermediate",4:"Level 4: Advanced",5:"Level 5: Olympiad Challenge"};function j(a){return{id:a.slug,slug:a.slug,title:a.title,topicSlugs:a.topicSlugs,algorithms:a.algorithms,level:a.level,levelLabel:i[a.level],rating:a.rating,prerequisiteTopicSlugs:a.prereqs,skillGoal:a.skillGoal,sourceType:"verified_oj",sourceName:a.sourceName,sourceUrl:a.sourceUrl,statement:a.statement,inputSpec:a.inputSpec,outputSpec:a.outputSpec,constraints:a.constraints,samples:[{input:a.sampleIn,output:a.sampleOut}],hints:a.hints,editorial:a.editorial,referenceCodeCpp17:a.code}}let k=[j({slug:"cses-weird-algorithm",title:"Weird Algorithm (CSES 1068)",sourceName:"CSES",sourceUrl:"https://cses.fi/problemset/task/1068",level:1,rating:null,topicSlugs:["cpp-big-o","cpp-recursion-stl","cpp-basics-io"],algorithms:["Simulation","64-bit Integer"],prereqs:["cpp-basics-io"],skillGoal:"Nhận diện tràn số nguyên 32-bit trong mô phỏng Collatz dù N <= 10^6.",statement:"Cho số nguyên dương $n$. Lặp lại thao tác: nếu $n$ chẵn thì chia $n$ cho 2; nếu $n$ lẻ thì thay $n$ bằng $3n + 1$, cho đến khi $n = 1$. In ra toàn bộ dãy giá trị của $n$.",inputSpec:"Một số nguyên dương $n$.",outputSpec:"Các giá trị của $n$ trên một dòng, cách nhau bởi dấu cách.",constraints:["1 <= n <= 10^6"],sampleIn:"3\n",sampleOut:"3 10 5 16 8 4 2 1\n",hints:["Dùng vòng lặp while (n != 1) và kiểm tra n % 2 == 0.","Cẩn thận: dù n ban đầu <= 10^6, trong quá trình nhân 3n+1 giá trị trung gian có thể vượt 2.1×10^9!","Khai báo biến n kiểu long long để tránh tràn số nguyên."],editorial:"Mặc dù đầu vào $n \\le 10^6$, quỹ đạo Collatz (ví dụ với $n = 159487$) có thể vọt lên vượt $2^{31}-1$. Chỉ cần khai báo `long long n` và mô phỏng trực tiếp vòng lặp `while`.",code:`#include <iostream>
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
}`}),j({slug:"cses-missing-number",title:"Missing Number (CSES 1083)",sourceName:"CSES",sourceUrl:"https://cses.fi/problemset/task/1083",level:1,rating:null,topicSlugs:["cpp-big-o","cpp-recursion-stl"],algorithms:["Math","XOR","O(N) Time O(1) Space"],prereqs:["cpp-basics-io"],skillGoal:"Giải bài toán trong O(N) thời gian, O(1) bộ nhớ và tránh tràn int ở công thức n(n+1)/2.",statement:"Cho tất cả các số nguyên từ $1$ đến $n$ ngoại trừ đúng 1 số bị thiếu. Tìm số bị thiếu đó.",inputSpec:"Dòng 1: $n$. Dòng 2: $n - 1$ số phân biệt trong $[1, n]$.",outputSpec:"In ra số duy nhất bị thiếu.",constraints:["2 <= n <= 2×10^5"],sampleIn:"5\n2 3 1 5\n",sampleOut:"4\n",hints:["Tổng các số từ 1 đến n bằng n*(n+1)/2.","Với n = 2×10^5, n*(n+1)/2 ≈ 2×10^10 > int -> phải dùng long long!","Hoặc dùng phép XOR mọi số từ 1..n với các số đầu vào để không bao giờ tràn số."],editorial:"Tính `expected = 1LL * n * (n + 1) / 2` trừ tổng $n-1$ số đã cho. Thời gian $O(N)$, bộ nhớ $O(1)$.",code:`#include <iostream>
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
}`}),j({slug:"cses-repetitions",title:"Repetitions (CSES 1069)",sourceName:"CSES",sourceUrl:"https://cses.fi/problemset/task/1069",level:1,rating:null,topicSlugs:["cpp-big-o","cpp-arrays-strings"],algorithms:["Linear Scan","String"],prereqs:["cpp-arrays-strings"],skillGoal:"Duyệt tuyến tính O(N) duy trì độ dài đoạn liên tiếp hiện tại.",statement:"Cho một xâu ADN chỉ gồm các ký tự A, C, G, T. Tìm độ dài đoạn con liên tiếp dài nhất chỉ chứa đúng 1 loại ký tự giống nhau.",inputSpec:"Một xâu $S$.",outputSpec:"Độ dài đoạn lặp dài nhất.",constraints:["1 <= |S| <= 10^6"],sampleIn:"ATTCGGGA\n",sampleOut:"3\n",hints:["Duyệt từ trái sang phải, giữ biến cur = độ dài đoạn giống nhau kết thúc tại i.","Nếu s[i] == s[i-1] thì tăng cur, ngược lại đặt lại cur = 1.","Cập nhật ans = max(ans, cur) tại mỗi bước."],editorial:"Duyệt 1 lần duy nhất $O(N)$, bộ nhớ phụ $O(1)$.",code:`#include <algorithm>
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
}`}),j({slug:"cses-increasing-array",title:"Increasing Array (CSES 1094)",sourceName:"CSES",sourceUrl:"https://cses.fi/problemset/task/1094",level:1,rating:null,topicSlugs:["cpp-big-o","greedy-proofs"],algorithms:["Greedy","Linear Scan"],prereqs:["cpp-basics-io"],skillGoal:"Kết hợp tư duy tham lam tối thiểu và tính toán tràn số 64-bit.",statement:"Cho mảng $n$ số nguyên. Mỗi bước bạn được tăng giá trị 1 phần tử bất kỳ thêm 1 đơn vị. Tìm số bước ít nhất để mảng trở thành không giảm ($a_i \\ge a_{i-1}$).",inputSpec:"Dòng 1: $n$. Dòng 2: $n$ số nguyên $a_i$.",outputSpec:"Số bước tăng ít nhất.",constraints:["1 <= n <= 2×10^5","1 <= a_i <= 10^9"],sampleIn:"5\n3 2 5 1 7\n",sampleOut:"5\n",hints:["Mỗi phần tử a[i] chỉ cần tăng lên đúng bằng max của các phần tử đứng trước nếu a[i] nhỏ hơn.","Đáp án có thể đạt 2×10^5 × 10^9 = 2×10^14 -> bắt buộc dùng long long.","Chỉ cần duy trì 1 biến curMax khi duyệt từ trái sang phải."],editorial:"Với mỗi $i$, tối ưu nhất là nâng $a_i$ lên đúng bằng $\\max(a_1..a_{i-1})$ nếu nhỏ hơn, vì nâng cao hơn nữa chỉ làm khó các phần tử phía sau.",code:`#include <iostream>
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
}`}),j({slug:"cses-static-range-sum",title:"Static Range Sum Queries (CSES 1646)",sourceName:"CSES",sourceUrl:"https://cses.fi/problemset/task/1646",level:1,rating:null,topicSlugs:["prefix-sum-diff"],algorithms:["Prefix Sum"],prereqs:["cpp-arrays-strings"],skillGoal:"Cài đặt Prefix Sum 1-based trả lời Q truy vấn tổng đoạn trong O(N + Q).",statement:"Cho mảng $n$ số nguyên và $q$ truy vấn $[a, b]$. Với mỗi truy vấn, tính tổng các phần tử từ vị trí $a$ đến $b$ (1-based).",inputSpec:"Dòng 1: $n, q$. Dòng 2: $n$ số. $q$ dòng sau: $a, b$.",outputSpec:"$q$ dòng, mỗi dòng là tổng đoạn $[a, b]$.",constraints:["1 <= n, q <= 2×10^5","1 <= x_i <= 10^9"],sampleIn:"8 4\n3 2 4 5 1 1 5 3\n2 4\n5 6\n1 8\n3 3\n",sampleOut:"11\n2\n24\n4\n",hints:["Xây dựng mảng pref[i] = pref[i-1] + a[i] với pref[0] = 0.","Tổng đoạn [a, b] = pref[b] - pref[a - 1].","Dùng vector<long long> để không tràn số."],editorial:"Tiền xử lý mảng cộng dồn $O(N)$, trả lời mỗi truy vấn trong $O(1)$.",code:`#include <iostream>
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
}`}),j({slug:"cses-maximum-subarray-sum",title:"Maximum Subarray Sum (CSES 1643)",sourceName:"CSES",sourceUrl:"https://cses.fi/problemset/task/1643",level:2,rating:null,topicSlugs:["prefix-sum-diff","dp-foundation-lis","hsgqg-strategy-partial"],algorithms:["Prefix Sum Min","Kadane Algorithm"],prereqs:["prefix-sum-diff"],skillGoal:"Giải bài toán đoạn con khác rỗng có tổng lớn nhất kể cả khi toàn bộ mảng âm.",statement:"Cho mảng $n$ số nguyên (có thể âm). Tìm tổng lớn nhất của một đoạn con liên tiếp KHÁC RỖNG.",inputSpec:"Dòng 1: $n$. Dòng 2: $n$ số nguyên $x_i$.",outputSpec:"Tổng đoạn con khác rỗng lớn nhất.",constraints:["1 <= n <= 2×10^5","-10^9 <= x_i <= 10^9"],sampleIn:"8\n-1 3 -2 5 3 -5 2 2\n",sampleOut:"9\n",hints:["Tổng đoạn [l, r] là P[r] - P[l-1]. Để tối đa hóa với r cố định, chỉ cần trừ đi min(P[0..r-1]).","Hoặc dùng thuật toán Kadane: cur = max(x, cur + x).","Cẩn thận khi tất cả số đều âm: KHÔNG được khởi tạo best = 0!"],editorial:"Duy trì tổng nhỏ nhất của các tiền tố trước đó `minPref` (khởi tạo 0), tại mỗi $r$ cập nhật `best = max(best, pref - minPref)` rồi `minPref = min(minPref, pref)`.",code:`#include <algorithm>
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
}`}),j({slug:"cses-subarray-sums-1",title:"Subarray Sums I (CSES 1660)",sourceName:"CSES",sourceUrl:"https://cses.fi/problemset/task/1660",level:2,rating:null,topicSlugs:["two-pointers-sliding-window"],algorithms:["Sliding Window","Two Pointers"],prereqs:["two-pointers-sliding-window"],skillGoal:"Dùng Sliding Window O(N) đếm số đoạn con có tổng đúng bằng X trên mảng số dương.",statement:"Cho mảng $n$ số nguyên DƯƠNG và mục tiêu $x$. Đếm số đoạn con liên tiếp có tổng đúng bằng $x$.",inputSpec:"Dòng 1: $n, x$. Dòng 2: $n$ số nguyên dương.",outputSpec:"Số đoạn con có tổng bằng $x$.",constraints:["1 <= n <= 2×10^5","1 <= x, a_i <= 10^9"],sampleIn:"5 7\n2 4 1 2 7\n",sampleOut:"3\n",hints:["Vì mọi phần tử đều > 0, tổng đoạn [l, r] tăng khi tăng r và giảm khi tăng l.","Dùng vòng for r = 0..n-1, co l chừng nào sum > x.","Nếu sum == x thì tăng biến đếm."],editorial:"Cửa sổ trượt thuần $O(N)$ thời gian, $O(1)$ bộ nhớ phụ ngoài mảng đầu vào.",code:`#include <iostream>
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
}`}),j({slug:"cses-subarray-sums-2",title:"Subarray Sums II (CSES 1661)",sourceName:"CSES",sourceUrl:"https://cses.fi/problemset/task/1661",level:3,rating:null,topicSlugs:["prefix-sum-diff","prefix-sum-hashmap"],algorithms:["Prefix Sum","Map / Hash Map"],prereqs:["prefix-sum-diff","stl-containers"],skillGoal:"Xử lý mảng có SỐ ÂM bằng Prefix Sum + Map khi Sliding Window thất bại.",statement:"Cho mảng $n$ số nguyên (CÓ THỂ ÂM hoặc bằng 0) và số nguyên $x$. Đếm số đoạn con liên tiếp có tổng đúng bằng $x$.",inputSpec:"Dòng 1: $n, x$. Dòng 2: $n$ số nguyên.",outputSpec:"Số đoạn con có tổng bằng $x$.",constraints:["1 <= n <= 2×10^5","-10^9 <= x, a_i <= 10^9"],sampleIn:"5 7\n2 -1 3 5 -2\n",sampleOut:"2\n",hints:["Mảng có số âm nên Sliding Window KHÔNG dùng được!","Tổng đoạn [l, r] bằng x ⇔ pref[r] - pref[l-1] = x ⇔ pref[l-1] = pref[r] - x.","Dùng map<long long, int> (khởi tạo cnt[0] = 1) đếm số lần xuất hiện của mỗi giá trị tiền tố."],editorial:"Dùng `map<long long, int> cnt` với `cnt[0] = 1`. Tại mỗi bước cộng `a[i]` vào `pref`, cộng `cnt[pref - x]` vào đáp án (dùng `find` để không chèn khóa rác), rồi `++cnt[pref]`. Thời gian $O(N \\log N)$ an toàn chống hack.",code:`#include <iostream>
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
}`}),j({slug:"cses-sum-of-two-values",title:"Sum of Two Values (CSES 1640)",sourceName:"CSES",sourceUrl:"https://cses.fi/problemset/task/1640",level:2,rating:null,topicSlugs:["two-pointers-sliding-window"],algorithms:["Two Pointers","Sorting"],prereqs:["sorting-compression"],skillGoal:"Dùng hai con trỏ ngược chiều tìm 2 vị trí phân biệt có tổng bằng X.",statement:"Cho mảng $n$ số nguyên và tổng mục tiêu $x$. Tìm hai chỉ số phân biệt (1-based) có tổng bằng $x$, hoặc in `IMPOSSIBLE`.",inputSpec:"Dòng 1: $n, x$. Dòng 2: $n$ số.",outputSpec:"Hai chỉ số 1-based hoặc `IMPOSSIBLE`.",constraints:["1 <= n <= 2×10^5","1 <= x, a_i <= 10^9"],sampleIn:"4 8\n2 7 5 1\n",sampleOut:"4 2\n",hints:["Lưu cặp {giá trị, chỉ số ban đầu} rồi sort theo giá trị.","Đặt l = 0, r = n - 1, dịch l hoặc r dựa trên so sánh tổng với x.","Nhớ điều kiện vòng lặp là l < r để không chọn trùng 1 phần tử 2 lần."],editorial:"Sắp xếp các cặp `(a[i], i + 1)` trong $O(N \\log N)$, rồi dùng Two Pointers $O(N)$.",code:`#include <algorithm>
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
}`}),j({slug:"cses-sum-of-three-values",title:"Sum of Three Values (CSES 1641)",sourceName:"CSES",sourceUrl:"https://cses.fi/problemset/task/1641",level:3,rating:null,topicSlugs:["two-pointers-sliding-window"],algorithms:["Two Pointers","Sorting"],prereqs:["two-pointers-sliding-window"],skillGoal:"Cố định 1 phần tử + Two Pointers giảm 3Sum từ O(N^3) xuống O(N^2).",statement:"Cho mảng $n$ số nguyên ($n \\le 5000$) và số $x$. Tìm 3 vị trí đôi một phân biệt có tổng đúng bằng $x$ hoặc in `IMPOSSIBLE`.",inputSpec:"Dòng 1: $n, x$. Dòng 2: $n$ số.",outputSpec:"Ba chỉ số 1-based hoặc `IMPOSSIBLE`.",constraints:["1 <= n <= 5000","1 <= x, a_i <= 10^9"],sampleIn:"4 8\n2 7 5 1\n",sampleOut:"1 3 4\n",hints:["Sắp xếp mảng kèm chỉ số gốc.","Duyệt chỉ số đầu tiên i = 0..n-3.","Chạy Two Pointers tìm cặp (l, r) trong đoạn [i+1..n-1] có tổng bằng x - a[i]."],editorial:"Cố định $i$ và chạy Two Pointers cho phần còn lại tốn $O(N^2)$ — chạy mượt trong ~0.05s với $N = 5000$.",code:`#include <algorithm>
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
}`}),j({slug:"cf-worms-binary-search",title:"Worms (Codeforces 474B)",sourceName:"Codeforces",sourceUrl:"https://codeforces.com/problemset/problem/474/B",level:1,rating:1200,topicSlugs:["binary-search","prefix-sum-diff"],algorithms:["Prefix Sum","Binary Search (lower_bound)"],prereqs:["prefix-sum-diff","binary-search"],skillGoal:"Kết hợp Prefix Sum và lower_bound tìm nhóm chứa phần tử thứ q.",statement:"Có $n$ đống giun, đống thứ $i$ có $a_i$ con được đánh số liên tiếp từ 1. Cho $m$ truy vấn hỏi con giun số hiệu $q$ nằm ở đống nào.",inputSpec:"Dòng 1: $n$. Dòng 2: $a_1..a_n$. Dòng 3: $m$. Dòng 4: $m$ số $q_j$.",outputSpec:"$m$ dòng, mỗi dòng là số hiệu đống (1-based).",constraints:["1 <= n, m <= 10^5","Σ a_i <= 10^6"],sampleIn:"5\n2 7 3 4 9\n3\n1 25 11\n",sampleOut:"1\n5\n3\n",hints:["Mỗi đống i kết thúc tại số hiệu pref[i] = a_1 + ... + a_i.","Mảng pref tăng nghiêm ngặt!","Đống chứa q chính là vị trí đầu tiên có pref[i] >= q (lower_bound)."],editorial:"Tính mảng cộng dồn `pref` rồi với mỗi truy vấn `q`, dùng `lower_bound(pref.begin(), pref.end(), q) - pref.begin() + 1` trong $O(\\log N)$.",code:`#include <algorithm>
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
}`}),j({slug:"cf-interesting-drink",title:"Interesting Drink (Codeforces 706B)",sourceName:"Codeforces",sourceUrl:"https://codeforces.com/problemset/problem/706/B",level:1,rating:1100,topicSlugs:["binary-search"],algorithms:["Sorting","upper_bound"],prereqs:["binary-search"],skillGoal:"Sử dụng upper_bound đếm số phần tử <= m trong O(log N).",statement:"Có $n$ cửa hàng bán nước với giá $x_i$. Trong $q$ ngày, ngày thứ $j$ Vasiliy có $m_j$ đồng. Hỏi mỗi ngày có bao nhiêu cửa hàng bán giá $\\le m_j$?",inputSpec:"Dòng 1: $n$. Dòng 2: $n$ giá $x_i$. Dòng 3: $q$. $q$ dòng sau: $m_j$.",outputSpec:"$q$ dòng kết quả.",constraints:["1 <= n, q <= 10^5","1 <= x_i <= 10^5","1 <= m_j <= 10^9"],sampleIn:"5\n3 10 8 6 11\n4\n1\n10\n3\n11\n",sampleOut:"0\n4\n1\n5\n",hints:["Sắp xếp mảng giá tăng dần.","Số phần tử <= m chính là chỉ số của phần tử đầu tiên > m.","Dùng upper_bound(x.begin(), x.end(), m) - x.begin()."],editorial:"Sắp xếp $O(N \\log N)$, mỗi truy vấn dùng `upper_bound` trong $O(\\log N)$.",code:`#include <algorithm>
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
}`}),j({slug:"cf-books-two-pointers",title:"Books (Codeforces 279B)",sourceName:"Codeforces",sourceUrl:"https://codeforces.com/problemset/problem/279/B",level:2,rating:1400,topicSlugs:["two-pointers-sliding-window"],algorithms:["Sliding Window","Two Pointers"],prereqs:["two-pointers-sliding-window"],skillGoal:"Làm chủ mô hình cửa sổ trượt tìm đoạn dài nhất có tổng <= T.",statement:"Valera có $t$ phút rảnh và một hàng $n$ cuốn sách, cuốn $i$ cần $a_i$ phút để đọc. Chọn một vị trí bắt đầu bất kỳ và đọc liên tiếp sang phải, hỏi đọc được tối đa bao nhiêu cuốn?",inputSpec:"Dòng 1: $n, t$. Dòng 2: $a_1..a_n$.",outputSpec:"Số cuốn sách tối đa.",constraints:["1 <= n <= 10^5","1 <= t <= 10^9","1 <= a_i <= 10^4"],sampleIn:"4 5\n3 1 2 1\n",sampleOut:"3\n",hints:["Bài toán tương đương: tìm đoạn con liên tiếp dài nhất có tổng <= t.","Vì a_i > 0, tổng đoạn đơn điệu -> dùng Sliding Window [l, r].","Tăng r từng bước; chừng nào sum > t thì trừ a[l] và tăng l."],editorial:"Cửa sổ trượt thuần $O(N)$ thời gian, $O(1)$ bộ nhớ phụ.",code:`#include <algorithm>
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
}`}),j({slug:"cses-exponentiation",title:"Exponentiation (CSES 1095)",sourceName:"CSES",sourceUrl:"https://cses.fi/problemset/task/1095",level:1,rating:null,topicSlugs:["number-theory-mod"],algorithms:["Binary Exponentiation","Modular Arithmetic"],prereqs:["number-theory-mod"],skillGoal:"Cài đặt thành thạo lũy thừa nhị phân O(log b) với quy ước 0^0 = 1.",statement:"Cho $n$ truy vấn gồm hai số nguyên không âm $a, b$. Tính $a^b \\bmod (10^9 + 7)$ (quy ước $0^0 = 1$).",inputSpec:"Dòng 1: $n$. $n$ dòng sau: $a, b$.",outputSpec:"$n$ dòng kết quả.",constraints:["1 <= n <= 2×10^5","0 <= a, b <= 10^9"],sampleIn:"3\n3 4\n2 8\n123 123\n",sampleOut:"81\n256\n921450052\n",hints:["Tách số mũ b theo hệ nhị phân.","Dùng vòng lặp while (b > 0) với res = 1 -> tự động đúng luôn trường hợp 0^0 = 1!","Dùng long long cho mọi phép nhân trước khi % MOD."],editorial:"Lũy thừa nhị phân lặp $O(n \\log b)$.",code:`#include <iostream>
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
}`}),j({slug:"cses-exponentiation-2",title:"Exponentiation II (CSES 1712)",sourceName:"CSES",sourceUrl:"https://cses.fi/problemset/task/1712",level:2,rating:null,topicSlugs:["number-theory-mod"],algorithms:["Fermat Little Theorem","Binary Exponentiation"],prereqs:["number-theory-mod"],skillGoal:"Áp dụng Định lý Fermat nhỏ rút gọn số mũ theo (p - 1).",statement:"Cho $n$ bộ ba $(a, b, c)$. Tính $a^{b^c} \\bmod (10^9 + 7)$.",inputSpec:"Dòng 1: $n$. $n$ dòng sau: $a, b, c$.",outputSpec:"$n$ dòng kết quả.",constraints:["1 <= n <= 10^5","0 <= a, b, c <= 10^9"],sampleIn:"3\n3 7 1\n15 2 2\n3 4 5\n",sampleOut:"2187\n50625\n763327764\n",hints:["p = 10^9 + 7 là số nguyên tố.","Theo Định lý Fermat nhỏ, a^(p-1) ≡ 1 (mod p).","Tính e = b^c mod (p - 1) trước, rồi tính a^e mod p."],editorial:"Nhớ chia số mũ theo `MOD - 1`, KHÔNG chia theo `MOD`!",code:`#include <iostream>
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
}`}),j({slug:"cses-factory-machines",title:"Factory Machines (CSES 1620)",sourceName:"CSES",sourceUrl:"https://cses.fi/problemset/task/1620",level:2,rating:null,topicSlugs:["binary-search-answer","binary-search"],algorithms:["Binary Search on Answer"],prereqs:["binary-search"],skillGoal:"Chặt nhị phân trên thời gian và xử lý thoát sớm chống tràn long long.",statement:"Một nhà máy có $n$ máy hoạt động song song; máy thứ $i$ cần $k_i$ giây để làm 1 sản phẩm. Tìm thời gian ngắn nhất để sản xuất ít nhất $t$ sản phẩm.",inputSpec:"Dòng 1: $n, t$. Dòng 2: $k_1..k_n$.",outputSpec:"Thời gian ngắn nhất.",constraints:["1 <= n <= 2×10^5","1 <= t, k_i <= 10^9"],sampleIn:"3 7\n3 2 5\n",sampleOut:"8\n",hints:["Trong X giây, máy i tạo được floor(X / k_i) sản phẩm.","Hàm check(X) = (Σ floor(X/k_i) >= t) là hàm đơn điệu.","Nhớ return true ngay khi tổng >= t để không tràn long long!"],editorial:"Chặt nhị phân trên `[1, min(k) * t]` với `check(mid)` chạy $O(N)$.",code:`#include <algorithm>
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
}`}),j({slug:"cses-array-division",title:"Array Division (CSES 1085)",sourceName:"CSES",sourceUrl:"https://cses.fi/problemset/task/1085",level:3,rating:null,topicSlugs:["binary-search-answer","binary-search","hsgqg-strategy-partial"],algorithms:["Binary Search on Answer","Greedy Check"],prereqs:["binary-search-answer"],skillGoal:"Giải bài toán kinh điển Min-of-Max bằng chặt nhị phân kết hợp kiểm tra tham lam O(N).",statement:"Chia mảng $n$ số nguyên dương thành $k$ đoạn con liên tiếp sao cho tổng lớn nhất trong $k$ đoạn là NHỎ NHẤT có thể.",inputSpec:"Dòng 1: $n, k$. Dòng 2: $n$ số nguyên dương.",outputSpec:"Tổng đoạn lớn nhất nhỏ nhất có thể.",constraints:["1 <= k <= n <= 2×10^5","1 <= x_i <= 10^9"],sampleIn:"5 3\n2 4 7 3 5\n",sampleOut:"8\n",hints:["Giả sử mọi đoạn đều có tổng <= M. Cần ít nhất bao nhiêu đoạn?","Tham lam gom tối đa phần tử liên tiếp vào đoạn hiện tại trước khi mở đoạn mới.","Đặt lo = max(a[i]), hi = sum(a[i]) và chặt nhị phân trên M."],editorial:"Chặt nhị phân $O(N \\log(\\sum a_i))$ với hàm `canSplit(M)` chứng minh chặt chẽ bằng quy nạp.",code:`#include <algorithm>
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
}`}),j({slug:"cf-maximum-median",title:"Maximum Median (Codeforces 1201C)",sourceName:"Codeforces",sourceUrl:"https://codeforces.com/problemset/problem/1201/C",level:2,rating:1400,topicSlugs:["binary-search-answer","binary-search"],algorithms:["Sorting","Binary Search on Answer"],prereqs:["binary-search"],skillGoal:"Nhận xét trên nửa phải mảng đã sắp xếp để chặt nhị phân tìm trung vị lớn nhất.",statement:"Cho mảng gồm $n$ ($n$ lẻ) số nguyên và tối đa $k$ thao tác tăng 1 phần tử thêm 1 đơn vị. Tìm giá trị trung vị lớn nhất có thể đạt được.",inputSpec:"Dòng 1: $n, k$. Dòng 2: $a_1..a_n$.",outputSpec:"Trung vị lớn nhất.",constraints:["1 <= n <= 2×10^5 (n lẻ)","1 <= k, a_i <= 10^9"],sampleIn:"3 2\n1 3 5\n",sampleOut:"5\n",hints:["Sắp xếp mảng tăng dần. Trung vị nằm ở vị trí midIdx = n / 2.","Để trung vị >= X, mọi phần tử từ chỉ số n/2 đến n-1 đều phải >= X.","Chặt nhị phân trên X (tới 2×10^9) và kiểm tra tổng max(0, X - a[i]) <= k."],editorial:"Sau khi sort, chi phí tối thiểu để trung vị $\\ge X$ là $\\sum_{i=n/2}^{n-1} \\max(0, X - a[i])$. Chặt nhị phân tìm $X$ lớn nhất (lưu ý làm tròn lên `mid = lo + (hi - lo + 1) / 2`).",code:`#include <algorithm>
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
}`}),j({slug:"cses-movie-festival",title:"Movie Festival (CSES 1629)",sourceName:"CSES",sourceUrl:"https://cses.fi/problemset/task/1629",level:2,rating:null,topicSlugs:["greedy-proofs"],algorithms:["Greedy","Interval Scheduling"],prereqs:["sorting-compression"],skillGoal:"Chứng minh và cài đặt Interval Scheduling theo điểm kết thúc tăng dần.",statement:"Có $n$ bộ phim chiếu trong khoảng $[a_i, b_i]$. Tìm số bộ phim tối đa bạn có thể xem trọn vẹn (có thể xem phim mới bắt đầu đúng lúc phim cũ kết thúc).",inputSpec:"Dòng 1: $n$. $n$ dòng sau: $a_i, b_i$.",outputSpec:"Số phim tối đa.",constraints:["1 <= n <= 2×10^5","1 <= a_i < b_i <= 10^9"],sampleIn:"3\n3 5\n4 9\n5 8\n",sampleOut:"2\n",hints:["Thử phản ví dụ cho việc sort theo start hoặc độ dài: cả hai đều sai!","Sắp xếp theo thời điểm kết thúc b_i tăng dần.","Chọn phim hợp lệ tiếp theo có a_i >= lastEnd."],editorial:"Sắp xếp theo $b_i$ tăng dần, chọn tham lam trong $O(N \\log N)$ (chứng minh Stay Ahead).",code:`#include <algorithm>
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
}`}),j({slug:"cses-tasks-and-deadlines",title:"Tasks and Deadlines (CSES 1630)",sourceName:"CSES",sourceUrl:"https://cses.fi/problemset/task/1630",level:2,rating:null,topicSlugs:["greedy-proofs"],algorithms:["Greedy","Exchange Argument"],prereqs:["greedy-proofs"],skillGoal:"Dùng biến đổi đại số nhận ra deadline là hằng số trong tổng thưởng.",statement:"Có $n$ nhiệm vụ gồm thời lượng $a_i$ và hạn chót $d_i$. Làm xong nhiệm vụ $i$ tại thời điểm $f_i$ nhận thưởng $d_i - f_i$. Tìm tổng thưởng lớn nhất.",inputSpec:"Dòng 1: $n$. $n$ dòng sau: $a_i, d_i$.",outputSpec:"Tổng thưởng lớn nhất (có thể âm).",constraints:["1 <= n <= 2×10^5","1 <= a_i, d_i <= 10^6"],sampleIn:"3\n6 10\n8 15\n5 12\n",sampleOut:"2\n",hints:["Viết tổng thưởng = Σ(d_i - f_i) = Σd_i - Σf_i.","Σd_i là hằng số! Ta chỉ cần tối thiểu hóa Σf_i.","Sắp xếp công việc theo thời lượng a_i tăng dần."],editorial:"Bằng Exchange Argument: việc ngắn hơn đứng trước luôn giảm tổng thời gian hoàn thành $\\sum f_i$.",code:`#include <algorithm>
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
}`}),j({slug:"cses-meet-in-the-middle",title:"Meet in the Middle (CSES 1628)",sourceName:"CSES",sourceUrl:"https://cses.fi/problemset/task/1628",level:3,rating:null,topicSlugs:["bitmask-mitm"],algorithms:["Meet in the Middle","Binary Search"],prereqs:["bitmask-mitm","binary-search"],skillGoal:"Chia đôi không gian mũ N <= 40 thành hai nửa N/2 <= 20.",statement:"Cho mảng $n$ ($n \\le 40$) số nguyên dương và mục tiêu $x$. Đếm số tập con có tổng đúng bằng $x$.",inputSpec:"Dòng 1: $n, x$. Dòng 2: $n$ số.",outputSpec:"Số tập con có tổng bằng $x$.",constraints:["1 <= n <= 40","1 <= x, t_i <= 10^9"],sampleIn:"4 5\n1 2 3 2\n",sampleOut:"3\n",hints:["N <= 40 -> 2^40 quá lớn, nhưng 2^20 ≈ 10^6 chạy rất nhanh.","Sinh tất cả tổng <= x của nửa trái và nửa phải.","Sort nửa phải và dùng equal_range đếm số cặp tổng bằng x."],editorial:"Chia mảng tại `mid = n / 2`, sinh hai mảng tổng, sắp xếp nửa phải và ghép trong $O(N \\cdot 2^{N/2})$.",code:`#include <algorithm>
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
}`}),j({slug:"cses-road-construction",title:"Road Construction (CSES 1676)",sourceName:"CSES",sourceUrl:"https://cses.fi/problemset/task/1676",level:2,rating:null,topicSlugs:["dsu"],algorithms:["DSU"],prereqs:["dsu"],skillGoal:"Theo dõi số thành phần liên thông và kích thước lớn nhất sau mỗi lần thêm cạnh bằng DSU.",statement:"Có $n$ thành phố ban đầu chưa nối đường. Lần lượt xây $m$ con đường hai chiều. Sau mỗi con đường, in số thành phần liên thông và kích thước thành phần lớn nhất.",inputSpec:"Dòng 1: $n, m$. $m$ dòng sau: $u, v$.",outputSpec:"$m$ dòng, mỗi dòng gồm 2 số.",constraints:["1 <= n <= 10^5","1 <= m <= 2×10^5"],sampleIn:"5 3\n1 2\n1 3\n4 5\n",sampleOut:"4 2\n3 3\n2 3\n",hints:["Dùng DSU duy trì parent[], sz[], biến components = n và maxSz = 1.","Khi unite(u, v) hợp nhất 2 thành phần khác nhau, giảm components và cập nhật maxSz.","Đừng quên thoát sớm khi find(u) == find(v)."],editorial:"DSU chuẩn với Path Compression + Union by Size chạy $O((N + M) \\alpha(N))$.",code:`#include <algorithm>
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
}`}),j({slug:"cses-road-reparation",title:"Road Reparation (CSES 1675)",sourceName:"CSES",sourceUrl:"https://cses.fi/problemset/task/1675",level:2,rating:null,topicSlugs:["dsu","mst-kruskal-prim"],algorithms:["Kruskal MST","DSU"],prereqs:["dsu"],skillGoal:"Ứng dụng DSU cài đặt thuật toán Kruskal tìm Cây khung nhỏ nhất (MST).",statement:"Cho $n$ thành phố và $m$ con đường hỏng có chi phí sửa $c_i$. Tìm tổng chi phí nhỏ nhất để sửa đường sao cho mọi thành phố liên thông nhau, hoặc in `IMPOSSIBLE`.",inputSpec:"Dòng 1: $n, m$. $m$ dòng sau: $a, b, c$.",outputSpec:"Tổng chi phí nhỏ nhất hoặc `IMPOSSIBLE`.",constraints:["1 <= n <= 10^5","1 <= m <= 2×10^5","1 <= c <= 10^9"],sampleIn:"5 6\n1 2 3\n2 3 5\n2 4 2\n3 4 8\n5 1 7\n5 4 4\n",sampleOut:"14\n",hints:["Sắp xếp tất cả cạnh theo chi phí c tăng dần.","Duyệt từng cạnh (u, v, c): nếu unite(u, v) thành công thì cộng c vào đáp án và tăng số cạnh chọn.","Cuối cùng kiểm tra số cạnh chọn có bằng n - 1 không!"],editorial:"Thuật toán Kruskal $O(M \\log M)$ với DSU; kiểm tra liên thông bằng `edgesUsed == n - 1`.",code:`#include <algorithm>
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
}`}),j({slug:"cf-roads-not-only-in-berland",title:"Roads not only in Berland (Codeforces 25D)",sourceName:"Codeforces",sourceUrl:"https://codeforces.com/problemset/problem/25/D",level:3,rating:1900,topicSlugs:["dsu"],algorithms:["DSU","Cycle Detection"],prereqs:["dsu"],skillGoal:"Dùng DSU tìm chính xác các cạnh dư thừa tạo chu trình để tái nối thành phần liên thông.",statement:"Cho $n$ thành phố và $n - 1$ con đường. Mỗi ngày được đóng 1 đường cũ và mở 1 đường mới. Tìm số ngày ít nhất và liệt kê thao tác để cả $n$ thành phố liên thông.",inputSpec:"Dòng 1: $n$. $n - 1$ dòng sau: $u, v$.",outputSpec:"Dòng 1: số ngày $t$. $t$ dòng sau: `u1 v1 u2 v2` (đóng `u1-v1`, mở `u2-v2`).",constraints:["2 <= n <= 1000"],sampleIn:"7\n1 2\n2 3\n3 1\n4 5\n5 6\n6 7\n",sampleOut:"1\n3 1 1 4\n",hints:["Nếu 1 cạnh (u, v) nối 2 đỉnh ĐÃ CÙNG thành phần liên thông trong DSU, nó là cạnh dư thừa có thể đóng mà không làm mất liên thông!","Số cạnh dư thừa luôn bằng đúng (số thành phần liên thông - 1) vì tổng số cạnh là n - 1.","Ghép từng cạnh dư thừa với 1 cặp đại diện (root[0], root[k]) của các thành phần rời nhau."],editorial:"Duyệt $n-1$ cạnh qua DSU, lưu các cạnh dư vào `extra`. Thu thập tất cả các gốc `roots`, rồi nối `roots[0]` với `roots[i]` bằng cạnh dư `extra[i-1]`.",code:`#include <iostream>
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
}`}),j({slug:"cses-dynamic-range-sum",title:"Dynamic Range Sum Queries (CSES 1648)",sourceName:"CSES",sourceUrl:"https://cses.fi/problemset/task/1648",level:2,rating:null,topicSlugs:["fenwick-tree","segment-tree-lazy"],algorithms:["Fenwick Tree (BIT)"],prereqs:["fenwick-tree"],skillGoal:"Cài đặt Fenwick Tree hỗ trợ cập nhật điểm và tổng đoạn xen kẽ O(log N).",statement:"Cho mảng $n$ số và $q$ truy vấn: loại 1 gán $a[k] = u$; loại 2 tính tổng đoạn $[a, b]$.",inputSpec:"Dòng 1: $n, q$. Dòng 2: $n$ số. $q$ dòng truy vấn.",outputSpec:"Kết quả các truy vấn loại 2.",constraints:["1 <= n, q <= 2×10^5","1 <= a_i, u <= 10^9"],sampleIn:"8 4\n3 2 4 5 1 1 5 3\n2 1 4\n2 5 6\n1 3 1\n2 1 4\n",sampleOut:"14\n2\n11\n",hints:["Dùng Fenwick Tree 1-based kích thước n + 1.","Khi gán a[k] = u, gọi bit.add(k, u - a[k]) rồi cập nhật a[k] = u.","Tổng đoạn [l, r] = bit.sum(r) - bit.sum(l - 1)."],editorial:"Cấu trúc BIT cơ bản $O((N + Q) \\log N)$.",code:`#include <iostream>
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
}`}),j({slug:"cses-range-update-queries",title:"Range Update Queries (CSES 1651)",sourceName:"CSES",sourceUrl:"https://cses.fi/problemset/task/1651",level:2,rating:null,topicSlugs:["fenwick-tree","segment-tree-lazy"],algorithms:["Difference Array + BIT"],prereqs:["prefix-sum-diff","fenwick-tree"],skillGoal:"Kết hợp Difference Array + Fenwick Tree xử lý Range Add + Point Query chỉ bằng 12 dòng code.",statement:"Cho mảng $n$ số và $q$ truy vấn: loại 1 cộng $+u$ vào mọi phần tử trên $[a, b]$; loại 2 hỏi giá trị hiện tại tại vị trí $k$.",inputSpec:"Dòng 1: $n, q$. Dòng 2: $n$ số. $q$ dòng truy vấn.",outputSpec:"Kết quả các truy vấn loại 2.",constraints:["1 <= n, q <= 2×10^5","1 <= x_i, u <= 10^9"],sampleIn:"8 3\n3 2 4 5 1 1 5 3\n2 4\n1 2 5 1\n2 4\n",sampleOut:"5\n6\n",hints:["Lưu mảng hiệu D trên Fenwick Tree!","Cộng u vào [a, b] ⇔ add(a, +u) và add(b + 1, -u).","Giá trị tại vị trí k = a_ban_dau[k] + prefixSum(k)."],editorial:"Difference Array + BIT giảm độ dài code gấp 5 lần so với Segment Tree Lazy cho bài Range Add / Point Query.",code:`#include <iostream>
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
}`}),j({slug:"cses-static-range-min",title:"Static Range Minimum Queries (CSES 1647)",sourceName:"CSES",sourceUrl:"https://cses.fi/problemset/task/1647",level:2,rating:null,topicSlugs:["segment-tree-lazy","sparse-table"],algorithms:["Sparse Table","Segment Tree"],prereqs:["segment-tree-lazy"],skillGoal:"Truy vấn RMQ O(1) bằng Sparse Table hoặc O(log N) bằng Segment Tree.",statement:"Cho mảng tĩnh $n$ số nguyên và $q$ truy vấn tìm giá trị nhỏ nhất trên đoạn $[a, b]$.",inputSpec:"Dòng 1: $n, q$. Dòng 2: $n$ số. $q$ dòng: $a, b$.",outputSpec:"Giá trị nhỏ nhất mỗi truy vấn.",constraints:["1 <= n, q <= 2×10^5","1 <= x_i <= 10^9"],sampleIn:"8 4\n3 2 4 5 1 1 5 3\n2 4\n5 6\n1 8\n3 3\n",sampleOut:"2\n1\n1\n4\n",hints:["Mảng tĩnh nên Sparse Table trả lời mỗi truy vấn trong O(1)!","st[k][i] = min trên đoạn độ dài 2^k bắt đầu tại i.","Với đoạn [l, r], chọn k = floor(log2(r - l + 1)) và lấy min(st[k][l], st[k][r - (1<<k) + 1])."],editorial:"Sparse Table $O(N \\log N)$ build, $O(1)$ query nhờ tính lũy đẳng của `min`.",code:`#include <algorithm>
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
}`}),j({slug:"cses-range-updates-sums",title:"Range Updates and Sums (CSES 1735)",sourceName:"CSES",sourceUrl:"https://cses.fi/problemset/task/1735",level:4,rating:null,topicSlugs:["segment-tree-lazy","hsgqg-strategy-partial"],algorithms:["Segment Tree","Lazy Propagation"],prereqs:["segment-tree-lazy"],skillGoal:"Kết hợp chính xác 2 nhãn Lazy (Range Set + Range Add) trên Segment Tree.",statement:"Cho mảng $n$ số và $q$ truy vấn: (1) cộng $+x$ lên $[a, b]$, (2) gán mọi phần tử trên $[a, b]$ bằng $x$, (3) tính tổng đoạn $[a, b]$.",inputSpec:"Dòng 1: $n, q$. Dòng 2: $n$ số. $q$ dòng truy vấn.",outputSpec:"Tổng của từng truy vấn loại 3.",constraints:["1 <= n, q <= 2×10^5","1 <= t_i, x <= 10^6"],sampleIn:"6 5\n2 3 1 1 5 3\n3 3 5\n1 2 4 2\n3 3 5\n2 2 4 5\n3 3 5\n",sampleOut:"7\n11\n15\n",hints:["Tách riêng hàm applySet (xóa lazyAdd về 0) và applyAdd.","Trong applyAdd: nếu nút đang có hasSet == true thì cộng trực tiếp vào lazySet.","Trong push(): đẩy SET trước rồi mới đẩy ADD."],editorial:"Xem cài đặt chuẩn đầy đủ ở Mục D bài học Segment Tree & Lazy Propagation ($O((N+Q)\\log N)$).",code:`#include <iostream>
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
}`}),j({slug:"cf-xenia-bit-operations",title:"Xenia and Bit Operations (Codeforces 339D)",sourceName:"Codeforces",sourceUrl:"https://codeforces.com/problemset/problem/339/D",level:3,rating:1700,topicSlugs:["segment-tree-lazy","segment-tree-basic"],algorithms:["Segment Tree","Bitwise OR/XOR"],prereqs:["segment-tree-basic"],skillGoal:"Tùy biến phép ghép nút (OR / XOR luân phiên theo độ cao tầng) trên Segment Tree.",statement:"Cho dãy $2^n$ số. Lặp lại thao tác gộp từng cặp kề nhau bằng phép OR, rồi tầng tiếp theo bằng XOR, rồi OR... cho tới khi còn 1 số duy nhất. Xử lý $m$ cập nhật điểm $a[p] = b$ và in giá trị gốc sau mỗi cập nhật.",inputSpec:"Dòng 1: $n, m$. Dòng 2: $2^n$ số. $m$ dòng: $p, b$.",outputSpec:"$m$ dòng giá trị gốc sau mỗi cập nhật.",constraints:["1 <= n <= 17","1 <= m <= 10^5"],sampleIn:"2 4\n1 6 3 5\n1 4\n3 4\n1 2\n1 2\n",sampleOut:"1\n3\n3\n3\n",hints:["Mảng có đúng 2^n phần tử -> khớp hoàn hảo với một cây nhị phân đầy đủ (Segment Tree)!","Tầng lá cách gốc n bậc: tầng ở độ cao lẻ (tính từ lá = 0) dùng OR, độ cao chẵn dùng XOR.","Cập nhật 1 lá chỉ cần kéo lên cha O(n) bước."],editorial:"Truyền thêm tham số `bool isOr` (hoặc độ cao từ lá) khi build/update trên Segment Tree. Thời gian $O(2^n + m \\cdot n)$.",code:`#include <iostream>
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
}`}),j({slug:"cses-counting-rooms",title:"Counting Rooms (CSES 1192)",sourceName:"CSES",sourceUrl:"https://cses.fi/problemset/task/1192",level:1,rating:null,topicSlugs:["dfs-bfs-components"],algorithms:["Grid BFS / DFS","Connected Components"],prereqs:["dfs-bfs-components"],skillGoal:"Đếm số thành phần liên thông trên lưới 2D kích thước 1000×1000 không bị tràn stack.",statement:"Cho bản đồ tòa nhà $n \\times m$ gồm tường `#` và sàn `.`. Hai ô sàn chung cạnh thuộc cùng 1 phòng. Đếm số phòng.",inputSpec:"Dòng 1: $n, m$. $n$ dòng sau: xâu độ dài $m$.",outputSpec:"Số phòng.",constraints:["1 <= n, m <= 1000"],sampleIn:"5 8\n########\n#..#...#\n####.#.#\n#..#...#\n########\n",sampleOut:"3\n",hints:["Mỗi ô '.' là 1 đỉnh nối 4 hướng (trên, dưới, trái, phải).","Dùng BFS lặp với queue thay vì DFS đệ quy sâu 10^6 để an toàn Stack.","Đổi ô '.' thành '#' ngay khi đẩy vào queue để đánh dấu đã thăm."],editorial:"BFS 4 hướng trên lưới $O(N \\cdot M)$.",code:`#include <iostream>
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
}`}),j({slug:"cses-labyrinth",title:"Labyrinth (CSES 1193)",sourceName:"CSES",sourceUrl:"https://cses.fi/problemset/task/1193",level:2,rating:null,topicSlugs:["dfs-bfs-components"],algorithms:["Grid BFS","Path Reconstruction"],prereqs:["dfs-bfs-components"],skillGoal:"BFS trên lưới 2D kèm lưu hướng đi để truy vết chuỗi ký tự U/D/L/R.",statement:"Cho mê cung $n \\times m$ có điểm xuất phát `A`, đích `B`, sàn `.` và tường `#`. Tìm đường đi ngắn nhất từ `A` đến `B` và in chuỗi bước đi (`U, D, L, R`).",inputSpec:"Dòng 1: $n, m$. $n$ dòng sau: lưới mê cung.",outputSpec:"`YES`, độ dài, chuỗi bước đi; hoặc `NO`.",constraints:["1 <= n, m <= 1000"],sampleIn:"5 8\n########\n#.A#...#\n#.##.#B#\n#......#\n########\n",sampleOut:"YES\n9\nLDDRRRRRU\n",hints:["Chạy BFS từ A với mảng dirUsed[r][c] lưu ký tự hướng đi tới ô (r, c).","Khi chạm B, đi ngược theo hướng đối diện về A rồi reverse chuỗi kết quả.","Đánh dấu thăm ngay lúc push vào queue."],editorial:"BFS $O(N \\cdot M)$ lưu mảng hướng cha để truy vết nhanh không tốn bộ nhớ lưu toàn bộ chuỗi tại mỗi ô.",code:`#include <algorithm>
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
}`}),j({slug:"cses-building-roads",title:"Building Roads (CSES 1666)",sourceName:"CSES",sourceUrl:"https://cses.fi/problemset/task/1666",level:1,rating:null,topicSlugs:["dfs-bfs-components"],algorithms:["DFS / BFS","Connected Components"],prereqs:["dfs-bfs-components"],skillGoal:"Tìm đại diện của từng thành phần liên thông để nối ít cạnh nhất làm đồ thị liên thông.",statement:"Cho $n$ thành phố và $m$ con đường. Tìm số đường mới ít nhất cần xây để mọi thành phố liên thông nhau và liệt kê các đường đó.",inputSpec:"Dòng 1: $n, m$. $m$ dòng sau: $a, b$.",outputSpec:"Dòng 1: $k$. $k$ dòng sau: hai thành phố nối với nhau.",constraints:["1 <= n <= 10^5","1 <= m <= 2×10^5"],sampleIn:"4 2\n1 2\n3 4\n",sampleOut:"1\n1 3\n",hints:["Nếu đồ thị có C thành phần liên thông, cần tối thiểu C - 1 cạnh mới.","Tìm 1 đỉnh đại diện cho mỗi thành phần bằng BFS/DFS hoặc DSU.","Nối reps[0] với reps[1], reps[2], ..., reps[C-1]."],editorial:"Tìm tất cả các thành phần liên thông trong $O(N + M)$, nối liên tiếp các đại diện.",code:`#include <iostream>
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
}`}),j({slug:"cses-message-route",title:"Message Route (CSES 1667)",sourceName:"CSES",sourceUrl:"https://cses.fi/problemset/task/1667",level:2,rating:null,topicSlugs:["dfs-bfs-components"],algorithms:["BFS","Shortest Path Unweighted"],prereqs:["dfs-bfs-components"],skillGoal:"BFS tìm đường đi ngắn nhất từ 1 đến N và truy vết danh sách đỉnh.",statement:"Cho mạng gồm $n$ máy tính và $m$ kết nối hai chiều. Tìm số máy tính ít nhất trên đường truyền từ máy 1 tới máy $n$ và in ra đường đi đó (hoặc `IMPOSSIBLE`).",inputSpec:"Dòng 1: $n, m$. $m$ dòng sau: $a, b$.",outputSpec:"Số đỉnh và đường đi, hoặc `IMPOSSIBLE`.",constraints:["2 <= n <= 10^5","1 <= m <= 2×10^5"],sampleIn:"5 5\n1 2\n1 3\n1 4\n2 3\n5 4\n",sampleOut:"3\n1 4 5\n",hints:["BFS từ 1 với mảng parent[].","Đánh dấu thăm ngay khi đẩy vào queue.","Truy vết ngược từ n về 1 rồi reverse."],editorial:"Xem code chuẩn hoàn chỉnh tại Mục D bài học DFS, BFS & Thành phần liên thông.",code:`#include <algorithm>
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
}`}),j({slug:"cses-building-teams",title:"Building Teams (CSES 1668)",sourceName:"CSES",sourceUrl:"https://cses.fi/problemset/task/1668",level:2,rating:null,topicSlugs:["dfs-bfs-components"],algorithms:["BFS 2-Coloring","Bipartite Graph"],prereqs:["dfs-bfs-components"],skillGoal:"Kiểm tra đồ thị hai phía trên đồ thị có thể không liên thông.",statement:"Chia $n$ học sinh thành 2 đội (1 và 2) sao cho không có cặp bạn thân nào cùng một đội, hoặc in `IMPOSSIBLE`.",inputSpec:"Dòng 1: $n, m$. $m$ dòng sau: cặp bạn $a, b$.",outputSpec:"Đội của từng học sinh (1 hoặc 2) hoặc `IMPOSSIBLE`.",constraints:["1 <= n <= 10^5","1 <= m <= 2×10^5"],sampleIn:"5 3\n1 2\n1 3\n4 5\n",sampleOut:"1 2 2 1 2\n",hints:["Đây là bài tô 2 màu đồ thị hai phía.","Nếu 2 đỉnh kề nhau cùng màu -> IMPOSSIBLE.","Nhớ duyệt hết mọi thành phần liên thông!"],editorial:"BFS tô 2 màu toàn bộ các thành phần liên thông trong $O(N + M)$.",code:`#include <iostream>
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
}`}),j({slug:"cses-course-schedule",title:"Course Schedule (CSES 1679)",sourceName:"CSES",sourceUrl:"https://cses.fi/problemset/task/1679",level:2,rating:null,topicSlugs:["dfs-bfs-components","dag-topological-sort"],algorithms:["Topological Sort (Kahn)"],prereqs:["dfs-bfs-components"],skillGoal:"Sắp xếp Tô-pô bằng thuật toán Kahn và phát hiện chu trình trên đồ thị có hướng.",statement:"Có $n$ môn học và $m$ ràng buộc môn $a$ phải học trước môn $b$. Tìm một thứ tự học hợp lệ hoặc in `IMPOSSIBLE`.",inputSpec:"Dòng 1: $n, m$. $m$ dòng sau: $a, b$.",outputSpec:"Thứ tự học $n$ môn hoặc `IMPOSSIBLE`.",constraints:["1 <= n <= 10^5","1 <= m <= 2×10^5"],sampleIn:"5 3\n1 2\n3 1\n4 5\n",sampleOut:"3 4 1 5 2\n",hints:["Tính bậc vào indeg[v] cho mỗi môn học.","Đẩy tất cả môn có indeg == 0 vào queue.","Nếu cuối cùng kết quả < n phần tử nghĩa là có chu trình -> IMPOSSIBLE."],editorial:"Thuật toán Kahn chạy $O(N + M)$.",code:`#include <iostream>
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
}`}),j({slug:"cses-tree-diameter",title:"Tree Diameter (CSES 1131)",sourceName:"CSES",sourceUrl:"https://cses.fi/problemset/task/1131",level:2,rating:null,topicSlugs:["lca-binary-lifting","tree-traversal-diameter"],algorithms:["2-Pass BFS Tree Diameter"],prereqs:["dfs-bfs-components"],skillGoal:"Áp dụng thuật toán 2 lần BFS tìm đường kính cây trong O(N).",statement:"Cho cây $n$ đỉnh. Tìm khoảng cách lớn nhất giữa hai đỉnh bất kỳ trên cây (đường kính cây).",inputSpec:"Dòng 1: $n$. $n - 1$ dòng sau: cạnh $a, b$.",outputSpec:"Đường kính cây.",constraints:["1 <= n <= 2×10^5"],sampleIn:"5\n1 2\n1 3\n3 4\n3 5\n",sampleOut:"3\n",hints:["BFS từ đỉnh 1 tìm đỉnh xa nhất A.","BFS từ đỉnh A tìm khoảng cách tới đỉnh xa nhất B.","Khoảng cách A -> B chính là đường kính cây!"],editorial:"2 lần BFS lặp $O(N)$ không bao giờ tràn stack.",code:`#include <iostream>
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
}`}),j({slug:"cses-tree-distances-1",title:"Tree Distances I (CSES 1132)",sourceName:"CSES",sourceUrl:"https://cses.fi/problemset/task/1132",level:3,rating:null,topicSlugs:["lca-binary-lifting","tree-traversal-diameter"],algorithms:["Tree Diameter Endpoints","BFS"],prereqs:["tree-traversal-diameter"],skillGoal:"Dùng tính chất đỉnh xa nhất từ mọi đỉnh u luôn là 1 trong 2 đầu mút đường kính (A hoặc B).",statement:"Cho cây $n$ đỉnh. Với mỗi đỉnh $u = 1..n$, tìm khoảng cách lớn nhất từ $u$ đến một đỉnh khác trên cây.",inputSpec:"Dòng 1: $n$. $n - 1$ dòng sau: cạnh $a, b$.",outputSpec:"$n$ số nguyên là khoảng cách xa nhất ứng với từng đỉnh.",constraints:["1 <= n <= 2×10^5"],sampleIn:"5\n1 2\n1 3\n3 4\n3 5\n",sampleOut:"2 3 2 3 3\n",hints:["Tìm 2 đầu mút đường kính A và B.","Tính distA[u] và distB[u] bằng 2 lượt BFS.","Đáp án cho đỉnh u chính là max(distA[u], distB[u])!"],editorial:"3 lần BFS tổng cộng $O(N)$.",code:`#include <algorithm>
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
}`}),j({slug:"cses-company-queries-1",title:"Company Queries I (CSES 1687)",sourceName:"CSES",sourceUrl:"https://cses.fi/problemset/task/1687",level:2,rating:null,topicSlugs:["lca-binary-lifting"],algorithms:["Binary Lifting"],prereqs:["lca-binary-lifting"],skillGoal:"Cài đặt bảng nhảy nhị phân up[j][u] tìm tổ tiên thứ K trong O(log K).",statement:"Công ty có $n$ nhân viên (sếp tổng là 1). Với mỗi nhân viên $2..n$ biết sếp trực tiếp. Trả lời $q$ truy vấn: ai là cấp trên bậc $k$ của nhân viên $x$ (hoặc `-1`)?",inputSpec:"Dòng 1: $n, q$. Dòng 2: $n-1$ sếp trực tiếp. $q$ dòng: $x, k$.",outputSpec:"$q$ dòng đáp án.",constraints:["1 <= n, q <= 2×10^5","1 <= k <= n"],sampleIn:"5 3\n1 1 3 3\n4 1\n4 2\n4 3\n",sampleOut:"3\n1\n-1\n",hints:["Dựng up[j][u] = up[j-1][up[j-1][u]] với j ở vòng ngoài.","Nhảy u theo các bit 1 của k.","Nếu u == 0 thì in -1."],editorial:"Binary Lifting $O((N+Q)\\log N)$.",code:`#include <iostream>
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
}`}),j({slug:"cses-company-queries-2",title:"Company Queries II (CSES 1688)",sourceName:"CSES",sourceUrl:"https://cses.fi/problemset/task/1688",level:3,rating:null,topicSlugs:["lca-binary-lifting"],algorithms:["Binary Lifting","LCA"],prereqs:["lca-binary-lifting"],skillGoal:"Tìm Tổ tiên chung gần nhất LCA(a, b) trong O(log N).",statement:"Cho cây tổ chức $n$ nhân viên (gốc 1) và $q$ truy vấn tìm sếp chung gần nhất (LCA) của nhân viên $a$ và $b$.",inputSpec:"Dòng 1: $n, q$. Dòng 2: $n-1$ sếp trực tiếp. $q$ dòng: $a, b$.",outputSpec:"$q$ dòng là LCA(a, b).",constraints:["1 <= n, q <= 2×10^5"],sampleIn:"5 3\n1 1 3 3\n4 5\n2 5\n1 4\n",sampleOut:"3\n1\n1\n",hints:["Tính depth[] bằng BFS từ gốc 1.","Đưa đỉnh sâu hơn lên ngang độ sâu đỉnh kia; nếu trùng nhau trả về ngay!","Cho cả hai cùng nhảy từ LOG-1 về 0 chừng nào up[j][u] != up[j][v], rồi trả về up[0][u]."],editorial:"Binary Lifting LCA $O((N+Q)\\log N)$.",code:`#include <algorithm>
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
}`}),j({slug:"cses-subtree-queries",title:"Subtree Queries (CSES 1137)",sourceName:"CSES",sourceUrl:"https://cses.fi/problemset/task/1137",level:3,rating:null,topicSlugs:["fenwick-tree","lca-binary-lifting","euler-tour"],algorithms:["Euler Tour","Fenwick Tree (BIT)"],prereqs:["fenwick-tree","dfs-bfs-components"],skillGoal:"Trải phẳng cây bằng Euler Tour (tin/tout) để dùng Fenwick Tree tính tổng cây con O(log N).",statement:"Cho cây $n$ đỉnh (gốc 1), mỗi đỉnh có giá trị $v_i$. Xử lý $q$ truy vấn: (1) đổi giá trị đỉnh $s$ thành $x$; (2) tính tổng giá trị mọi đỉnh trong cây con gốc $s$.",inputSpec:"Dòng 1: $n, q$. Dòng 2: $n$ giá trị. $n-1$ cạnh. $q$ truy vấn.",outputSpec:"Tổng cây con của từng truy vấn loại 2.",constraints:["1 <= n, q <= 2×10^5","1 <= v_i, x <= 10^9"],sampleIn:"5 3\n4 2 5 2 1\n1 2\n1 3\n3 4\n3 5\n2 3\n1 5 3\n2 3\n",sampleOut:"8\n10\n",hints:["Gán chỉ số thời gian vào tin[u] và thời gian ra tout[u] khi duyệt DFS.","Mọi đỉnh trong cây con gốc s nằm đúng trên đoạn liên tiếp [tin[s], tout[s]]!","Dùng Fenwick Tree quản lý mảng theo chỉ số tin[u]."],editorial:"Euler Tour + Fenwick Tree $O((N+Q)\\log N)$.",code:`#include <iostream>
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
}`}),j({slug:"cses-shortest-routes-1",title:"Shortest Routes I (CSES 1671)",sourceName:"CSES",sourceUrl:"https://cses.fi/problemset/task/1671",level:2,rating:null,topicSlugs:["dijkstra-shortest-path","hsgqg-strategy-partial"],algorithms:["Dijkstra (Min-Heap)"],prereqs:["dijkstra-shortest-path"],skillGoal:"Cài đặt Dijkstra chuẩn O((V+E) log V) với Lazy Deletion và INF 64-bit.",statement:"Cho đồ thị có hướng $n$ đỉnh, $m$ cạnh trọng số không âm. Tìm khoảng cách ngắn nhất từ đỉnh 1 tới tất cả $n$ đỉnh.",inputSpec:"Dòng 1: $n, m$. $m$ dòng sau: $a, b, c$.",outputSpec:"$n$ số là khoảng cách ngắn nhất từ 1.",constraints:["1 <= n <= 10^5","1 <= m <= 2×10^5","1 <= c <= 10^9"],sampleIn:"3 4\n1 2 6\n1 3 2\n3 2 3\n1 3 4\n",sampleOut:"0 5 2\n",hints:["Dùng Min-Heap priority_queue<pair<long long, int>, ..., greater<>>.","Bắt buộc kiểm tra if (d > dist[u]) continue;.","Dùng long long và INF = 4e18."],editorial:"Dijkstra chuẩn $O((N+M)\\log N)$.",code:`#include <functional>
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
}`}),j({slug:"cses-shortest-routes-2",title:"Shortest Routes II (CSES 1672)",sourceName:"CSES",sourceUrl:"https://cses.fi/problemset/task/1672",level:2,rating:null,topicSlugs:["dijkstra-shortest-path"],algorithms:["Floyd-Warshall"],prereqs:["dijkstra-shortest-path"],skillGoal:"Cài đặt Floyd-Warshall O(V^3) xử lý đa cạnh và truy vấn mọi cặp đỉnh.",statement:"Cho đồ thị vô hướng $n \\le 500$ đỉnh, $m$ cạnh có trọng số và $q$ truy vấn hỏi khoảng cách ngắn nhất giữa $a$ và $b$ (hoặc `-1`).",inputSpec:"Dòng 1: $n, m, q$. $m$ cạnh $a, b, c$. $q$ truy vấn $a, b$.",outputSpec:"$q$ dòng đáp án.",constraints:["1 <= n <= 500","1 <= q <= 10^5","1 <= c <= 10^9"],sampleIn:"4 3 5\n1 2 5\n1 3 9\n2 3 3\n1 2\n2 1\n1 3\n1 4\n3 2\n",sampleOut:"5\n5\n8\n-1\n3\n",hints:["Lưu ý có thể có nhiều cạnh nối cùng (a, b) -> lấy min!","Vòng lặp đỉnh trung gian k PHẢI nằm ngoài cùng.","Trả lời mỗi truy vấn trong O(1)."],editorial:"Floyd-Warshall $O(N^3 + Q)$.",code:`#include <algorithm>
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
}`}),j({slug:"cses-high-score",title:"High Score (CSES 1673)",sourceName:"CSES",sourceUrl:"https://cses.fi/problemset/task/1673",level:3,rating:null,topicSlugs:["dijkstra-shortest-path"],algorithms:["Bellman-Ford","Positive Cycle Detection"],prereqs:["dijkstra-shortest-path"],skillGoal:"Dùng Bellman-Ford tìm đường đi điểm lớn nhất có trọng số âm và phát hiện chu trình dương nằm trên đường 1 -> N.",statement:"Cho đồ thị có hướng $n \\le 2500$ đỉnh, $m \\le 5000$ cạnh có điểm (dương hoặc âm). Tìm tổng điểm lớn nhất từ 1 tới $n$, hoặc in `-1` nếu có thể đạt điểm lớn vô hạn.",inputSpec:"Dòng 1: $n, m$. $m$ dòng: $a, b, x$.",outputSpec:"Tổng điểm lớn nhất hoặc `-1`.",constraints:["1 <= n <= 2500","1 <= m <= 5000","-10^9 <= x <= 10^9"],sampleIn:"4 5\n1 2 3\n2 4 -1\n1 3 -2\n3 4 7\n1 4 4\n",sampleOut:"5\n",hints:["Bellman-Ford nới lỏng cực đại trong n - 1 lượt.","Cẩn thận: một chu trình dương chỉ cho phép đạt +∞ nếu nó ĐẾN ĐƯỢC TỪ 1 VÀ ĐI TỚI ĐƯỢC N!","Chạy thêm 1 lượt thứ n để tìm các đỉnh vẫn tăng điểm, rồi kiểm tra có đi tới N được không."],editorial:"Bellman-Ford $O(N \\cdot M)$ kèm kiểm tra khả năng đi tới $N$ từ các đỉnh thuộc chu trình dương.",code:`#include <iostream>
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
}`}),j({slug:"cf-dijkstra-path",title:"Dijkstra? (Codeforces 20C)",sourceName:"Codeforces",sourceUrl:"https://codeforces.com/problemset/problem/20/C",level:2,rating:1900,topicSlugs:["dijkstra-shortest-path"],algorithms:["Dijkstra","Path Reconstruction"],prereqs:["dijkstra-shortest-path"],skillGoal:"Dijkstra trên đồ thị vô hướng có trọng số kèm truy vết đường đi từ 1 tới N.",statement:"Cho đồ thị vô hướng trọng số dương $n$ đỉnh, $m$ cạnh. In ra đường đi ngắn nhất từ 1 tới $n$ (hoặc `-1`).",inputSpec:"Dòng 1: $n, m$. $m$ dòng: $u, v, w$.",outputSpec:"Danh sách đỉnh trên đường ngắn nhất hoặc `-1`.",constraints:["2 <= n <= 10^5","0 <= m <= 10^5","1 <= w <= 10^6"],sampleIn:"5 6\n1 2 2\n2 5 5\n2 3 4\n1 4 1\n4 3 3\n3 5 1\n",sampleOut:"1 4 3 5\n",hints:["Lưu mảng par[v] = u mỗi khi nới lỏng thành công.","Kiểm tra dist[n] == INF để in -1.","Dùng long long cho dist vì tổng trọng số có thể vượt 10^11."],editorial:"Dijkstra Min-Heap + truy vết `parent[]` trong $O((N+M)\\log N)$.",code:`#include <algorithm>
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
}`}),j({slug:"atcoder-dp-frog-1",title:"Frog 1 (AtCoder DP A)",sourceName:"AtCoder",sourceUrl:"https://atcoder.jp/contests/dp/tasks/dp_a",level:1,rating:null,topicSlugs:["dp-foundation-lis"],algorithms:["1D Dynamic Programming"],prereqs:["dp-foundation-lis"],skillGoal:"Xây dựng công thức chuyển trạng thái 1D DP cơ bản đầu tiên.",statement:"Có $N$ hòn đá độ cao $h_i$. Con ếch ở đá 1 muốn nhảy sang đá $N$; từ đá $i$ chỉ được nhảy sang $i+1$ hoặc $i+2$ với chi phí $|h_i - h_j|$. Tìm tổng chi phí nhỏ nhất.",inputSpec:"Dòng 1: $N$. Dòng 2: $h_1..h_N$.",outputSpec:"Tổng chi phí nhỏ nhất.",constraints:["2 <= N <= 10^5","1 <= h_i <= 10^4"],sampleIn:"4\n10 30 40 20\n",sampleOut:"30\n",hints:["dp[i] = chi phí nhỏ nhất để đến đá i.","dp[1] = 0, dp[2] = |h[2] - h[1]|.","dp[i] = min(dp[i-1] + |h[i]-h[i-1]|, dp[i-2] + |h[i]-h[i-2]|)."],editorial:"1D DP tuyến tính $O(N)$ thời gian, có thể nén bộ nhớ xuống $O(1)$.",code:`#include <algorithm>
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
}`}),j({slug:"atcoder-dp-frog-2",title:"Frog 2 (AtCoder DP B)",sourceName:"AtCoder",sourceUrl:"https://atcoder.jp/contests/dp/tasks/dp_b",level:1,rating:null,topicSlugs:["dp-foundation-lis"],algorithms:["1D Dynamic Programming"],prereqs:["dp-foundation-lis"],skillGoal:"Mở rộng chuyển trạng thái từ K trạng thái trước đó trong O(N · K).",statement:"Tương tự Frog 1 nhưng từ đá $i$ có thể nhảy sang $i+1, i+2, \\dots, i+K$. Tìm tổng chi phí nhỏ nhất.",inputSpec:"Dòng 1: $N, K$. Dòng 2: $h_1..h_N$.",outputSpec:"Tổng chi phí nhỏ nhất.",constraints:["2 <= N <= 10^5","1 <= K <= 100"],sampleIn:"5 3\n10 30 40 50 20\n",sampleOut:"30\n",hints:["dp[i] = min_{1 <= step <= K} (dp[i - step] + |h[i] - h[i - step]|).","Kiểm tra i - step >= 0.","Thời gian O(N · K) <= 10^7."],editorial:"1D DP $O(N \\cdot K)$.",code:`#include <algorithm>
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
}`}),j({slug:"atcoder-dp-vacation",title:"Vacation (AtCoder DP C)",sourceName:"AtCoder",sourceUrl:"https://atcoder.jp/contests/dp/tasks/dp_c",level:2,rating:null,topicSlugs:["dp-foundation-lis"],algorithms:["State-Machine DP"],prereqs:["dp-foundation-lis"],skillGoal:"Thêm chiều trạng thái phụ (lựa chọn cuối cùng) để thỏa mãn ràng buộc không lặp 2 ngày liên tiếp.",statement:"Kỳ nghỉ kéo dài $N$ ngày; mỗi ngày chọn 1 trong 3 hoạt động A, B, C mang lại điểm $a_i, b_i, c_i$ sao cho không chọn cùng một hoạt động 2 ngày liên tiếp. Tìm tổng điểm lớn nhất.",inputSpec:"Dòng 1: $N$. $N$ dòng sau: $a_i, b_i, c_i$.",outputSpec:"Tổng điểm lớn nhất.",constraints:["1 <= N <= 10^5","1 <= a_i, b_i, c_i <= 10^4"],sampleIn:"3\n10 40 70\n20 50 80\n30 60 90\n",sampleOut:"210\n",hints:["dp[i][c] = điểm lớn nhất sau ngày i nếu ngày i làm hoạt động c ∈ {0, 1, 2}.","dp[i][0] = a[i] + max(dp[i-1][1], dp[i-1][2]).","Chỉ cần giữ 3 biến cho ngày trước -> bộ nhớ O(1)!"],editorial:"DP máy trạng thái $O(N)$ thời gian, $O(1)$ bộ nhớ.",code:`#include <algorithm>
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
}`}),j({slug:"cses-dice-combinations",title:"Dice Combinations (CSES 1633)",sourceName:"CSES",sourceUrl:"https://cses.fi/problemset/task/1633",level:1,rating:null,topicSlugs:["dp-foundation-lis"],algorithms:["Counting DP","Modular Arithmetic"],prereqs:["dp-foundation-lis","number-theory-mod"],skillGoal:"Đếm số cách tạo tổng N bằng xúc xắc theo modulo 10^9 + 7.",statement:"Đếm số cách gieo xúc xắc (mặt 1..6) sao cho tổng các mặt đúng bằng $n$ (có xét thứ tự), in theo modulo $10^9 + 7$.",inputSpec:"Một số nguyên $n$.",outputSpec:"Số cách modulo $10^9 + 7$.",constraints:["1 <= n <= 10^6"],sampleIn:"3\n",sampleOut:"4\n",hints:["dp[0] = 1.","dp[s] = Σ_{d=1..6} dp[s - d].","Lấy modulo 10^9 + 7 sau mỗi phép cộng."],editorial:"1D Counting DP trong $O(N)$.",code:`#include <iostream>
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
}`}),j({slug:"cses-minimizing-coins",title:"Minimizing Coins (CSES 1634)",sourceName:"CSES",sourceUrl:"https://cses.fi/problemset/task/1634",level:2,rating:null,topicSlugs:["dp-foundation-lis"],algorithms:["Unbounded Coin Change DP"],prereqs:["dp-foundation-lis"],skillGoal:"Giải bài toán đổi tiền tổng quát nơi Tham lam thất bại.",statement:"Cho $n$ mệnh giá tiền $c_i$ (mỗi loại dùng vô hạn lần). Tìm số đồng xu ít nhất để tạo đúng tổng $x$ (hoặc `-1`).",inputSpec:"Dòng 1: $n, x$. Dòng 2: $c_1..c_n$.",outputSpec:"Số đồng xu ít nhất hoặc `-1`.",constraints:["1 <= n <= 100","1 <= x <= 10^6"],sampleIn:"3 11\n1 5 7\n",sampleOut:"3\n",hints:["dp[0] = 0, các tổng khác = INF (1e9).","Với mỗi tổng s = 1..x, thử trừ đi từng đồng xu c.","In -1 nếu dp[x] >= INF."],editorial:"DP Unbounded $O(N \\cdot X)$.",code:`#include <algorithm>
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
}`}),j({slug:"cses-coin-combinations-1",title:"Coin Combinations I (CSES 1635)",sourceName:"CSES",sourceUrl:"https://cses.fi/problemset/task/1635",level:2,rating:null,topicSlugs:["dp-foundation-lis"],algorithms:["Ordered Counting DP"],prereqs:["dp-foundation-lis"],skillGoal:"Phân biệt vòng lặp tổng ngoài (có thứ tự) vs vòng lặp xu ngoài (không thứ tự).",statement:"Đếm số cách CÓ XÉT THỨ TỰ tạo tổng $x$ từ $n$ loại đồng xu (modulo $10^9 + 7$). Ví dụ `2+2+5` và `2+5+2` tính là 2 cách khác nhau.",inputSpec:"Dòng 1: $n, x$. Dòng 2: $c_1..c_n$.",outputSpec:"Số cách modulo $10^9 + 7$.",constraints:["1 <= n <= 100","1 <= x <= 10^6"],sampleIn:"3 9\n2 3 5\n",sampleOut:"8\n",hints:["Có xét thứ tự -> đặt vòng lặp tổng s = 1..x ở NGOÀI.","Bên trong duyệt qua từng đồng xu c.","dp[s] += dp[s - c] (mod 10^9+7)."],editorial:"Đặt vòng `s` ở ngoài giúp mọi hoán vị thứ tự chọn xu đều được đếm riêng biệt.",code:`#include <iostream>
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
}`}),j({slug:"cses-coin-combinations-2",title:"Coin Combinations II (CSES 1636)",sourceName:"CSES",sourceUrl:"https://cses.fi/problemset/task/1636",level:2,rating:null,topicSlugs:["dp-foundation-lis","dp-knapsack-2d"],algorithms:["Unordered Counting DP"],prereqs:["dp-foundation-lis"],skillGoal:"Đảo thứ tự vòng lặp (xu ngoài, tổng trong) để đếm tổ hợp KHÔNG xét thứ tự.",statement:"Đếm số cách KHÔNG XÉT THỨ TỰ tạo tổng $x$ từ $n$ loại đồng xu (modulo $10^9 + 7$). Ví dụ `2+2+5` và `2+5+2` chỉ tính là 1 cách.",inputSpec:"Dòng 1: $n, x$. Dòng 2: $c_1..c_n$.",outputSpec:"Số cách modulo $10^9 + 7$.",constraints:["1 <= n <= 100","1 <= x <= 10^6"],sampleIn:"3 9\n2 3 5\n",sampleOut:"3\n",hints:["Không xét thứ tự -> ép các đồng xu chỉ được chọn theo thứ tự chỉ số tăng dần!","Đặt vòng lặp `for (int coin : c)` ở NGOÀI CÙNG.","Vòng trong `for (int s = coin; s <= x; ++s)`."],editorial:"Chỉ đổi thứ tự 2 vòng for đã chuyển hoàn toàn từ đếm hoán vị sang đếm tổ hợp!",code:`#include <iostream>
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
}`}),j({slug:"cses-increasing-subsequence",title:"Increasing Subsequence (CSES 1145)",sourceName:"CSES",sourceUrl:"https://cses.fi/problemset/task/1145",level:3,rating:null,topicSlugs:["dp-foundation-lis"],algorithms:["LIS O(N log N)","Binary Search"],prereqs:["dp-foundation-lis","binary-search"],skillGoal:"Cài đặt chuẩn LIS O(N log N) bằng mảng tails[] và lower_bound.",statement:"Cho mảng $n$ số nguyên ($n \\le 2 \\times 10^5$). Tìm độ dài dãy con tăng nghiêm ngặt dài nhất (LIS).",inputSpec:"Dòng 1: $n$. Dòng 2: $n$ số.",outputSpec:"Độ dài LIS.",constraints:["1 <= n <= 2×10^5","1 <= x_i <= 10^9"],sampleIn:"8\n7 3 5 3 6 2 9 8\n",sampleOut:"4\n",hints:["Duy trì mảng tails[k] = đuôi nhỏ nhất của LIS độ dài k+1.","Dùng lower_bound cho tăng nghiêm ngặt.","Đáp án là tails.size()."],editorial:"Patience Sorting $O(N \\log N)$.",code:`#include <algorithm>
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
}`}),j({slug:"cf-boredom-dp",title:"Boredom (Codeforces 455A)",sourceName:"Codeforces",sourceUrl:"https://codeforces.com/problemset/problem/455/A",level:2,rating:1500,topicSlugs:["dp-foundation-lis"],algorithms:["1D Dynamic Programming","Frequency Aggregation"],prereqs:["dp-foundation-lis"],skillGoal:"Biến đổi bài toán xóa phần tử kề giá trị thành 1D DP trên trục giá trị.",statement:"Cho mảng $n$ số nguyên dương $\\le 10^5$. Mỗi bước chọn 1 phần tử $x$, nhận $+x$ điểm nhưng phải xóa mọi phần tử $x-1$ và $x+1$. Tìm điểm tối đa.",inputSpec:"Dòng 1: $n$. Dòng 2: $n$ số.",outputSpec:"Tổng điểm tối đa.",constraints:["1 <= n <= 10^5","1 <= a_i <= 10^5"],sampleIn:"9\n1 2 1 3 2 2 2 2 3\n",sampleOut:"10\n",hints:["Nếu đã chọn giá trị v thì nên chọn TẤT CẢ các phần tử có giá trị v -> tổng điểm cnt[v] * v.","Không thể chọn đồng thời v và v - 1.","dp[v] = max(dp[v-1], dp[v-2] + cnt[v] * v)."],editorial:"1D DP trên miền giá trị `1..100000` trong $O(N + \\max A)$.",code:`#include <algorithm>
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
}`}),j({slug:"atcoder-dp-knapsack-1",title:"Knapsack 1 (AtCoder DP D)",sourceName:"AtCoder",sourceUrl:"https://atcoder.jp/contests/dp/tasks/dp_d",level:2,rating:null,topicSlugs:["dp-knapsack-2d"],algorithms:["0/1 Knapsack 1D"],prereqs:["dp-knapsack-2d"],skillGoal:"Cài đặt chuẩn 0/1 Knapsack 1D duyệt ngược sức chứa.",statement:"Cho $N \\le 100$ vật $(w_i, v_i)$ và túi sức chứa $W \\le 10^5$. Tìm tổng giá trị lớn nhất khi mỗi vật chọn tối đa 1 lần.",inputSpec:"Dòng 1: $N, W$. $N$ dòng: $w_i, v_i$.",outputSpec:"Tổng giá trị lớn nhất.",constraints:["1 <= N <= 100","1 <= W <= 10^5","1 <= v_i <= 10^9"],sampleIn:"3 8\n3 30\n4 50\n5 60\n",sampleOut:"90\n",hints:["Dùng mảng 1D vector<long long> dp(W + 1, 0).","Duyệt ngược cap từ W về w_i.","dp[cap] = max(dp[cap], dp[cap - w_i] + v_i)."],editorial:"0/1 Knapsack 1D $O(N \\cdot W)$ thời gian, $O(W)$ bộ nhớ.",code:`#include <algorithm>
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
}`}),j({slug:"atcoder-dp-knapsack-2",title:"Knapsack 2 (AtCoder DP E)",sourceName:"AtCoder",sourceUrl:"https://atcoder.jp/contests/dp/tasks/dp_e",level:3,rating:null,topicSlugs:["dp-knapsack-2d"],algorithms:["Knapsack State Axis Swap"],prereqs:["dp-knapsack-2d"],skillGoal:"Đổi trục trạng thái (dp[val] = min weight) khi W <= 10^9 nhưng Σv_i <= 10^5.",statement:"Tương tự Knapsack 1 nhưng $W \\le 10^9$ còn $v_i \\le 10^3$ ($N \\le 100$). Tìm tổng giá trị lớn nhất.",inputSpec:"Dòng 1: $N, W$. $N$ dòng: $w_i, v_i$.",outputSpec:"Tổng giá trị lớn nhất.",constraints:["1 <= N <= 100","1 <= W <= 10^9","1 <= v_i <= 1000"],sampleIn:"3 8\n3 30\n4 50\n5 60\n",sampleOut:"90\n",hints:["Tổng giá trị tối đa chỉ là 100 × 1000 = 10^5!","Đặt dp[v] = trọng lượng nhỏ nhất để đạt tổng giá trị v.","Tìm v lớn nhất sao cho dp[v] <= W."],editorial:"Đổi trục trạng thái giảm bộ nhớ từ $10^9$ xuống $10^5$ trong $O(N \\cdot \\sum v_i)$.",code:`#include <algorithm>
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
}`}),j({slug:"cses-book-shop",title:"Book Shop (CSES 1158)",sourceName:"CSES",sourceUrl:"https://cses.fi/problemset/task/1158",level:2,rating:null,topicSlugs:["dp-knapsack-2d"],algorithms:["0/1 Knapsack 1D"],prereqs:["dp-knapsack-2d"],skillGoal:"Tối ưu bộ nhớ 0/1 Knapsack từ 2D xuống 1D với N=1000, X=10^5.",statement:"Có $n$ cuốn sách có giá $h_i$ và số trang $s_i$. Với ngân sách $x$, mua được tối đa bao nhiêu trang sách (mỗi cuốn mua tối đa 1 lần)?",inputSpec:"Dòng 1: $n, x$. Dòng 2: giá $h_i$. Dòng 3: trang $s_i$.",outputSpec:"Tổng số trang lớn nhất.",constraints:["1 <= n <= 1000","1 <= x <= 10^5"],sampleIn:"4 10\n4 8 5 3\n5 12 8 1\n",sampleOut:"13\n",hints:["0/1 Knapsack chuẩn với ngân sách x.","Dùng mảng 1D int dp(x + 1, 0) để tránh tốn RAM.","Duyệt ngược từ x về h[i]."],editorial:"0/1 Knapsack 1D $O(N \\cdot X)$.",code:`#include <algorithm>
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
}`}),j({slug:"cses-money-sums",title:"Money Sums (CSES 1745)",sourceName:"CSES",sourceUrl:"https://cses.fi/problemset/task/1745",level:2,rating:null,topicSlugs:["dp-knapsack-2d"],algorithms:["Subset Sum DP","Bitset Optimization"],prereqs:["dp-knapsack-2d"],skillGoal:"Dùng Subset Sum (hoặc std::bitset 1 dòng) liệt kê tất cả tổng dương tạo được.",statement:"Cho $n \\le 100$ đồng xu có giá trị $x_i \\le 1000$. Liệt kê theo thứ tự tăng dần tất cả các tổng tiền dương có thể tạo ra.",inputSpec:"Dòng 1: $n$. Dòng 2: $x_1..x_n$.",outputSpec:"Dòng 1: số lượng tổng phân biệt. Dòng 2: các tổng tăng dần.",constraints:["1 <= n <= 100","1 <= x_i <= 1000"],sampleIn:"4\n4 2 5 2\n",sampleOut:"9\n2 4 5 6 7 8 9 11 13\n",hints:["Tổng tối đa S = 100 × 1000 = 10^5.","Dùng bitset<100005> bs; bs[0] = 1;","Với mỗi đồng xu c: bs |= (bs << c)."],editorial:"Subset Sum tối ưu bằng `std::bitset` chạy $O(N \\cdot S / 64)$ cực nhanh.",code:`#include <bitset>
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
}`}),j({slug:"atcoder-dp-lcs",title:"LCS (AtCoder DP F)",sourceName:"AtCoder",sourceUrl:"https://atcoder.jp/contests/dp/tasks/dp_f",level:2,rating:null,topicSlugs:["dp-knapsack-2d","dp-2d-lcs"],algorithms:["2D DP","LCS Reconstruction"],prereqs:["dp-foundation-lis"],skillGoal:"Tính bảng 2D DP LCS và truy vết ngược khôi phục xâu con chung dài nhất.",statement:"Cho hai xâu $s$ và $t$ độ dài $\\le 3000$. In ra một xâu con chung dài nhất (LCS) của chúng.",inputSpec:"Hai dòng chứa xâu $s$ và $t$.",outputSpec:"Xâu con chung dài nhất.",constraints:["1 <= |s|, |t| <= 3000"],sampleIn:"axyb\nabyxb\n",sampleOut:"axb\n",hints:["dp[i][j] = độ dài LCS của s[0..i-1] và t[0..j-1].","Nếu s[i-1] == t[j-1]: dp[i][j] = dp[i-1][j-1] + 1; ngược lại max(dp[i-1][j], dp[i][j-1]).","Đi ngược từ (|s|, |t|) về (0, 0) để khôi phục ký tự."],editorial:"2D DP $O(|s| \\cdot |t|)$ kết hợp truy vết ngược.",code:`#include <algorithm>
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
}`}),j({slug:"cses-edit-distance",title:"Edit Distance (CSES 1639)",sourceName:"CSES",sourceUrl:"https://cses.fi/problemset/task/1639",level:2,rating:null,topicSlugs:["dp-knapsack-2d","dp-2d-lcs"],algorithms:["2D DP","Levenshtein Distance"],prereqs:["dp-foundation-lis"],skillGoal:"2D DP khoảng cách chỉnh sửa (thêm, xóa, thay thế ký tự).",statement:"Cho hai xâu $s, t$ độ dài $\\le 5000$. Tìm số phép biến đổi ít nhất (thêm, xóa hoặc thay 1 ký tự) để biến $s$ thành $t$.",inputSpec:"Hai dòng: $s$ và $t$.",outputSpec:"Khoảng cách chỉnh sửa nhỏ nhất.",constraints:["1 <= |s|, |t| <= 5000"],sampleIn:"LOVE\nMOVIE\n",sampleOut:"2\n",hints:["dp[i][j] = số bước biến i ký tự đầu của s thành j ký tự đầu của t.","Base case: dp[i][0] = i, dp[0][j] = j.","Chuyển từ 3 hướng: xóa (i-1, j)+1, thêm (i, j-1)+1, thay/khớp (i-1, j-1)+(s[i-1]!=t[j-1])."],editorial:"2D DP $O(NM)$, có thể nén còn 2 hàng $O(M)$ bộ nhớ.",code:`#include <algorithm>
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
}`}),j({slug:"atcoder-dp-grid-1",title:"Grid 1 (AtCoder DP H)",sourceName:"AtCoder",sourceUrl:"https://atcoder.jp/contests/dp/tasks/dp_h",level:1,rating:null,topicSlugs:["dp-knapsack-2d","dp-2d-lcs"],algorithms:["Grid 2D DP"],prereqs:["dp-foundation-lis"],skillGoal:"Đếm số đường đi trên lưới có chướng ngại vật modulo 10^9 + 7.",statement:"Cho lưới $H \\times W$ gồm ô trống `.` và tường `#`. Chỉ được đi sang phải hoặc xuống dưới, đếm số đường đi từ $(1,1)$ đến $(H,W)$ modulo $10^9+7$.",inputSpec:"Dòng 1: $H, W$. $H$ dòng tiếp theo: bản đồ lưới.",outputSpec:"Số đường đi modulo $10^9 + 7$.",constraints:["2 <= H, W <= 1000"],sampleIn:"3 4\n...#\n.#..\n....\n",sampleOut:"3\n",hints:["dp[r][c] = 0 nếu ô (r, c) là '#'.","Ngược lại dp[r][c] = (dp[r-1][c] + dp[r][c-1]) mod MOD.","Base case dp[0][0] = 1."],editorial:"Grid DP $O(H \\cdot W)$.",code:`#include <iostream>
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
}`}),j({slug:"cses-tree-distances-2",title:"Tree Distances II (CSES 1133)",sourceName:"CSES",sourceUrl:"https://cses.fi/problemset/task/1133",level:4,rating:null,topicSlugs:["dp-tree-bitmask"],algorithms:["Rerooting DP","Tree DP"],prereqs:["dp-tree-bitmask"],skillGoal:"Kỹ thuật Rerooting 2 lượt tính tổng khoảng cách cho tất cả N gốc trong O(N).",statement:"Cho cây $n$ đỉnh. Với mỗi đỉnh $u = 1..n$, tính tổng khoảng cách từ $u$ tới mọi đỉnh còn lại trên cây.",inputSpec:"Dòng 1: $n$. $n-1$ cạnh $a, b$.",outputSpec:"$n$ số nguyên là tổng khoảng cách ứng với mỗi đỉnh.",constraints:["1 <= n <= 2×10^5"],sampleIn:"5\n1 2\n1 3\n3 4\n3 5\n",sampleOut:"6 9 5 8 8\n",hints:["Pass 1 (gốc 1): tính sz[u] và subDist[u].","Pass 2: khi dời gốc từ cha p sang con u, ans[u] = ans[p] + n - 2 * sz[u].","Dùng long long cho ans[] và subDist[]."],editorial:"Rerooting DP chuẩn $O(N)$ (xem cài đặt không đệ quy ở Mục D bài học Bitmask & Tree/Rerooting DP).",code:`#include <iostream>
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
}`}),j({slug:"cses-hamiltonian-flights",title:"Hamiltonian Flights (CSES 1690)",sourceName:"CSES",sourceUrl:"https://cses.fi/problemset/task/1690",level:4,rating:null,topicSlugs:["dp-tree-bitmask"],algorithms:["Bitmask DP"],prereqs:["bitmask-mitm","dp-tree-bitmask"],skillGoal:"Đếm đường đi Hamilton trên đồ thị có hướng N <= 20 bằng Bitmask DP.",statement:"Có $n \\le 20$ thành phố và $m$ chuyến bay một chiều. Đếm số hành trình từ 1 tới $n$ đi qua mọi thành phố đúng 1 lần (modulo $10^9 + 7$).",inputSpec:"Dòng 1: $n, m$. $m$ dòng: $a, b$.",outputSpec:"Số hành trình modulo $10^9 + 7$.",constraints:["2 <= n <= 20","1 <= m <= n^2"],sampleIn:"4 6\n1 2\n1 3\n2 3\n3 2\n2 4\n3 4\n",sampleOut:"2\n",hints:["dp[mask][u] = số cách thăm đúng tập mask và dừng ở u.","Cắt nhánh bỏ mask không chứa bit 0 hoặc chứa sớm bit n-1.","Chú ý đồ thị có thể có đa cạnh giữa 2 đỉnh."],editorial:"Bitmask DP $O((N+M) \\cdot 2^N)$.",code:`#include <iostream>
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
}`}),j({slug:"cses-elevator-rides",title:"Elevator Rides (CSES 1653)",sourceName:"CSES",sourceUrl:"https://cses.fi/problemset/task/1653",level:4,rating:null,topicSlugs:["dp-tree-bitmask"],algorithms:["Bitmask DP (Pair State)"],prereqs:["dp-tree-bitmask"],skillGoal:"Dùng cặp giá trị {số chuyến, tải trọng chuyến cuối} tối ưu trạng thái Bitmask DP.",statement:"Có $n \\le 20$ người nặng $w_i$ muốn đi thang máy có tải trọng tối đa $x$. Tìm số chuyến thang máy ít nhất để đưa hết $n$ người lên.",inputSpec:"Dòng 1: $n, x$. Dòng 2: $w_1..w_n$.",outputSpec:"Số chuyến ít nhất.",constraints:["1 <= n <= 20","1 <= w_i <= x <= 10^9"],sampleIn:"4 10\n4 8 6 1\n",sampleOut:"2\n",hints:["Lưu dp[mask] = pair{min_rides, min_last_weight}.","Khi thêm người i vào mask: nếu last_weight + w[i] <= x thì đi chung chuyến hiện tại, ngược lại mở chuyến mới {rides + 1, w[i]}.","Lấy min theo thứ tự từ điển của pair!"],editorial:"Bitmask DP lưu cặp tối ưu giúp độ phức tạp chỉ $O(N \\cdot 2^N)$.",code:`#include <algorithm>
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
}`}),j({slug:"atcoder-dp-independent-set",title:"Independent Set (AtCoder DP P)",sourceName:"AtCoder",sourceUrl:"https://atcoder.jp/contests/dp/tasks/dp_p",level:3,rating:null,topicSlugs:["dp-tree-bitmask"],algorithms:["Tree DP"],prereqs:["dp-tree-bitmask"],skillGoal:"Tree DP đếm số cách tô màu 2 trạng thái (trắng/đen) trên cây.",statement:"Cho cây $N$ đỉnh. Đếm số cách tô mỗi đỉnh màu trắng hoặc đen sao cho không có 2 đỉnh kề nhau cùng màu đen (modulo $10^9+7$).",inputSpec:"Dòng 1: $N$. $N-1$ dòng cạnh $x, y$.",outputSpec:"Số cách tô màu modulo $10^9 + 7$.",constraints:["1 <= N <= 10^5"],sampleIn:"3\n1 2\n2 3\n",sampleOut:"5\n",hints:["dp[u][0] = số cách cây con u nếu u màu trắng; dp[u][1] nếu u màu đen.","Nếu u trắng, con v tùy ý (trắng hoặc đen): dp[u][0] *= (dp[v][0] + dp[v][1]).","Nếu u đen, con v BẮT BUỘC trắng: dp[u][1] *= dp[v][0]."],editorial:"Tree DP $O(N)$ chuẩn mực.",code:`#include <iostream>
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
}`}),j({slug:"atcoder-dp-matching",title:"Matching (AtCoder DP O)",sourceName:"AtCoder",sourceUrl:"https://atcoder.jp/contests/dp/tasks/dp_o",level:4,rating:null,topicSlugs:["dp-tree-bitmask"],algorithms:["Bitmask DP"],prereqs:["dp-tree-bitmask"],skillGoal:"Dùng popcount(mask) rút gọn 1 chiều trạng thái trong Bitmask DP ghép cặp.",statement:"Cho ma trận tương thích $N \\times N$ ($N \\le 21$) giữa $N$ nam và $N$ nữ. Đếm số cách ghép $N$ cặp tương thích (modulo $10^9+7$).",inputSpec:"Dòng 1: $N$. $N$ dòng ma trận nhị phân.",outputSpec:"Số cách ghép cặp modulo $10^9 + 7$.",constraints:["1 <= N <= 21"],sampleIn:"3\n0 1 1\n1 0 1\n1 1 1\n",sampleOut:"3\n",hints:["Nếu tập nữ đã ghép là mask, số nam đã ghép chắc chắn bằng popcount(mask) -> không cần lưu chỉ số nam!","Chuyển từ mask sang mask | (1<<j) nếu nam i = popcount(mask) hợp với nữ j.","Độ phức tạp O(N · 2^N)."],editorial:"Rút gọn trạng thái bằng `__builtin_popcount(mask)` giải quyết gọn $N = 21$ trong ~0.1s.",code:`#include <iostream>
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
}`}),j({slug:"atcoder-dp-slimes",title:"Slimes (AtCoder DP N)",sourceName:"AtCoder",sourceUrl:"https://atcoder.jp/contests/dp/tasks/dp_n",level:3,rating:null,topicSlugs:["dp-tree-bitmask","dp-interval"],algorithms:["Interval DP"],prereqs:["dp-knapsack-2d"],skillGoal:"Interval DP kinh điển gộp 2 phần tử kề nhau trong O(N^3).",statement:"Cho $N \\le 400$ con slime đứng thành hàng có kích thước $a_i$. Mỗi bước gộp 2 slime kề nhau $x, y$ thành $x + y$ tốn chi phí $x + y$. Tìm tổng chi phí nhỏ nhất để gộp còn 1 slime.",inputSpec:"Dòng 1: $N$. Dòng 2: $a_1..a_N$.",outputSpec:"Tổng chi phí nhỏ nhất.",constraints:["2 <= N <= 400","1 <= a_i <= 10^9"],sampleIn:"4\n10 20 30 40\n",sampleOut:"190\n",hints:["dp[l][r] = chi phí nhỏ nhất gộp đoạn [l..r] thành 1 slime.","Bước gộp cuối cùng gộp đoạn [l..k] và [k+1..r] luôn tốn thêm tổng Sum(l, r).","Duyệt theo độ dài đoạn len = 2..N."],editorial:"Interval DP $O(N^3)$ kết hợp Prefix Sum tính nhanh chi phí gộp cuối cùng.",code:`#include <algorithm>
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
}`}),j({slug:"atcoder-dp-digit-sum",title:"Digit Sum (AtCoder DP S)",sourceName:"AtCoder",sourceUrl:"https://atcoder.jp/contests/dp/tasks/dp_s",level:4,rating:null,topicSlugs:["dp-tree-bitmask","dp-digit"],algorithms:["Digit DP"],prereqs:["dp-knapsack-2d"],skillGoal:"Làm chủ kỹ thuật Digit DP với biến cờ tight đếm số chia hết theo tổng chữ số.",statement:"Đếm số nguyên dương trong $[1, K]$ ($K < 10^{10000}$) có tổng các chữ số chia hết cho $D$ ($D \\le 100$), modulo $10^9+7$.",inputSpec:"Dòng 1: xâu biểu diễn số $K$. Dòng 2: $D$.",outputSpec:"Kết quả modulo $10^9 + 7$.",constraints:["1 <= |K| <= 10^4","1 <= D <= 100"],sampleIn:"30\n4\n",sampleOut:"6\n",hints:["Đặt dp[rem][tight] = số cách điền các chữ số đến vị trí hiện tại có tổng chữ số % D == rem.","Nếu đang tight == 1 thì chữ số tiếp theo chỉ chạy từ 0..K[i].","Cuối cùng trừ đi 1 để loại số 0 (vì đề hỏi số nguyên dương)."],editorial:"Digit DP lặp $O(|K| \\cdot D \\cdot 10)$, bộ nhớ chỉ $O(D)$.",code:`#include <iostream>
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
}`}),j({slug:"atcoder-dp-longest-path",title:"Longest Path (AtCoder DP G)",sourceName:"AtCoder",sourceUrl:"https://atcoder.jp/contests/dp/tasks/dp_g",level:2,rating:null,topicSlugs:["dp-tree-bitmask","dp-on-dag"],algorithms:["DP on DAG","Topological Sort"],prereqs:["dag-topological-sort","dp-foundation-lis"],skillGoal:"DP trên đồ thị có hướng không chu trình (DAG) theo thứ tự Tô-pô.",statement:"Cho DAG có $N$ đỉnh và $M$ cạnh có hướng. Tìm độ dài (số cạnh) của đường đi có hướng dài nhất.",inputSpec:"Dòng 1: $N, M$. $M$ cạnh có hướng $x \\to y$.",outputSpec:"Độ dài đường đi dài nhất.",constraints:["2 <= N <= 10^5","1 <= M <= 10^5"],sampleIn:"4 5\n1 2\n1 3\n3 2\n2 4\n3 4\n",sampleOut:"3\n",hints:["Sắp xếp các đỉnh theo thứ tự Tô-pô (Kahn).","Với mỗi cạnh u -> v, cập nhật dp[v] = max(dp[v], dp[u] + 1).","Đáp án là max(dp[1..N])."],editorial:"Kahn Topo Sort + DP on DAG trong $O(N + M)$.",code:`#include <algorithm>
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
}`}),j({slug:"cses-string-matching",title:"String Matching (CSES 1753)",sourceName:"CSES",sourceUrl:"https://cses.fi/problemset/task/1753",level:2,rating:null,topicSlugs:["string-hashing-kmp"],algorithms:["KMP","Double Rolling Hash"],prereqs:["string-hashing-kmp"],skillGoal:"Đếm số lần xuất hiện của xâu mẫu trong văn bản trong O(N + M).",statement:"Cho xâu văn bản $T$ và xâu mẫu $P$. Đếm số vị trí xuất hiện của $P$ trong $T$ (có thể chồng lấp).",inputSpec:"Dòng 1: $T$. Dòng 2: $P$.",outputSpec:"Số lần xuất hiện.",constraints:["1 <= |T|, |P| <= 10^6"],sampleIn:"saippuakauppias\npp\n",sampleOut:"2\n",hints:["Ghép S = P + '#' + T.","Tính mảng tiền tố KMP pi[] cho S.","Đếm số vị trí i > |P| thỏa pi[i] == |P|."],editorial:"KMP tuyến tính tuyệt đối $O(|T| + |P|)$.",code:`#include <iostream>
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
}`}),j({slug:"cf-password-kmp",title:"Password (Codeforces 126B)",sourceName:"Codeforces",sourceUrl:"https://codeforces.com/problemset/problem/126/B",level:3,rating:1700,topicSlugs:["string-hashing-kmp"],algorithms:["KMP Prefix Function"],prereqs:["string-hashing-kmp"],skillGoal:"Khai thác sâu tính chất chuỗi border π[n-1], π[π[n-1]-1] của KMP.",statement:"Cho xâu $S$ độ dài $\\le 10^6$. Tìm xâu con dài nhất vừa là tiền tố, vừa là hậu tố, vừa xuất hiện ít nhất một lần ở vị trí trung gian (không ở đầu và cuối). Nếu không có, in `Just a legend`.",inputSpec:"Một dòng chứa xâu $S$.",outputSpec:"Xâu dài nhất thỏa mãn hoặc `Just a legend`.",constraints:["1 <= |S| <= 10^6"],sampleIn:"fixprefixsuffix\n",sampleOut:"fix\n",hints:["Mọi ứng viên tiền tố=hậu tố đều có độ dài nằm trong dãy len = pi[n-1], pi[len-1], ...","Nếu len = pi[n-1] xuất hiện tại ít nhất 1 vị trí i ∈ [1..n-2] trong mảng pi -> đáp án chính là len!","Ngược lại, thử ứng viên kế tiếp pi[len - 1] (chắc chắn xuất hiện ở giữa vì nó nằm bên trong border dài len ở cuối!)."],editorial:"Chỉ cần kiểm tra tối đa 2 giá trị: `pi[n-1]` (nếu thấy ở `pi[0..n-2]`) hoặc `pi[pi[n-1]-1]`. Thời gian $O(N)$!",code:`#include <iostream>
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
}`}),j({slug:"cses-download-speed",title:"Download Speed (CSES 1694)",sourceName:"CSES",sourceUrl:"https://cses.fi/problemset/task/1694",level:3,rating:null,topicSlugs:["max-flow-dinic"],algorithms:["Max Flow","Dinic Algorithm"],prereqs:["max-flow-dinic"],skillGoal:"Cài đặt thuật toán Dinic chuẩn tính Luồng cực đại trên mạng có hướng.",statement:"Cho mạng $n$ máy tính và $m$ đường truyền một chiều có băng thông $c_i$. Tìm tốc độ truyền tối đa từ máy 1 tới máy $n$.",inputSpec:"Dòng 1: $n, m$. $m$ dòng: $a, b, c$.",outputSpec:"Luồng cực đại từ 1 tới $n$.",constraints:["1 <= n <= 500","1 <= m <= 1000","1 <= c <= 10^9"],sampleIn:"4 5\n1 2 3\n2 4 2\n1 3 4\n3 4 5\n4 1 3\n",sampleOut:"6\n",hints:["Cài Dinic với Level Graph BFS + DFS current-arc ptr[].","Nhớ dùng long long cho cap và flow.","Kiểm tra tham chiếu int& cid = ptr[u]."],editorial:"Thuật toán Dinic $O(V^2 E)$ (xem code chuẩn Mục D bài học Max Flow & Dinic).",code:`#include <algorithm>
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
}`}),j({slug:"cses-police-chase",title:"Police Chase (CSES 1695)",sourceName:"CSES",sourceUrl:"https://cses.fi/problemset/task/1695",level:4,rating:null,topicSlugs:["max-flow-dinic"],algorithms:["Min Cut Reconstruction","Dinic"],prereqs:["max-flow-dinic"],skillGoal:"Truy vết chính xác tập cạnh thuộc Lát cắt nhỏ nhất (Min Cut) sau khi chạy Dinic.",statement:"Cho đồ thị vô hướng $n$ giao lộ, $m$ con phố. Tìm số con phố ít nhất cần phong tỏa để cắt đứt mọi đường đi từ 1 tới $n$, và liệt kê các con phố đó.",inputSpec:"Dòng 1: $n, m$. $m$ dòng: $a, b$.",outputSpec:"Dòng 1: $k$. $k$ dòng sau: cặp $a, b$ bị phong tỏa.",constraints:["2 <= n <= 500","1 <= m <= 1000"],sampleIn:"4 5\n1 2\n1 3\n2 3\n3 4\n1 4\n",sampleOut:"2\n3 4\n1 4\n",hints:["Mỗi đường hai chiều thêm 2 cạnh có hướng u->v (cap 1) và v->u (cap 1).","Chạy Dinic tìm Max Flow từ 1 tới n.","Đánh dấu các đỉnh tới được từ 1 trên đồ thị thặng dư (lvl[u] != -1). Mọi cạnh gốc nối từ đỉnh tới được sang đỉnh không tới được tạo thành Min Cut!"],editorial:"Định lý Max-Flow Min-Cut: tập cạnh đi từ tập $A$ (`lvl[u] != -1`) sang tập $B$ (`lvl[v] == -1`) là lát cắt nhỏ nhất.",code:`#include <algorithm>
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
}`}),j({slug:"cses-school-dance",title:"School Dance (CSES 1696)",sourceName:"CSES",sourceUrl:"https://cses.fi/problemset/task/1696",level:3,rating:null,topicSlugs:["max-flow-dinic","bipartite-matching"],algorithms:["Bipartite Matching","Dinic Unit Network"],prereqs:["max-flow-dinic"],skillGoal:"Mô hình hóa Cặp ghép cực đại hai phía thành bài toán Max Flow mạng đơn vị O(E√V).",statement:"Có $n$ nam, $m$ nữ và $k$ cặp sẵn sàng nhảy cùng nhau. Tìm số cặp nhảy tối đa sao cho mỗi người chỉ thuộc tối đa 1 cặp, và liệt kê các cặp.",inputSpec:"Dòng 1: $n, m, k$. $k$ dòng: nam $a$, nữ $b$.",outputSpec:"Số cặp tối đa và danh sách các cặp.",constraints:["1 <= n, m <= 500","1 <= k <= 1000"],sampleIn:"3 2 4\n1 1\n1 2\n2 1\n3 1\n",sampleOut:"2\n1 2\n2 1\n",hints:["Tạo nguồn S=0 nối tới nam 1..n (cap=1), nữ n+1..n+m nối tới đích T (cap=1).","Mỗi cặp (a, b) thêm cạnh a -> n+b (cap=1).","Các cạnh a -> n+b có cap còn lại bằng 0 sau Dinic là các cặp được chọn."],editorial:"Dinic trên mạng đơn vị đạt $O(E \\sqrt{V})$.",code:`#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // Xem c\xe0i đặt Dinic Bipartite đầy đủ ở Mục D b\xe0i học Max Flow & Dinic.
    return 0;
}`}),...d,...h],l=Object.fromEntries(k.map(a=>[a.slug,a]));a.s(["d",0,l,"h",0,function(a){return l[a]},"s",0,k],25979)}]);