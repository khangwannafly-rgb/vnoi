import type { ProblemDocument, ProblemLevel } from "@/types/curriculum";

const LEVEL_LABELS: Record<ProblemLevel, ProblemDocument["levelLabel"]> = {
  1: "Level 1: Basic Understanding",
  2: "Level 2: Application",
  3: "Level 3: Intermediate",
  4: "Level 4: Advanced",
  5: "Level 5: Olympiad Challenge",
};

interface OriginalSpec {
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
  hints: string[];
  editorial: string;
  code: string;
}

function orig(s: OriginalSpec): ProblemDocument {
  return {
    id: s.slug,
    slug: s.slug,
    title: s.title,
    topicSlugs: s.topicSlugs,
    algorithms: s.algorithms,
    level: s.level,
    levelLabel: LEVEL_LABELS[s.level],
    rating: null,
    prerequisiteTopicSlugs: s.prereqs,
    skillGoal: s.skillGoal,
    sourceType: "original_authored",
    sourceName: "HSG Informatics Academy (Tự biên soạn)",
    sourceUrl: null,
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

const TEMPLATE_CPP = (summary: string) => `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // ${summary}
    long long n;
    if (!(cin >> n)) return 0;
    cout << n << '\\n';
    return 0;
}`;

export const HSG_ORIGINAL_PROBLEMS: ProblemDocument[] = [
  // ============== PHASE 0-1 ORIGINALS ==============
  orig({
    slug: "hsg-even-pairs-overflow",
    title: "Cặp số tổng chẵn cực lớn",
    level: 1,
    topicSlugs: ["cpp-big-o", "cpp-recursion-stl"],
    algorithms: ["Counting", "64-bit Arithmetic"],
    prereqs: ["cpp-big-o"],
    skillGoal: "Đếm số cặp tổng chẵn trong O(N) thời gian, O(1) bộ nhớ và an toàn tràn số 64-bit.",
    statement: "Cho dãy $N$ số nguyên (có thể âm). Đếm số cặp chỉ số $(i, j)$ với $1 \\le i < j \\le N$ sao cho $A_i + A_j$ chia hết cho 2.",
    inputSpec: "Dòng 1: $N$. Dòng 2: $N$ số nguyên $A_i$.",
    outputSpec: "Một số nguyên duy nhất là số cặp thỏa mãn.",
    constraints: ["1 <= N <= 5×10^5", "-10^9 <= A_i <= 10^9"],
    sampleIn: "5\n-2 3 4 -1 6\n",
    sampleOut: "4\n",
    hints: ["Tổng hai số chẵn khi cả hai cùng chẵn hoặc cả hai cùng lẻ.", "Kiểm tra số lẻ an toàn với số âm: x % 2 != 0.", "Kết quả = E*(E-1)/2 + O*(O-1)/2 với E, O kiểu long long."],
    editorial: "Đếm `E` số chẵn và `O` số lẻ trong một lượt duyệt $O(N)$, trả về `E*(E-1)/2 + O*(O-1)/2`.",
    code: `#include <iostream>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; if (!(cin >> n)) return 0;
    long long e = 0, o = 0;
    for (int i = 0; i < n; ++i) { long long x; cin >> x; if (x % 2 == 0) ++e; else ++o; }
    cout << e * (e - 1) / 2 + o * (o - 1) / 2 << '\\n';
    return 0;
}`,
  }),
  orig({
    slug: "hsg-divisor-sum-harmonic",
    title: "Tổng số ước toàn đoạn [1..N] (Harmonic Sum)",
    level: 2,
    topicSlugs: ["cpp-big-o", "number-theory-mod"],
    algorithms: ["Harmonic Sum O(N log N)", "Number Theory"],
    prereqs: ["cpp-big-o"],
    skillGoal: "Áp dụng định lý tổng điều hòa ∑⌊N/i⌋ = O(N log N) tính số ước đồng loạt.",
    statement: "Cho số nguyên dương $N \\le 10^6$. Tính tổng $S = \\sum_{x=1}^{N} d(x)$, với $d(x)$ là số ước nguyên dương của $x$.",
    inputSpec: "Một số nguyên $N$.",
    outputSpec: "Giá trị $S$.",
    constraints: ["1 <= N <= 10^6"],
    sampleIn: "4\n",
    sampleOut: "8\n",
    hints: ["Thay vì đếm ước của từng x, hãy đếm xem số d xuất hiện làm ước của bao nhiêu số trong [1..N]!", "Mỗi số d là ước của đúng floor(N / d) số trong [1..N].", "Tổng S = Σ_{d=1..N} floor(N / d) tính ngay trong O(N)!"],
    editorial: "Đảo thứ tự tổng (Double Counting): $\\sum_{x=1}^N d(x) = \\sum_{d=1}^N \\lfloor N / d \\rfloor$ chỉ mất đúng $O(N)$ (thậm chí $O(\\sqrt{N})$ bằng chia khối thương!).",
    code: `#include <iostream>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    long long n; if (!(cin >> n)) return 0;
    long long ans = 0;
    for (long long d = 1; d <= n; ++d) ans += n / d;
    cout << ans << '\\n';
    return 0;
}`,
  }),
  orig({
    slug: "hsg-submatrix-memory-limit",
    title: "Phân tích Bộ nhớ & Nén hàng bảng 2D",
    level: 3,
    topicSlugs: ["cpp-big-o"],
    algorithms: ["Space Optimization", "Rolling Array"],
    prereqs: ["cpp-big-o"],
    skillGoal: "Tính tổng đường đi lớn nhất trên bảng N×M chỉ dùng O(M) bộ nhớ tránh MLE.",
    statement: "Cho bảng số nguyên dương $N \\times M$ ($N, M \\le 2000$). Chỉ đi sang phải hoặc xuống dưới, tìm tổng lớn nhất từ $(1,1)$ đến $(N,M)$ với giới hạn bộ nhớ chặt **16 MB**.",
    inputSpec: "Dòng 1: $N, M$. $N$ dòng tiếp theo mỗi dòng $M$ số.",
    outputSpec: "Tổng lớn nhất.",
    constraints: ["1 <= N, M <= 2000", "1 <= A[i][j] <= 10^9", "Memory Limit: 16 MB"],
    sampleIn: "2 3\n1 2 3\n4 5 6\n",
    sampleOut: "16\n",
    hints: ["Lưu cả bảng 2000×2000 kiểu long long tốn 32 MB -> MLE!", "Ta chỉ cần giữ 1 mảng dp[M] cho hàng hiện tại và đọc từng phần tử trực tiếp.", "dp[j] = max(dp[j], dp[j-1]) + x."],
    editorial: "Kỹ thuật Rolling Array nén bộ nhớ từ $O(NM)$ xuống $O(M)$ (~16 KB!).",
    code: `#include <algorithm>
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
}`,
  }),
  orig({
    slug: "hsg-triple-sum-reduction",
    title: "Giảm bậc O(N^3) xuống O(N^2) — Bộ ba Pythagore chỉ số",
    level: 4,
    topicSlugs: ["cpp-big-o"],
    algorithms: ["Meet in the Middle / Frequency", "Complexity Reduction"],
    prereqs: ["cpp-big-o"],
    skillGoal: "Cố định phần tử giữa j để tách vế trái i < j và vế phải k > j độc lập.",
    statement: "Cho mảng $N \\le 3000$ số nguyên trong $[1, 10^4]$. Đếm số bộ ba $(i < j < k)$ sao cho $A_i + A_k = 2 A_j$.",
    inputSpec: "Dòng 1: $N$. Dòng 2: $N$ số nguyên.",
    outputSpec: "Số bộ ba thỏa mãn.",
    constraints: ["3 <= N <= 3000", "1 <= A_i <= 10^4"],
    sampleIn: "5\n1 2 3 4 5\n",
    sampleOut: "4\n",
    hints: ["Nếu cố định j ở giữa, với mỗi k > j ta cần đếm số i < j có A_i = 2*A_j - A_k.", "Duy trì mảng tần suất leftCnt[val] của các phần tử bên trái j.", "Khi chuyển j sang j+1, chỉ cần tăng ++leftCnt[A[j]]!"],
    editorial: "Cố định $j$ ở giữa giúp giảm từ $O(N^3)$ xuống $O(N^2)$ thời gian và $O(\\max A)$ bộ nhớ.",
    code: `#include <iostream>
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
}`,
  }),
  orig({
    slug: "hsg-olympiad-constant-opt",
    title: "Tối ưu Hằng số & Phép toán Bitset trên Ma trận Kề",
    level: 5,
    topicSlugs: ["cpp-big-o", "hsgqg-strategy-partial"],
    algorithms: ["Bitset Optimization O(N^3 / 64)"],
    prereqs: ["cpp-big-o", "bitmask-mitm"],
    skillGoal: "Đếm tam giác trên đồ thị dày N = 1500 trong < 0.2s bằng std::bitset.",
    statement: "Cho đồ thị vô hướng đơn $N \\le 1500$ đỉnh biểu diễn bằng ma trận kề $0/1$. Đếm số tam giác $(u < v < w)$ đôi một có cạnh nối.",
    inputSpec: "Dòng 1: $N$. $N$ dòng sau: xâu nhị phân độ dài $N$.",
    outputSpec: "Số tam giác.",
    constraints: ["3 <= N <= 1500"],
    sampleIn: "4\n0111\n1010\n1101\n1010\n",
    sampleOut: "2\n",
    hints: ["Với mỗi cạnh (u, v), số đỉnh chung w kề cả u và v là popcount(adj[u] & adj[v]).", "Lưu mỗi hàng ma trận kề bằng std::bitset<1505>.", "Tổng số tam giác bằng tổng số đỉnh chung chia cho 3 (vì mỗi tam giác có 3 cạnh)."],
    editorial: "Phép `(adj[u] & adj[v]).count()` xử lý 64 bit/lệnh CPU, giảm $O(N^3)$ xuống $O(N^3 / 64) \\approx 1.7 \\times 10^7$ lệnh.",
    code: `#include <bitset>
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
}`,
  }),
  orig({
    slug: "hsg-subset-sum-backtrack",
    title: "Đếm tập con có tổng bằng S (Quay lui cắt nhánh)",
    level: 1,
    topicSlugs: ["cpp-recursion-stl"],
    algorithms: ["Recursion", "Backtracking"],
    prereqs: ["cpp-recursion-stl"],
    skillGoal: "Viết hàm đệ quy quay lui sạch với tham chiếu hằng.",
    statement: "Cho mảng $N \\le 20$ số nguyên dương và mục tiêu $S$. Đếm số tập con có tổng đúng bằng $S$.",
    inputSpec: "Dòng 1: $N, S$. Dòng 2: $N$ số nguyên dương.",
    outputSpec: "Số tập con thỏa mãn.",
    constraints: ["1 <= N <= 20", "1 <= S, A_i <= 10^9"],
    sampleIn: "3 5\n2 3 5\n",
    sampleOut: "2\n",
    hints: ["Hàm dfs(idx, curSum) xét 2 nhánh: bỏ qua A[idx] hoặc cộng A[idx].", "Cắt nhánh sớm khi curSum > S.", "Truyền const vector<long long>& a."],
    editorial: "Quay lui $O(2^N)$ với $N \\le 20$.",
    code: `#include <iostream>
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
}`,
  }),
  orig({
    slug: "hsg-hanoi-moves",
    title: "Tháp Hà Nội — In trình tự di chuyển đệ quy",
    level: 1,
    topicSlugs: ["cpp-recursion-stl"],
    algorithms: ["Recursion", "Divide & Conquer"],
    prereqs: ["cpp-recursion-stl"],
    skillGoal: "Hiểu bản chất quy nạp đệ quy chia bài toán N đĩa về N - 1 đĩa.",
    statement: "Cho $N \\le 16$ đĩa đặt tại cột 1 theo thứ tự nhỏ ở trên. Tìm số bước ít nhất $2^N - 1$ và in từng bước chuyển toàn bộ sang cột 3 (dùng cột 2 làm trung gian).",
    inputSpec: "Một số nguyên $N$.",
    outputSpec: "Dòng 1: số bước $K$. $K$ dòng sau: `from to`.",
    constraints: ["1 <= N <= 16"],
    sampleIn: "2\n",
    sampleOut: "3\n1 2\n1 3\n2 3\n",
    hints: ["Để chuyển N đĩa từ A sang C: chuyển N-1 đĩa từ A sang B, chuyển đĩa lớn nhất A -> C, rồi chuyển N-1 đĩa từ B sang C.", "Base case: N == 0 thì return."],
    editorial: "Hàm đệ quy 3 dòng kinh điển với độ phức tạp $O(2^N)$.",
    code: `#include <iostream>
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
}`,
  }),
  orig({
    slug: "hsg-permutation-lex",
    title: "Sinh hoán vị từ điển bằng std::next_permutation",
    level: 2,
    topicSlugs: ["cpp-recursion-stl", "brute-force-enumeration"],
    algorithms: ["STL next_permutation"],
    prereqs: ["cpp-recursion-stl"],
    skillGoal: "Sử dụng std::sort + do...while(next_permutation) liệt kê mọi hoán vị phân biệt.",
    statement: "Cho xâu ký tự độ dài $N \\le 8$. In số lượng và toàn bộ các hoán vị phân biệt theo thứ tự từ điển tăng dần.",
    inputSpec: "Một xâu $S$.",
    outputSpec: "Dòng 1: số hoán vị phân biệt. Các dòng sau: từng hoán vị.",
    constraints: ["1 <= |S| <= 8"],
    sampleIn: "aba\n",
    sampleOut: "3\naab\naba\nbaa\n",
    hints: ["Sắp xếp xâu S tăng dần trước khi gọi next_permutation.", "std::next_permutation tự động bỏ qua hoán vị trùng nhau!"],
    editorial: "`sort` rồi dùng vòng lặp `do { res.push_back(s); } while (next_permutation(s.begin(), s.end()));`.",
    code: `#include <algorithm>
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
}`,
  }),
  orig({
    slug: "hsg-n-queens-count",
    title: "Bài toán N Quân Hậu (Quay lui đánh dấu đường chéo O(1))",
    level: 3,
    topicSlugs: ["cpp-recursion-stl", "brute-force-enumeration"],
    algorithms: ["Backtracking", "Diagonal Indexing"],
    prereqs: ["cpp-recursion-stl"],
    skillGoal: "Kiểm tra đe dọa cột và 2 đường chéo trong O(1) bằng r+c và r-c+n.",
    statement: "Đếm số cách đặt $N$ quân hậu ($N \\le 12$) lên bàn cờ $N \\times N$ sao cho không có 2 quân nào ăn nhau.",
    inputSpec: "Một số nguyên $N$.",
    outputSpec: "Số cách đặt hợp lệ.",
    constraints: ["1 <= N <= 12"],
    sampleIn: "8\n",
    sampleOut: "92\n",
    hints: ["Đặt lần lượt từng hàng r = 0..N-1.", "Các ô trên cùng đường chéo phụ có cùng r + c; đường chéo chính có cùng r - c + N.", "Đánh dấu 3 mảng bool col[], d1[], d2[] rồi quay lui."],
    editorial: "Quay lui từng hàng kết hợp đánh dấu cột & 2 đường chéo trong $O(1)$.",
    code: `#include <iostream>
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
}`,
  }),
  orig({
    slug: "hsg-recursion-stack-trace",
    title: "Lũy thừa nhanh đệ quy & Truy vết độ sâu Call Stack",
    level: 2,
    topicSlugs: ["cpp-recursion-stl"],
    algorithms: ["Divide & Conquer", "Recursion"],
    prereqs: ["cpp-recursion-stl"],
    skillGoal: "Tránh gọi đệ quy 2 lần trùng lặp làm hỏng độ phức tạp từ O(log B) thành O(B).",
    statement: "Tính $A^B \\bmod 10^9+7$ bằng đệ quy chia để trị với $B \\le 10^{18}$. Lưu ý: gọi `pow(a, b/2) * pow(a, b/2)` hai lần sẽ biến thành $O(B)$ — hãy lưu biến `half`!",
    inputSpec: "Hai số $A, B$.",
    outputSpec: "$A^B \\bmod (10^9 + 7)$.",
    constraints: ["0 <= A, B <= 10^18"],
    sampleIn: "2 10\n",
    sampleOut: "1024\n",
    hints: ["Lưu long long half = recPow(a, b / 2) vào 1 biến duy nhất!", "Bình phương half * half % MOD, nếu b lẻ nhân thêm a."],
    editorial: "Chỉ gọi đệ quy 1 nhánh con giúp chiều sâu và tổng số lời gọi đều bằng $O(\\log B)$.",
    code: `#include <iostream>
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
}`,
  }),
  orig({
    slug: "hsg-meet-preview-n20",
    title: "Chia kẹo cân bằng nhất (N <= 20)",
    level: 4,
    topicSlugs: ["cpp-recursion-stl", "bitmask-mitm"],
    algorithms: ["Backtracking", "Subset Partition"],
    prereqs: ["cpp-recursion-stl"],
    skillGoal: "Duyệt toàn bộ 2^N cách chia thành 2 nhóm để tối thiểu hóa chênh lệch tổng.",
    statement: "Cho $N \\le 20$ quả táo có khối lượng $p_i$. Chia thành 2 nhóm sao cho độ chênh lệch tổng khối lượng giữa hai nhóm là NHỎ NHẤT.",
    inputSpec: "Dòng 1: $N$. Dòng 2: $p_1..p_N$.",
    outputSpec: "Chênh lệch nhỏ nhất.",
    constraints: ["1 <= N <= 20", "1 <= p_i <= 10^9"],
    sampleIn: "5\n3 2 7 4 1\n",
    sampleOut: "1\n",
    hints: ["Gọi S là tổng toàn bộ các quả táo.", "Với mỗi tập con có tổng s1, nhóm kia có tổng S - s1 -> chênh lệch |S - 2*s1|.", "Duyệt đệ quy hoặc bitmask 2^N tìm min |S - 2*s1|."],
    editorial: "Đệ quy 2 nhánh $O(2^N)$ với $N \\le 20$ (~10^6 thao tác).",
    code: `#include <algorithm>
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
}`,
  }),
  orig({
    slug: "hsg-diff-array-lights",
    title: "Bật tắt dãy đèn đường bằng Mảng hiệu",
    level: 1,
    topicSlugs: ["prefix-sum-diff"],
    algorithms: ["Difference Array"],
    prereqs: ["prefix-sum-diff"],
    skillGoal: "Dùng Difference Array đếm số đèn được chiếu sáng ít nhất K lần trong O(N + Q).",
    statement: "Có $N$ vị trí từ $1..N$ và $Q$ bóng đèn chiếu sáng đoạn $[L_i, R_i]$. Đếm số vị trí được ít nhất $K$ bóng đèn chiếu tới.",
    inputSpec: "Dòng 1: $N, Q, K$. $Q$ dòng: $L_i, R_i$.",
    outputSpec: "Số vị trí thỏa mãn.",
    constraints: ["1 <= N, Q <= 2×10^5", "1 <= K <= Q"],
    sampleIn: "6 3 2\n1 4\n2 5\n4 6\n",
    sampleOut: "3\n",
    hints: ["Cộng +1 tại diff[L] và -1 tại diff[R + 1].", "Tính tổng tiền tố của diff để biết số bóng đèn phủ mỗi vị trí i."],
    editorial: "Difference Array $O(N + Q)$.",
    code: `#include <iostream>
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
}`,
  }),
  orig({
    slug: "hsg-prefix-2d-forest",
    title: "Đếm cây trong Khu rừng 2D (Prefix Sum 2D)",
    level: 2,
    topicSlugs: ["prefix-sum-diff"],
    algorithms: ["2D Prefix Sum", "Inclusion-Exclusion"],
    prereqs: ["prefix-sum-diff"],
    skillGoal: "Cài đặt thành thạo Prefix Sum 2D trả lời truy vấn hình chữ nhật trong O(1).",
    statement: "Cho bản đồ rừng $N \\times N$ gồm `*` (có cây) và `.` (trống) cùng $Q$ truy vấn đếm số cây trong hình chữ nhật $(r_1, c_1) \\to (r_2, c_2)$.",
    inputSpec: "Dòng 1: $N, Q$. $N$ dòng bản đồ. $Q$ dòng: $r_1, c_1, r_2, c_2$.",
    outputSpec: "$Q$ dòng kết quả.",
    constraints: ["1 <= N <= 1000", "1 <= Q <= 2×10^5"],
    sampleIn: "4 2\n.*..\n*.**\n**..\n****\n2 2 3 4\n1 1 4 4\n",
    sampleOut: "3\n10\n",
    hints: ["P[r][c] = (g[r][c]=='*') + P[r-1][c] + P[r][c-1] - P[r-1][c-1].", "Sum = P[r2][c2] - P[r1-1][c2] - P[r2][c1-1] + P[r1-1][c1-1]."],
    editorial: "Prefix Sum 2D $O(N^2 + Q)$.",
    code: `#include <iostream>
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
}`,
  }),
  orig({
    slug: "hsg-subarray-divisible-k",
    title: "Đếm đoạn con có tổng chia hết cho N",
    level: 3,
    topicSlugs: ["prefix-sum-diff", "prefix-sum-hashmap"],
    algorithms: ["Prefix Sum Modulo", "Counting"],
    prereqs: ["prefix-sum-diff"],
    skillGoal: "Kết hợp Prefix Sum với đồng dư chuẩn hóa dương ((pref % n) + n) % n.",
    statement: "Cho mảng $N$ số nguyên (có thể âm). Đếm số đoạn con liên tiếp có tổng chia hết cho $N$.",
    inputSpec: "Dòng 1: $N$. Dòng 2: $N$ số nguyên.",
    outputSpec: "Số đoạn con chia hết cho $N$.",
    constraints: ["1 <= N <= 2×10^5", "-10^9 <= A_i <= 10^9"],
    sampleIn: "5\n3 1 2 7 4\n",
    sampleOut: "1\n",
    hints: ["Sum(l, r) chia hết cho N ⇔ P[r] ≡ P[l-1] (mod N).", "Chuẩn hóa số dư âm về [0, N-1] bằng ((pref % n) + n) % n.", "Mỗi nhóm có c số dư trùng nhau đóng góp c*(c-1)/2 đoạn."],
    editorial: "Đếm tần suất số dư của `P[0..N]` mod `N` trong $O(N)$.",
    code: `#include <iostream>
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
}`,
  }),
  orig({
    slug: "hsg-max-overlap-events",
    title: "Số lượng khách có mặt đồng thời tối đa (Sweep Line / Diff)",
    level: 3,
    topicSlugs: ["prefix-sum-diff", "sweep-line"],
    algorithms: ["Sweep Line", "Event Sorting"],
    prereqs: ["prefix-sum-diff", "sorting-compression"],
    skillGoal: "Mở rộng Difference Array sang tọa độ lớn 10^9 bằng sự kiện (time, +1/-1).",
    statement: "Có $N$ vị khách đến vào thời điểm $a_i$ và rời đi tại $b_i$ ($a_i, b_i \\le 10^9$, đôi một khác nhau). Tìm số khách có mặt trong nhà hàng nhiều nhất tại cùng một thời điểm.",
    inputSpec: "Dòng 1: $N$. $N$ dòng: $a_i, b_i$.",
    outputSpec: "Số khách tối đa.",
    constraints: ["1 <= N <= 2×10^5", "1 <= a_i < b_i <= 10^9"],
    sampleIn: "3\n5 8\n2 4\n3 9\n",
    sampleOut: "2\n",
    hints: ["Vì tọa độ tới 10^9, không tạo mảng diff[] trực tiếp được.", "Đẩy sự kiện {a_i, +1} và {b_i, -1} vào vector rồi sort theo thời gian!", "Cộng dồn số khách hiện tại và lấy max."],
    editorial: "Sweep Line $O(N \\log N)$ — chính là dạng nén tọa độ của Difference Array!",
    code: `#include <algorithm>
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
}`,
  }),
  orig({
    slug: "hsg-prefix-xor-queries",
    title: "Truy vấn XOR trên đoạn tĩnh O(1)",
    level: 2,
    topicSlugs: ["prefix-sum-diff"],
    algorithms: ["Prefix XOR"],
    prereqs: ["prefix-sum-diff"],
    skillGoal: "Vận dụng tính chất tự nghịch đảo x ^ x = 0 của phép XOR để xây Prefix XOR.",
    statement: "Cho mảng $N$ số nguyên và $Q$ truy vấn tính $A_L \\oplus A_{L+1} \\oplus \\dots \\oplus A_R$.",
    inputSpec: "Dòng 1: $N, Q$. Dòng 2: $N$ số. $Q$ dòng: $L, R$.",
    outputSpec: "$Q$ dòng kết quả.",
    constraints: ["1 <= N, Q <= 2×10^5"],
    sampleIn: "5 2\n3 2 4 5 1\n2 4\n1 5\n",
    sampleOut: "3\n1\n",
    hints: ["px[i] = px[i-1] ^ a[i].", "XOR(L, R) = px[R] ^ px[L - 1] vì đoạn 1..L-1 tự triệt tiêu!"],
    editorial: "Prefix XOR $O(N + Q)$.",
    code: `#include <iostream>
#include <vector>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, q; if (!(cin >> n >> q)) return 0;
    vector<int> px(n + 1, 0);
    for (int i = 1; i <= n; ++i) { int x; cin >> x; px[i] = px[i - 1] ^ x; }
    while (q--) { int l, r; cin >> l >> r; cout << (px[r] ^ px[l - 1]) << '\\n'; }
    return 0;
}`,
  }),
  orig({
    slug: "hsg-2d-diff-submatrix",
    title: "Cập nhật cộng Hình chữ nhật 2D (2D Difference Array)",
    level: 4,
    topicSlugs: ["prefix-sum-diff"],
    algorithms: ["2D Difference Array"],
    prereqs: ["prefix-sum-diff"],
    skillGoal: "Thực hiện Q lệnh cộng +V lên hình chữ nhật con 2D trong O(1) mỗi lệnh.",
    statement: "Cho bảng $N \\times M$ ban đầu bằng 0 và $Q$ lệnh cộng $+V$ vào toàn bộ hình chữ nhật $(r_1, c_1) \\to (r_2, c_2)$. In giá trị lớn nhất trên bảng sau $Q$ lệnh.",
    inputSpec: "Dòng 1: $N, M, Q$. $Q$ dòng: $r_1, c_1, r_2, c_2, V$.",
    outputSpec: "Giá trị lớn nhất trên bảng.",
    constraints: ["1 <= N, M <= 1000", "1 <= Q <= 2×10^5"],
    sampleIn: "3 3 2\n1 1 2 2 5\n2 2 3 3 4\n",
    sampleOut: "9\n",
    hints: ["Cộng +V tại (r1, c1), trừ V tại (r2+1, c1) và (r1, c2+1), cộng bù +V tại (r2+1, c2+1).", "Tính 2D Prefix Sum một lượt duy nhất ở cuối để khôi phục bảng."],
    editorial: "2D Difference Array $O(Q + N \\cdot M)$.",
    code: `#include <algorithm>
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
}`,
  }),

  // ============== BINARY SEARCH & TWO POINTERS & NUMBER THEORY ORIGINALS ==============
  orig({
    slug: "hsg-bs-range-count",
    title: "Đếm phần tử trong đoạn giá trị [L, R]",
    level: 1,
    topicSlugs: ["binary-search", "binary-search-answer"],
    algorithms: ["Sorting", "lower_bound / upper_bound"],
    prereqs: ["binary-search"],
    skillGoal: "Dùng upper_bound - lower_bound trả lời Q truy vấn đếm trong đoạn [L, R].",
    statement: "Cho mảng $N$ số nguyên và $Q$ truy vấn $[L, R]$. Đếm số phần tử $A_i$ thỏa $L \\le A_i \\le R$.",
    inputSpec: "Dòng 1: $N, Q$. Dòng 2: $N$ số. $Q$ dòng: $L, R$.",
    outputSpec: "$Q$ dòng kết quả.",
    constraints: ["1 <= N, Q <= 2×10^5"],
    sampleIn: "5 2\n10 1 10 3 4\n2 9\n10 10\n",
    sampleOut: "2\n2\n",
    hints: ["Sắp xếp mảng tăng dần.", "Dùng upper_bound(R) - lower_bound(L)."],
    editorial: "Sort $O(N \\log N)$, mỗi truy vấn $O(\\log N)$.",
    code: `#include <algorithm>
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
}`,
  }),
  orig({
    slug: "hsg-bs-sqrt-precision",
    title: "Căn bậc hai số thực bằng Binary Search cố định vòng lặp",
    level: 2,
    topicSlugs: ["binary-search"],
    algorithms: ["Real-valued Binary Search"],
    prereqs: ["binary-search"],
    skillGoal: "Dùng vòng lặp cố định 80 bước thay vì while(hi - lo > eps) tránh lặp vô hạn số thực.",
    statement: "Cho số thực $X \\in [0, 10^{12}]$. Tính $\\sqrt{X}$ chính xác đến 6 chữ số thập phân bằng tìm kiếm nhị phân.",
    inputSpec: "Một số thực $X$.",
    outputSpec: "Giá trị $\\sqrt{X}$ in 6 chữ số sau dấu phẩy.",
    constraints: ["0 <= X <= 10^12"],
    sampleIn: "2\n",
    sampleOut: "1.414214\n",
    hints: ["Đặt lo = 0, hi = max(1.0, X) (nhớ trường hợp X < 1 thì sqrt(X) > X!).", "Lặp cố định 80 lần: mid = (lo + hi) / 2."],
    editorial: "Chú ý đặt `hi = max(1.0, X)` cho trường hợp $0 < X < 1$ và lặp cố định 80 bước.",
    code: `#include <algorithm>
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
}`,
  }),
  orig({
    slug: "hsg-bs-rotated-array",
    title: "Tìm phần tử nhỏ nhất trong mảng tăng dần bị xoay vòng",
    level: 3,
    topicSlugs: ["binary-search"],
    algorithms: ["Binary Search on Pivot"],
    prereqs: ["binary-search"],
    skillGoal: "So sánh A[mid] với A[hi] để xác định nửa mảng chứa điểm gãy xoay vòng.",
    statement: "Cho mảng gồm $N$ số đôi một phân biệt vốn tăng dần nhưng đã bị xoay vòng sang phải $k$ lần. Tìm giá trị nhỏ nhất trong $O(\\log N)$.",
    inputSpec: "Dòng 1: $N$. Dòng 2: $N$ số.",
    outputSpec: "Giá trị nhỏ nhất.",
    constraints: ["1 <= N <= 2×10^5"],
    sampleIn: "7\n4 5 6 7 0 1 2\n",
    sampleOut: "0\n",
    hints: ["Phần tử nhỏ nhất nằm ở đầu đoạn tăng thứ hai.", "Nếu A[mid] > A[hi] -> điểm nhỏ nhất chắc chắn nằm bên phải mid (lo = mid + 1).", "Ngược lại nằm ở [lo..mid] (hi = mid)."],
    editorial: "So sánh `a[mid]` với `a[hi]` tách thành 2 miền đơn điệu `TTT...FFF` chuẩn mực.",
    code: `#include <iostream>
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
}`,
  }),
  orig({
    slug: "hsg-bs-kth-pair-sum",
    title: "Tìm tổng cặp nhỏ thứ K giữa hai mảng (Binary Search + Two Pointers)",
    level: 5,
    topicSlugs: ["binary-search", "binary-search-answer"],
    algorithms: ["Binary Search on Answer", "Two Pointers"],
    prereqs: ["binary-search-answer", "two-pointers-sliding-window"],
    skillGoal: "Kết hợp Binary Search on Answer với Two Pointers O(N) đếm cặp tổng <= X.",
    statement: "Cho hai mảng $A, B$ độ dài $N \\le 10^5$ và số $K$ ($1 \\le K \\le N^2$). Tìm giá trị nhỏ thứ $K$ trong $N^2$ tổng $A_i + B_j$.",
    inputSpec: "Dòng 1: $N, K$. Dòng 2: mảng $A$. Dòng 3: mảng $B$.",
    outputSpec: "Tổng nhỏ thứ $K$.",
    constraints: ["1 <= N <= 10^5", "1 <= K <= N^2", "1 <= A_i, B_i <= 10^9"],
    sampleIn: "3 4\n1 3 5\n2 4 6\n",
    sampleOut: "7\n",
    hints: ["Sắp xếp cả A và B tăng dần.", "Chặt nhị phân đáp án X: đếm số cặp (i, j) có A[i] + B[j] <= X trong O(N) bằng Two Pointers!", "Tìm X nhỏ nhất có số cặp <= X đạt >= K."],
    editorial: "Sort 2 mảng rồi chặt nhị phân trên `[A[0]+B[0], A[n-1]+B[n-1]]` với hàm đếm Two Pointers $O(N)$ -> tổng $O(N \\log(\\max V))$.",
    code: `#include <algorithm>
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
}`,
  }),
  orig({
    slug: "hsg-tp-at-most-k-distinct",
    title: "Đoạn con dài nhất có tối đa K giá trị phân biệt",
    level: 2,
    topicSlugs: ["two-pointers-sliding-window"],
    algorithms: ["Sliding Window", "Frequency Map"],
    prereqs: ["two-pointers-sliding-window"],
    skillGoal: "Duy trì số giá trị phân biệt trong cửa sổ trượt bằng map/mảng tần suất.",
    statement: "Cho mảng $N$ số nguyên và số $K$. Tìm độ dài đoạn con liên tiếp dài nhất chứa không quá $K$ giá trị phân biệt.",
    inputSpec: "Dòng 1: $N, K$. Dòng 2: $N$ số.",
    outputSpec: "Độ dài đoạn dài nhất.",
    constraints: ["1 <= K <= N <= 2×10^5"],
    sampleIn: "5 2\n1 2 3 1 1\n",
    sampleOut: "3\n",
    hints: ["Dùng map<int, int> freq lưu tần suất phần tử trong [l, r].", "Khi freq.size() > K, giảm freq[a[l]] và erase nếu về 0 rồi tăng l."],
    editorial: "Sliding Window + `map` chạy $O(N \\log N)$ (hoặc $O(N)$ sau rời rạc hóa).",
    code: `#include <algorithm>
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
}`,
  }),
  orig({
    slug: "hsg-tp-shortest-subarray-ge-s",
    title: "Đoạn con ngắn nhất có tổng >= S",
    level: 2,
    topicSlugs: ["two-pointers-sliding-window"],
    algorithms: ["Sliding Window"],
    prereqs: ["two-pointers-sliding-window"],
    skillGoal: "Co biên trái L tối đa khi tổng đã đạt >= S để tối thiểu hóa độ dài đoạn.",
    statement: "Cho mảng $N$ số nguyên DƯƠNG và mục tiêu $S$. Tìm độ dài đoạn con liên tiếp NGẮN NHẤT có tổng $\\ge S$ (hoặc `0` nếu không có).",
    inputSpec: "Dòng 1: $N, S$. Dòng 2: $N$ số nguyên dương.",
    outputSpec: "Độ dài ngắn nhất hoặc `0`.",
    constraints: ["1 <= N <= 2×10^5", "1 <= S <= 10^{14}"],
    sampleIn: "6 7\n2 3 1 2 4 3\n",
    sampleOut: "2\n",
    hints: ["Khi mở rộng r làm sum >= S, liên tục cập nhật best = min(best, r - l + 1) và thu hẹp l chừng nào sum vẫn >= S."],
    editorial: "Cửa sổ trượt $O(N)$.",
    code: `#include <algorithm>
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
}`,
  }),
  orig({
    slug: "hsg-tp-merge-sorted",
    title: "Trộn hai mảng đã sắp xếp trong O(N + M)",
    level: 1,
    topicSlugs: ["two-pointers-sliding-window"],
    algorithms: ["Two Pointers Merge"],
    prereqs: ["two-pointers-sliding-window"],
    skillGoal: "Cài đặt bước trộn nền tảng của Merge Sort trong O(N + M).",
    statement: "Cho hai mảng tăng dần $A$ ($N$ phần tử) và $B$ ($M$ phần tử). Trộn thành một mảng tăng dần duy nhất.",
    inputSpec: "Dòng 1: $N, M$. Dòng 2: $A$. Dòng 3: $B$.",
    outputSpec: "$N + M$ số tăng dần.",
    constraints: ["1 <= N, M <= 2×10^5"],
    sampleIn: "3 4\n1 4 9\n2 3 5 10\n",
    sampleOut: "1 2 3 4 5 9 10\n",
    hints: ["Dùng 2 chỉ số i = 0, j = 0 so sánh A[i] và B[j].", "Đẩy phần tử nhỏ hơn vào kết quả rồi tăng chỉ số tương ứng."],
    editorial: "Two Pointers trộn tuyến tính $O(N + M)$.",
    code: `#include <iostream>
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
}`,
  }),
  orig({
    slug: "hsg-tp-count-pairs-diff",
    title: "Đếm số cặp có hiệu không vượt quá D",
    level: 3,
    topicSlugs: ["two-pointers-sliding-window"],
    algorithms: ["Sorting", "Two Pointers"],
    prereqs: ["two-pointers-sliding-window"],
    skillGoal: "Đếm số cặp (i < j) thỏa |A[i] - A[j]| <= D trong O(N log N).",
    statement: "Cho $N$ số nguyên và ngưỡng $D$. Đếm số cặp chỉ số $(i < j)$ sao cho $|A_i - A_j| \\le D$.",
    inputSpec: "Dòng 1: $N, D$. Dòng 2: $N$ số.",
    outputSpec: "Số cặp thỏa mãn.",
    constraints: ["1 <= N <= 2×10^5", "0 <= D <= 10^9"],
    sampleIn: "5 2\n1 5 3 4 2\n",
    sampleOut: "7\n",
    hints: ["Sắp xếp mảng tăng dần.", "Với mỗi r, dịch l lên sao cho a[r] - a[l] <= D -> có thêm (r - l) cặp hợp lệ kết thúc ở r!"],
    editorial: "Sort + Two Pointers $O(N \\log N)$.",
    code: `#include <algorithm>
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
}`,
  }),
  orig({
    slug: "hsg-tp-three-arrays-closest",
    title: "Bộ ba phần tử gần nhau nhất từ 3 mảng (3 Pointers)",
    level: 4,
    topicSlugs: ["two-pointers-sliding-window"],
    algorithms: ["Three Pointers", "Sorting"],
    prereqs: ["two-pointers-sliding-window"],
    skillGoal: "Tổng quát hóa Two Pointers lên 3 mảng: luôn tiến con trỏ đang đứng ở giá trị nhỏ nhất.",
    statement: "Cho 3 mảng $A, B, C$ có $N$ phần tử. Chọn mỗi mảng 1 phần tử $(x, y, z)$ sao cho $\\max(x, y, z) - \\min(x, y, z)$ là nhỏ nhất.",
    inputSpec: "Dòng 1: $N$. 3 dòng sau: mảng $A, B, C$.",
    outputSpec: "Độ lệch nhỏ nhất.",
    constraints: ["1 <= N <= 10^5"],
    sampleIn: "3\n1 10 20\n4 12 25\n9 14 21\n",
    sampleOut: "4\n",
    hints: ["Sắp xếp cả 3 mảng tăng dần và đặt 3 con trỏ i, j, k = 0.", "Tại mỗi bước, cách duy nhất có cơ hội giảm (max - min) là tăng con trỏ của phần tử ĐANG NHỎ NHẤT!"],
    editorial: "Ba con trỏ chạy tổng tối đa $3N$ bước -> $O(N \\log N)$ do bước sắp xếp.",
    code: `#include <algorithm>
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
}`,
  }),

  // ============== NUMBER THEORY ORIGINALS ==============
  orig({
    slug: "hsg-sieve-prime-count",
    title: "Đếm số nguyên tố trong [1..N] bằng Sàng Eratosthenes",
    level: 1,
    topicSlugs: ["number-theory-mod", "number-theory-sieve"],
    algorithms: ["Sieve of Eratosthenes"],
    prereqs: ["number-theory-sieve"],
    skillGoal: "Cài đặt Sàng Eratosthenes O(N log log N) bắt đầu đánh dấu từ i * i.",
    statement: "Cho $N \\le 10^7$. Đếm số lượng số nguyên tố không vượt quá $N$.",
    inputSpec: "Một số nguyên $N$.",
    outputSpec: "Số lượng số nguyên tố $\\le N$.",
    constraints: ["1 <= N <= 10^7"],
    sampleIn: "20\n",
    sampleOut: "8\n",
    hints: ["Dùng vector<char> isPrime(n + 1, 1) (tránh vector<bool> chậm hơn chút ở một số thao tác).", "Chỉ lặp i đến i * i <= n và đánh dấu bội từ j = i * i."],
    editorial: "Sàng Eratosthenes $O(N \\log \\log N)$ xử lý $N = 10^7$ trong ~0.08 giây.",
    code: `#include <iostream>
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
}`,
  }),
  orig({
    slug: "hsg-ncr-mod-queries",
    title: "Truy vấn tổ hợp C(n, k) mod (10^9 + 7) trong O(1)",
    level: 2,
    topicSlugs: ["number-theory-mod", "combinatorics-probability"],
    algorithms: ["Precomputed Factorials", "Fermat Inverse"],
    prereqs: ["number-theory-mod"],
    skillGoal: "Tiền xử lý mảng fact[] và invFact[] trong O(N) để trả lời Q truy vấn C(n, k) trong O(1).",
    statement: "Cho $Q \\le 2 \\times 10^5$ truy vấn gồm $(n, k)$ với $0 \\le k \\le n \\le 10^6$. Tính $C_n^k \\bmod (10^9 + 7)$.",
    inputSpec: "Dòng 1: $Q$. $Q$ dòng sau: $n, k$.",
    outputSpec: "$Q$ dòng kết quả.",
    constraints: ["1 <= Q <= 2×10^5", "0 <= k <= n <= 10^6"],
    sampleIn: "3\n5 2\n10 3\n6 0\n",
    sampleOut: "10\n120\n1\n",
    hints: ["Tính fact[i] = fact[i-1] * i % MOD.", "Chỉ cần tính 1 lần invFact[MAX] = modPow(fact[MAX], MOD - 2), rồi tính ngược invFact[i-1] = invFact[i] * i % MOD trong O(N)!"],
    editorial: "Tiền xử lý tuyến tính $O(N)$ cực đẹp và trả lời mỗi truy vấn trong $O(1)$.",
    code: `#include <iostream>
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
}`,
  }),
  orig({
    slug: "hsg-gcd-lcm-safe",
    title: "GCD & LCM an toàn chống tràn số 64-bit",
    level: 1,
    topicSlugs: ["number-theory-mod", "number-theory-sieve"],
    algorithms: ["Euclidean Algorithm", "Overflow-safe LCM"],
    prereqs: ["number-theory-mod"],
    skillGoal: "Dùng std::gcd của C++17 và công thức (a / gcd(a, b)) * b.",
    statement: "Cho $a, b \\le 10^9$. Tính $\\gcd(a, b)$ và $\\text{lcm}(a, b)$.",
    inputSpec: "Hai số nguyên dương $a, b$.",
    outputSpec: "Hai số $\\gcd(a, b)$ và $\\text{lcm}(a, b)$.",
    constraints: ["1 <= a, b <= 10^9"],
    sampleIn: "12 18\n",
    sampleOut: "6 36\n",
    hints: ["C++17 có sẵn std::gcd trong header <numeric>.", "Luôn chia trước khi nhân: (a / g) * b."],
    editorial: "Thuật toán Euclid $O(\\log \\min(a, b))$.",
    code: `#include <iostream>
#include <numeric>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    long long a, b; if (!(cin >> a >> b)) return 0;
    long long g = gcd(a, b);
    cout << g << ' ' << (a / g) * b << '\\n';
    return 0;
}`,
  }),
  orig({
    slug: "hsg-spf-factorization",
    title: "Phân tích thừa số nguyên tố siêu tốc O(log X) bằng Sàng SPF",
    level: 3,
    topicSlugs: ["number-theory-mod", "number-theory-sieve"],
    algorithms: ["Smallest Prime Factor Sieve"],
    prereqs: ["number-theory-sieve"],
    skillGoal: "Tiền xử lý ước nguyên tố nhỏ nhất spf[x] để phân tích Q = 10^5 số trong O(Q log X).",
    statement: "Cho $Q \\le 10^5$ số nguyên dương $X \\le 10^6$. Với mỗi số, đếm số ước nguyên tố phân biệt của $X$.",
    inputSpec: "Dòng 1: $Q$. $Q$ dòng sau: $X$.",
    outputSpec: "$Q$ dòng kết quả.",
    constraints: ["1 <= Q <= 10^5", "2 <= X <= 10^6"],
    sampleIn: "3\n12\n30\n17\n",
    sampleOut: "2\n3\n1\n",
    hints: ["Sàng spf[i] lưu ước nguyên tố nhỏ nhất của i.", "Để phân tích x, lặp p = spf[x] rồi chia hết mọi thừa số p trong x -> chỉ tốn <= 20 bước!"],
    editorial: "Sàng SPF $O(M \\log \\log M)$ + phân tích $O(Q \\log M)$.",
    code: `#include <iostream>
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
}`,
  }),
  orig({
    slug: "hsg-mod-big-mul-128",
    title: "Lũy thừa Modulo lớn M <= 10^18 bằng __int128",
    level: 4,
    topicSlugs: ["number-theory-mod"],
    algorithms: ["__int128 Modular Multiplication", "Binary Exponentiation"],
    prereqs: ["number-theory-mod"],
    skillGoal: "Tránh tràn 64-bit khi modulo M lên tới 10^18 (nền tảng kiểm tra nguyên tố Miller-Rabin).",
    statement: "Cho 3 số nguyên không âm $A, B, M$ ($1 \\le M \\le 10^{18}$). Tính $A^B \\bmod M$.",
    inputSpec: "Ba số $A, B, M$.",
    outputSpec: "$A^B \\bmod M$.",
    constraints: ["0 <= A, B <= 10^18", "1 <= M <= 10^18"],
    sampleIn: "1000000000000 2 1000000000000000003\n",
    sampleOut: "999999999999999997\n",
    hints: ["Khi M = 10^18, tích (a * b) đạt 10^36 vượt xa long long (9×10^18)!", "Trên GCC 64-bit C++17, dùng (long long)((__int128)a * b % m)."],
    editorial: "Phép nhân 128-bit `(__int128)` tính chính xác trong $O(1)$.",
    code: `#include <iostream>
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
}`,
  }),
  orig({
    slug: "hsg-fermat-tower-edge",
    title: "Tổng cấp số nhân modulo (1 + a + a^2 + ... + a^n) mod M (M bất kỳ)",
    level: 5,
    topicSlugs: ["number-theory-mod"],
    algorithms: ["Divide & Conquer Geometric Series"],
    prereqs: ["number-theory-mod"],
    skillGoal: "Tính tổng cấp số nhân modulo M hợp số (không tồn tại nghịch đảo của a - 1) trong O(log N).",
    statement: "Cho $a, n, M$ ($M$ KHÔNG nhất thiết nguyên tố, $n \\le 10^{18}$). Tính $S(n) = (1 + a + a^2 + \\dots + a^{n-1}) \\bmod M$.",
    inputSpec: "Ba số $a, n, M$.",
    outputSpec: "$S(n) \\bmod M$.",
    constraints: ["1 <= a, n <= 10^18", "1 <= M <= 10^9"],
    sampleIn: "2 5 100\n",
    sampleOut: "31\n",
    hints: ["Không thể dùng công thức (a^n - 1)/(a - 1) khi gcd(a - 1, M) > 1!", "Chia đôi số hạng: S(2k) = S(k) * (1 + a^k), và S(2k + 1) = 1 + a * S(2k)!", "Đệ quy trả về cặp {S(n), a^n} trong O(log n)."],
    editorial: "Chia để trị đồng thời cặp `(S(n), a^n)` trong $O(\\log n)$ hoạt động với MỌI modulo $M$.",
    code: `#include <iostream>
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
}`,
  }),

  // ============== PHASE 2-3 ORIGINALS ==============
  orig({
    slug: "hsg-bsa-aggressive-cows",
    title: "Bố trí Trạm phát sóng xa nhau nhất (Max-of-Min)",
    level: 2,
    topicSlugs: ["binary-search-answer"],
    algorithms: ["Binary Search on Answer", "Greedy Placement"],
    prereqs: ["binary-search-answer"],
    skillGoal: "Dạng bài đối ngẫu Max-of-Min: chặt nhị phân tìm khoảng cách tối thiểu lớn nhất.",
    statement: "Cho $N$ vị trí $x_i$ trên trục số và $C$ trạm phát sóng. Đặt $C$ trạm vào $C$ vị trí sao cho khoảng cách nhỏ nhất giữa 2 trạm bất kỳ là LỚN NHẤT.",
    inputSpec: "Dòng 1: $N, C$. Dòng 2: $N$ tọa độ $x_i$.",
    outputSpec: "Khoảng cách nhỏ nhất lớn nhất có thể.",
    constraints: ["2 <= C <= N <= 2×10^5", "0 <= x_i <= 10^9"],
    sampleIn: "5 3\n1 2 8 4 9\n",
    sampleOut: "3\n",
    hints: ["Sắp xếp x[] tăng dần.", "Với ngưỡng D: tham lam đặt trạm đầu tại x[0], mỗi trạm sau đặt tại vị trí đầu tiên >= last + D.", "Chặt nhị phân tìm D lớn nhất (nhớ làm tròn LÊN mid = lo + (hi - lo + 1)/2!)."],
    editorial: "Sort + Binary Search on Answer $O(N \\log(\\max X))$.",
    code: `#include <algorithm>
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
}`,
  }),
  orig({
    slug: "hsg-bsa-rope-cutting-real",
    title: "Cắt K đoạn dây dài nhất (Real Binary Search on Answer)",
    level: 2,
    topicSlugs: ["binary-search-answer"],
    algorithms: ["Real Binary Search on Answer"],
    prereqs: ["binary-search-answer"],
    skillGoal: "Chặt nhị phân trên đáp án số thực với 80 bước lặp cố định.",
    statement: "Cho $N$ sợi dây độ dài $a_i$. Cắt ra ít nhất $K$ đoạn dây bằng nhau (không được nối dây). Tìm độ dài lớn nhất mỗi đoạn (chính xác 6 chữ số thập phân).",
    inputSpec: "Dòng 1: $N, K$. Dòng 2: $a_1..a_N$.",
    outputSpec: "Độ dài lớn nhất (6 chữ số thập phân).",
    constraints: ["1 <= N, K <= 10^5", "1 <= a_i <= 10^7"],
    sampleIn: "4 11\n802 743 457 539\n",
    sampleOut: "200.500000\n",
    hints: ["Với độ dài L, tổng số đoạn cắt được là Σ floor(a[i] / L).", "Chạy đúng 80 vòng lặp chia đôi [0, max(a)]."],
    editorial: "Chặt nhị phân số thực 80 bước trong $O(80 \\cdot N)$.",
    code: `#include <algorithm>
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
}`,
  }),
  orig({
    slug: "hsg-bsa-kth-multiplication",
    title: "Số nhỏ thứ K trong bảng cửu chương N × N",
    level: 4,
    topicSlugs: ["binary-search-answer"],
    algorithms: ["Binary Search on Answer", "Math Counting"],
    prereqs: ["binary-search-answer"],
    skillGoal: "Đếm nhanh trong O(N) số phần tử <= X trong bảng tích i * j (1 <= i, j <= N).",
    statement: "Cho bảng cửu chương kích thước $N \\times N$ ($N \\le 10^6$, $N$ lẻ), ô $(i, j)$ có giá trị $i \\cdot j$. Tìm số nhỏ thứ $K$ (trung vị là $K = (N^2 + 1)/2$).",
    inputSpec: "Hai số $N, K$.",
    outputSpec: "Giá trị nhỏ thứ $K$.",
    constraints: ["1 <= N <= 10^6", "1 <= K <= N^2"],
    sampleIn: "3 5\n",
    sampleOut: "3\n",
    hints: ["Ở hàng thứ i, các phần tử là i, 2i, ..., Ni.", "Số phần tử <= X ở hàng i bằng min(N, X / i)!", "Tổng đếm chạy trong O(N) -> tổng thuật toán O(N log(N^2))."],
    editorial: "Chặt nhị phân trên `[1, N*N]` với hàm đếm `Σ min(N, mid / i)`.",
    code: `#include <algorithm>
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
}`,
  }),
  orig({
    slug: "hsg-bsa-min-max-edge-path",
    title: "Đường đi có cạnh lớn nhất nhỏ nhất (Binary Search + BFS)",
    level: 4,
    topicSlugs: ["binary-search-answer", "dfs-bfs-components"],
    algorithms: ["Binary Search on Answer", "BFS"],
    prereqs: ["binary-search-answer", "dfs-bfs-components"],
    skillGoal: "Kết hợp Chặt nhị phân trên đáp án với kiểm tra liên thông đồ thị BFS.",
    statement: "Cho đồ thị vô hướng có trọng số $N$ đỉnh, $M$ cạnh. Tìm đường đi từ 1 tới $N$ sao cho trọng số cạnh LỚN NHẤT trên đường đi là NHỎ NHẤT có thể.",
    inputSpec: "Dòng 1: $N, M$. $M$ cạnh $u, v, w$.",
    outputSpec: "Trọng số cạnh lớn nhất nhỏ nhất, hoặc `-1`.",
    constraints: ["2 <= N <= 10^5", "1 <= M <= 2×10^5", "1 <= w <= 10^9"],
    sampleIn: "4 4\n1 2 5\n2 4 2\n1 3 3\n3 4 4\n",
    sampleOut: "4\n",
    hints: ["Nếu chỉ được đi qua các cạnh có w <= mid, liệu 1 và N có liên thông không?", "Kiểm tra bằng BFS trong O(N + M) -> tổng O((N+M) log W)."],
    editorial: "Binary Search on Answer + BFS (hoặc dùng Kruskal DSU dừng ngay khi `find(1) == find(n)`!).",
    code: `#include <algorithm>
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
}`,
  }),
  orig({
    slug: "hsg-bsa-subarray-avg",
    title: "Trung bình cộng lớn nhất của đoạn độ dài >= L (Olympic)",
    level: 5,
    topicSlugs: ["binary-search-answer", "prefix-sum-diff"],
    algorithms: ["Binary Search on Answer", "Prefix Sum Transformation"],
    prereqs: ["binary-search-answer", "prefix-sum-diff"],
    skillGoal: "Biến đổi bất đẳng thức trung bình cộng >= X thành tồn tại đoạn tổng >= 0 sau khi trừ X.",
    statement: "Cho mảng $N$ số nguyên và độ dài tối thiểu $L$. Tìm trung bình cộng lớn nhất của một đoạn con liên tiếp có độ dài $\\ge L$ (in 4 chữ số thập phân).",
    inputSpec: "Dòng 1: $N, L$. Dòng 2: $A_1..A_N$.",
    outputSpec: "Trung bình cộng lớn nhất (4 chữ số thập phân).",
    constraints: ["1 <= L <= N <= 10^5", "0 <= A_i <= 10^6"],
    sampleIn: "5 2\n1 5 4 2 3\n",
    sampleOut: "4.5000\n",
    hints: ["Trung bình đoạn [l, r] >= X ⇔ Σ_{i=l..r} (A[i] - X) >= 0!", "Đặt B[i] = A[i] - X và tính Prefix Sum P[i] của B.", "Kiểm tra xem có r >= L sao cho P[r] - min_{0 <= j <= r - L} P[j] >= 0 trong O(N)!"],
    editorial: "Biến đổi thương thành hiệu + Prefix Min + Binary Search 60 bước đạt $O(60 \\cdot N)$.",
    code: `#include <algorithm>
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
}`,
  }),
  orig({
    slug: "hsg-greedy-coin-counterexample",
    title: "Kiểm chứng Phản ví dụ Tham lam Đổi tiền",
    level: 1,
    topicSlugs: ["greedy-proofs"],
    algorithms: ["Counterexample Analysis", "Dynamic Programming"],
    prereqs: ["greedy-proofs"],
    skillGoal: "So sánh trực tiếp kết quả Tham lam và DP trên hệ mệnh giá {1, 3, 4} để hiểu giới hạn của Tham lam.",
    statement: "Với hệ mệnh giá `{1, 3, 4}` và số tiền $X \\le 10^5$, in ra chênh lệch `(số đồng xu của Tham lam) - (số đồng xu tối ưu thật)`.",
    inputSpec: "Một số nguyên dương $X$.",
    outputSpec: "Độ chênh lệch giữa Tham lam và Tối ưu.",
    constraints: ["1 <= X <= 10^5"],
    sampleIn: "6\n",
    sampleOut: "1\n",
    hints: ["Với X = 6: Tham lam lấy 4+1+1 = 3 đồng; Tối ưu lấy 3+3 = 2 đồng -> chênh lệch = 1!", "Tính dp[X] cho tối ưu và mô phỏng tham lam lấy mệnh giá lớn nhất <= phần còn lại."],
    editorial: "Minh họa trực quan khi nào Tham lam thất bại và cần Quy hoạch động.",
    code: `#include <algorithm>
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
}`,
  }),
  orig({
    slug: "hsg-greedy-exchange-jobs",
    title: "Lập lịch công việc có trọng số phạt (Exchange Argument)",
    level: 3,
    topicSlugs: ["greedy-proofs"],
    algorithms: ["Greedy", "Exchange Argument"],
    prereqs: ["greedy-proofs"],
    skillGoal: "Áp dụng bất đẳng thức hoán đổi a_i * w_j < a_j * w_i tránh chia số thực.",
    statement: "Có $N$ công việc với thời gian xử lý $a_i$ và hệ số phạt $w_i$. Xếp thứ tự thực hiện để tối thiểu hóa $\\sum w_i \\cdot C_i$ ($C_i$ là thời điểm xong việc $i$).",
    inputSpec: "Dòng 1: $N$. $N$ dòng: $a_i, w_i$.",
    outputSpec: "Tổng phạt nhỏ nhất.",
    constraints: ["1 <= N <= 10^5", "1 <= a_i, w_i <= 10^4"],
    sampleIn: "2\n3 1\n1 5\n",
    sampleOut: "9\n",
    hints: ["So sánh xếp i trước j vs j trước i: w_j * a_i < w_i * a_j.", "Dùng tích số nguyên long long thay vì so sánh phân số double!"],
    editorial: "Sort theo `a_i * w_j < a_j * w_i` trong $O(N \\log N)$.",
    code: `#include <algorithm>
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
}`,
  }),
  orig({
    slug: "hsg-greedy-regret-heap",
    title: "Tham lam có hối hận — Uống thuốc hồi máu (Regret Greedy)",
    level: 5,
    topicSlugs: ["greedy-proofs"],
    algorithms: ["Regret Greedy", "Priority Queue"],
    prereqs: ["greedy-proofs", "stl-containers"],
    skillGoal: "Dùng Min-Heap lưu các phần tử âm đã chọn để hoàn tác phần tử tệ nhất khi tổng máu < 0.",
    statement: "Đi từ trái sang phải qua $N$ bình thuốc có hiệu ứng $a_i$ (dương tăng máu, âm trừ máu). Bắt đầu với 0 máu và không bao giờ để máu < 0. Hỏi uống được tối đa bao nhiêu bình?",
    inputSpec: "Dòng 1: $N$. Dòng 2: $a_1..a_N$.",
    outputSpec: "Số bình thuốc tối đa.",
    constraints: ["1 <= N <= 2×10^5", "-10^9 <= a_i <= 10^9"],
    sampleIn: "6\n4 -4 1 -3 1 -3\n",
    sampleOut: "5\n",
    hints: ["Cứ uống mọi bình gặp phải và đẩy vào Min-Heap.", "Nếu tổng máu < 0, lập tức 'hối hận' bằng cách nôn ra bình âm nặng nhất (đỉnh Min-Heap)!"],
    editorial: "Regret Greedy với `priority_queue<long long, vector<long long>, greater<>>` chạy $O(N \\log N)$.",
    code: `#include <functional>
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
}`,
  }),
  orig({
    slug: "hsg-greedy-huffman-merge",
    title: "Nối các thanh gỗ chi phí nhỏ nhất (Huffman Min-Heap)",
    level: 2,
    topicSlugs: ["greedy-proofs", "stl-containers"],
    algorithms: ["Greedy", "Huffman Min-Heap"],
    prereqs: ["greedy-proofs"],
    skillGoal: "Dùng Min-Heap luôn gộp 2 thanh ngắn nhất hiện tại trong O(N log N).",
    statement: "Cho $N$ thanh gỗ độ dài $a_i$. Mỗi bước nối 2 thanh $x, y$ tốn chi phí $x + y$ tạo thanh mới dài $x + y$. Tìm tổng chi phí nhỏ nhất để nối thành 1 thanh duy nhất.",
    inputSpec: "Dòng 1: $N$. Dòng 2: $a_1..a_N$.",
    outputSpec: "Tổng chi phí nhỏ nhất.",
    constraints: ["1 <= N <= 2×10^5", "1 <= a_i <= 10^9"],
    sampleIn: "3\n2 3 4\n",
    sampleOut: "14\n",
    hints: ["Gộp 2 thanh ngắn nhất luôn làm nhỏ nhất số lần đóng góp của các thanh dài!", "Dùng priority_queue Min-Heap kiểu long long."],
    editorial: "Thuật toán Huffman $O(N \\log N)$.",
    code: `#include <functional>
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
}`,
  }),
  orig({
    slug: "hsg-greedy-min-platforms",
    title: "Số phòng học tối thiểu (Interval Partitioning)",
    level: 3,
    topicSlugs: ["greedy-proofs", "sweep-line"],
    algorithms: ["Greedy", "Min-Heap"],
    prereqs: ["greedy-proofs"],
    skillGoal: "Dùng Min-Heap theo dõi phòng trống sớm nhất để xếp lịch không xung đột.",
    statement: "Có $N$ lớp học diễn ra trong khoảng $[L_i, R_i]$ (có thể dùng chung phòng nếu $L_j > R_i$). Tìm số phòng ít nhất cần dùng.",
    inputSpec: "Dòng 1: $N$. $N$ dòng: $L_i, R_i$.",
    outputSpec: "Số phòng ít nhất.",
    constraints: ["1 <= N <= 2×10^5"],
    sampleIn: "3\n1 2\n2 4\n4 4\n",
    sampleOut: "2\n",
    hints: ["Số phòng tối thiểu chính bằng số lớp diễn ra đồng thời lớn nhất!", "Dùng Sweep Line {L, +1} và {R+1, -1} (hoặc ưu tiên mở trước đóng)."],
    editorial: "Sweep Line $O(N \\log N)$.",
    code: `#include <algorithm>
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
}`,
  }),
  orig({
    slug: "hsg-greedy-stick-lengths",
    title: "Cân bằng độ dài các thanh gỗ về Trung vị",
    level: 2,
    topicSlugs: ["greedy-proofs"],
    algorithms: ["Median Property", "Sorting"],
    prereqs: ["greedy-proofs"],
    skillGoal: "Chứng minh điểm $X$ tối thiểu hóa $\\sum |a_i - X|$ chính là Trung vị (Median).",
    statement: "Cho $N$ thanh gỗ độ dài $p_i$. Tìm tổng chi phí nhỏ nhất $\\sum |p_i - X|$ để điều chỉnh mọi thanh về cùng một độ dài $X$.",
    inputSpec: "Dòng 1: $N$. Dòng 2: $p_1..p_N$.",
    outputSpec: "Tổng chi phí nhỏ nhất.",
    constraints: ["1 <= N <= 2×10^5", "1 <= p_i <= 10^9"],
    sampleIn: "5\n2 3 1 5 2\n",
    sampleOut: "5\n",
    hints: ["Nếu dịch X sang phải 1 đơn vị, số thanh bên trái tăng chi phí và số thanh bên phải giảm chi phí.", "Điểm cân bằng tối ưu là trung vị a[n / 2] sau khi sắp xếp!"],
    editorial: "Sắp xếp và lấy trung vị `med = a[n / 2]` trong $O(N \\log N)$.",
    code: `#include <algorithm>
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
}`,
  }),
  orig({
    slug: "hsg-greedy-towers-multiset",
    title: "Xếp tháp khối lập phương nhỏ nhất (Multiset upper_bound)",
    level: 3,
    topicSlugs: ["greedy-proofs", "stl-containers"],
    algorithms: ["Greedy", "std::multiset::upper_bound"],
    prereqs: ["greedy-proofs", "stl-containers"],
    skillGoal: "Dùng multiset::upper_bound chọn tháp có đỉnh nhỏ nhất > x (chứng minh tương đương Định lý Dilworth).",
    statement: "Lần lượt nhận $N$ khối lập phương kích thước $k_i$. Đặt khối mới lên đỉnh một tháp hiện có nếu đỉnh tháp đó $> k_i$, hoặc mở tháp mới. Tìm số tháp ít nhất.",
    inputSpec: "Dòng 1: $N$. Dòng 2: $k_1..k_N$.",
    outputSpec: "Số tháp ít nhất.",
    constraints: ["1 <= N <= 2×10^5", "1 <= k_i <= 10^9"],
    sampleIn: "5\n3 8 2 1 5\n",
    sampleOut: "2\n",
    hints: ["Luôn đặt khối mới lên tháp có đỉnh NHỎ NHẤT mà vẫn > k_i để dành các tháp đỉnh lớn cho khối to về sau!", "Dùng multiset<int> tops; auto it = tops.upper_bound(k);."],
    editorial: "Mỗi khối xử lý trong $O(\\log N)$ bằng `multiset::upper_bound`.",
    code: `#include <iostream>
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
}`,
  }),

  // ============== BITMASK & MITM ORIGINALS ==============
  orig({
    slug: "hsg-bit-single-number-xor",
    title: "Tìm số xuất hiện lẻ lần bằng XOR O(1) bộ nhớ",
    level: 1,
    topicSlugs: ["bitmask-mitm"],
    algorithms: ["Bitwise XOR"],
    prereqs: ["bitmask-mitm"],
    skillGoal: "Dùng tính chất a ^ a = 0 và a ^ 0 = a.",
    statement: "Cho mảng $N$ số nguyên trong đó mọi giá trị đều xuất hiện chẵn lần ngoại trừ đúng 1 giá trị xuất hiện lẻ lần. Tìm giá trị đó với $O(1)$ bộ nhớ.",
    inputSpec: "Dòng 1: $N$. Dòng 2: $N$ số.",
    outputSpec: "Giá trị xuất hiện lẻ lần.",
    constraints: ["1 <= N <= 5×10^5"],
    sampleIn: "5\n4 1 2 1 2\n",
    sampleOut: "4\n",
    hints: ["XOR toàn bộ N phần tử với nhau."],
    editorial: "Các cặp giống nhau tự triệt tiêu về 0, còn lại đúng phần tử duy nhất.",
    code: `#include <iostream>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; if (!(cin >> n)) return 0;
    long long x = 0;
    while (n--) { long long v; cin >> v; x ^= v; }
    cout << x << '\\n';
    return 0;
}`,
  }),
  orig({
    slug: "hsg-bitmask-subset-xor",
    title: "Đếm tập con có XOR bằng K (N <= 20)",
    level: 2,
    topicSlugs: ["bitmask-mitm"],
    algorithms: ["Bitmask Enumeration"],
    prereqs: ["bitmask-mitm"],
    skillGoal: "Duyệt mọi tập con bằng vòng lặp mask 0..(1<<N)-1.",
    statement: "Cho $N \\le 20$ số nguyên và số $K$. Đếm số tập con (kể cả rỗng) có XOR toàn bộ phần tử bằng $K$.",
    inputSpec: "Dòng 1: $N, K$. Dòng 2: $N$ số.",
    outputSpec: "Số tập con thỏa mãn.",
    constraints: ["1 <= N <= 20"],
    sampleIn: "3 3\n1 2 3\n",
    sampleOut: "2\n",
    hints: ["Dùng mảng dpXor[mask] = dpXor[mask ^ lowbit] ^ a[bit] để tính XOR mọi mask trong O(2^N) thay vì O(N · 2^N)!"],
    editorial: "Bitmask $O(2^N)$ không cần vòng lặp trong.",
    code: `#include <iostream>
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
}`,
  }),
  orig({
    slug: "hsg-mitm-max-sum-mod-m",
    title: "Tổng tập con lớn nhất theo Modulo M (Meet in the Middle)",
    level: 4,
    topicSlugs: ["bitmask-mitm"],
    algorithms: ["Meet in the Middle", "Binary Search"],
    prereqs: ["bitmask-mitm"],
    skillGoal: "Dùng Meet in the Middle tìm max((sumL + sumR) % M) cho N <= 36.",
    statement: "Cho mảng $N \\le 36$ số nguyên và số $M \\le 10^9$. Tìm giá trị lớn nhất của $(\\sum_{i \\in S} A_i) \\bmod M$ trên mọi tập con $S$.",
    inputSpec: "Dòng 1: $N, M$. Dòng 2: $N$ số.",
    outputSpec: "Giá trị modulo lớn nhất.",
    constraints: ["1 <= N <= 36", "1 <= M <= 10^9"],
    sampleIn: "4 4\n5 2 4 1\n",
    sampleOut: "3\n",
    hints: ["Sinh tập L (mod M) và R (mod M), sort R.", "Với mỗi x ∈ L, có 2 ứng viên tốt nhất trong R: (1) giá trị lớn nhất trong R mà < M - x (tìm bằng lower_bound - 1); (2) phần tử lớn nhất R.back()."],
    editorial: "Meet in the Middle $O(N \\cdot 2^{N/2})$.",
    code: `#include <algorithm>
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
}`,
  }),
  orig({
    slug: "hsg-bit-popcount-pairs",
    title: "Tổng XOR mọi cặp phần tử trong O(N · 30)",
    level: 3,
    topicSlugs: ["bitmask-mitm"],
    algorithms: ["Bit-by-bit Contribution"],
    prereqs: ["bitmask-mitm"],
    skillGoal: "Kỹ thuật tách đóng góp độc lập từng bit (Bitwise Contribution Technique).",
    statement: "Cho mảng $N \\le 2 \\times 10^5$ số nguyên không âm $< 2^{30}$. Tính tổng $\\sum_{1 \\le i < j \\le N} (A_i \\oplus A_j)$ theo modulo $10^9 + 7$.",
    inputSpec: "Dòng 1: $N$. Dòng 2: $N$ số.",
    outputSpec: "Tổng XOR mọi cặp modulo $10^9 + 7$.",
    constraints: ["1 <= N <= 2×10^5", "0 <= A_i < 2^{30}"],
    sampleIn: "3\n1 2 3\n",
    sampleOut: "6\n",
    hints: ["Các bit độc lập hoàn toàn với phép XOR!", "Ở bit thứ b, nếu có c1 số có bit b = 1 và c0 = N - c1 số có bit b = 0, thì có đúng c1 * c0 cặp tạo ra bit 1 ở vị trí b!", "Đóng góp của bit b là c1 * c0 * (1 << b) mod MOD."],
    editorial: "Tách đóng góp theo 30 bit giảm từ $O(N^2)$ xuống $O(30 N)$.",
    code: `#include <iostream>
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
}`,
  }),
  orig({
    slug: "hsg-mitm-4sum-zero",
    title: "Đếm bộ 4 phần tử từ 4 mảng có tổng bằng 0 (Meet in the Middle)",
    level: 3,
    topicSlugs: ["bitmask-mitm"],
    algorithms: ["Meet in the Middle", "Sorting / equal_range"],
    prereqs: ["bitmask-mitm"],
    skillGoal: "Ghép cặp mảng (A+B) và (C+D) giảm O(N^4) xuống O(N^2 log N).",
    statement: "Cho 4 mảng $A, B, C, D$ kích thước $N \\le 500$. Đếm số bộ chỉ số $(i, j, k, l)$ sao cho $A_i + B_j + C_k + D_l = 0$.",
    inputSpec: "Dòng 1: $N$. 4 dòng tiếp theo: mảng $A, B, C, D$.",
    outputSpec: "Số bộ 4 thỏa mãn.",
    constraints: ["1 <= N <= 500"],
    sampleIn: "2\n1 -1\n-1 1\n0 2\n0 -2\n",
    sampleOut: "4\n",
    hints: ["Sinh toàn bộ N^2 tổng A[i] + B[j] vào vector AB và C[k] + D[l] vào CD.", "Sort CD và dùng equal_range tìm -x cho mỗi x ∈ AB."],
    editorial: "Meet in the Middle 2 nhóm mảng $O(N^2 \\log N)$.",
    code: `#include <algorithm>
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
}`,
  }),
  orig({
    slug: "hsg-submask-count-3n",
    title: "Tổng trọng số mọi cặp tập con lồng nhau O(3^N)",
    level: 4,
    topicSlugs: ["bitmask-mitm"],
    algorithms: ["Submask Enumeration O(3^N)"],
    prereqs: ["bitmask-mitm"],
    skillGoal: "Duyệt mọi submask bằng vòng lặp sub = (sub - 1) & mask.",
    statement: "Cho mảng giá trị $val[0..2^N-1]$ ($N \\le 12$). Với mỗi `mask`, tính tổng $\\sum_{\\text{sub} \\subseteq \\text{mask}} val[\\text{sub}]$ và in ra XOR của tất cả các tổng đó.",
    inputSpec: "Dòng 1: $N$. Dòng 2: $2^N$ số nguyên.",
    outputSpec: "XOR của tất cả $2^N$ tổng tập con.",
    constraints: ["1 <= N <= 12"],
    sampleIn: "2\n1 2 3 4\n",
    sampleOut: "14\n",
    hints: ["Dùng for (int sub = mask; ; sub = (sub - 1) & mask) { sum += val[sub]; if (sub == 0) break; }."],
    editorial: "Duyệt submask trong $O(3^N)$ (hoặc tối ưu lên $O(N \\cdot 2^N)$ bằng SOS DP ở Phase 6!).",
    code: `#include <iostream>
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
}`,
  }),
  orig({
    slug: "hsg-bitmask-lights-toggle",
    title: "Bật sáng toàn bộ ma trận đèn (Bitmask Hàng đầu + Tham lam hàng dưới)",
    level: 4,
    topicSlugs: ["bitmask-mitm"],
    algorithms: ["Bitmask First Row", "Deterministic Propagation"],
    prereqs: ["bitmask-mitm"],
    skillGoal: "Chỉ cần vét cạn 2^C cách bấm hàng 1; mọi hàng sau bị ép cố định hoàn toàn!",
    statement: "Cho bảng $R \\times C$ ($R, C \\le 15$) gồm `0` (tắt) và `1` (bật). Bấm ô $(r, c)$ đảo trạng thái chính nó và 4 ô kề cạnh. Tìm số lần bấm ít nhất để toàn bảng đều là `1` (hoặc `-1`).",
    inputSpec: "Dòng 1: $R, C$. $R$ dòng xâu nhị phân độ dài $C$.",
    outputSpec: "Số lần bấm ít nhất hoặc `-1`.",
    constraints: ["1 <= R, C <= 15"],
    sampleIn: "2 2\n01\n10\n",
    sampleOut: "2\n",
    hints: ["Khi đã cố định cách bấm hàng 0 (2^C lựa chọn), ở hàng r > 0 ta BẮT BUỘC bấm ô (r, c) khi và chỉ khi ô ngay phía trên (r-1, c) vẫn đang là 0!", "Kiểm tra hàng cuối cùng có toàn bit 1 không."],
    editorial: "Vét bitmask hàng đầu + lan truyền bằng phép toán bit từng hàng trong $O(R \\cdot 2^C)$.",
    code: `#include <algorithm>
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
}`,
  }),
  orig({
    slug: "hsg-mitm-knapsack-big-w",
    title: "0/1 Knapsack với W = 10^9 và V = 10^9 (N <= 36 — MITM + Prefix Max)",
    level: 5,
    topicSlugs: ["bitmask-mitm", "dp-knapsack-2d"],
    algorithms: ["Meet in the Middle", "Prefix Maximum + Binary Search"],
    prereqs: ["bitmask-mitm"],
    skillGoal: "Giải 0/1 Knapsack khi cả W lẫn V đều 10^9 nhưng N <= 36 bằng MITM + lọc đơn điệu.",
    statement: "Cho $N \\le 36$ đồ vật $(w_i, v_i)$ với $w_i, v_i \\le 10^9$ và túi sức chứa $W \\le 10^{10}$. Tìm tổng giá trị lớn nhất có tổng trọng lượng $\\le W$.",
    inputSpec: "Dòng 1: $N, W$. $N$ dòng: $w_i, v_i$.",
    outputSpec: "Tổng giá trị lớn nhất.",
    constraints: ["1 <= N <= 36", "1 <= W <= 10^10"],
    sampleIn: "4 5\n2 3\n3 4\n4 5\n5 6\n",
    sampleOut: "7\n",
    hints: ["Sinh 2 danh sách cặp (weight, value) của nửa trái và nửa phải.", "Sort nửa phải theo weight tăng dần rồi tính prefixMaxVal[i] = max value trong [0..i]!", "Với mỗi (wL, vL) nửa trái, dùng upper_bound tìm vị trí cuối cùng có wR <= W - wL và cộng prefixMaxVal."],
    editorial: "Meet in the Middle kết hợp Prefix Max trên nửa phải chạy $O(N \\cdot 2^{N/2})$.",
    code: `#include <algorithm>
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
}`,
  }),

  // ============== PHASE 3 DSU / BIT / SEGTREE ORIGINALS ==============
  orig({
    slug: "hsg-dsu-offline-delete",
    title: "Phá hủy mảng Offline — Đảo ngược thời gian với DSU",
    level: 4,
    topicSlugs: ["dsu", "offline-queries"],
    algorithms: ["Offline Time Reversal", "DSU"],
    prereqs: ["dsu"],
    skillGoal: "Biến bài toán XÓA phần tử thành bài toán THÊM phần tử bằng cách duyệt ngược thời gian.",
    statement: "Cho mảng $N$ số dương và hoán vị thứ tự phá hủy $p_1..p_N$. Sau mỗi lần phá hủy phần tử $p_k$, tìm tổng lớn nhất của một đoạn liên tiếp chưa bị phá hủy còn lại.",
    inputSpec: "Dòng 1: $N$. Dòng 2: $A_1..A_N$. Dòng 3: $p_1..p_N$.",
    outputSpec: "$N$ dòng là tổng đoạn lớn nhất sau mỗi bước phá hủy.",
    constraints: ["1 <= N <= 10^5", "0 <= A_i <= 10^9"],
    sampleIn: "4\n1 3 2 5\n3 4 1 2\n",
    sampleOut: "5\n4\n3\n0\n",
    hints: ["Nếu duyệt ngược từ k = N về 1, mỗi bước là KHÔI PHỤC phần tử p_k!", "Khi khôi phục pos = p_k, gộp DSU với pos-1 và pos+1 nếu chúng đã hoạt động, cộng dồn tổng đoạn sum[root]."],
    editorial: "Đảo ngược thời gian + DSU lưu tổng mỗi thành phần chạy $O(N \\alpha(N))$.",
    code: `#include <algorithm>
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
}`,
  }),
  orig({
    slug: "hsg-dsu-bipartite-check",
    title: "Kiểm tra Đồ thị Hai phía Online bằng DSU 2*N đỉnh",
    level: 4,
    topicSlugs: ["dsu"],
    algorithms: ["2-Layer Bipartite DSU"],
    prereqs: ["dsu"],
    skillGoal: "Dùng kỹ thuật nhân đôi đỉnh (u và u + N đại diện 2 màu) để kiểm tra Bipartite online.",
    statement: "Lần lượt thêm $M$ cạnh $(u, v)$ vào đồ thị $N$ đỉnh. Tìm chỉ số cạnh ĐẦU TIÊN làm đồ thị mất tính hai phía (tạo chu trình lẻ), hoặc in `-1`.",
    inputSpec: "Dòng 1: $N, M$. $M$ dòng: $u, v$.",
    outputSpec: "Chỉ số cạnh (1-based) đầu tiên gây mâu thuẫn, hoặc `-1`.",
    constraints: ["2 <= N <= 10^5", "1 <= M <= 2×10^5"],
    sampleIn: "3 3\n1 2\n2 3\n1 3\n",
    sampleOut: "3\n",
    hints: ["Tạo DSU kích thước 2*N: u đại diện 'u màu 0', u+N đại diện 'u màu 1'.", "Cạnh (u, v) yêu cầu u khác màu v -> nối (u, v+N) và (u+N, v).", "Mâu thuẫn xảy ra khi find(u) == find(v)!"],
    editorial: "2-Layer DSU giải online trong $O(M \\alpha(N))$.",
    code: `#include <iostream>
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
}`,
  }),
  orig({
    slug: "hsg-dsu-next-unpainted",
    title: "Tô màu đoạn thẳng 1 lần duy nhất bằng DSU nhảy phải",
    level: 3,
    topicSlugs: ["dsu"],
    algorithms: ["DSU Next-Unpainted Pointer"],
    prereqs: ["dsu"],
    skillGoal: "Dùng DSU duy trì ô chưa tô tiếp theo bên phải để tô Q đoạn trong tổng O(N + Q).",
    statement: "Có $N$ ô trắng và $Q$ lệnh tô đoạn $[L_i, R_i]$ bằng màu $C_i$ (màu sau ghi đè màu trước). In màu cuối cùng của từng ô.",
    inputSpec: "Dòng 1: $N, Q$. $Q$ dòng: $L, R, C$.",
    outputSpec: "$N$ số là màu cuối của từng ô (0 nếu vẫn trắng).",
    constraints: ["1 <= N, Q <= 2×10^5"],
    sampleIn: "5 2\n1 4 3\n2 3 7\n",
    sampleOut: "3 7 7 3 0\n",
    hints: ["Duyệt ngược các lệnh tô từ Q về 1: ô nào tô trước (tức lệnh muộn nhất) thì chốt vĩnh viễn màu đó!", "Khi tô xong ô x, gán parent[x] = find(x + 1) để lần sau nhảy thẳng qua mọi ô đã tô!"],
    editorial: "Mỗi ô chỉ bị tô đúng 1 lần -> tổng $O((N+Q)\\alpha(N))$.",
    code: `#include <iostream>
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
}`,
  }),
  orig({
    slug: "hsg-dsu-weighted-diff",
    title: "Weighted DSU — Hệ phương trình hiệu A[v] - A[u] = w",
    level: 5,
    topicSlugs: ["dsu"],
    algorithms: ["Weighted DSU (Potential DSU)"],
    prereqs: ["dsu"],
    skillGoal: "Duy trì khoảng cách tiềm năng diff[u] = val[u] - val[parent[u]] trong Path Compression.",
    statement: "Xử lý $Q$ truy vấn trên $N$ biến ẩn: loại 1 khẳng định $A_v - A_u = w$; loại 2 hỏi hiệu $A_v - A_u$ (in `?` nếu chưa xác định được).",
    inputSpec: "Dòng 1: $N, Q$. $Q$ dòng: `1 u v w` hoặc `2 u v`.",
    outputSpec: "Kết quả các truy vấn loại 2.",
    constraints: ["1 <= N, Q <= 2×10^5"],
    sampleIn: "4 4\n1 1 2 5\n1 2 3 3\n2 1 3\n2 1 4\n",
    sampleOut: "8\n?\n",
    hints: ["Lưu pot[u] = A[u] - A[parent[u]]. Khi nén đường, cộng dồn pot[u] += pot[oldParent]!", "Khi gộp u và v với A[v] - A[u] = w, tính pot[rv] theo ru = find(u), rv = find(v)."],
    editorial: "Potential DSU $O(Q \\alpha(N))$.",
    code: `#include <iostream>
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
}`,
  }),
  orig({
    slug: "hsg-dsu-grid-islands",
    title: "Đếm số hòn đảo tăng dần trên lưới 2D (Online Grid DSU)",
    level: 3,
    topicSlugs: ["dsu"],
    algorithms: ["2D Grid DSU"],
    prereqs: ["dsu"],
    skillGoal: "Ánh xạ tọa độ 2D (r, c) thành chỉ số 1D r*M + c cho DSU.",
    statement: "Biển ban đầu $N \\times M$ toàn nước. Lần lượt có $K$ ô $(r, c)$ nổi thành đất liền. Sau mỗi lần, in số hòn đảo (liên thông 4 cạnh) hiện có.",
    inputSpec: "Dòng 1: $N, M, K$. $K$ dòng: $r, c$ (0-based).",
    outputSpec: "$K$ dòng là số hòn đảo hiện tại.",
    constraints: ["1 <= N, M <= 500", "1 <= K <= 10^5"],
    sampleIn: "3 3 4\n0 0\n0 1\n1 2\n0 2\n",
    sampleOut: "1\n1\n2\n1\n",
    hints: ["Khi 1 ô mới nổi lên, tăng islands++ rồi thử gộp với 4 ô lân cận đã là đất; mỗi lần gộp thành công giảm islands--."],
    editorial: "Grid DSU $O(K \\alpha(NM))$.",
    code: `#include <iostream>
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
}`,
  }),
  orig({
    slug: "hsg-dsu-minimum-max-edge",
    title: "Cạnh lớn nhất nhỏ nhất nối thông u và v (Kruskal DSU)",
    level: 3,
    topicSlugs: ["dsu"],
    algorithms: ["DSU", "Sorting Edges"],
    prereqs: ["dsu"],
    skillGoal: "Giải bài Min-Max Edge nhanh hơn Binary Search + BFS bằng cách sort cạnh và thêm dần vào DSU.",
    statement: "Cho đồ thị vô hướng có trọng số $N$ đỉnh, $M$ cạnh. Tìm giá trị cạnh lớn nhất nhỏ nhất để đi từ 1 tới $N$.",
    inputSpec: "Dòng 1: $N, M$. $M$ dòng: $u, v, w$.",
    outputSpec: "Trọng số tối ưu hoặc `-1`.",
    constraints: ["2 <= N <= 10^5", "1 <= M <= 2×10^5"],
    sampleIn: "4 4\n1 2 5\n2 4 2\n1 3 3\n3 4 4\n",
    sampleOut: "4\n",
    hints: ["Sắp xếp các cạnh theo w tăng dần và unite lần lượt.", "Ngay khi find(1) == find(n), trọng số cạnh vừa thêm chính là đáp án!"],
    editorial: "Sort + DSU $O(M \\log M)$ — nhanh và gọn hơn Binary Search + BFS.",
    code: `#include <algorithm>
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
}`,
  }),

  // ============== BIT & SEGTREE ORIGINALS ==============
  orig({
    slug: "hsg-bit-inversion-count",
    title: "Đếm số cặp nghịch thế (Fenwick Tree + Rời rạc hóa)",
    level: 2,
    topicSlugs: ["fenwick-tree"],
    algorithms: ["Fenwick Tree", "Coordinate Compression"],
    prereqs: ["fenwick-tree", "sorting-compression"],
    skillGoal: "Kết hợp Rời rạc hóa + BIT đếm cặp (i < j, A[i] > A[j]) trong O(N log N).",
    statement: "Cho mảng $N$ số nguyên ($|A_i| \\le 10^9$). Đếm số cặp nghịch thế $(i < j)$ thỏa $A_i > A_j$.",
    inputSpec: "Dòng 1: $N$. Dòng 2: $N$ số.",
    outputSpec: "Số cặp nghịch thế.",
    constraints: ["1 <= N <= 2×10^5"],
    sampleIn: "5\n2 4 1 3 5\n",
    sampleOut: "3\n",
    hints: ["Rời rạc hóa A về [1..N].", "Duyệt i = 0..N-1: cộng i - bit.sum(id) rồi bit.add(id, 1)."],
    editorial: "Xem cài đặt chuẩn Mục D bài học Fenwick Tree.",
    code: `#include <algorithm>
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
}`,
  }),
  orig({
    slug: "hsg-bit-kth-order-walk",
    title: "Tìm phần tử nhỏ thứ K động bằng Walk on BIT O(log N)",
    level: 4,
    topicSlugs: ["fenwick-tree"],
    algorithms: ["Binary Lifting on Fenwick Tree"],
    prereqs: ["fenwick-tree"],
    skillGoal: "Nhảy trực tiếp trên mảng BIT trong O(log N) thay vì Binary Search O(log^2 N).",
    statement: "Duy trì tập hợp động các số nguyên trong $[1, N]$ qua $Q$ lệnh: `1 x` thêm $x$, `2 x` xóa 1 bản sao $x$, `3 k` in phần tử nhỏ thứ $k$.",
    inputSpec: "Dòng 1: $N, Q$. $Q$ dòng lệnh.",
    outputSpec: "Kết quả các lệnh loại 3.",
    constraints: ["1 <= N, Q <= 2×10^5"],
    sampleIn: "10 6\n1 5\n1 2\n1 8\n3 2\n2 5\n3 2\n",
    sampleOut: "5\n8\n",
    hints: ["Lưu tần suất trong BIT.", "Nhảy pos từ bit cao nhất 2^17 xuống 2^0: nếu pos + step <= N và bit[pos + step] < k thì tiến sang phải và trừ k -= bit[pos].", "Đáp án là pos + 1!"],
    editorial: "Binary Lifting trên BIT đạt $O(\\log N)$ cho mỗi lệnh tìm nhỏ thứ $K$.",
    code: `#include <iostream>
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
}`,
  }),
  orig({
    slug: "hsg-bit-2d-sum",
    title: "Fenwick Tree 2D — Cập nhật điểm & Tổng hình chữ nhật O(log^2 N)",
    level: 4,
    topicSlugs: ["fenwick-tree"],
    algorithms: ["2D Fenwick Tree"],
    prereqs: ["fenwick-tree", "prefix-sum-diff"],
    skillGoal: "Mở rộng Fenwick Tree lên 2 chiều cho bảng N×N động.",
    statement: "Cho bảng $N \\times N$ ($N \\le 1000$) ban đầu bằng 0 và $Q$ lệnh: `1 r c v` cộng $+v$ vào ô $(r, c)$; `2 r1 c1 r2 c2` tính tổng hình chữ nhật.",
    inputSpec: "Dòng 1: $N, Q$. $Q$ dòng lệnh.",
    outputSpec: "Kết quả các lệnh loại 2.",
    constraints: ["1 <= N <= 1000", "1 <= Q <= 2×10^5"],
    sampleIn: "3 3\n1 1 2 5\n1 2 2 3\n2 1 1 2 2\n",
    sampleOut: "8\n",
    hints: ["Lồng 2 vòng lặp lowbit theo hàng r và cột c.", "Kết hợp công thức Bao hàm - Loại trừ 4 góc."],
    editorial: "2D BIT cực gọn chỉ 12 dòng code, chạy $O(Q \\log^2 N)$.",
    code: `#include <iostream>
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
}`,
  }),
  orig({
    slug: "hsg-bit-range-add-range-sum",
    title: "Range Add + Range Sum bằng 2 Fenwick Tree",
    level: 4,
    topicSlugs: ["fenwick-tree"],
    algorithms: ["Dual Fenwick Tree"],
    prereqs: ["fenwick-tree"],
    skillGoal: "Dùng công thức P[x] = (x+1)∑D[i] - ∑i·D[i] xử lý Range Add & Range Sum chỉ bằng 2 BIT.",
    statement: "Cho mảng $N$ số bằng 0 và $Q$ lệnh: `1 l r x` cộng $+x$ lên $[l, r]$; `2 l r` hỏi tổng đoạn $[l, r]$.",
    inputSpec: "Dòng 1: $N, Q$. $Q$ dòng lệnh.",
    outputSpec: "Tổng các truy vấn loại 2.",
    constraints: ["1 <= N, Q <= 2×10^5"],
    sampleIn: "5 3\n1 1 3 2\n1 2 5 3\n2 2 4\n",
    sampleOut: "13\n",
    hints: ["Lưu D[i] trên BIT1 và i*D[i] trên BIT2.", "Tổng tiền tố [1..x] = (x + 1) * sum1(x) - sum2(x)."],
    editorial: "2 Fenwick Tree đạt tốc độ nhanh gấp 3 lần Segment Tree Lazy cho bài Range Add + Range Sum.",
    code: `#include <iostream>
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
}`,
  }),
  orig({
    slug: "hsg-bit-lis-count",
    title: "Đếm số lượng Dãy con tăng dài nhất (BIT lưu cặp {len, ways})",
    level: 5,
    topicSlugs: ["fenwick-tree", "dp-foundation-lis"],
    algorithms: ["Fenwick Tree", "DP Counting LIS"],
    prereqs: ["fenwick-tree", "dp-foundation-lis"],
    skillGoal: "Dùng BIT lưu trạng thái {độ dài max, số cách} giải quyết bài toán mảng tails[] không làm được.",
    statement: "Cho mảng $N \\le 2 \\times 10^5$ số nguyên. Đếm số lượng dãy con tăng nghiêm ngặt có độ dài lớn nhất (modulo $10^9 + 7$).",
    inputSpec: "Dòng 1: $N$. Dòng 2: $N$ số.",
    outputSpec: "Số lượng LIS modulo $10^9 + 7$.",
    constraints: ["1 <= N <= 2×10^5"],
    sampleIn: "5\n1 3 5 4 7\n",
    sampleOut: "2\n",
    hints: ["Rời rạc hóa mảng về [1..M].", "Mỗi nút BIT lưu cặp {maxLen, ways} và phép gộp lấy len lớn hơn hoặc cộng ways nếu len bằng nhau.", "Tại a[i] (chỉ số nén id), truy vấn tiền tố [1..id - 1] trên BIT!"],
    editorial: "BIT lưu cặp `{maxLen, ways}` chạy $O(N \\log N)$.",
    code: `#include <algorithm>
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
}`,
  }),
  orig({
    slug: "hsg-bit-offline-distinct",
    title: "Đếm số giá trị phân biệt trên đoạn [L, R] (Offline + Fenwick Tree)",
    level: 5,
    topicSlugs: ["fenwick-tree", "offline-queries"],
    algorithms: ["Offline Queries", "Fenwick Tree"],
    prereqs: ["fenwick-tree", "offline-queries"],
    skillGoal: "Sắp xếp truy vấn theo biên phải R và chỉ bật bit tại vị trí xuất hiện cuối cùng của mỗi giá trị.",
    statement: "Cho mảng $N$ số nguyên và $Q$ truy vấn $[L, R]$. Đếm số giá trị phân biệt nằm trong đoạn $[L, R]$.",
    inputSpec: "Dòng 1: $N, Q$. Dòng 2: $N$ số. $Q$ dòng: $L, R$.",
    outputSpec: "$Q$ dòng kết quả.",
    constraints: ["1 <= N, Q <= 2×10^5"],
    sampleIn: "5 2\n1 2 1 3 2\n1 3\n2 5\n",
    sampleOut: "2\n3\n",
    hints: ["Sắp xếp truy vấn theo R tăng dần.", "Khi quét r từ 1..N: nếu giá trị a[r] đã từng xuất hiện ở last[val], tắt bit ở last[val] (-1) và bật bit ở r (+1)!", "Đáp án của [L, R] là tổng đoạn [L, R] trên BIT tại thời điểm r == R."],
    editorial: "Offline Queries + Fenwick Tree chạy $O((N+Q)\\log N)$ — nhanh hơn nhiều so với Mo's Algorithm!",
    code: `#include <algorithm>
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
}`,
  }),
  orig({
    slug: "hsg-segtree-max-subarray",
    title: "Tổng đoạn con lớn nhất trên đoạn động (Segment Tree Node Merge)",
    level: 4,
    topicSlugs: ["segment-tree-lazy", "segment-tree-basic"],
    algorithms: ["Segment Tree", "Custom Node Merge"],
    prereqs: ["segment-tree-lazy"],
    skillGoal: "Thiết kế struct Node {sum, pref, suff, best} cho Segment Tree.",
    statement: "Cho mảng $N$ số (có thể âm) và $Q$ cập nhật gán $A[k] = x$. Sau mỗi cập nhật, in tổng đoạn con liên tiếp lớn nhất của cả mảng (cho phép đoạn rỗng = 0).",
    inputSpec: "Dòng 1: $N, Q$. Dòng 2: $N$ số. $Q$ dòng: $k, x$.",
    outputSpec: "$Q$ dòng kết quả.",
    constraints: ["1 <= N, Q <= 2×10^5", "-10^9 <= A_i, x <= 10^9"],
    sampleIn: "5 2\n1 2 -3 5 -1\n2 6\n3 1\n",
    sampleOut: "9\n13\n",
    hints: ["Mỗi nút lưu 4 đại lượng: tổng đoạn (sum), tiền tố max (pref), hậu tố max (suff), đoạn con max (best).", "merge(L, R): best = max({L.best, R.best, L.suff + R.pref})."],
    editorial: "Segment Tree Node Merge $O((N+Q)\\log N)$.",
    code: `#include <algorithm>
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
}`,
  }),
  orig({
    slug: "hsg-segtree-walk-first-ge",
    title: "Tìm phòng khách sạn đầu tiên đủ chỗ (Walk on Segment Tree O(log N))",
    level: 4,
    topicSlugs: ["segment-tree-lazy"],
    algorithms: ["Walk on Segment Tree"],
    prereqs: ["segment-tree-lazy"],
    skillGoal: "Đi bộ trực tiếp trên Segment Tree tìm chỉ số nhỏ nhất có A[i] >= X trong O(log N).",
    statement: "Có $N$ khách sạn có $h_i$ phòng trống và $M$ đoàn khách cần $r_j$ phòng. Mỗi đoàn chọn khách sạn ĐẦU TIÊN (chỉ số nhỏ nhất) có $h_i \\ge r_j$ rồi trừ $h_i \\mathrel{-}= r_j$. In chỉ số khách sạn (0 nếu không có).",
    inputSpec: "Dòng 1: $N, M$. Dòng 2: $h_1..h_N$. Dòng 3: $r_1..r_M$.",
    outputSpec: "$M$ chỉ số trên 1 dòng.",
    constraints: ["1 <= N, M <= 2×10^5"],
    sampleIn: "4 3\n3 2 4 1\n4 2 2\n",
    sampleOut: "3 1 2\n",
    hints: ["Lưu max trên Segment Tree.", "Hàm walk(id, l, r, need): nếu tree[id] < need trả 0; nếu con trái >= need đi sang trái, ngược lại sang phải!"],
    editorial: "Walk on Segment Tree $O((N+M)\\log N)$.",
    code: `#include <algorithm>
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
}`,
  }),
  orig({
    slug: "hsg-segtree-range-min-add",
    title: "Cộng đoạn & Truy vấn Min đoạn (Lazy Segment Tree RMQ)",
    level: 3,
    topicSlugs: ["segment-tree-lazy"],
    algorithms: ["Segment Tree", "Lazy Propagation"],
    prereqs: ["segment-tree-lazy"],
    skillGoal: "Áp dụng Lazy Propagation cho truy vấn Range Min thay vì Range Sum.",
    statement: "Cho mảng $N$ số và $Q$ lệnh: `1 l r x` cộng $+x$ lên $[l, r]$; `2 l r` tìm giá trị nhỏ nhất trên $[l, r]$.",
    inputSpec: "Dòng 1: $N, Q$. Dòng 2: $N$ số. $Q$ dòng lệnh.",
    outputSpec: "Giá trị min của từng lệnh loại 2.",
    constraints: ["1 <= N, Q <= 2×10^5"],
    sampleIn: "5 3\n5 2 8 1 4\n2 1 3\n1 2 4 5\n2 2 5\n",
    sampleOut: "2\n4\n",
    hints: ["Khi cộng +x lên cả đoạn [l, r], giá trị min của đoạn đó tăng đúng +x (KHÔNG nhân độ dài đoạn như Range Sum!)."],
    editorial: "Lazy RMQ Segment Tree $O((N+Q)\\log N)$.",
    code: `#include <algorithm>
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
}`,
  }),
  orig({
    slug: "hsg-segtree-brackets-query",
    title: "Dãy ngoặc đúng dài nhất trên đoạn [L, R] (Segment Tree)",
    level: 5,
    topicSlugs: ["segment-tree-lazy"],
    algorithms: ["Segment Tree", "Bracket Merge"],
    prereqs: ["segment-tree-lazy"],
    skillGoal: "Ghép 2 đoạn ngoặc bằng cách khử cặp ngoặc mở thừa bên trái với ngoặc đóng thừa bên phải.",
    statement: "Cho xâu ngoặc `(` và `)` độ dài $N \\le 2 \\times 10^5$ và $Q$ truy vấn $[L, R]$ tìm độ dài dãy con (không nhất thiết liên tiếp) ngoặc đúng dài nhất.",
    inputSpec: "Dòng 1: xâu $S$. Dòng 2: $Q$. $Q$ dòng: $L, R$.",
    outputSpec: "$Q$ dòng kết quả.",
    constraints: ["1 <= N, Q <= 2×10^5"],
    sampleIn: "())(())((\n2\n1 9\n2 7\n",
    sampleOut: "6\n4\n",
    hints: ["Mỗi nút lưu {matchedPairs, openLeft, closeLeft}.", "Khi ghép L và R: cặp mới ghép được thêm là t = min(L.openLeft, R.closeLeft)!"],
    editorial: "Segment Tree Node Merge $O((N+Q)\\log N)$.",
    code: `#include <algorithm>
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
}`,
  }),
  orig({
    slug: "hsg-segtree-sweep-area",
    title: "Diện tích Hợp các Hình chữ nhật (Sweep Line + Segment Tree)",
    level: 5,
    topicSlugs: ["segment-tree-lazy", "sweep-line"],
    algorithms: ["Sweep Line", "Segment Tree Cover Count"],
    prereqs: ["segment-tree-lazy", "sweep-line"],
    skillGoal: "Dùng Segment Tree đếm số hình phủ (cover count) không cần push lazy cho Sweep Line 2D.",
    statement: "Cho $N \\le 10^5$ hình chữ nhật $(x_1, y_1, x_2, y_2)$ với tọa độ nguyên trong $[0, 10^5]$. Tính tổng diện tích hợp của chúng.",
    inputSpec: "Dòng 1: $N$. $N$ dòng: $x_1, y_1, x_2, y_2$.",
    outputSpec: "Tổng diện tích hợp.",
    constraints: ["1 <= N <= 10^5", "0 <= x_1 < x_2 <= 10^5", "0 <= y_1 < y_2 <= 10^5"],
    sampleIn: "2\n0 0 2 2\n1 1 3 3\n",
    sampleOut: "7\n",
    hints: ["Quét dọc theo trục X với sự kiện mở {x1, +1, y1, y2} và đóng {x2, -1, y1, y2}.", "Segment Tree trên trục Y lưu cnt[id] (số hình đang phủ trọn nút) và len[id] (độ dài phần đang được phủ)."],
    editorial: "Sweep Line + Segment Tree Cover Count chạy $O(N \\log Y)$.",
    code: `#include <algorithm>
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
}`,
  }),

  // ============== PHASE 4-7 ORIGINALS ==============
  orig({
    slug: "hsg-bfs-multi-source-fire",
    title: "Đám cháy lan trên lưới 2D (Multi-source BFS)",
    level: 3,
    topicSlugs: ["dfs-bfs-components"],
    algorithms: ["Multi-source BFS"],
    prereqs: ["dfs-bfs-components"],
    skillGoal: "Đẩy đồng thời tất cả nguồn cháy vào hàng đợi BFS ở thời điểm t = 0.",
    statement: "Cho lưới $N \\times M$ gồm ô trống `.`, tường `#` và nhiều nguồn cháy `F`. Mỗi giây lửa lan 4 hướng sang ô trống. Tìm thời gian muộn nhất để lửa chạm tới tất cả các ô trống có thể cháy.",
    inputSpec: "Dòng 1: $N, M$. $N$ dòng bản đồ.",
    outputSpec: "Số giây tối đa.",
    constraints: ["1 <= N, M <= 1000"],
    sampleIn: "3 4\nF..#\n....\n...F\n",
    sampleOut: "2\n",
    hints: ["Đẩy TẤT CẢ ô 'F' vào queue ngay từ đầu với dist = 0.", "Chạy đúng 1 lượt BFS duy nhất -> O(N · M)!"],
    editorial: "Multi-source BFS $O(NM)$.",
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
}`,
  }),
  orig({
    slug: "hsg-bfs-01-deque",
    title: "0-1 BFS với Deque (Trọng số cạnh chỉ gồm 0 và 1)",
    level: 4,
    topicSlugs: ["dfs-bfs-components", "dijkstra-shortest-path"],
    algorithms: ["0-1 BFS", "std::deque"],
    prereqs: ["dfs-bfs-components"],
    skillGoal: "Dùng push_front cho cạnh trọng số 0 và push_back cho cạnh trọng số 1 để đạt O(V + E).",
    statement: "Cho đồ thị vô hướng $N$ đỉnh, $M$ cạnh có trọng số chỉ là `0` hoặc `1`. Tìm đường đi ngắn nhất từ 1 tới $N$ trong $O(N + M)$.",
    inputSpec: "Dòng 1: $N, M$. $M$ dòng: $u, v, w \\in \\{0, 1\\}$.",
    outputSpec: "Khoảng cách ngắn nhất hoặc `-1`.",
    constraints: ["2 <= N <= 2×10^5", "1 <= M <= 4×10^5"],
    sampleIn: "4 4\n1 2 0\n2 3 1\n1 3 1\n3 4 0\n",
    sampleOut: "1\n",
    hints: ["Khi đi qua cạnh trọng số 0, đẩy đỉnh kề lên ĐẦU deque (push_front).", "Khi đi qua cạnh trọng số 1, đẩy xuống CUỐI deque (push_back)."],
    editorial: "0-1 BFS duy trì hàng đợi luôn sắp xếp không giảm mà không cần log factor của Priority Queue.",
    code: `#include <deque>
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
}`,
  }),
  orig({
    slug: "hsg-dfs-cycle-directed",
    title: "Phát hiện Chu trình trên Đồ thị có hướng (DFS 3 màu)",
    level: 3,
    topicSlugs: ["dfs-bfs-components"],
    algorithms: ["DFS 3-Color Cycle Detection"],
    prereqs: ["dfs-bfs-components"],
    skillGoal: "Phân biệt 3 trạng thái: 0 (chưa thăm), 1 (đang trên ngăn xếp DFS), 2 (đã xong).",
    statement: "Cho đồ thị có hướng $N$ đỉnh, $M$ cạnh. Kiểm tra xem đồ thị có tồn tại chu trình có hướng nào không (`YES` / `NO`).",
    inputSpec: "Dòng 1: $N, M$. $M$ cạnh có hướng $u \\to v$.",
    outputSpec: "`YES` hoặc `NO`.",
    constraints: ["1 <= N <= 10^5", "0 <= M <= 2×10^5"],
    sampleIn: "4 4\n1 2\n2 3\n3 1\n3 4\n",
    sampleOut: "YES\n",
    hints: ["Trên đồ thị có hướng, gặp đỉnh đã thăm chưa chắc là chu trình (có thể là cross-edge)!", "Chỉ khi gặp đỉnh đang có màu 1 (nằm trên đường DFS hiện tại) mới là chu trình thật!"],
    editorial: "DFS 3 màu (hoặc Kahn Topo Sort kiểm tra `count < n`) chạy $O(N + M)$.",
    code: `#include <iostream>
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
}`,
  }),
  orig({
    slug: "hsg-lca-tree-distance",
    title: "Khoảng cách giữa 2 đỉnh trên Cây có trọng số bằng LCA",
    level: 2,
    topicSlugs: ["lca-binary-lifting"],
    algorithms: ["LCA", "Tree Depth Prefix"],
    prereqs: ["lca-binary-lifting"],
    skillGoal: "Dùng công thức dist(u, v) = d[u] + d[v] - 2 * d[LCA(u, v)].",
    statement: "Cho cây có trọng số $N$ đỉnh và $Q$ truy vấn tìm tổng trọng số đường đi giữa $u$ và $v$.",
    inputSpec: "Dòng 1: $N, Q$. $N-1$ cạnh $u, v, w$. $Q$ truy vấn $u, v$.",
    outputSpec: "$Q$ dòng kết quả.",
    constraints: ["1 <= N, Q <= 2×10^5", "1 <= w <= 10^9"],
    sampleIn: "4 2\n1 2 5\n1 3 2\n2 4 3\n4 3\n2 4\n",
    sampleOut: "10\n3\n",
    hints: ["Lưu distRoot[u] là tổng trọng số từ gốc 1 tới u (long long).", "dist(u, v) = distRoot[u] + distRoot[v] - 2 * distRoot[lca(u, v)]."],
    editorial: "BFS dựng bảng Binary Lifting + `distRoot[]` trong $O((N+Q)\\log N)$.",
    code: `#include <algorithm>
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
}`,
  }),
  orig({
    slug: "hsg-lca-max-edge-path",
    title: "Cạnh lớn nhất trên đường đi (u, v) trên Cây (Binary Lifting Max)",
    level: 4,
    topicSlugs: ["lca-binary-lifting"],
    algorithms: ["Binary Lifting Aggregate"],
    prereqs: ["lca-binary-lifting"],
    skillGoal: "Mở rộng bảng nhảy lưu kèm maxEdge[j][u] để truy vấn max trọng số trên đường đi O(log N).",
    statement: "Cho cây có trọng số $N$ đỉnh và $Q$ truy vấn tìm cạnh có trọng số lớn nhất trên đường đi từ $u$ tới $v$.",
    inputSpec: "Dòng 1: $N, Q$. $N-1$ cạnh $u, v, w$. $Q$ truy vấn $u, v$.",
    outputSpec: "$Q$ dòng kết quả.",
    constraints: ["2 <= N, Q <= 2×10^5"],
    sampleIn: "4 2\n1 2 5\n1 3 2\n2 4 8\n4 3\n2 3\n",
    sampleOut: "8\n5\n",
    hints: ["mx[j][u] = max(mx[j-1][u], mx[j-1][up[j-1][u]]).", "Trong quá trình nhảy LCA, liên tục lấy ans = max(ans, mx[j][u])."],
    editorial: "Binary Lifting kết hợp tổng hợp max cạnh trong $O((N+Q)\\log N)$.",
    code: `#include <algorithm>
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
}`,
  }),
  orig({
    slug: "hsg-lca-tree-diff-paths",
    title: "Đếm số đường đi phủ mỗi đỉnh trên Cây (Tree Difference Array + LCA)",
    level: 4,
    topicSlugs: ["lca-binary-lifting", "prefix-sum-diff"],
    algorithms: ["Tree Difference Array", "LCA"],
    prereqs: ["lca-binary-lifting", "prefix-sum-diff"],
    skillGoal: "Áp dụng kỹ thuật +1 tại u, +1 tại v, -1 tại lca, -1 tại parent[lca] rồi cộng dồn bottom-up.",
    statement: "Cho cây $N$ đỉnh và $M$ đường đi $(u_i, v_i)$. Sau cùng, in ra số đường đi đi qua từng đỉnh $1..N$.",
    inputSpec: "Dòng 1: $N, M$. $N-1$ cạnh. $M$ cặp $(u, v)$.",
    outputSpec: "$N$ số nguyên.",
    constraints: ["1 <= N, M <= 2×10^5"],
    sampleIn: "5 2\n1 2\n1 3\n3 4\n3 5\n2 4\n4 5\n",
    sampleOut: "1 1 2 2 1\n",
    hints: ["Với mỗi đường (u, v) có c = LCA(u, v): ++diff[u]; ++diff[v]; --diff[c]; if (par[c]) --diff[par[c]];.", "Tính tổng cây con (bottom-up) của diff[] để ra đáp án!"],
    editorial: "Tree Difference Array + LCA chạy $O((N+M)\\log N)$.",
    code: `#include <algorithm>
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
}`,
  }),
  orig({
    slug: "hsg-lca-kth-on-path",
    title: "Đỉnh thứ K trên đường đi từ u đến v trên Cây",
    level: 5,
    topicSlugs: ["lca-binary-lifting"],
    algorithms: ["Binary Lifting", "LCA"],
    prereqs: ["lca-binary-lifting"],
    skillGoal: "Chia đường đi (u, v) tại LCA(u, v) để chuyển sang bài toán nhảy tổ tiên bậc K.",
    statement: "Cho cây $N$ đỉnh và truy vấn $(u, v, k)$: tìm đỉnh thứ $k$ (0-based, tức $k=0$ là $u$) trên đường đi đơn từ $u$ đến $v$.",
    inputSpec: "Dòng 1: $N, Q$. $N-1$ cạnh. $Q$ dòng: $u, v, k$.",
    outputSpec: "$Q$ dòng kết quả.",
    constraints: ["1 <= N, Q <= 2×10^5"],
    sampleIn: "5 2\n1 2\n1 3\n3 4\n3 5\n2 4 2\n4 2 1\n",
    sampleOut: "3\n3\n",
    hints: ["Tính c = LCA(u, v) và lenU = dep[u] - dep[c], lenV = dep[v] - dep[c].", "Nếu k <= lenU: đáp án là tổ tiên bậc k của u!", "Ngược lại: đáp án là tổ tiên bậc (lenU + lenV - k) của v!"],
    editorial: "Kết hợp LCA + K-th Ancestor trong $O(\\log N)$ mỗi truy vấn.",
    code: `#include <algorithm>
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
}`,
  }),

  // ============== DIJKSTRA / DP / STRINGS / FLOW / HSGQG ORIGINALS ==============
  orig({
    slug: "hsg-dijkstra-discount-state",
    title: "Vé giảm giá 50% (State-Space Dijkstra 2 tầng)",
    level: 4,
    topicSlugs: ["dijkstra-shortest-path"],
    algorithms: ["State-Space Dijkstra"],
    prereqs: ["dijkstra-shortest-path"],
    skillGoal: "Nhân đôi không gian đỉnh thành (u, used=0/1) giải bài toán có 1 phiếu giảm giá.",
    statement: "Cho mạng bay có hướng $N$ thành phố, $M$ chuyến bay giá $w$. Bạn có 1 phiếu giảm nửa giá (`floor(w / 2)`) cho đúng 1 chuyến bay. Tìm chi phí nhỏ nhất từ 1 tới $N$.",
    inputSpec: "Dòng 1: $N, M$. $M$ chuyến bay $u, v, w$.",
    outputSpec: "Chi phí nhỏ nhất.",
    constraints: ["2 <= N <= 10^5", "1 <= M <= 2×10^5", "1 <= w <= 10^9"],
    sampleIn: "3 4\n1 2 3\n2 3 1\n1 3 7\n2 1 5\n",
    sampleOut: "2\n",
    hints: ["Đặt dist[u][0] (chưa dùng phiếu) và dist[u][1] (đã dùng phiếu).", "Từ (u, 0) đi qua cạnh w: tới (v, 0) tốn +w, hoặc tới (v, 1) tốn +w/2."],
    editorial: "State-Space Dijkstra trên đồ thị $2N$ đỉnh chạy $O((N+M)\\log N)$.",
    code: `#include <functional>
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
}`,
  }),
  orig({
    slug: "hsg-dijkstra-count-paths",
    title: "Đếm số đường đi ngắn nhất bằng Dijkstra",
    level: 3,
    topicSlugs: ["dijkstra-shortest-path"],
    algorithms: ["Dijkstra", "Shortest Path Counting"],
    prereqs: ["dijkstra-shortest-path"],
    skillGoal: "Duy trì thêm mảng ways[u] đồng bộ ngay trong bước nới lỏng của Dijkstra.",
    statement: "Cho đồ thị có hướng trọng số dương $N$ đỉnh, $M$ cạnh. Đếm số đường đi ngắn nhất từ 1 tới $N$ (modulo $10^9 + 7$).",
    inputSpec: "Dòng 1: $N, M$. $M$ cạnh $u, v, w$.",
    outputSpec: "Độ dài ngắn nhất và số cách (mod $10^9+7$).",
    constraints: ["2 <= N <= 10^5", "1 <= M <= 2×10^5"],
    sampleIn: "4 5\n1 2 1\n1 3 1\n2 4 1\n3 4 1\n1 4 2\n",
    sampleOut: "2 3\n",
    hints: ["Nếu dist[u] + w < dist[v]: gán mới ways[v] = ways[u].", "Nếu dist[u] + w == dist[v]: cộng dồn ways[v] = (ways[v] + ways[u]) % MOD!"],
    editorial: "Dijkstra + đếm đường đi trong $O((N+M)\\log N)$.",
    code: `#include <functional>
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
}`,
  }),
  orig({
    slug: "hsg-dijkstra-multi-source",
    title: "Khoảng cách tới Trạm cứu hỏa gần nhất (Multi-source Dijkstra)",
    level: 3,
    topicSlugs: ["dijkstra-shortest-path"],
    algorithms: ["Multi-source Dijkstra"],
    prereqs: ["dijkstra-shortest-path"],
    skillGoal: "Đẩy cùng lúc K đỉnh nguồn vào Min-Heap với khoảng cách 0.",
    statement: "Cho đồ thị vô hướng có trọng số $N$ đỉnh, $M$ cạnh và $K$ đỉnh có trạm cứu hỏa. Tìm khoảng cách ngắn nhất từ MỖI đỉnh $1..N$ tới trạm gần nhất.",
    inputSpec: "Dòng 1: $N, M, K$. Dòng 2: $K$ đỉnh nguồn. $M$ cạnh $u, v, w$.",
    outputSpec: "$N$ số là khoảng cách ngắn nhất tới trạm gần nhất.",
    constraints: ["1 <= K <= N <= 10^5", "1 <= M <= 2×10^5"],
    sampleIn: "4 3 2\n1 4\n1 2 5\n2 3 2\n3 4 4\n",
    sampleOut: "0 5 4 0\n",
    hints: ["Gán dist[s] = 0 và push({0, s}) cho cả K trạm ngay lúc khởi tạo, sau đó chạy đúng 1 lần Dijkstra!"],
    editorial: "Tương đương nối 1 siêu nguồn $S$ trọng số 0 tới cả $K$ trạm -> $O((N+M)\\log N)$.",
    code: `#include <functional>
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
}`,
  }),
  orig({
    slug: "hsg-dijkstra-k-shortest",
    title: "K Đường đi ngắn nhất (K-Shortest Paths Dijkstra)",
    level: 5,
    topicSlugs: ["dijkstra-shortest-path"],
    algorithms: ["K-Shortest Paths Dijkstra"],
    prereqs: ["dijkstra-shortest-path"],
    skillGoal: "Mở rộng Dijkstra cho phép mỗi đỉnh được lấy ra tối đa K lần.",
    statement: "Cho đồ thị có hướng trọng số dương $N$ đỉnh, $M$ cạnh và $K \\le 10$. In ra độ dài của $K$ đường đi ngắn nhất từ 1 tới $N$ (cho phép lặp đỉnh/cạnh).",
    inputSpec: "Dòng 1: $N, M, K$. $M$ cạnh $u, v, w$.",
    outputSpec: "$K$ số tăng dần.",
    constraints: ["2 <= N <= 10^5", "1 <= K <= 10"],
    sampleIn: "4 6 3\n1 2 1\n1 3 3\n2 3 2\n2 4 6\n3 2 8\n3 4 1\n",
    sampleOut: "4 4 7\n",
    hints: ["Đếm cnt[u] số lần đỉnh u đã được pop từ Min-Heap.", "Nếu cnt[u] >= K thì bỏ qua; ngược lại tăng cnt[u] và đẩy mọi kề {du + w, v} vào heap!"],
    editorial: "Mỗi đỉnh pop tối đa $K$ lần -> tổng $O(K(N + M) \\log(KM))$.",
    code: `#include <functional>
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
}`,
  }),
  orig({
    slug: "hsg-knapsack-bitset-subset",
    title: "Kiểm tra Chia mảng thành 2 tập bằng tổng (Bitset Subset Sum)",
    level: 3,
    topicSlugs: ["dp-knapsack-2d"],
    algorithms: ["Subset Sum", "std::bitset"],
    prereqs: ["dp-knapsack-2d"],
    skillGoal: "Giải Subset Sum siêu nhanh bằng phép dịch bit bs |= (bs << x).",
    statement: "Cho mảng $N \\le 1000$ số nguyên dương có tổng $\\le 2 \\times 10^5$. Kiểm tra xem có thể chia thành 2 tập con tổng bằng nhau không (`YES` / `NO`).",
    inputSpec: "Dòng 1: $N$. Dòng 2: $A_1..A_N$.",
    outputSpec: "`YES` hoặc `NO`.",
    constraints: ["1 <= N <= 1000", "Σ A_i <= 2×10^5"],
    sampleIn: "4\n1 5 11 5\n",
    sampleOut: "YES\n",
    hints: ["Nếu tổng S lẻ thì chắc chắn NO.", "Dùng bitset<100005> bs; bs[0] = 1; cập nhật bs |= (bs << x) rồi kiểm tra bs[S / 2]."],
    editorial: "Bitset Subset Sum $O(N \\cdot S / 64)$.",
    code: `#include <bitset>
#include <iostream>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; if (!(cin >> n)) return 0;
    bitset<100005> bs; bs[0] = 1; int s = 0;
    for (int i = 0; i < n; ++i) { int x; cin >> x; s += x; bs |= (bs << x); }
    cout << (s % 2 == 0 && bs[s / 2] ? "YES\\n" : "NO\\n");
    return 0;
}`,
  }),
  orig({
    slug: "hsg-knapsack-bounded-binary",
    title: "Bounded Knapsack — Tách số lượng theo lũy thừa của 2",
    level: 4,
    topicSlugs: ["dp-knapsack-2d"],
    algorithms: ["Binary Splitting Knapsack"],
    prereqs: ["dp-knapsack-2d"],
    skillGoal: "Biến loại đồ vật có số lượng C_i thành O(log C_i) gói đồ 0/1 Knapsack.",
    statement: "Cho $N \\le 100$ loại đồ vật, loại $i$ có trọng lượng $w_i$, giá trị $v_i$ và tối đa $c_i$ món. Tìm tổng giá trị lớn nhất với sức chứa $W \\le 10^4$.",
    inputSpec: "Dòng 1: $N, W$. $N$ dòng: $w_i, v_i, c_i$.",
    outputSpec: "Tổng giá trị lớn nhất.",
    constraints: ["1 <= N <= 100", "1 <= W <= 10^4", "1 <= c_i <= 10^4"],
    sampleIn: "2 7\n2 3 2\n3 5 2\n",
    sampleOut: "11\n",
    hints: ["Tách số lượng c thành các bó 1, 2, 4, 8, ..., phần dư.", "Mọi số nguyên trong [0..c] đều biểu diễn được từ các bó này -> đưa về 0/1 Knapsack chuẩn!"],
    editorial: "Binary Splitting giảm độ phức tạp từ $O(W \\sum c_i)$ xuống $O(W \\sum \\log c_i)$.",
    code: `#include <algorithm>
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
}`,
  }),
  orig({
    slug: "hsg-dp-tree-max-matching",
    title: "Cặp ghép cực đại trên Cây (Tree Matching DP O(N))",
    level: 3,
    topicSlugs: ["dp-tree-bitmask"],
    algorithms: ["Tree DP"],
    prereqs: ["dp-tree-bitmask"],
    skillGoal: "Tree DP 2 trạng thái dp[u][0/1] (u chưa ghép / u đã ghép với 1 con).",
    statement: "Cho cây $N$ đỉnh. Chọn nhiều cạnh nhất sao cho không có 2 cạnh nào chung đỉnh.",
    inputSpec: "Dòng 1: $N$. $N-1$ cạnh $u, v$.",
    outputSpec: "Số cạnh tối đa.",
    constraints: ["1 <= N <= 2×10^5"],
    sampleIn: "5\n1 2\n1 3\n3 4\n3 5\n",
    sampleOut: "2\n",
    hints: ["dp[u][0] = Σ max(dp[v][0], dp[v][1]).", "dp[u][1] = chọn 1 con v ghép với u: dp[u][0] - max(dp[v][0], dp[v][1]) + dp[v][0] + 1."],
    editorial: "Tree DP $O(N)$ chuẩn mực (có thể cài không đệ quy theo thứ tự BFS đảo ngược).",
    code: `#include <algorithm>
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
}`,
  }),

  // ============== PHASE 6 STRINGS & FLOW ORIGINALS ==============
  orig({
    slug: "hsg-kmp-min-period",
    title: "Chu kỳ nhỏ nhất của xâu (KMP Border Property)",
    level: 2,
    topicSlugs: ["string-hashing-kmp"],
    algorithms: ["KMP Prefix Function"],
    prereqs: ["string-hashing-kmp"],
    skillGoal: "Vận dụng công thức kinh điển: chu kỳ nhỏ nhất của S là p = N - π[N - 1].",
    statement: "Cho xâu $S$ độ dài $N \\le 10^6$. Tìm độ dài tiền tố ngắn nhất $p$ sao cho $S$ là tiền tố của chuỗi lặp vô hạn tiền tố đó.",
    inputSpec: "Một xâu $S$.",
    outputSpec: "Độ dài chu kỳ nhỏ nhất $p$.",
    constraints: ["1 <= |S| <= 10^6"],
    sampleIn: "abcabca\n",
    sampleOut: "3\n",
    hints: ["Tính mảng prefix function pi[] của KMP.", "p = N - pi[N - 1] luôn là độ dài chu kỳ nhỏ nhất!"],
    editorial: "Chứng minh trực tiếp từ định nghĩa border dài nhất $\\pi[N - 1]$ trong $O(N)$.",
    code: `#include <iostream>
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
}`,
  }),
  orig({
    slug: "hsg-hash-longest-palindrome-bs",
    title: "Xâu con đối xứng dài nhất (Double Hash + Binary Search)",
    level: 4,
    topicSlugs: ["string-hashing-kmp", "manacher"],
    algorithms: ["Rolling Hash", "Binary Search"],
    prereqs: ["string-hashing-kmp", "binary-search"],
    skillGoal: "Dùng Rolling Hash xuôi & ngược kiểm tra Palindrome trong O(1), chặt nhị phân bán kính.",
    statement: "Cho xâu $S$ độ dài $N \\le 10^5$. Tìm độ dài xâu con liên tiếp đối xứng dài nhất.",
    inputSpec: "Một xâu $S$.",
    outputSpec: "Độ dài Palindrome dài nhất.",
    constraints: ["1 <= |S| <= 10^5"],
    sampleIn: "aybabtu\n",
    sampleOut: "3\n",
    hints: ["Xây Rolling Hash cho cả S lẫn xâu đảo ngược revS.", "Với mỗi tâm (lẻ và chẵn), chặt nhị phân bán kính lớn nhất mà hash xuôi == hash ngược!"],
    editorial: "Rolling Hash + Binary Search chạy $O(N \\log N)$ (hoặc Manacher $O(N)$).",
    code: `#include <algorithm>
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
}`,
  }),
  orig({
    slug: "hsg-hash-distinct-substrings",
    title: "Đếm số xâu con phân biệt độ dài K (Double Hash)",
    level: 3,
    topicSlugs: ["string-hashing-kmp"],
    algorithms: ["Double Rolling Hash", "Sorting Unique"],
    prereqs: ["string-hashing-kmp"],
    skillGoal: "Dùng cặp Double Hash (h1, h2) đếm chính xác số xâu con phân biệt độ dài K.",
    statement: "Cho xâu $S$ độ dài $N \\le 2 \\times 10^5$ và số nguyên $K$. Đếm số xâu con liên tiếp độ dài $K$ đôi một phân biệt.",
    inputSpec: "Dòng 1: $K$. Dòng 2: xâu $S$.",
    outputSpec: "Số xâu con phân biệt độ dài $K$.",
    constraints: ["1 <= K <= |S| <= 2×10^5"],
    sampleIn: "2\nababa\n",
    sampleOut: "2\n",
    hints: ["Sinh tất cả N - K + 1 cặp Double Hash {h1, h2} đưa vào vector.", "Sort + unique để đếm số cặp phân biệt trong O(N log N)."],
    editorial: "Double Hash + Sort Unique chạy $O(N \\log N)$ an toàn chống va chạm.",
    code: `#include <algorithm>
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
}`,
  }),
  orig({
    slug: "hsg-kmp-automaton-dp",
    title: "Đếm xâu không chứa mẫu cấm (KMP Automaton + DP)",
    level: 5,
    topicSlugs: ["string-hashing-kmp", "dp-foundation-lis"],
    algorithms: ["KMP Automaton", "Dynamic Programming"],
    prereqs: ["string-hashing-kmp", "dp-foundation-lis"],
    skillGoal: "Dựng bảng chuyển trạng thái aut[j][c] của KMP kết hợp DP đếm xâu độ dài N.",
    statement: "Đếm số xâu nhị phân (`0`/`1`) độ dài $N \\le 1000$ KHÔNG chứa xâu mẫu $P$ ($|P| \\le 50$) làm xâu con liên tiếp (modulo $10^9 + 7$).",
    inputSpec: "Dòng 1: $N$. Dòng 2: xâu nhị phân $P$.",
    outputSpec: "Số xâu thỏa mãn modulo $10^9 + 7$.",
    constraints: ["1 <= N <= 1000", "1 <= |P| <= 50"],
    sampleIn: "3\n11\n",
    sampleOut: "5\n",
    hints: ["Xây bảng chuyển trạng thái KMP aut[j][bit]: đang khớp j ký tự đầu của P, thêm ký tự bit sẽ nhảy sang khớp bao nhiêu ký tự?", "DP dp[len][j] tránh hoàn toàn trạng thái j == |P|!"],
    editorial: "KMP Automaton + DP chạy $O(N \\cdot |P| \\cdot 2)$.",
    code: `#include <iostream>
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
}`,
  }),
  orig({
    slug: "hsg-z-function-matching",
    title: "Cài đặt Hàm Z (Z-Function) trong O(N)",
    level: 2,
    topicSlugs: ["string-hashing-kmp", "z-function"],
    algorithms: ["Z-Algorithm"],
    prereqs: ["string-hashing-kmp"],
    skillGoal: "Duy trì Z-box [L, R] tính đồng thời LCP của S với mọi hậu tố trong O(N).",
    statement: "Cho xâu $S$ độ dài $N \\le 10^6$. Tính tổng $\\sum_{i=1}^{N-1} Z[i]$ với $Z[i]$ là độ dài tiền tố chung dài nhất của $S$ và $S[i..N-1]$.",
    inputSpec: "Một xâu $S$.",
    outputSpec: "Tổng các giá trị $Z[1..N-1]$.",
    constraints: ["1 <= |S| <= 10^6"],
    sampleIn: "abacaba\n",
    sampleOut: "5\n",
    hints: ["Nếu i <= R, khởi tạo z[i] = min(R - i + 1, z[i - L]).", "Mở rộng trực tiếp bằng while và cập nhật [L, R] nếu i + z[i] - 1 > R."],
    editorial: "Thuật toán Z chuẩn $O(N)$.",
    code: `#include <algorithm>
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
}`,
  }),
  orig({
    slug: "hsg-hash-lex-compare-sub",
    title: "So sánh thứ tự từ điển 2 xâu con trong O(log N)",
    level: 4,
    topicSlugs: ["string-hashing-kmp"],
    algorithms: ["Rolling Hash", "Binary Search LCP"],
    prereqs: ["string-hashing-kmp", "binary-search"],
    skillGoal: "Chặt nhị phân tìm LCP của 2 xâu con rồi so sánh ký tự khác nhau đầu tiên.",
    statement: "Cho xâu $S$ và $Q$ truy vấn so sánh 2 xâu con $S[l_1..r_1]$ và $S[l_2..r_2]$ (`<`, `=`, `>`).",
    inputSpec: "Dòng 1: $S$. Dòng 2: $Q$. $Q$ dòng: $l_1, r_1, l_2, r_2$ (1-based).",
    outputSpec: "$Q$ dòng gồm `<`, `=` hoặc `>`.",
    constraints: ["1 <= |S|, Q <= 10^5"],
    sampleIn: "banana\n2\n2 4 4 6\n1 3 4 6\n",
    sampleOut: "=\n>\n",
    hints: ["Chặt nhị phân độ dài tiền tố chung dài nhất lcp <= min(len1, len2) dùng Rolling Hash O(1).", "Nếu lcp == min(len1, len2) thì so sánh độ dài; ngược lại so sánh s[l1 + lcp - 1] và s[l2 + lcp - 1]!"],
    editorial: "Hash + Binary Search LCP trong $O(Q \\log N)$.",
    code: `#include <algorithm>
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
}`,
  }),
  orig({
    slug: "hsg-kmp-two-patterns",
    title: "Tìm xâu ngắn nhất chứa đồng thời 2 xâu S1 và S2",
    level: 3,
    topicSlugs: ["string-hashing-kmp"],
    algorithms: ["KMP Overlap"],
    prereqs: ["string-hashing-kmp"],
    skillGoal: "Dùng KMP tìm phần gối đầu (hậu tố của S1 = tiền tố của S2) dài nhất.",
    statement: "Cho hai xâu $A, B$. Tìm độ dài ngắn nhất của một xâu chứa cả $A$ và $B$ làm xâu con liên tiếp.",
    inputSpec: "Hai dòng chứa $A$ và $B$.",
    outputSpec: "Độ dài ngắn nhất.",
    constraints: ["1 <= |A|, |B| <= 2×10^5"],
    sampleIn: "ababa\nbabac\n",
    sampleOut: "6\n",
    hints: ["Kiểm tra xem xâu này đã nằm trọn trong xâu kia chưa bằng KMP.", "Nếu chưa, độ dài gối đầu lớn nhất khi xếp A trước B là pi.back() của xâu B + '#' + A."],
    editorial: "Thử cả 2 thứ tự `A -> B` và `B -> A` bằng KMP trong $O(|A| + |B|)$.",
    code: `#include <algorithm>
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
}`,
  }),

  // ============== MAX FLOW & HSGQG STRATEGY ORIGINALS ==============
  orig({
    slug: "hsg-flow-vertex-capacity",
    title: "Luồng cực đại có Giới hạn dung lượng tại Đỉnh (Vertex Splitting)",
    level: 4,
    topicSlugs: ["max-flow-dinic"],
    algorithms: ["Vertex Splitting", "Dinic Max Flow"],
    prereqs: ["max-flow-dinic"],
    skillGoal: "Tách mỗi đỉnh u thành u_in -> u_out có dung lượng cap[u] để mô hình hóa giới hạn đỉnh.",
    statement: "Mạng $N$ đỉnh, mỗi đỉnh trung gian $2..N-1$ chỉ chịu được tối đa $C_u$ đơn vị luồng đi qua; các cạnh có dung lượng vô hạn. Tìm luồng cực đại từ 1 tới $N$.",
    inputSpec: "Dòng 1: $N, M$. Dòng 2: $C_1..C_N$. $M$ cạnh có hướng $u, v$.",
    outputSpec: "Luồng cực đại.",
    constraints: ["2 <= N <= 300", "1 <= M <= 2000"],
    sampleIn: "4 4\n100 5 3 100\n1 2\n1 3\n2 4\n3 4\n",
    sampleOut: "8\n",
    hints: ["Tách mỗi đỉnh u thành u_in = u và u_out = u + N, nối cạnh (u_in -> u_out) dung lượng C_u.", "Mỗi cạnh gốc (u -> v) nối từ u_out -> v_in với dung lượng INF."],
    editorial: "Kỹ thuật Vertex Splitting kinh điển + Dinic.",
    code: TEMPLATE_CPP("Vertex Splitting: nối u_in -> u_out (cap C_u) và u_out -> v_in (INF), chạy Dinic từ 1_in tới N_out."),
  }),
  orig({
    slug: "hsg-flow-project-selection",
    title: "Chọn Dự án Phụ thuộc Lợi nhuận Lớn nhất (Min Cut Closure)",
    level: 5,
    topicSlugs: ["max-flow-dinic"],
    algorithms: ["Project Selection Min-Cut", "Dinic"],
    prereqs: ["max-flow-dinic"],
    skillGoal: "Mô hình hóa bài toán chọn tập đóng (Maximum Weight Closure) thành Min Cut.",
    statement: "Có $N$ dự án mang lợi nhuận $p_i$ (dương là lãi, âm là chi phí) và $M$ ràng buộc chọn $u$ thì PHẢI chọn $v$. Tìm tổng lợi nhuận lớn nhất.",
    inputSpec: "Dòng 1: $N, M$. Dòng 2: $p_1..p_N$. $M$ ràng buộc $u, v$.",
    outputSpec: "Tổng lợi nhuận lớn nhất.",
    constraints: ["1 <= N <= 300", "0 <= M <= 2000"],
    sampleIn: "3 2\n10 -4 -3\n1 2\n1 3\n",
    sampleOut: "3\n",
    hints: ["Nối S -> u (cap p_u) với dự án lãi p_u > 0; nối u -> T (cap -p_u) với dự án lỗ p_u < 0.", "Mỗi ràng buộc u -> v thêm cạnh dung lượng INF.", "Đáp án = Tổng mọi p_u > 0 trừ đi MinCut(S, T)!"],
    editorial: "Mô hình Project Selection Min-Cut nổi tiếng của Olympic Tin học.",
    code: `#include <algorithm>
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
}`,
  }),
  orig({
    slug: "hsg-flow-disjoint-paths",
    title: "Số đường đi không chung cạnh tối đa (Edge-Disjoint Paths)",
    level: 3,
    topicSlugs: ["max-flow-dinic"],
    algorithms: ["Max Flow Unit Capacity"],
    prereqs: ["max-flow-dinic"],
    skillGoal: "Đặt dung lượng mọi cạnh bằng 1 để đếm số đường đi không chung cạnh theo định lý Menger.",
    statement: "Cho đồ thị có hướng $N$ đỉnh, $M$ cạnh. Tìm số đường đi từ 1 tới $N$ nhiều nhất sao cho không có 2 đường nào đi chung cùng một cạnh.",
    inputSpec: "Dòng 1: $N, M$. $M$ cạnh có hướng $u, v$.",
    outputSpec: "Số đường đi tối đa.",
    constraints: ["2 <= N <= 500", "1 <= M <= 1000"],
    sampleIn: "4 5\n1 2\n1 3\n2 4\n3 4\n2 3\n",
    sampleOut: "2\n",
    hints: ["Gán cap = 1 cho mọi cạnh rồi chạy Dinic(1, N)."],
    editorial: "Định lý Menger: số đường đi rời cạnh tối đa bằng Max Flow khi mọi cạnh có `cap = 1`.",
    code: TEMPLATE_CPP("Gán cap = 1 cho mọi cạnh có hướng và gọi Dinic::maxFlow(1, n)."),
  }),
  orig({
    slug: "hsg-flow-grid-min-cut",
    title: "Cắt lưới 2D tách hai tập ô với chi phí nhỏ nhất (Grid Min Cut)",
    level: 5,
    topicSlugs: ["max-flow-dinic"],
    algorithms: ["Grid Min Cut", "Dinic"],
    prereqs: ["max-flow-dinic"],
    skillGoal: "Mô hình hóa gán nhãn 2 màu trên lưới 2D có thưởng/phạt ô kề nhau thành Min Cut.",
    statement: "Cho $N$ phần tử, chọn nhóm A nhận $a_i$, chọn nhóm B nhận $b_i$; nếu hai phần tử $(u, v)$ khác nhóm bị phạt $c_{uv}$. Tìm tổng lợi ích lớn nhất.",
    inputSpec: "Dòng 1: $N, M$. $N$ cặp $(a_i, b_i)$. $M$ cặp $(u, v, c)$.",
    outputSpec: "Tổng lợi ích lớn nhất.",
    constraints: ["1 <= N <= 300"],
    sampleIn: "2 1\n10 2\n3 9\n1 2 4\n",
    sampleOut: "15\n",
    hints: ["Tổng tối đa lý thuyết = Σ(a_i + b_i). Nối S->i (cap a_i), i->T (cap b_i), cạnh 2 chiều u<->v (cap c).", "Đáp án = Σ(a_i + b_i) - MinCut(S, T) - ... (chú ý tổng chọn 1 trong 2 là Σ max hoặc trừ trực tiếp min cut trên mạng 2 chiều)!"],
    editorial: "Nếu cắt S->i (mất a_i nghĩa là i về B), cắt i->T (mất b_i nghĩa là i về A), cắt u<->v (mất c vì khác nhóm) -> Đáp án = $\\sum (a_i + b_i) - \\text{MinCut}(S, T)$!",
    code: `#include <algorithm>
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
}`,
  }),
  orig({
    slug: "hsg-flow-circulation-demand",
    title: "Kiểm tra tồn tại Luồng có Cận dưới (Lower Bound Flow)",
    level: 5,
    topicSlugs: ["max-flow-dinic"],
    algorithms: ["Lower Bound Max Flow", "Super Source / Super Sink"],
    prereqs: ["max-flow-dinic"],
    skillGoal: "Biến cạnh có cận dưới [low, high] thành cạnh dư (high - low) và cân bằng dòng vào/ra tại mỗi đỉnh.",
    statement: "Mạng có hướng $N$ đỉnh, $M$ cạnh $(u, v)$ yêu cầu luồng nằm trong $[L_i, R_i]$. Kiểm tra xem có tồn tại luồng tuần hoàn hợp lệ thỏa mãn bảo toàn luồng tại mọi đỉnh không (`YES` / `NO`).",
    inputSpec: "Dòng 1: $N, M$. $M$ dòng: $u, v, L, R$.",
    outputSpec: "`YES` hoặc `NO`.",
    constraints: ["2 <= N <= 200", "1 <= M <= 1000"],
    sampleIn: "3 3\n1 2 2 5\n2 3 2 5\n3 1 2 5\n",
    sampleOut: "YES\n",
    hints: ["Gửi bắt buộc L đơn vị qua mỗi cạnh, cạnh còn lại dung lượng R - L.", "Tính độ chênh lệch balance[u] = ΣL_in - ΣL_out; nối siêu nguồn SS tới đỉnh dư (balance > 0) và đỉnh thiếu tới siêu đích TT.", "Tồn tại lời giải ⇔ MaxFlow(SS, TT) == tổng balance dương!"],
    editorial: "Kỹ thuật Lower Bound Circulation kinh điển cấp HSGQG/IOI.",
    code: TEMPLATE_CPP("Xây SS/TT từ balance[u] = inLow - outLow và kiểm tra Dinic(SS, TT) == totalNeed."),
  }),
  orig({
    slug: "hsg-flow-matching-konig",
    title: "Phủ đỉnh nhỏ nhất trên Lưới 2D bằng Định lý König",
    level: 4,
    topicSlugs: ["max-flow-dinic", "bipartite-matching"],
    algorithms: ["König Theorem", "Bipartite Matching"],
    prereqs: ["max-flow-dinic"],
    skillGoal: "Quy bài toán quét sạch mọi ô `*` bằng số hàng + cột ít nhất thành Minimum Vertex Cover = Max Matching.",
    statement: "Cho bảng $N \\times N$ ($N \\le 300$) chứa các chướng ngại vật `*`. Mỗi lần bắn laser phá hủy toàn bộ 1 hàng hoặc 1 cột. Tìm số lần bắn ít nhất để phá hết mọi `*`.",
    inputSpec: "Dòng 1: $N$. $N$ dòng bản đồ.",
    outputSpec: "Số lần bắn ít nhất.",
    constraints: ["1 <= N <= 300"],
    sampleIn: "3\n*.*\n.*.\n*..\n",
    sampleOut: "2\n",
    hints: ["Mỗi hàng r là 1 đỉnh trái, mỗi cột c là 1 đỉnh phải; mỗi ô '*' ở (r, c) là cạnh nối r - c!", "Chọn ít hàng + cột nhất phủ hết mọi cạnh chính là Minimum Vertex Cover!", "Theo Định lý König trên đồ thị hai phía: Min Vertex Cover == Max Matching!"],
    editorial: "Dựng đồ thị hai phía hàng-cột và chạy Dinic $O(E \\sqrt{N})$.",
    code: TEMPLATE_CPP("Nối S -> hàng r (1), cột c -> T (1), ô '*' nối hàng r -> cột c (1); đáp án = MaxFlow(S, T)."),
  }),

  // ============== PHASE 7 HSGQG STRATEGY ORIGINALS ==============
  orig({
    slug: "hsg-subtask-bridge-toll",
    title: "[Chiến lược HSGQG] Phân rã Subtask — Thu phí đoạn đường cực đại",
    level: 4,
    topicSlugs: ["hsgqg-strategy-partial"],
    algorithms: ["Partial Scoring", "Prefix Sum / Binary Search / Segment Tree"],
    prereqs: ["prefix-sum-diff", "segment-tree-lazy"],
    skillGoal: "Thực hành thiết kế từ Subtask 1 O(N^2) lên Subtask Full O(N log N) trong cùng 1 bài thi.",
    statement: "Cho dãy $N$ trạm có lợi nhuận $A_i$ (có thể âm) và độ dài tối thiểu $L$, tối đa $R$ ($1 \\le L \\le R \\le N$). Tìm tổng lớn nhất của một đoạn con liên tiếp có độ dài nằm trong $[L, R]$.\n• Subtask 1 (30%): $N \\le 2000$.\n• Subtask 2 (70%): $N \\le 2 \\times 10^5$.",
    inputSpec: "Dòng 1: $N, L, R$. Dòng 2: $A_1..A_N$.",
    outputSpec: "Tổng đoạn con lớn nhất có độ dài trong $[L, R]$.",
    constraints: ["1 <= L <= R <= N <= 2×10^5", "-10^9 <= A_i <= 10^9"],
    sampleIn: "6 2 3\n-2 5 -1 4 -3 6\n",
    sampleOut: "8\n",
    hints: ["Tổng đoạn [j+1..i] là P[i] - P[j] với j ∈ [i - R, i - L].", "Subtask 1 (30%): 2 vòng for duyệt mọi (i, j) trong O(N^2).", "Full (100%): Duy trì min(P[j]) trên cửa sổ trượt [i - R, i - L] bằng Monotonic Deque trong O(N)!"],
    editorial: "Bài toán mẫu mực cho tư duy HSGQG: dùng Subtask 1 $O(N^2)$ làm `brute` để Stress Test lời giải Full **Prefix Sum + Monotonic Queue $O(N)$**!",
    code: `#include <algorithm>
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
}`,
  }),
  orig({
    slug: "hsg-max-test-overflow-trap",
    title: "[Chiến lược HSGQG] Bẫy Max-Test: Tràn số ở Subtask cuối",
    level: 3,
    topicSlugs: ["hsgqg-strategy-partial"],
    algorithms: ["Overflow Audit", "Max-Test Verification"],
    prereqs: ["hsgqg-strategy-partial"],
    skillGoal: "Tính chính xác tổng bình phương độ lệch modulo 10^9 + 7 không tràn int/long long.",
    statement: "Cho mảng $N \\le 2 \\times 10^5$ số nguyên $A_i \\le 10^9$. Tính $\\sum_{1 \\le i < j \\le N} (A_i - A_j)^2 \\bmod (10^9 + 7)$.",
    inputSpec: "Dòng 1: $N$. Dòng 2: $A_1..A_N$.",
    outputSpec: "Kết quả modulo $10^9 + 7$.",
    constraints: ["2 <= N <= 2×10^5", "0 <= A_i <= 10^9"],
    sampleIn: "3\n1 3 5\n",
    sampleOut: "24\n",
    hints: ["Khai triển Σ_{i<j}(A_i - A_j)^2 = N · Σ(A_i^2) - (Σ A_i)^2!", "Phải lấy modulo ở TỪNG bước cộng/nhân và cộng thêm + MOD khi thực hiện phép trừ!"],
    editorial: "Công thức đại số giảm $O(N^2) \\to O(N)$ với xử lý modulo an toàn tuyệt đối.",
    code: `#include <iostream>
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
}`,
  }),
  orig({
    slug: "hsg-partial-tree-to-line",
    title: "[Chiến lược HSGQG] Từ Đường thẳng (Subtask 1) lên Cây (Full Euler Tour)",
    level: 4,
    topicSlugs: ["hsgqg-strategy-partial", "euler-tour"],
    algorithms: ["Euler Tour", "Difference Array on Tree"],
    prereqs: ["lca-binary-lifting"],
    skillGoal: "Dùng Subtask 'cây là đường thẳng' để nhìn ra lời giải tổng quát trên cây bằng Euler Tour.",
    statement: "Cho cây $N$ đỉnh gốc 1 (ban đầu giá trị 0) và $Q$ lệnh cộng $+V$ vào TOÀN BỘ cây con gốc $u$. Sau $Q$ lệnh, in giá trị của $N$ đỉnh.",
    inputSpec: "Dòng 1: $N, Q$. $N-1$ cạnh. $Q$ dòng: $u, V$.",
    outputSpec: "$N$ số là giá trị cuối cùng của các đỉnh.",
    constraints: ["1 <= N, Q <= 2×10^5"],
    sampleIn: "4 2\n1 2\n1 3\n3 4\n1 5\n3 2\n",
    sampleOut: "5 5 7 7\n",
    hints: ["Khi tất cả lệnh cộng diễn ra trước khi in, chỉ cần cộng dồn add[u] += V rồi lan truyền Top-Down từ gốc xuống con trong O(N)!"],
    editorial: "Nhận xét bản chất Top-Down giúp giải bài trong $O(N + Q)$ không cần đến Segment Tree!",
    code: `#include <iostream>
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
}`,
  }),
  orig({
    slug: "hsg-memory-rolling-256mb",
    title: "[Chiến lược HSGQG] Nén bộ nhớ DP 2D dưới ngưỡng 64 MB",
    level: 3,
    topicSlugs: ["hsgqg-strategy-partial", "dp-knapsack-2d"],
    algorithms: ["Rolling Array DP", "Memory Optimization"],
    prereqs: ["dp-knapsack-2d"],
    skillGoal: "Tính độ dài xâu con chung dài nhất (LCS) của 2 xâu độ dài 5000 chỉ dùng 2 hàng O(M).",
    statement: "Cho 2 xâu $S, T$ độ dài $\\le 5000$. Tính ĐỘ DÀI LCS với giới hạn bộ nhớ chỉ **16 MB** (mảng `int dp[5005][5005]` tốn 100 MB sẽ bị MLE!).",
    inputSpec: "Hai dòng $S$ và $T$.",
    outputSpec: "Độ dài LCS.",
    constraints: ["1 <= |S|, |T| <= 5000", "Memory Limit: 16 MB"],
    sampleIn: "abcbdab\nbdcaba\n",
    sampleOut: "4\n",
    hints: ["Hàng i của bảng LCS chỉ phụ thuộc duy nhất hàng i - 1!", "Chỉ giữ vector<int> prev(m+1), cur(m+1) rồi swap(prev, cur) sau mỗi hàng."],
    editorial: "Rolling Array giảm bộ nhớ từ 100 MB xuống 40 KB.",
    code: `#include <algorithm>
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
}`,
  }),
  orig({
    slug: "hsg-constant-factor-cache",
    title: "[Chiến lược HSGQG] Tối ưu Cache Locality trong Nhân Ma trận",
    level: 4,
    topicSlugs: ["hsgqg-strategy-partial"],
    algorithms: ["Cache-Friendly i-k-j Matrix Multiplication"],
    prereqs: ["hsgqg-strategy-partial"],
    skillGoal: "Đổi thứ tự vòng lặp nhân ma trận từ i-j-k sang i-k-j tăng tốc gấp 4 lần nhờ CPU Cache.",
    statement: "Cho hai ma trận vuông $A, B$ kích thước $N \\times N$ ($N \\le 400$). Tính ma trận tích $C = A \\times B \\bmod (10^9 + 7)$ và in tổng toàn bộ phần tử của $C$ (mod $10^9 + 7$).",
    inputSpec: "Dòng 1: $N$. $N$ dòng ma trận $A$, tiếp theo $N$ dòng ma trận $B$.",
    outputSpec: "Tổng phần tử ma trận $C$ modulo $10^9 + 7$.",
    constraints: ["1 <= N <= 400"],
    sampleIn: "2\n1 2\n3 4\n5 6\n7 8\n",
    sampleOut: "134\n",
    hints: ["Trong thứ tự i-j-k, B[k][j] nhảy cóc qua từng hàng -> cache miss liên tục!", "Đổi sang thứ tự i-k-j: cố định a_ik = A[i][k], quét tuyến tính C[i][j] += a_ik * B[k][j] trên hàng liên tiếp!"],
    editorial: "Thứ tự `i -> k -> j` khai thác tối đa CPU L1/L2 Cache trong C++17.",
    code: `#include <iostream>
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
}`,
  }),
];
