import type { LessonDocument } from "@/types/curriculum";

export const PHASE_4_5_LESSONS: LessonDocument[] = [
  // ===================== 13. DFS, BFS & COMPONENTS =====================
  {
    topicId: "t-4-2",
    topicSlug: "dfs-bfs-components",
    version: "1.0.0",
    tier: "foundation",
    intro: {
      problemSolved:
        "Khám phá cấu trúc của một đồ thị $V$ đỉnh, $E$ cạnh: tìm xem từ $S$ có đi được đến $T$ không, đếm số thành phần liên thông, tìm **đường đi ngắn nhất theo số cạnh** (BFS), kiểm tra đồ thị hai phía (2-coloring) và phát hiện chu trình.",
      whyLearn:
        "DFS và BFS là hai viên gạch nền tảng của toàn bộ Lý thuyết Đồ thị. Mọi thuật toán nâng cao sau này — Euler Tour, LCA, Topo Sort, Tarjan SCC, Dinic Max Flow — đều xây trực tiếp trên khung của DFS và BFS.",
      whenToUse: [
        "Cần tìm đường đi ngắn nhất trên đồ thị **không trọng số** (hoặc lưới 2D đi 4 hướng) $\\Rightarrow$ dùng **BFS**.",
        "Cần duyệt cây, phân tích cấu trúc chu trình, tính kích thước cây con, kiểm tra liên thông $\\Rightarrow$ dùng **DFS**.",
        "Đồ thị có trọng số chỉ gồm `0` và `1` $\\Rightarrow$ dùng **0-1 BFS** với `std::deque` trong $O(V + E)$.",
      ],
      problemPatterns: [
        "Đếm số phòng/đảo trên lưới 2D (CSES Counting Rooms) và tìm đường thoát mê cung (CSES Labyrinth).",
        "Kiểm tra đồ thị hai phía / chia 2 đội không có cặp đối thủ (CSES Building Teams).",
        "Truy vết đường đi ngắn nhất bằng mảng `parent[]`.",
      ],
    },
    theory: {
      glossary: [
        {
          term: "Danh sách kề (Adjacency List)",
          definition: "`vector<vector<int>> adj(n + 1)` lưu với mỗi đỉnh $u$ danh sách các đỉnh kề với $u$. Tốn bộ nhớ $O(V + E)$.",
        },
        {
          term: "Đồ thị hai phía (Bipartite Graph)",
          definition: "Đồ thị có thể tô 2 màu `{0, 1}` cho mọi đỉnh sao cho không có cạnh nào nối 2 đỉnh cùng màu (tương đương: không chứa chu trình độ dài lẻ).",
        },
        {
          term: "BFS Wavefront (Duyệt theo tầng khoảng cách)",
          definition: "Hàng đợi `queue` của BFS luôn chứa các đỉnh theo thứ tự khoảng cách không giảm $d, d, \\dots, d+1, d+1$. Nhờ đó lần ĐẦU TIÊN chạm tới đỉnh $v$ chắc chắn là đường đi ngắn nhất!",
        },
      ],
      intuitionFirst:
        "Hãy tưởng tượng bạn đứng giữa mê cung:\n• **DFS** giống như đi sâu hết một hành lang cho tới khi gặp ngõ cụt rồi mới quay lại ngã rẽ gần nhất để rẽ nhánh khác (dùng Ngăn xếp / Đệ quy).\n• **BFS** giống như thả một giọt nước loang đều thành từng vòng sóng đồng tâm: đầu tiên thăm tất cả các phòng cách 1 bước, rồi mới tới tất cả các phòng cách 2 bước, 3 bước... Vì loang đều theo từng vòng, phòng nào sóng chạm tới trước CHẮC CHẮN gần hơn!",
      stepByStepIdea: [
        {
          heading: "1. Khung chuẩn BFS tìm đường đi ngắn nhất & truy vết",
          tier: "foundation",
          content:
            "1) Khởi tạo `dist(n + 1, -1)`, `parent(n + 1, -1)`.\n2) Gán `dist[start] = 0`, đẩy `start` vào `queue<int> q`.\n3) Chừng nào `!q.empty()`: lấy `u = q.front(); q.pop();`. Với mọi `v` kề `u`: nếu `dist[v] == -1`, **ĐÁNH DẤU NGAY** `dist[v] = dist[u] + 1; parent[v] = u; q.push(v);`.\n4) Truy vết ngược từ `target` về `start` theo `parent[]` rồi `reverse`.",
        },
        {
          heading: "2. Lỗi kinh điển trong BFS: Đánh dấu visited khi pop thay vì khi push!",
          tier: "foundation",
          content:
            "Nếu bạn chỉ đánh dấu `vis[u] = true` lúc `pop()` ra khỏi queue thay vì lúc `push()`, cùng một đỉnh $v$ có thể bị đẩy vào hàng đợi hàng nghìn lần bởi nhiều đỉnh cha cùng tầng $\\Rightarrow$ bùng nổ thành $O(V \\cdot E)$ gây TLE và MLE!",
        },
        {
          heading: "3. Kiểm tra đồ thị hai phía (2-Coloring) bằng BFS/DFS",
          tier: "advanced",
          content:
            "Tô màu `color[start] = 0`. Khi đi từ `u` sang đỉnh kề `v`:\n• Nếu `v` chưa tô màu (`-1`): gán `color[v] = color[u] ^ 1` và duyệt tiếp.\n• Nếu `color[v] == color[u]`: phát hiện mâu thuẫn (chu trình lẻ) $\\Rightarrow$ kết luận `IMPOSSIBLE`!\nLưu ý: Đồ thị có thể **không liên thông**, phải chạy vòng `for (int i = 1; i <= n; ++i)` cho mọi đỉnh chưa thăm!",
        },
      ],
      concreteWorkedExample: {
        inputDescription: "Đồ thị vô hướng 5 đỉnh, các cạnh (1,2), (1,3), (2,4), (3,4), (4,5). Tìm đường ngắn nhất từ 1 đến 5 bằng BFS.",
        walkthrough:
          "• Tầng 0: `q = [1]`, `dist[1] = 0`.\n• Pop 1 -> thăm 2, 3 (`dist[2]=1, dist[3]=1`, `parent=1`), `q = [2, 3]`.\n• Pop 2 -> thăm 4 (`dist[4]=2, parent[4]=2`), `q = [3, 4]`.\n• Pop 3 -> 4 đã thăm -> bỏ qua.\n• Pop 4 -> thăm 5 (`dist[5]=3, parent[5]=4`).\n• Truy vết ngược: `5 <- 4 <- 2 <- 1` -> đường đi `1 -> 2 -> 4 -> 5` (3 cạnh).",
        finalResult: "Độ dài ngắn nhất = 3 cạnh (4 đỉnh: 1 -> 2 -> 4 -> 5).",
      },
    },
    simulation: {
      visualizerType: "graph_traversal",
      title: "Mô phỏng BFS từng tầng tìm đường ngắn nhất 1 -> 5",
      sampleInput: "V = 5, E = {(1,2),(1,3),(2,4),(3,4),(4,5)}, Start = 1",
      steps: [
        {
          stepIndex: 0,
          title: "Khởi tạo: Đẩy đỉnh 1 vào Queue",
          explanation: "dist[1] = 0, các đỉnh khác = ∞.",
          variables: { queue: "[1]", current: 1, dist1: 0, dist5: "∞" },
          graphState: {
            nodes: [
              { id: "1", x: 70, y: 110, dist: 0, state: "current" },
              { id: "2", x: 190, y: 50, dist: "∞", state: "unvisited" },
              { id: "3", x: 190, y: 170, dist: "∞", state: "unvisited" },
              { id: "4", x: 310, y: 110, dist: "∞", state: "unvisited" },
              { id: "5", x: 430, y: 110, dist: "∞", state: "unvisited" },
            ],
            edges: [
              { from: "1", to: "2" },
              { from: "1", to: "3" },
              { from: "2", to: "4" },
              { from: "3", to: "4" },
              { from: "4", to: "5" },
            ],
          },
        },
        {
          stepIndex: 1,
          title: "Mở rộng từ 1 -> Khám phá 2 và 3 (Tầng 1)",
          explanation: "Đánh dấu ngay dist[2]=1, dist[3]=1 khi đẩy vào queue.",
          variables: { queue: "[2, 3]", visited: "{1}", discovered: "2, 3 (d=1)" },
          graphState: {
            nodes: [
              { id: "1", x: 70, y: 110, dist: 0, state: "visited" },
              { id: "2", x: 190, y: 50, dist: 1, state: "queued" },
              { id: "3", x: 190, y: 170, dist: 1, state: "queued" },
              { id: "4", x: 310, y: 110, dist: "∞", state: "unvisited" },
              { id: "5", x: 430, y: 110, dist: "∞", state: "unvisited" },
            ],
            edges: [
              { from: "1", to: "2", active: true },
              { from: "1", to: "3", active: true },
              { from: "2", to: "4" },
              { from: "3", to: "4" },
              { from: "4", to: "5" },
            ],
          },
        },
        {
          stepIndex: 2,
          title: "Pop 2 -> Khám phá 4 (Tầng 2)",
          explanation: "dist[4] = dist[2] + 1 = 2, parent[4] = 2.",
          variables: { queue: "[3, 4]", current: 2, discovered: "4 (d=2)" },
          graphState: {
            nodes: [
              { id: "1", x: 70, y: 110, dist: 0, state: "visited" },
              { id: "2", x: 190, y: 50, dist: 1, state: "current" },
              { id: "3", x: 190, y: 170, dist: 1, state: "queued" },
              { id: "4", x: 310, y: 110, dist: 2, state: "queued" },
              { id: "5", x: 430, y: 110, dist: "∞", state: "unvisited" },
            ],
            edges: [
              { from: "1", to: "2", relaxed: true },
              { from: "1", to: "3" },
              { from: "2", to: "4", active: true },
              { from: "3", to: "4" },
              { from: "4", to: "5" },
            ],
          },
        },
        {
          stepIndex: 3,
          title: "Pop 4 -> Chạm đích 5 (Tầng 3)!",
          explanation: "dist[5] = 3, parent[5] = 4. Đường đi ngắn nhất: 1 -> 2 -> 4 -> 5.",
          variables: { queue: "[5]", current: 4, shortestPath: "1 -> 2 -> 4 -> 5 (3 cạnh)" },
          graphState: {
            nodes: [
              { id: "1", x: 70, y: 110, dist: 0, state: "visited" },
              { id: "2", x: 190, y: 50, dist: 1, state: "visited" },
              { id: "3", x: 190, y: 170, dist: 1, state: "visited" },
              { id: "4", x: 310, y: 110, dist: 2, state: "current" },
              { id: "5", x: 430, y: 110, dist: 3, state: "queued" },
            ],
            edges: [
              { from: "1", to: "2", relaxed: true },
              { from: "1", to: "3" },
              { from: "2", to: "4", relaxed: true },
              { from: "3", to: "4" },
              { from: "4", to: "5", active: true },
            ],
          },
        },
      ],
    },
    codeVariants: [
      {
        id: "bfs-message-route",
        label: "BFS tìm đường ngắn nhất & truy vết (CSES 1667 Message Route)",
        description: "Đánh dấu dist ngay lúc push, truy vết ngược bằng parent[].",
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
    for (int i = 0; i < m; ++i) {
        int u, v;
        cin >> u >> v;
        adj[u].push_back(v);
        adj[v].push_back(u);
    }

    vector<int> dist(n + 1, -1), parent(n + 1, -1);
    queue<int> q;
    dist[1] = 0;
    q.push(1);

    while (!q.empty()) {
        int u = q.front();
        q.pop();
        for (int v : adj[u]) {
            if (dist[v] == -1) {
                dist[v] = dist[u] + 1;
                parent[v] = u;
                q.push(v);
            }
        }
    }

    if (dist[n] == -1) {
        cout << "IMPOSSIBLE\\n";
        return 0;
    }

    vector<int> path;
    for (int cur = n; cur != -1; cur = parent[cur]) {
        path.push_back(cur);
    }
    reverse(path.begin(), path.end());

    cout << path.size() << '\\n';
    for (size_t i = 0; i < path.size(); ++i) {
        cout << path[i] << (i + 1 == path.size() ? '\\n' : ' ');
    }
    return 0;
}`,
        lineAnnotations: [
          { lines: "31-35", explanation: "Cập nhật dist[v] NGAY KHI push vào queue đảm bảo mỗi đỉnh chỉ vào queue đúng 1 lần." },
          { lines: "45-48", explanation: "Truy vết từ n về 1 rồi đảo ngược vector." },
        ],
        keyVariables: [
          { name: "dist[u]", role: "Số cạnh ngắn nhất từ 1 tới u (-1 nếu chưa thăm)." },
          { name: "parent[u]", role: "Đỉnh đứng ngay trước u trên đường ngắn nhất." },
        ],
        commonPitfalls: [
          {
            bug: "Quên xử lý trường hợp đồ thị không liên thông (dist[n] == -1)",
            whyWrong: "Truy vết sẽ chỉ in ra [n] hoặc lỗi logic.",
            fix: "Kiểm tra if (dist[n] == -1) trước khi truy vết.",
          },
        ],
      },
      {
        id: "bfs-bipartite",
        label: "Kiểm tra Đồ thị hai phía 2-Coloring (CSES 1668 Building Teams)",
        description: "Duyệt mọi thành phần liên thông bằng BFS tô 2 màu 1 và 2.",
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
    for (int i = 0; i < m; ++i) {
        int u, v;
        cin >> u >> v;
        adj[u].push_back(v);
        adj[v].push_back(u);
    }

    vector<int> color(n + 1, 0); // 0 = chưa tô, 1 và 2 là 2 màu
    for (int start = 1; start <= n; ++start) {
        if (color[start] != 0) continue;
        queue<int> q;
        color[start] = 1;
        q.push(start);
        while (!q.empty()) {
            int u = q.front();
            q.pop();
            for (int v : adj[u]) {
                if (color[v] == 0) {
                    color[v] = 3 - color[u]; // Đảo màu 1 <-> 2
                    q.push(v);
                } else if (color[v] == color[u]) {
                    cout << "IMPOSSIBLE\\n";
                    return 0;
                }
            }
        }
    }

    for (int i = 1; i <= n; ++i) {
        cout << color[i] << (i == n ? '\\n' : ' ');
    }
    return 0;
}`,
        lineAnnotations: [
          { lines: "22-23", explanation: "Vòng lặp ngoài bắt buộc để không bỏ sót các thành phần liên thông rời rạc!" },
        ],
        keyVariables: [
          { name: "color[u]", role: "Màu của đỉnh u (1 hoặc 2; 0 nghĩa là chưa thăm)." },
        ],
        commonPitfalls: [
          {
            bug: "Chỉ chạy BFS bắt đầu từ đỉnh 1",
            whyWrong: "Nếu đỉnh 4-5-6 tạo thành một tam giác rời ngoài thành phần của đỉnh 1, chương trình sẽ bỏ sót!",
            fix: "Luôn lặp qua tất cả đỉnh 1..n nếu color[i] == 0.",
          },
        ],
      },
    ],
    analysis: {
      timeComplexity: "O(V + E)",
      timeDerivation: "Mỗi đỉnh được đưa vào queue / gọi DFS tối đa 1 lần; mỗi cạnh được duyệt tối đa 2 lần (đồ thị vô hướng).",
      spaceComplexity: "O(V + E)",
      spaceDerivation: "Danh sách kề lưu 2E phần tử, mảng dist/parent/queue tốn O(V).",
      correctnessProof: "Quy nạp theo k = dist[u]: mọi đỉnh ở khoảng cách k đều được khám phá trước khi bất kỳ đỉnh ở khoảng cách k+1 nào được pop, nên lần đầu đặt dist[v] luôn tối thiểu.",
      applicabilityConditions: ["Đồ thị không trọng số (trọng số mọi cạnh bằng 1)."],
      limitationsAndCounterexamples: ["BFS KHÔNG tìm đúng đường ngắn nhất nếu các cạnh có trọng số dương khác nhau (ví dụ cạnh 1->3 nặng 10, đường 1->2->3 nặng 1+1=2). Khi đó dùng Dijkstra!"],
    },
    comparison: [
      {
        algorithm: "BFS",
        coreIdea: "Duyệt theo tầng bằng Queue",
        timeComplexity: "O(V + E)",
        spaceComplexity: "O(V + E)",
        pros: "Tìm đường ngắn nhất không trọng số, không lo Stack Overflow",
        cons: "Không tạo cây DFS (không dùng cho Tarjan Khớp/Cầu)",
        whenToUse: "Đường ngắn nhất không trọng số, lưới 2D, đa nguồn (Multi-source BFS)",
      },
      {
        algorithm: "DFS",
        coreIdea: "Đi sâu hết nhánh bằng đệ quy / Stack",
        timeComplexity: "O(V + E)",
        spaceComplexity: "O(V + E)",
        pros: "Rất ngắn trên cây, tạo thứ tự tin/tout cho Euler Tour & Tarjan",
        cons: "Không tìm đường ngắn nhất; đồ thị hình đường thẳng V=2×10^5 có thể tràn stack nếu stack limit nhỏ",
        whenToUse: "Duyệt cây, Euler Tour, Topo Sort, Tarjan SCC/Bridges",
      },
    ],
    problemSlugs: [
      "cses-counting-rooms",
      "cses-labyrinth",
      "cses-building-roads",
      "cses-message-route",
      "cses-building-teams",
      "hsg-bfs-mark-on-pop-bug",
      "hsg-bfs-multi-source-fire",
      "hsg-bfs-01-deque",
      "hsg-dfs-cycle-directed",
      "cses-course-schedule",
    ],
  },

  // ===================== 14. BINARY LIFTING & LCA =====================
  {
    topicId: "t-4-5",
    topicSlug: "lca-binary-lifting",
    version: "1.0.0",
    tier: "advanced",
    intro: {
      problemSolved:
        "Cho cây có gốc gồm $N \\le 2 \\times 10^5$ đỉnh và $Q \\le 2 \\times 10^5$ truy vấn tìm **Tổ tiên chung gần nhất (Lowest Common Ancestor — LCA)** của hai đỉnh $(u, v)$, tìm tổ tiên thứ $K$ của $u$, hoặc tính khoảng cách / giá trị lớn nhất trên đường đi từ $u$ đến $v$.",
      whyLearn:
        "LCA bằng Binary Lifting là một trong những kỹ thuật cây quan trọng nhất bậc HSGQG: nó cho phép quy mọi truy vấn đường đi $(u, v)$ trên cây về hai đoạn hướng lên gốc $(u \\to \\text{LCA})$ và $(v \\to \\text{LCA})$, đồng thời mở rộng trực tiếp sang bài toán đồ thị hàm (Functional Graph nhảy $10^{18}$ bước).",
      whenToUse: [
        "Tìm tổ tiên thứ $K$ của đỉnh $u$ trong $O(\\log N)$.",
        "Tìm $\\text{LCA}(u, v)$ và khoảng cách $\\text{dist}(u, v) = d[u] + d[v] - 2 \\cdot d[\\text{LCA}(u, v)]$.",
        "Tính tổng / max / min trọng số cạnh trên đường đi $(u, v)$ trên cây tĩnh.",
      ],
      problemPatterns: [
        "Company Queries I & II (CSES 1687, 1688).",
        "Khoảng cách giữa 2 đỉnh trên cây có/không trọng số.",
        "Difference Array trên cây (Tree Prefix Sum: `+1` tại `u`, `+1` tại `v`, `-1` tại `lca`, `-1` tại `parent[lca]`).",
      ],
    },
    theory: {
      glossary: [
        {
          term: "Tổ tiên chung gần nhất (LCA)",
          definition: "Đỉnh có độ sâu LỚN NHẤT đồng thời là tổ tiên của cả $u$ và $v$ (mỗi đỉnh được coi là tổ tiên của chính nó).",
        },
        {
          term: "Bảng nhảy nhị phân `up[u][j]`",
          definition: "Tổ tiên thứ $2^j$ phía trên đỉnh $u$ (với `up[u][0]` là cha trực tiếp của $u$). Công thức: `up[u][j] = up[up[u][j-1]][j-1]`.",
        },
      ],
      intuitionFirst:
        "Nếu muốn leo từ đỉnh $u$ lên tổ tiên thứ $K = 13$ mà đi từng bước 1 cha một thì mất $O(N)$. Nhưng giống như Lũy thừa nhị phân và Sparse Table, ta chỉ cần lưu sẵn bước nhảy dài $1, 2, 4, 8, 16, \\dots$ cho mỗi đỉnh! Vì $13 = 8 + 4 + 1$, ta chỉ cần **3 cú nhảy** để đi từ $u$ lên tổ tiên thứ 13. Còn để tìm $\\text{LCA}(u, v)$: trước hết kéo đỉnh sâu hơn lên cùng độ sâu với đỉnh kia; nếu trùng nhau thì đó là LCA, ngược lại cho cả hai cùng nhảy các bước $2^j$ lớn nhất có thể sao cho **vẫn chưa gặp nhau** (`up[u][j] != up[v][j]`) — khi dừng lại, cha trực tiếp của chúng chính là $\\text{LCA}(u, v)$!",
      stepByStepIdea: [
        {
          heading: "1. Tiền xử lý bảng up[u][j] trong O(N log N)",
          tier: "foundation",
          content:
            "Đặt `LOG = 18` hoặc `19` (đủ cho $N \\le 2 \\times 10^5$ vì $2^{18} = 262\\,144$). Quy ước `up[root][0] = root` (hoặc `0` tùy bài):\n• Khi DFS từ cha `p` xuống con `u`: `depth[u] = depth[p] + 1`, `up[u][0] = p`.\n• Tính `for (int j = 1; j < LOG; ++j) up[u][j] = up[up[u][j - 1]][j - 1];` ngay khi bước vào `u` (vì mọi tổ tiên của `u` đã được tính xong!).",
        },
        {
          heading: "2. Truy vấn LCA(u, v) chuẩn 15 dòng không bao giờ sai",
          tier: "foundation",
          content:
            "1) Nếu `depth[u] < depth[v]`, `swap(u, v)`.\n2) Nâng `u` lên đúng `diff = depth[u] - depth[v]` bước theo các bit 1 của `diff`.\n3) Nếu `u == v`, trả về `u` ngay!\n4) Duyệt `j` từ `LOG - 1` giảm về `0`: nếu `up[u][j] != up[v][j]` thì nhảy cả hai (`u = up[u][j]; v = up[v][j];`).\n5) Trả về `up[u][0]`.",
        },
      ],
      concreteWorkedExample: {
        inputDescription: "Cây gốc 1: cạnh (1,2), (1,3), (2,4), (2,5), (4,6). Tìm LCA(6, 5).",
        walkthrough:
          "• Độ sâu: `depth[1]=0, depth[2]=1, depth[4]=2, depth[5]=2, depth[6]=3`.\n• `diff = depth[6] - depth[5] = 1` -> nâng 6 lên 1 bước thành `u = 4` (cùng độ sâu 2 với `v = 5`).\n• `u=4 != v=5`: thử nhảy $2^0 = 1$: `up[4][0] = 2 == up[5][0] = 2` -> không nhảy.\n• Kết thúc: trả về `up[4][0] = 2`.",
        finalResult: "LCA(6, 5) = 2; dist(6, 5) = 3 + 2 - 2*1 = 3.",
      },
    },
    simulation: {
      visualizerType: "trace_table",
      title: "Mô phỏng Binary Lifting tìm LCA(6, 5) trên cây",
      sampleInput: "Tree: 1-2, 1-3, 2-4, 2-5, 4-6; Query LCA(6, 5)",
      steps: [
        { stepIndex: 0, title: "Cân bằng độ sâu: u=6 (d=3), v=5 (d=2)", explanation: "diff = 3 - 2 = 1 = (1)_2 -> nâng u lên up[6][0] = 4.", variables: { u: 6, v: 5, diff: 1, action: "u = up[6][0] = 4" } },
        { stepIndex: 1, title: "Kiểm tra u == v?", explanation: "u = 4, v = 5 (khác nhau, cùng độ sâu 2).", variables: { u: 4, v: 5, depth: 2, equal: "NO" } },
        { stepIndex: 2, title: "Thử nhảy j = 1 (2 bước), j = 0 (1 bước)", explanation: "up[4][0] = 2 == up[5][0] = 2 nên không nhảy vượt qua LCA.", variables: { "up[4][0]": 2, "up[5][0]": 2, jump: "NO" } },
        { stepIndex: 3, title: "Trả về cha trực tiếp up[u][0] = 2", explanation: "LCA(6, 5) = 2; khoảng cách dist = 3 + 2 - 2×1 = 3.", variables: { LCA: 2, dist: 3 } },
      ],
    },
    codeVariants: [
      {
        id: "lca-cses-company-2",
        label: "Binary Lifting chuẩn C++17 — Tổ tiên thứ K & LCA (CSES 1687/1688)",
        description: "Chạy mượt N, Q = 2×10^5 trong ~0.15 giây, dùng BFS/stack tránh tràn stack khi cây suy biến thành đường thẳng.",
        cpp17Code: `#include <algorithm>
#include <iostream>
#include <queue>
#include <utility>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, q;
    if (!(cin >> n >> q)) return 0;

    constexpr int LOG = 19;
    vector<vector<int>> children(n + 1);
    vector<vector<int>> up(LOG, vector<int>(n + 1, 0));
    vector<int> depth(n + 1, 0);

    for (int i = 2; i <= n; ++i) {
        int boss;
        cin >> boss;
        children[boss].push_back(i);
    }

    // Dùng BFS tính depth và up[][] để tuyệt đối không tràn Stack khi cây sâu 2×10^5
    queue<int> bfs;
    bfs.push(1);
    up[0][1] = 0;
    while (!bfs.empty()) {
        int u = bfs.front();
        bfs.pop();
        for (int v : children[u]) {
            depth[v] = depth[u] + 1;
            up[0][v] = u;
            for (int j = 1; j < LOG; ++j) {
                up[j][v] = up[j - 1][up[j - 1][v]];
            }
            bfs.push(v);
        }
    }

    auto lca = [&](int u, int v) {
        if (depth[u] < depth[v]) swap(u, v);
        int diff = depth[u] - depth[v];
        for (int j = 0; j < LOG; ++j) {
            if ((diff >> j) & 1) u = up[j][u];
        }
        if (u == v) return u;
        for (int j = LOG - 1; j >= 0; --j) {
            if (up[j][u] != up[j][v]) {
                u = up[j][u];
                v = up[j][v];
            }
        }
        return up[0][u];
    };

    while (q--) {
        int u, v;
        cin >> u >> v;
        cout << lca(u, v) << '\\n';
    }
    return 0;
}`,
        lineAnnotations: [
          { lines: "17", explanation: "Lưu up[j][u] thay vì up[u][j] giúp truy cập bộ nhớ liên tiếp theo tầng j thân thiện với CPU cache hơn!" },
          { lines: "27-41", explanation: "BFS tính bảng nhảy hoàn toàn không đệ quy — miễn nhiễm lỗi Stack Overflow trên cây đường thẳng N = 2×10^5." },
        ],
        keyVariables: [
          { name: "up[j][u]", role: "Tổ tiên thứ 2^j của đỉnh u (0 nếu vượt quá gốc)." },
        ],
        commonPitfalls: [
          {
            bug: "Quên kiểm tra if (u == v) return u; sau khi cân bằng độ sâu",
            whyWrong: "Nếu u vốn là tổ tiên của v, sau khi nâng v lên bằng u thì vòng lặp phía sau không nhảy và trả về up[0][u] (cha của u — sai 1 bậc!).",
            fix: "Luôn đặt if (u == v) return u; ngay sau vòng nâng cân bằng độ sâu.",
          },
        ],
      },
      {
        id: "lca-kth-ancestor",
        label: "Tìm Tổ tiên thứ K (CSES 1687 Company Queries I)",
        description: "Nhảy trực tiếp theo các bit bật của K trong O(log K).",
        cpp17Code: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, q;
    if (!(cin >> n >> q)) return 0;

    constexpr int LOG = 19;
    vector<vector<int>> up(LOG, vector<int>(n + 1, 0));
    for (int i = 2; i <= n; ++i) cin >> up[0][i];

    for (int j = 1; j < LOG; ++j) {
        for (int u = 1; u <= n; ++u) {
            up[j][u] = up[j - 1][up[j - 1][u]];
        }
    }

    while (q--) {
        int u, k;
        cin >> u >> k;
        for (int j = 0; j < LOG && u > 0; ++j) {
            if ((k >> j) & 1) u = up[j][u];
        }
        cout << (u == 0 ? -1 : u) << '\\n';
    }
    return 0;
}`,
        lineAnnotations: [
          { lines: "16-20", explanation: "Khi đầu vào cho sẵn cha của mọi đỉnh, chỉ cần 2 vòng for gọn gàng (tầng j ngoài, đỉnh u trong) để dựng toàn bộ bảng up!" },
        ],
        keyVariables: [
          { name: "up[j][u]", role: "Tổ tiên thứ 2^j của u." },
        ],
        commonPitfalls: [
          {
            bug: "Đặt vòng lặp u bên ngoài, j bên trong khi chưa theo thứ tự cha trước con sau",
            whyWrong: "up[j-1][u] có thể trỏ tới một đỉnh có chỉ số lớn hơn u chưa tính xong up[j-1].",
            fix: "Luôn đặt vòng j = 1..LOG-1 ở NGOÀI CÙNG.",
          },
        ],
      },
    ],
    analysis: {
      timeComplexity: "Tiền xử lý O(N log N); mỗi truy vấn LCA / K-th Ancestor: O(log N)",
      timeDerivation: "Bảng kích thước LOG × N; mỗi truy vấn lặp qua LOG bit.",
      spaceComplexity: "O(N log N)",
      spaceDerivation: "Với N = 2×10^5, LOG = 19: 19 × 200,000 × 4 byte ≈ 15.2 MB.",
      correctnessProof: "Sau bước cân bằng độ sâu, giả sử khoảng cách từ u (và v) lên LCA là D > 0. Vòng lặp j giảm dần xây dựng biểu diễn nhị phân của đúng D - 1 (số bước nhảy lớn nhất mà vẫn giữ u != v), do đó dừng lại ngay dưới LCA đúng 1 cạnh -> up[0][u] == LCA.",
      applicabilityConditions: ["Đồ thị là cây (hoặc rừng) có gốc cố định."],
      limitationsAndCounterexamples: ["Nếu Q rất lớn (Q = 10^7) cần trả lời LCA trong O(1), chuyển sang Euler Tour + Sparse Table RMQ (tiền xử lý O(N log N), truy vấn O(1))."],
    },
    comparison: [
      {
        algorithm: "Binary Lifting LCA",
        coreIdea: "Nhảy lũy thừa 2^j",
        timeComplexity: "Build O(N log N), Query O(log N)",
        spaceComplexity: "O(N log N)",
        pros: "Tìm được cả K-th Ancestor và tổng/max trọng số trên đường đi u-v",
        cons: "Truy vấn O(log N) thay vì O(1)",
        whenToUse: "Hầu hết bài LCA và truy vấn đường đi tĩnh trên cây",
      },
      {
        algorithm: "Euler Tour + Sparse Table",
        coreIdea: "LCA là đỉnh nông nhất giữa 2 lần xuất hiện của u, v trong Euler Tour",
        timeComplexity: "Build O(N log N), Query O(1)",
        spaceComplexity: "O(N log N)",
        pros: "Truy vấn LCA cực nhanh O(1)",
        cons: "Không tự tìm được K-th Ancestor hoặc max cạnh trên đường đi",
        whenToUse: "Cần gọi LCA hàng triệu lần (ví dụ Virtual Tree)",
      },
    ],
    problemSlugs: [
      "cses-company-queries-1",
      "cses-company-queries-2",
      "cses-tree-diameter",
      "cses-tree-distances-1",
      "hsg-lca-tree-distance",
      "hsg-lca-missing-equal-bug",
      "hsg-lca-max-edge-path",
      "hsg-lca-tree-diff-paths",
      "hsg-lca-kth-on-path",
      "cses-subtree-queries",
    ],
  },

  // ===================== 15. DIJKSTRA & SHORTEST PATHS =====================
  {
    topicId: "t-4-7",
    topicSlug: "dijkstra-shortest-path",
    version: "1.0.0",
    tier: "advanced",
    intro: {
      problemSolved:
        "Tìm đường đi ngắn nhất từ một đỉnh nguồn $S$ tới tất cả các đỉnh khác trên đồ thị có **trọng số cạnh không âm** (Dijkstra), có **trọng số âm / phát hiện chu trình âm** (Bellman-Ford), hoặc giữa **mọi cặp đỉnh** (Floyd-Warshall).",
      whyLearn:
        "Bài toán Đường đi ngắn nhất (và biến thể mở rộng đồ thị trạng thái — State-Space Dijkstra như 'được miễn phí 1 vé máy bay') là dạng bài tủ cực kỳ phổ biến ở cả HSG Tỉnh và HSGQG.",
      whenToUse: [
        "Đồ thị trọng số **không âm** ($w \\ge 0$), $V, E \\le 2 \\times 10^5$ $\\Rightarrow$ **Dijkstra + Min-Heap** $O((V + E) \\log V)$.",
        "Đồ thị có **cạnh âm** hoặc cần kiểm tra **chu trình âm**, $V \\cdot E \\le 10^7$ $\\Rightarrow$ **Bellman-Ford**.",
        "Cần khoảng cách giữa **mọi cặp $(u, v)$** và $V \\le 500$ $\\Rightarrow$ **Floyd-Warshall** $O(V^3)$.",
      ],
      problemPatterns: [
        "Shortest Routes I (CSES 1671 — Dijkstra chuẩn) & Shortest Routes II (CSES 1672 — Floyd-Warshall).",
        "State-Space Dijkstra: đỉnh mở rộng thành `(u, số_vé_giảm_giá_đã_dùng)` hoặc `(u, dư_mod_K)`.",
        "Đếm số đường đi ngắn nhất và đường đi ngắn nhì bằng Dijkstra.",
      ],
    },
    theory: {
      glossary: [
        {
          term: "Thao tác Nới lỏng cạnh (Edge Relaxation)",
          definition: "Với cạnh $(u, v)$ trọng số $w$: nếu `dist[u] + w < dist[v]`, ta cập nhật `dist[v] = dist[u] + w`.",
        },
        {
          term: "Min-Heap Priority Queue",
          definition: "`priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<>>` luôn lấy ra đỉnh chưa cố định có `dist` nhỏ nhất trong $O(\\log V)$.",
        },
        {
          term: "Chu trình âm (Negative Cycle)",
          definition: "Chu trình có tổng trọng số các cạnh $< 0$. Nếu đi qua nó, ta có thể giảm độ dài đường đi xuống $-\\infty$ vô hạn lần.",
        },
      ],
      intuitionFirst:
        "Tại sao Dijkstra hoạt động đúng với cạnh không âm nhưng lại **SAI** khi có cạnh âm? Hãy nghĩ như sau: ở mỗi bước, Dijkstra chọn đỉnh `u` chưa chốt có khoảng cách `dist[u]` **NHỎ NHẤT** hiện tại và tuyên bố: 'Không thể có đường nào khác ngắn hơn tới `u` nữa!' Điều này ĐÚNG khi mọi cạnh đều $\\ge 0$, vì bất kỳ con đường vòng nào đi qua một đỉnh khác `x` (đang có `dist[x] >= dist[u]`) rồi cộng thêm các cạnh $\\ge 0$ chắc chắn chỉ dài hơn hoặc bằng `dist[u]`. Nhưng nếu có một cạnh âm `-100`, đường vòng qua `x` có thể đột ngột ngắn hơn `dist[u]` sau khi ta đã chốt `u`!",
      stepByStepIdea: [
        {
          heading: "1. Dòng code sống còn chống TLE trong Dijkstra: if (d > dist[u]) continue;",
          tier: "foundation",
          content:
            "Vì `std::priority_queue` không hỗ trợ giảm khóa (`decrease_key`), mỗi khi nới lỏng đỉnh `v` thành công ta đẩy một bản sao mới `{dist[v], v}` vào heap. Do đó cùng một đỉnh `u` có thể nằm trong heap nhiều lần với các khoảng cách cũ lớn hơn. Khi lấy `{d, u}` ra khỏi heap, **BẮT BUỘC kiểm tra `if (d > dist[u]) continue;`** để bỏ qua bản sao lỗi thời — nếu quên dòng này, thuật toán có thể bị kéo chậm về $O(E^2)$ gây TLE!",
        },
        {
          heading: "2. State-Space Dijkstra — Tư duy đỉnh mở rộng (Olympic)",
          tier: "olympiad",
          content:
            "Ví dụ bài CSES Flight Discount: bạn có 1 phiếu giảm nửa giá cho đúng 1 chuyến bay. Đừng cố sửa công thức Dijkstra — hãy **nhân đôi số đỉnh**: đỉnh `(u, 0)` nghĩa là tới thành phố `u` chưa dùng phiếu; đỉnh `(u, 1)` nghĩa là tới `u` đã dùng phiếu. Từ `(u, 0)` có 2 loại cạnh: đi bình thường sang `(v, 0)` tốn `w`, hoặc dùng phiếu sang `(v, 1)` tốn `w / 2`! Chạy Dijkstra chuẩn một lần là xong!",
        },
      ],
      concreteWorkedExample: {
        inputDescription: "Đồ thị có hướng 4 đỉnh: (1->2, 4), (1->3, 1), (3->2, 2), (2->4, 1), (3->4, 5). Tìm dist từ 1.",
        walkthrough:
          "• Khởi tạo `dist = [∞, 0, ∞, ∞, ∞]`, `pq = {(0, 1)}`.\n• Pop `(0, 1)`: relax `2` (dist=4), `3` (dist=1). `pq = {(1, 3), (4, 2)}`.\n• Pop `(1, 3)`: relax `2` thành `1+2 = 3 < 4` (đẩy `(3, 2)`), relax `4` thành `1+5 = 6`. `pq = {(3, 2), (4, 2), (6, 4)}`.\n• Pop `(3, 2)`: relax `4` thành `3+1 = 4 < 6` (đẩy `(4, 4)`).\n• Pop `(4, 2)`: `4 > dist[2]=3` -> **bỏ qua**! Pop `(4, 4)`: chốt `dist[4] = 4`.",
        finalResult: "dist = [1:0, 2:3, 3:1, 4:4].",
      },
    },
    simulation: {
      visualizerType: "graph_traversal",
      title: "Mô phỏng Dijkstra Min-Heap & Lazy Deletion trên đồ thị có trọng số",
      sampleInput: "1->2(4), 1->3(1), 3->2(2), 2->4(1), 3->4(5)",
      steps: [
        {
          stepIndex: 0,
          title: "Pop (0, 1) -> Nới lỏng 2 (4) và 3 (1)",
          explanation: "Đẩy (1, 3) và (4, 2) vào Min-Heap.",
          variables: { popped: "(0, 1)", pq: "{(1,3), (4,2)}", dist: "[0, 4, 1, ∞]" },
          graphState: {
            nodes: [
              { id: "1", x: 70, y: 110, dist: 0, state: "current" },
              { id: "2", x: 230, y: 45, dist: 4, state: "queued" },
              { id: "3", x: 230, y: 175, dist: 1, state: "queued" },
              { id: "4", x: 390, y: 110, dist: "∞", state: "unvisited" },
            ],
            edges: [
              { from: "1", to: "2", weight: 4, active: true },
              { from: "1", to: "3", weight: 1, active: true },
              { from: "3", to: "2", weight: 2 },
              { from: "2", to: "4", weight: 1 },
              { from: "3", to: "4", weight: 5 },
            ],
          },
        },
        {
          stepIndex: 1,
          title: "Pop (1, 3) -> Cải thiện dist[2]: 4 -> 3 và dist[4]: ∞ -> 6",
          explanation: "Đường 1->3->2 ngắn hơn 1->2 trực tiếp! Đẩy bản mới (3, 2) và (6, 4) vào heap.",
          variables: { popped: "(1, 3)", pq: "{(3,2), (4,2), (6,4)}", dist: "[0, 3, 1, 6]" },
          graphState: {
            nodes: [
              { id: "1", x: 70, y: 110, dist: 0, state: "visited" },
              { id: "2", x: 230, y: 45, dist: 3, state: "queued" },
              { id: "3", x: 230, y: 175, dist: 1, state: "current" },
              { id: "4", x: 390, y: 110, dist: 6, state: "queued" },
            ],
            edges: [
              { from: "1", to: "2", weight: 4 },
              { from: "1", to: "3", weight: 1, relaxed: true },
              { from: "3", to: "2", weight: 2, active: true },
              { from: "2", to: "4", weight: 1 },
              { from: "3", to: "4", weight: 5, active: true },
            ],
          },
        },
        {
          stepIndex: 2,
          title: "Pop (3, 2) -> Cải thiện dist[4]: 6 -> 4",
          explanation: "Đường 1->3->2->4 có tổng 4 < 6! Đẩy (4, 4) vào heap.",
          variables: { popped: "(3, 2)", pq: "{(4,2 stale), (4,4), (6,4 stale)}", dist: "[0, 3, 1, 4]" },
          graphState: {
            nodes: [
              { id: "1", x: 70, y: 110, dist: 0, state: "visited" },
              { id: "2", x: 230, y: 45, dist: 3, state: "current" },
              { id: "3", x: 230, y: 175, dist: 1, state: "visited" },
              { id: "4", x: 390, y: 110, dist: 4, state: "queued" },
            ],
            edges: [
              { from: "1", to: "2", weight: 4 },
              { from: "1", to: "3", weight: 1, relaxed: true },
              { from: "3", to: "2", weight: 2, relaxed: true },
              { from: "2", to: "4", weight: 1, active: true },
              { from: "3", to: "4", weight: 5 },
            ],
          },
        },
        {
          stepIndex: 3,
          title: "Bỏ qua (4, 2) cũ & Chốt (4, 4) -> Hoàn tất!",
          explanation: "4 > dist[2]=3 nên bỏ qua ngay! Toàn bộ khoảng cách ngắn nhất đã cố định: [0, 3, 1, 4].",
          variables: { skipped: "(4,2), (6,4)", finalDist: "1:0, 2:3, 3:1, 4:4" },
          graphState: {
            nodes: [
              { id: "1", x: 70, y: 110, dist: 0, state: "visited" },
              { id: "2", x: 230, y: 45, dist: 3, state: "visited" },
              { id: "3", x: 230, y: 175, dist: 1, state: "visited" },
              { id: "4", x: 390, y: 110, dist: 4, state: "visited" },
            ],
            edges: [
              { from: "1", to: "2", weight: 4 },
              { from: "1", to: "3", weight: 1, relaxed: true },
              { from: "3", to: "2", weight: 2, relaxed: true },
              { from: "2", to: "4", weight: 1, relaxed: true },
              { from: "3", to: "4", weight: 5 },
            ],
          },
        },
      ],
    },
    codeVariants: [
      {
        id: "dijkstra-cses-1671",
        label: "Dijkstra chuẩn C++17 (CSES 1671 Shortest Routes I)",
        description: "Min-Heap Priority Queue + Lazy Deletion, dùng long long INF an toàn.",
        cpp17Code: `#include <functional>
#include <iostream>
#include <limits>
#include <queue>
#include <utility>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m;
    if (!(cin >> n >> m)) return 0;

    vector<vector<pair<int, long long>>> adj(n + 1);
    for (int i = 0; i < m; ++i) {
        int u, v;
        long long w;
        cin >> u >> v >> w;
        adj[u].push_back({v, w});
    }

    constexpr long long INF = numeric_limits<long long>::max() / 4;
    vector<long long> dist(n + 1, INF);
    using State = pair<long long, int>;
    priority_queue<State, vector<State>, greater<State>> pq;

    dist[1] = 0;
    pq.push({0, 1});

    while (!pq.empty()) {
        auto [d, u] = pq.top();
        pq.pop();
        if (d > dist[u]) continue; // BẮT BUỘC: bỏ qua trạng thái lỗi thời

        for (const auto& [v, w] : adj[u]) {
            if (dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                pq.push({dist[v], v});
            }
        }
    }

    for (int i = 1; i <= n; ++i) {
        cout << dist[i] << (i == n ? '\\n' : ' ');
    }
    return 0;
}`,
        lineAnnotations: [
          { lines: "24", explanation: "Chia 4 giá trị max của long long để cộng thêm trọng số cạnh không bao giờ bị tràn số âm." },
          { lines: "35", explanation: "Lazy Deletion: chỉ xử lý trạng thái đầu tiên khớp dist[u] nhỏ nhất." },
        ],
        keyVariables: [
          { name: "pq", role: "Min-Heap lưu các cặp {khoảng cách tạm, đỉnh}." },
        ],
        commonPitfalls: [
          {
            bug: "Quên dòng if (d > dist[u]) continue;",
            whyWrong: "Một đỉnh bị relax nhiều lần sẽ duyệt lại toàn bộ danh sách kề nhiều lần -> TLE trên đồ thị dày!",
            fix: "Luôn kiểm tra if (d > dist[u]) continue; ngay sau pq.pop().",
          },
          {
            bug: "Đặt INF = 1e9 khi có n = 10^5 cạnh nặng 10^9",
            whyWrong: "Đường đi dài nhất có thể đạt 10^14 > 10^9!",
            fix: "Luôn đặt INF >= 4e18 (numeric_limits<long long>::max() / 4).",
          },
        ],
      },
      {
        id: "floyd-warshall-cses",
        label: "Floyd-Warshall mọi cặp đỉnh O(V^3) (CSES 1672 Shortest Routes II)",
        description: "3 vòng lặp gọn gàng — nhớ k (đỉnh trung gian) PHẢI nằm ngoài cùng!",
        cpp17Code: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m, q;
    if (!(cin >> n >> m >> q)) return 0;

    constexpr long long INF = 4e18;
    vector<vector<long long>> d(n + 1, vector<long long>(n + 1, INF));
    for (int i = 1; i <= n; ++i) d[i][i] = 0;

    for (int i = 0; i < m; ++i) {
        int u, v;
        long long w;
        cin >> u >> v >> w;
        // Chú ý đa cạnh: luôn lấy min!
        d[u][v] = min(d[u][v], w);
        d[v][u] = min(d[v][u], w);
    }

    for (int k = 1; k <= n; ++k) {
        for (int i = 1; i <= n; ++i) {
            if (d[i][k] == INF) continue;
            for (int j = 1; j <= n; ++j) {
                if (d[k][j] < INF && d[i][k] + d[k][j] < d[i][j]) {
                    d[i][j] = d[i][k] + d[k][j];
                }
            }
        }
    }

    while (q--) {
        int u, v;
        cin >> u >> v;
        cout << (d[u][v] >= INF ? -1 : d[u][v]) << '\\n';
    }
    return 0;
}`,
        lineAnnotations: [
          { lines: "22-23", explanation: "Xử lý đa cạnh (multiple edges) giữa cùng 2 đỉnh bằng min(d[u][v], w)." },
          { lines: "26", explanation: "Vòng lặp đỉnh trung gian k BẮT BUỘC đặt ngoài cùng!" },
        ],
        keyVariables: [
          { name: "d[i][j]", role: "Khoảng cách ngắn nhất giữa i và j chỉ dùng các đỉnh trung gian trong {1..k}." },
        ],
        commonPitfalls: [
          {
            bug: "Đặt vòng lặp i, j bên ngoài, k bên trong trong Floyd-Warshall",
            whyWrong: "Vi phạm thứ tự quy hoạch động -> bỏ sót đường đi qua nhiều đỉnh trung gian.",
            fix: "Luôn viết thứ tự k -> i -> j.",
          },
        ],
      },
    ],
    analysis: {
      timeComplexity: "Dijkstra: O((V + E) log V); Bellman-Ford: O(V · E); Floyd-Warshall: O(V^3)",
      timeDerivation: "Mỗi cạnh gây tối đa 1 lần push vào heap (tối đa E phần tử), mỗi thao tác heap tốn O(log E) = O(log V).",
      spaceComplexity: "Dijkstra: O(V + E); Floyd-Warshall: O(V^2)",
      spaceDerivation: "Danh sách kề cho Dijkstra và ma trận kề cho Floyd.",
      correctnessProof: "Với w >= 0, tại thời điểm u được lấy ra đầu tiên từ Min-Heap với dist[u] nhỏ nhất trong tập chưa chốt, mọi đường khác tới u phải đi qua một đỉnh x chưa chốt khác đầu tiên, nên độ dài >= dist[x] + (>=0) >= dist[u]. Vậy dist[u] là tối ưu tuyệt đối.",
      applicabilityConditions: ["Dijkstra: w >= 0.", "Bellman-Ford: mọi trọng số thực, phát hiện chu trình âm."],
      limitationsAndCounterexamples: ["Dijkstra sai trên đồ thị có cạnh âm (ví dụ 1->2 trọng số 3, 1->3 trọng số 5, 3->2 trọng số -10: Dijkstra chốt 2 trước với 3 rồi bỏ qua đường 1->3->2 dài -5)."],
    },
    comparison: [
      {
        algorithm: "Dijkstra (Min-Heap)",
        coreIdea: "Tham lam chốt đỉnh gần nhất",
        timeComplexity: "O((V + E) log V)",
        spaceComplexity: "O(V + E)",
        pros: "Rất nhanh cho đồ thị lớn V, E <= 2×10^5",
        cons: "SAI khi có cạnh trọng số âm",
        whenToUse: "Mọi bài đường đi ngắn nhất trọng số không âm",
      },
      {
        algorithm: "Bellman-Ford",
        coreIdea: "Nới lỏng toàn bộ E cạnh trong V-1 lượt",
        timeComplexity: "O(V · E)",
        spaceComplexity: "O(V + E)",
        pros: "Xử lý cạnh âm, phát hiện chu trình âm",
        cons: "Chậm khi V, E lớn",
        whenToUse: "Có cạnh âm hoặc cần phát hiện chu trình âm (V <= 2500)",
      },
      {
        algorithm: "Floyd-Warshall",
        coreIdea: "Quy hoạch động theo đỉnh trung gian k",
        timeComplexity: "O(V^3)",
        spaceComplexity: "O(V^2)",
        pros: "Code 6 dòng, trả lời mọi cặp (u, v) trong O(1)",
        cons: "Chỉ chạy được khi V <= 500",
        whenToUse: "All-pairs shortest paths với V <= 500",
      },
    ],
    problemSlugs: [
      "cses-shortest-routes-1",
      "cses-shortest-routes-2",
      "cses-high-score",
      "cf-dijkstra-path",
      "hsg-dijkstra-stale-bug",
      "hsg-dijkstra-discount-state",
      "hsg-dijkstra-count-paths",
      "hsg-dijkstra-multi-source",
      "hsg-floyd-k-order-bug",
      "hsg-dijkstra-k-shortest",
    ],
  },

  // ===================== 16. DP FOUNDATION & LIS O(N log N) =====================
  {
    topicId: "t-5-1",
    topicSlug: "dp-foundation-lis",
    version: "1.0.0",
    tier: "foundation",
    intro: {
      problemSolved:
        "Nhiều bài toán tối ưu hoặc đếm số cách khi giải bằng đệ quy vét cạn phải tính đi tính lại cùng một bài toán con hàng tỷ lần (như Fibonacci tốn $O(2^N)$, hoặc tìm Dãy con tăng dài nhất LIS tốn $O(2^N)$). **Quy hoạch động (Dynamic Programming — DP)** lưu lại đáp án mỗi trạng thái để mỗi bài toán con chỉ tính ĐÚNG MỘT LẦN!",
      whyLearn:
        "Quy hoạch động chiếm tỷ trọng lớn nhất trong đề thi HSG Tỉnh và HSGQG (thường ít nhất 1–2/3 bài mỗi ngày thi). Nắm vững tư duy thiết kế trạng thái 4 bước ở bài này là nền tảng cho toàn bộ Phase 5.",
      whenToUse: [
        "Bài toán có **Cấu trúc con tối ưu** (Optimal Substructure) và **Bài toán con gối nhau** (Overlapping Subproblems).",
        "Đề bài hỏi: 'Giá trị lớn nhất / nhỏ nhất', 'Số cách (modulo $10^9+7$)', hoặc 'Có tồn tại cách đạt trạng thái X không?'.",
      ],
      problemPatterns: [
        "1D DP cơ bản: Frog 1/2 (AtCoder DP A/B), Dice Combinations, Minimizing Coins (CSES).",
        "LIS (Longest Increasing Subsequence) $O(N^2)$ và tối ưu $O(N \\log N)$ bằng Patience Sorting (`lower_bound`).",
        "DP theo lựa chọn cuối cùng: House Robber / Boredom (CF 455A).",
      ],
    },
    theory: {
      glossary: [
        {
          term: "Trạng thái (DP State)",
          definition: "Tập tham số tối thiểu mô tả hoàn chỉnh một bài toán con sao cho các quyết định tiếp theo chỉ phụ thuộc vào trạng thái hiện tại, KHÔNG phụ thuộc cách ta đã đi tới đó.",
        },
        {
          term: "Công thức chuyển trạng thái (Transition)",
          definition: "Phương trình liên hệ giá trị của trạng thái hiện tại với các trạng thái nhỏ hơn đã biết.",
        },
        {
          term: "Dãy con tăng dài nhất (LIS)",
          definition: "Dãy con (không nhất thiết liên tiếp, nhưng giữ nguyên thứ tự gốc) dài nhất sao cho các phần tử tăng nghiêm ngặt $a_{i_1} < a_{i_2} < \\dots < a_{i_k}$.",
        },
      ],
      intuitionFirst:
        "Đừng bao giờ cố 'học thuộc công thức DP'! Hãy luôn đặt câu hỏi: **'Nếu tôi chỉ biết duy nhất thông tin ở bước hiện tại, tôi cần mang theo những con số gì để ra quyết định tiếp theo?'**\n• Với bài LIS: ban đầu ta định nghĩa `dp[i]` = độ dài LIS kết thúc tại vị trí `i` $\\Rightarrow$ `dp[i] = 1 + max(dp[j])` với $j < i, a[j] < a[i]$ ($O(N^2)$).\n• Để tối ưu lên $O(N \\log N)$: hãy **đảo ngược góc nhìn**! Thay vì lưu *vị trí $\\to$ độ dài*, hãy lưu **độ dài $\\to$ giá trị kết thúc NHỎ NHẤT có thể**: đặt `tails[len]` là phần tử kết thúc nhỏ nhất của một dãy tăng có độ dài `len + 1`. Tại sao nhỏ nhất? Vì đuôi càng nhỏ càng dễ nối thêm phần tử mới ở phía sau! Tuyệt vời hơn nữa: mảng `tails` LUÔN TĂNG NGHIÊM NGẶT, nên với mỗi `x`, ta chỉ cần dùng `lower_bound` thay thế phần tử đầu tiên $\\ge x$ trong $O(\\log N)$!",
      stepByStepIdea: [
        {
          heading: "1. Quy trình 4 bước giải mọi bài Quy hoạch động",
          tier: "foundation",
          content:
            "1) **Định nghĩa trạng thái rõ bằng lời Tiếng Việt** (ví dụ: `dp[i]` = chi phí nhỏ nhất để nhảy từ hòn đá 1 đến hòn đá `i`).\n2) **Tìm công thức chuyển**: xét bước nhảy cuối cùng đến `i` (từ `i-1` hay `i-2`?).\n3) **Khởi tạo cơ sở (Base cases)**: `dp[1] = 0`, các trạng thái chưa tính đặt `+INF` (với bài Min) hoặc `-INF` (với bài Max).\n4) **Thứ tự tính & Đáp án**: kiểm tra trạng thái tính sau chỉ dùng trạng thái đã tính trước (DAG).",
        },
        {
          heading: "2. Tối ưu LIS từ O(N^2) lên O(N log N) — Phân biệt tăng chặt vs không giảm",
          tier: "advanced",
          content:
            "• Nếu đề yêu cầu **tăng nghiêm ngặt** ($<$): dùng `lower_bound(tails.begin(), tails.end(), x)`.\n• Nếu đề yêu cầu **không giảm** ($\\le$): dùng `upper_bound(tails.begin(), tails.end(), x)`.\n• Chú ý: mảng `tails` chỉ đảm bảo **độ dài** đúng (`tails.size()`), bản thân nội dung `tails` KHÔNG PHẢI lúc nào cũng là dãy LIS thật! Để truy vết dãy LIS thật, lưu thêm `tailIdx[len]` và `prevIdx[i]`.",
        },
      ],
      concreteWorkedExample: {
        inputDescription: "Tìm độ dài LIS tăng chặt của A = [7, 3, 5, 3, 6, 2, 9, 8] bằng mảng tails[].",
        walkthrough:
          "• x=7: `tails = [7]`\n• x=3: thay 7 -> `tails = [3]`\n• x=5: lớn hơn 3 -> đẩy cuối `tails = [3, 5]`\n• x=3: `lower_bound(3)` trỏ 3 -> thay 3 -> `tails = [3, 5]`\n• x=6: đẩy cuối `tails = [3, 5, 6]`\n• x=2: thay 3 -> `tails = [2, 5, 6]`\n• x=9: đẩy cuối `tails = [2, 5, 6, 9]`\n• x=8: thay 9 -> `tails = [2, 5, 6, 8]` (độ dài = 4, dãy thật là `[3, 5, 6, 8]`).",
        finalResult: "Độ dài LIS = 4.",
      },
    },
    simulation: {
      visualizerType: "array_pointers",
      title: "Mô phỏng mảng tails[] của thuật toán LIS O(N log N) trên [7, 3, 5, 6, 2, 9, 8]",
      sampleInput: "A = [7, 3, 5, 6, 2, 9, 8]",
      steps: [
        {
          stepIndex: 0,
          title: "x = 7 -> tails = [7]",
          explanation: "Đẩy 7 vào cuối tails -> độ dài LIS tạm = 1.",
          variables: { x: 7, action: "push_back(7)", LIS_len: 1 },
          arrayState: [{ index: 0, value: 7, label: "len 1", highlight: "active" }],
        },
        {
          stepIndex: 1,
          title: "x = 3 -> Thay tails[0]: 7 -> 3",
          explanation: "lower_bound(3) tại chỉ số 0 -> đuôi độ dài 1 tốt hơn là 3.",
          variables: { x: 3, action: "tails[0] = 3", LIS_len: 1 },
          arrayState: [{ index: 0, value: 3, label: "len 1", highlight: "pivot" }],
        },
        {
          stepIndex: 2,
          title: "x = 5, rồi x = 6 -> Mở rộng tails = [3, 5, 6]",
          explanation: "5 > 3 và 6 > 5 -> lần lượt đẩy cuối, LIS đạt độ dài 3.",
          variables: { x: "5, 6", action: "push_back(5), push_back(6)", LIS_len: 3 },
          arrayState: [
            { index: 0, value: 3, label: "len 1", highlight: "sorted" },
            { index: 1, value: 5, label: "len 2", highlight: "sorted" },
            { index: 2, value: 6, label: "len 3", highlight: "active" },
          ],
        },
        {
          stepIndex: 3,
          title: "x = 2 -> Thay tails[0]=2; x = 9 -> đẩy cuối; x = 8 -> thay 9",
          explanation: "tails cuối cùng là [2, 5, 6, 8] -> Độ dài LIS = 4! (Chú ý: dãy thật là [3,5,6,8], không phải [2,5,6,8]).",
          variables: { x: "2, 9, 8", finalTails: "[2, 5, 6, 8]", LIS_len: 4 },
          arrayState: [
            { index: 0, value: 2, label: "len 1", highlight: "window" },
            { index: 1, value: 5, label: "len 2", highlight: "found" },
            { index: 2, value: 6, label: "len 3", highlight: "found" },
            { index: 3, value: 8, label: "len 4", highlight: "found" },
          ],
        },
      ],
    },
    codeVariants: [
      {
        id: "dp-lis-nlogn",
        label: "LIS O(N log N) + Truy vết đầy đủ dãy con (CSES 1145)",
        description: "Dùng lower_bound trên mảng tails[] kèm mảng prevIdx để khôi phục dãy LIS thật.",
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

    vector<int> tails;       // Giá trị kết thúc nhỏ nhất của LIS độ dài len+1
    vector<int> tailIdx;     // Chỉ số trong a[] của phần tử tails[len]
    vector<int> prevIdx(n, -1);

    for (int i = 0; i < n; ++i) {
        auto it = lower_bound(tails.begin(), tails.end(), a[i]);
        int pos = static_cast<int>(it - tails.begin());
        if (it == tails.end()) {
            tails.push_back(a[i]);
            tailIdx.push_back(i);
        } else {
            *it = a[i];
            tailIdx[pos] = i;
        }
        if (pos > 0) prevIdx[i] = tailIdx[pos - 1];
    }

    cout << tails.size() << '\\n';
    return 0;
}`,
        lineAnnotations: [
          { lines: "20", explanation: "lower_bound cho LIS tăng chặt (<); đổi sang upper_bound nếu đề cho phép không giảm (<=)." },
          { lines: "29", explanation: "Ghi nhớ phần tử đứng ngay trước a[i] trong dãy LIS tối ưu để truy vết khi đề yêu cầu in dãy." },
        ],
        keyVariables: [
          { name: "tails", role: "Mảng tăng chặt lưu giá trị đuôi nhỏ nhất ứng với mỗi độ dài LIS." },
        ],
        commonPitfalls: [
          {
            bug: "In trực tiếp mảng tails[] ra làm dãy LIS thật",
            whyWrong: "Ví dụ A = [3, 5, 6, 2] cho tails = [2, 5, 6] — nhưng số 2 đứng SAU 5 và 6 trong mảng gốc!",
            fix: "Luôn truy vết ngược từ tailIdx.back() bằng mảng prevIdx[].",
          },
        ],
      },
      {
        id: "dp-coin-min",
        label: "1D DP kinh điển — Minimizing Coins (CSES 1634)",
        description: "Minh họa rõ nơi Tham lam thất bại và Quy hoạch động 1D giải chính xác trong O(N · X).",
        cpp17Code: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, x;
    if (!(cin >> n >> x)) return 0;
    vector<int> coins(n);
    for (int i = 0; i < n; ++i) cin >> coins[i];

    constexpr int INF = 1e9;
    vector<int> dp(x + 1, INF);
    dp[0] = 0;

    for (int sum = 1; sum <= x; ++sum) {
        for (int c : coins) {
            if (sum >= c && dp[sum - c] + 1 < dp[sum]) {
                dp[sum] = dp[sum - c] + 1;
            }
        }
    }

    cout << (dp[x] >= INF ? -1 : dp[x]) << '\\n';
    return 0;
}`,
        lineAnnotations: [
          { lines: "16-17", explanation: "Base case dp[0] = 0 (cần 0 đồng để tạo tổng 0), mọi tổng khác khởi tạo INF." },
        ],
        keyVariables: [
          { name: "dp[sum]", role: "Số đồng xu ít nhất cần dùng để tạo ra đúng tổng sum." },
        ],
        commonPitfalls: [
          {
            bug: "Khởi tạo INF = INT_MAX rồi cộng dp[sum - c] + 1",
            whyWrong: "INT_MAX + 1 bị tràn số sang số âm (-2147483648), làm min chọn nhầm trạng thái không đạt được!",
            fix: "Luôn chọn INF = 1e9 (với int) hoặc kiểm tra dp[sum - c] < INF trước khi cộng.",
          },
        ],
      },
    ],
    analysis: {
      timeComplexity: "LIS: O(N log N); Minimizing Coins: O(N · X)",
      timeDerivation: "Mỗi trong N phần tử thực hiện đúng 1 lần lower_bound tốn O(log N).",
      spaceComplexity: "O(N) cho LIS; O(X) cho Coin Change",
      spaceDerivation: "Lưu mảng tails/prevIdx độ dài <= N.",
      correctnessProof: "Quy nạp theo chỉ số i: sau khi xử lý i phần tử đầu, tails[k] luôn là phần tử kết thúc nhỏ nhất của mọi dãy tăng độ dài k+1 chỉ dùng tiền tố A[0..i], và dãy tails tăng nghiêm ngặt.",
      applicabilityConditions: ["Bài toán có cấu trúc con tối ưu không tạo chu trình trạng thái."],
      limitationsAndCounterexamples: ["Nếu cần đếm SỐ LƯỢNG dãy LIS dài nhất (thay vì chỉ tìm độ dài), mảng tails đơn thuần không đủ — hãy dùng Fenwick Tree / Segment Tree lưu cặp {độ dài lớn nhất, số cách} trong O(N log N)!"],
    },
    comparison: [
      {
        algorithm: "LIS DP O(N^2)",
        coreIdea: "dp[i] = 1 + max(dp[j]) với j < i, a[j] < a[i]",
        timeComplexity: "O(N^2)",
        spaceComplexity: "O(N)",
        pros: "Dễ biến tấu thêm ràng buộc phức tạp giữa i và j",
        cons: "TLE khi N > 5000",
        whenToUse: "N <= 5000 hoặc có điều kiện phụ giữa a[i] và a[j]",
      },
      {
        algorithm: "LIS Patience Sorting (tails[])",
        coreIdea: "Duy trì đuôi nhỏ nhất cho từng độ dài + lower_bound",
        timeComplexity: "O(N log N)",
        spaceComplexity: "O(N)",
        pros: "Cực nhanh, code 10 dòng",
        cons: "Khó mở rộng để đếm số lượng LIS",
        whenToUse: "Tìm độ dài/truy vết 1 dãy LIS với N <= 2×10^5",
      },
    ],
    problemSlugs: [
      "atcoder-dp-frog-1",
      "atcoder-dp-frog-2",
      "atcoder-dp-vacation",
      "cses-dice-combinations",
      "cses-minimizing-coins",
      "cses-coin-combinations-1",
      "cses-coin-combinations-2",
      "cses-increasing-subsequence",
      "cf-boredom-dp",
      "hsg-dp-lis-trace-bug",
    ],
  },

  // ===================== 17. KNAPSACK & 2D DP =====================
  {
    topicId: "t-5-3",
    topicSlug: "dp-knapsack-2d",
    version: "1.0.0",
    tier: "advanced",
    intro: {
      problemSolved:
        "Cho $N$ đồ vật, vật thứ $i$ có trọng lượng $w_i$ và giá trị $v_i$, và một cái túi sức chứa tối đa $W$. Tìm cách chọn đồ vật đạt tổng giá trị lớn nhất với tổng trọng lượng $\\le W$ (mỗi vật chọn tối đa 1 lần — **0/1 Knapsack**, hoặc chọn vô hạn lần — **Unbounded Knapsack**, hoặc kiểm tra có tạo được đúng tổng $S$ — **Subset Sum**).",
      whyLearn:
        "Knapsack không chỉ là bài toán cái túi: nó là khuôn mẫu cốt lõi cho hàng chục bài HSGQG về phân hoạch tập hợp, chọn tài nguyên, và dạy hai kỹ thuật tối ưu tư duy quan trọng bậc nhất: **Rolling Array 1D (duyệt ngược vs duyệt xuôi)** và **Đổi trục trạng thái (State Axis Swap)**.",
      whenToUse: [
        "Chọn tập con các đối tượng dưới ràng buộc tổng chi phí/trọng lượng $W \\le 10^5$.",
        "Khi $W$ khổng lồ ($10^9$) nhưng tổng giá trị $\\sum v_i \\le 10^5$ $\\Rightarrow$ **Đổi trục**: `dp[val] = trọng lượng nhỏ nhất` (AtCoder Knapsack 2)!",
      ],
      problemPatterns: [
        "0/1 Knapsack (CSES Book Shop, AtCoder DP D).",
        "Đổi trục trạng thái (AtCoder DP E — Knapsack 2).",
        "Subset Sum & tối ưu bằng `std::bitset` tăng tốc gấp 64 lần ($O(NW / 64)$).",
      ],
    },
    theory: {
      glossary: [
        {
          term: "0/1 Knapsack",
          definition: "Mỗi đồ vật chỉ có 2 lựa chọn: bỏ qua (0) hoặc chọn đúng 1 lần (1).",
        },
        {
          term: "Unbounded Knapsack",
          definition: "Mỗi loại đồ vật có thể được chọn lặp lại không giới hạn số lần.",
        },
        {
          term: "Đổi trục trạng thái (Swapping State and Value)",
          definition: "Khi một chiều trạng thái quá lớn ($W = 10^9$) nhưng miền giá trị đáp án lại nhỏ ($\\sum v_i \\le 10^5$), ta hoán đổi vai trò của trạng thái và giá trị hàm DP.",
        },
      ],
      intuitionFirst:
        "Điểm học sinh hay nhầm nhất ở Knapsack 1D là: **TẠI SAO 0/1 Knapsack phải duyệt `w` GIẢM DẦN từ `W` về `w[i]`, còn Unbounded Knapsack lại duyệt `w` TĂNG DẦN từ `w[i]` đến `W`?**\nHãy nhìn công thức: `dp[w] = max(dp[w], dp[w - w_i] + v_i)`.\n• Khi duyệt **GIẢM DẦN**, lúc tính `dp[w]`, giá trị `dp[w - w_i]` vẫn đang là giá trị của **tầng cũ `i - 1`** (chưa hề dùng vật `i`) $\\Rightarrow$ vật `i` chỉ được dùng tối đa 1 lần!\n• Khi duyệt **TĂNG DẦN**, lúc tính `dp[w]`, giá trị `dp[w - w_i]` đã được cập nhật ở **tầng mới `i`** (có thể đã chứa 1, 2, ... lần vật `i`) $\\Rightarrow$ vật `i` được dùng bao nhiêu lần tùy thích!",
      stepByStepIdea: [
        {
          heading: "1. Công thức 2D -> Nén xuống 1D tiết kiệm 100x bộ nhớ",
          tier: "foundation",
          content:
            "Bản 2D: `dp[i][w] = max(dp[i-1][w], dp[i-1][w - w_i] + v_i)`. Với $N = 1000, W = 10^5$, mảng 2D `long long` tốn $10^8 \\times 8 = 800\\text{ MB}$ $\\Rightarrow$ **MLE**!\nNén xuống mảng 1D `dp[W + 1]` chỉ tốn **0.8 MB** (giảm 1000 lần RAM) và nhanh hơn nhiều nhờ CPU cache!",
        },
        {
          heading: "2. Kỹ thuật Đổi trục trạng thái (AtCoder Knapsack 2)",
          tier: "advanced",
          content:
            "Cho $N \\le 100, W \\le 10^9, v_i \\le 10^3$. Tổng giá trị tối đa $V_{\\max} = \\sum v_i \\le 10^5$.\nĐặt `dp[val]` = **tổng trọng lượng nhỏ nhất** để đạt chính xác tổng giá trị `val` (khởi tạo `INF`, `dp[0] = 0`).\nVới mỗi vật $(w_i, v_i)$, duyệt `val` giảm dần từ $V_{\\max}$ về $v_i$: `dp[val] = min(dp[val], dp[val - v_i] + w_i)`. Đáp án là giá trị `val` lớn nhất có `dp[val] <= W`!",
        },
        {
          heading: "3. Tối ưu Subset Sum bằng std::bitset (Olympic)",
          tier: "olympiad",
          content:
            "Với bài chỉ hỏi 'có tạo được tổng $s$ không?' (CSES Money Sums), thay vì vòng `for`, dùng `bitset<100005> bs; bs[0] = 1;` và với mỗi đồng xu `x` chỉ cần **1 dòng duy nhất**: `bs |= (bs << x);`! Chạy trong $O(N \\cdot S / 64)$ — xử lý $N = 1000, S = 10^5$ trong 0.002 giây!",
        },
      ],
      concreteWorkedExample: {
        inputDescription: "W = 5, 3 vật: (w=2, v=3), (w=3, v=4), (w=4, v=5). Giải 0/1 Knapsack.",
        walkthrough:
          "• Ban đầu: `dp = [0, 0, 0, 0, 0, 0]`.\n• Vật 1 (2, 3) duyệt `w = 5..2`: `dp = [0, 0, 3, 3, 3, 3]`.\n• Vật 2 (3, 4) duyệt `w = 5..3`: `dp[5] = max(3, dp[2]+4=7) = 7`, `dp[4]=4`, `dp[3]=4` -> `dp = [0, 0, 3, 4, 4, 7]`.\n• Vật 3 (4, 5) duyệt `w = 5..4`: `dp[5] = max(7, dp[1]+5=5) = 7`, `dp[4] = max(4, dp[0]+5=5) = 5` -> `dp = [0, 0, 3, 4, 5, 7]`.",
        finalResult: "Giá trị lớn nhất = 7 (chọn vật 1 và vật 2, tổng trọng lượng 5).",
      },
    },
    simulation: {
      visualizerType: "dp_table",
      title: "Bảng trạng thái 0/1 Knapsack (W = 5, 3 vật: (2,3), (3,4), (4,5))",
      sampleInput: "W = 5, items = [(2,3), (3,4), (4,5)]",
      steps: [
        {
          stepIndex: 0,
          title: "Khởi tạo hàng 0 (chưa chọn vật nào)",
          explanation: "Với 0 vật, giá trị mọi sức chứa đều bằng 0.",
          variables: { item: "None", maxVal: 0 },
          dpTable: {
            rowLabels: ["0 vật", "Vật 1 (2,3)", "Vật 2 (3,4)", "Vật 3 (4,5)"],
            colLabels: ["w=0", "w=1", "w=2", "w=3", "w=4", "w=5"],
            cells: [
              [0, 0, 0, 0, 0, 0],
              ["-", "-", "-", "-", "-", "-"],
              ["-", "-", "-", "-", "-", "-"],
              ["-", "-", "-", "-", "-", "-"],
            ],
            activeCell: [0, 0],
          },
        },
        {
          stepIndex: 1,
          title: "Xét Vật 1 (w=2, v=3)",
          explanation: "Từ w >= 2, có thể chọn Vật 1 đạt giá trị 3.",
          variables: { item: "(w=2, v=3)", formula: "dp[w] = max(dp[w], dp[w-2] + 3)" },
          dpTable: {
            rowLabels: ["0 vật", "Vật 1 (2,3)", "Vật 2 (3,4)", "Vật 3 (4,5)"],
            colLabels: ["w=0", "w=1", "w=2", "w=3", "w=4", "w=5"],
            cells: [
              [0, 0, 0, 0, 0, 0],
              [0, 0, 3, 3, 3, 3],
              ["-", "-", "-", "-", "-", "-"],
              ["-", "-", "-", "-", "-", "-"],
            ],
            activeCell: [1, 2],
            dependencyCells: [[0, 0]],
          },
        },
        {
          stepIndex: 2,
          title: "Xét Vật 2 (w=3, v=4) -> Ô (2, 5) đạt 7!",
          explanation: "dp[2][5] = max(dp[1][5]=3, dp[1][2]+4 = 3+4 = 7).",
          variables: { item: "(w=3, v=4)", "dp[2][5]": "max(3, 3+4) = 7" },
          dpTable: {
            rowLabels: ["0 vật", "Vật 1 (2,3)", "Vật 2 (3,4)", "Vật 3 (4,5)"],
            colLabels: ["w=0", "w=1", "w=2", "w=3", "w=4", "w=5"],
            cells: [
              [0, 0, 0, 0, 0, 0],
              [0, 0, 3, 3, 3, 3],
              [0, 0, 3, 4, 4, 7],
              ["-", "-", "-", "-", "-", "-"],
            ],
            activeCell: [2, 5],
            dependencyCells: [[1, 5], [1, 2]],
          },
        },
        {
          stepIndex: 3,
          title: "Xét Vật 3 (w=4, v=5) -> Hoàn tất: Đáp án = 7",
          explanation: "dp[3][4] cải thiện lên 5, nhưng dp[3][5] giữ nguyên tối ưu 7.",
          variables: { item: "(w=4, v=5)", finalAnswer: 7 },
          dpTable: {
            rowLabels: ["0 vật", "Vật 1 (2,3)", "Vật 2 (3,4)", "Vật 3 (4,5)"],
            colLabels: ["w=0", "w=1", "w=2", "w=3", "w=4", "w=5"],
            cells: [
              [0, 0, 0, 0, 0, 0],
              [0, 0, 3, 3, 3, 3],
              [0, 0, 3, 4, 4, 7],
              [0, 0, 3, 4, 5, 7],
            ],
            activeCell: [3, 5],
            dependencyCells: [[2, 5], [2, 1]],
          },
        },
      ],
    },
    codeVariants: [
      {
        id: "dp-knapsack-01-1d",
        label: "0/1 Knapsack tối ưu 1D O(W) bộ nhớ (AtCoder DP D / CSES Book Shop)",
        description: "Duyệt ngược w từ W về w_i để đảm bảo mỗi vật chọn tối đa 1 lần.",
        cpp17Code: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, W;
    if (!(cin >> n >> W)) return 0;

    vector<long long> dp(W + 1, 0);
    for (int i = 0; i < n; ++i) {
        int w;
        long long v;
        cin >> w >> v;
        // DUYỆT NGƯỢC từ W về w -> 0/1 Knapsack
        for (int cap = W; cap >= w; --cap) {
            dp[cap] = max(dp[cap], dp[cap - w] + v);
        }
    }

    cout << dp[W] << '\\n';
    return 0;
}`,
        lineAnnotations: [
          { lines: "19-21", explanation: "Chiều vòng lặp giảm dần là điểm quyết định giữa 0/1 Knapsack và Unbounded Knapsack!" },
        ],
        keyVariables: [
          { name: "dp[cap]", role: "Tổng giá trị lớn nhất đạt được với sức chứa tối đa cap." },
        ],
        commonPitfalls: [
          {
            bug: "Viết for (int cap = w; cap <= W; ++cap) cho bài 0/1 Knapsack",
            whyWrong: "Vòng lặp tăng dần cho phép chọn cùng một vật nhiều lần (biến thành Unbounded Knapsack)!",
            fix: "Luôn duyệt ngược for (int cap = W; cap >= w; --cap) cho 0/1 Knapsack.",
          },
        ],
      },
      {
        id: "dp-knapsack-swap-axis",
        label: "AtCoder DP E — Knapsack 2 (W <= 10^9, Σv_i <= 10^5 — Đổi trục trạng thái)",
        description: "Lưu trọng lượng nhỏ nhất ứng với từng tổng giá trị.",
        cpp17Code: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    long long W;
    if (!(cin >> n >> W)) return 0;

    vector<long long> weight(n);
    vector<int> val(n);
    int maxVal = 0;
    for (int i = 0; i < n; ++i) {
        cin >> weight[i] >> val[i];
        maxVal += val[i];
    }

    constexpr long long INF = 4e18;
    vector<long long> dp(maxVal + 1, INF);
    dp[0] = 0;

    for (int i = 0; i < n; ++i) {
        for (int v = maxVal; v >= val[i]; --v) {
            if (dp[v - val[i]] < INF) {
                dp[v] = min(dp[v], dp[v - val[i]] + weight[i]);
            }
        }
    }

    int ans = 0;
    for (int v = maxVal; v >= 0; --v) {
        if (dp[v] <= W) {
            ans = v;
            break;
        }
    }
    cout << ans << '\\n';
    return 0;
}`,
        lineAnnotations: [
          { lines: "23-24", explanation: "Trạng thái bây giờ là tổng giá trị v (<= 10^5), còn giá trị lưu trong dp[v] là trọng lượng tối thiểu." },
        ],
        keyVariables: [
          { name: "dp[v]", role: "Tổng trọng lượng nhỏ nhất cần thiết để đạt chính xác tổng giá trị v." },
        ],
        commonPitfalls: [
          {
            bug: "Đặt kích thước dp theo W (10^9)",
            whyWrong: "Cấp phát 10^9 phần tử lập tức MLE (> 8 GB RAM)!",
            fix: "Luôn nhìn vào miền giá trị nhỏ nhất (N·max(v_i) = 10^5) để chọn làm trục trạng thái.",
          },
        ],
      },
    ],
    analysis: {
      timeComplexity: "O(N · W) cho bản chuẩn; O(N · Σv_i) cho bản đổi trục",
      timeDerivation: "Mỗi trong N đồ vật duyệt qua W (hoặc Σv_i) trạng thái.",
      spaceComplexity: "O(W) (giảm từ O(N · W))",
      spaceDerivation: "Chỉ giữ 1 mảng 1D nhờ cập nhật ngược.",
      correctnessProof: "Khi duyệt cap giảm dần từ W về w_i, tại bước tính dp[cap], ô dp[cap - w_i] chưa bị ghi đè trong vòng i, nên nó mang đúng giá trị dp_{i-1}[cap - w_i].",
      applicabilityConditions: ["Tổng trọng lượng W hoặc tổng giá trị Σv_i nhỏ (<= 10^6), hoặc N <= 40 (chuyển sang Meet in the Middle)."],
      limitationsAndCounterexamples: ["Nếu vừa W = 10^9, vừa Σv_i = 10^9 và N <= 40, cả 2 bản DP đều không dùng được -> phải chuyển sang Meet in the Middle (Phase 2)!"],
    },
    comparison: [
      {
        algorithm: "0/1 Knapsack chuẩn",
        coreIdea: "dp[w] = max value với sức chứa w",
        timeComplexity: "O(N · W)",
        spaceComplexity: "O(W)",
        pros: "Trực quan, giải được W <= 10^5",
        cons: "Bó tay khi W = 10^9",
        whenToUse: "N · W <= 10^8",
      },
      {
        algorithm: "Knapsack Đổi trục",
        coreIdea: "dp[v] = min weight để đạt giá trị v",
        timeComplexity: "O(N · Σv_i)",
        spaceComplexity: "O(Σv_i)",
        pros: "Giải mượt W = 10^9 khi Σv_i nhỏ",
        cons: "Không dùng được nếu cả W lẫn v_i đều tới 10^9",
        whenToUse: "W lớn nhưng N · max(v_i) <= 10^7",
      },
    ],
    problemSlugs: [
      "atcoder-dp-knapsack-1",
      "atcoder-dp-knapsack-2",
      "cses-book-shop",
      "cses-money-sums",
      "atcoder-dp-lcs",
      "cses-edit-distance",
      "atcoder-dp-grid-1",
      "hsg-knapsack-loop-dir-bug",
      "hsg-knapsack-bitset-subset",
      "hsg-knapsack-bounded-binary",
    ],
  },

  // ===================== 18. BITMASK DP, TREE DP & REROOTING =====================
  {
    topicId: "t-5-7",
    topicSlug: "dp-tree-bitmask",
    version: "1.0.0",
    tier: "olympiad",
    intro: {
      problemSolved:
        "Khi trạng thái không chỉ là một chỉ số mảng mà là **một tập con các đỉnh đã thăm** (Bitmask DP cho $N \\le 20$, ví dụ đếm đường đi Hamilton) hoặc **một cây con gốc $u$** (Tree DP & kỹ thuật Đổi gốc Rerooting DP tính kết quả cho MỌI đỉnh làm gốc trong $O(N)$).",
      whyLearn:
        "Bitmask DP và Tree DP / Rerooting là hai dạng bài phân loại giải Quốc gia phổ biến bậc nhất trong VOI. Làm chủ kỹ thuật 2-pass Rerooting giúp bạn giải hàng loạt bài truy vấn trên cây mà không cần dùng cấu trúc dữ liệu nặng nề.",
      whenToUse: [
        "Đề bài có $N \\le 20$ và yêu cầu ghép cặp/đi qua mỗi đỉnh đúng 1 lần $\\Rightarrow$ **Bitmask DP**.",
        "Đề bài cho một **Cây** ($N \\le 2 \\times 10^5$) và yêu cầu tối ưu/đếm trên cây con hoặc tính giá trị cho **tất cả $N$ gốc** $\\Rightarrow$ **Tree DP & Rerooting DP**.",
      ],
      problemPatterns: [
        "Hamiltonian Flights (CSES 1690) & Elevator Rides (CSES 1653) — Bitmask DP.",
        "Independent Set trên cây (AtCoder DP P) — Tree DP 2 trạng thái (chọn/không chọn đỉnh u).",
        "Tree Distances II (CSES 1133) — Tổng khoảng cách từ MỌI đỉnh tới tất cả đỉnh còn lại trong $O(N)$ bằng Rerooting!",
      ],
    },
    theory: {
      glossary: [
        {
          term: "Bitmask DP",
          definition: "Quy hoạch động với trạng thái `dp[mask][...]` trong đó `mask` là số nguyên $N$-bit mã hóa tập các đối tượng đã xử lý.",
        },
        {
          term: "Tree DP (Post-order DFS)",
          definition: "Tính `dp[u]` sau khi đã đệ quy tính xong `dp[v]` của mọi nút con $v$ thuộc cây con gốc $u$.",
        },
        {
          term: "Rerooting DP (Đổi gốc 2 lượt)",
          definition: "Pass 1 (Bottom-Up): tính đóng góp từ cây con bên dưới mỗi đỉnh $u$. Pass 2 (Top-Down): truyền đóng góp từ phần 'phía ngoài cây con $u$' xuống các con khi dời gốc từ cha $u$ sang con $v$.",
        },
      ],
      intuitionFirst:
        "Xét bài **Tree Distances II (CSES 1133)**: với mỗi đỉnh $u \\in [1..N]$, tính tổng khoảng cách từ $u$ tới mọi đỉnh khác. Nếu chạy DFS $N$ lần từ mỗi đỉnh sẽ tốn $O(N^2)$.\nNhưng hãy nhìn xem điều gì xảy ra khi ta **dời gốc từ cha `u` sang con trực tiếp `v`** qua đúng 1 cạnh:\n• Toàn bộ `sz[v]` đỉnh nằm trong cây con gốc `v` đều **GẦN HƠN 1 bước** ($-\\text{sz}[v]$).\n• Toàn bộ `N - sz[v]` đỉnh nằm ngoài cây con gốc `v` đều **XA HƠN 1 bước** ($+(N - \\text{sz}[v])$).\nVậy công thức đổi gốc chỉ đúng **1 dòng $O(1)$**:\n$$\\text{ans}[v] = \\text{ans}[u] - \\text{sz}[v] + (N - \\text{sz}[v]) = \\text{ans}[u] + N - 2 \\cdot \\text{sz}[v]$$",
      stepByStepIdea: [
        {
          heading: "1. Khuôn mẫu Bitmask DP — CSES Hamiltonian Flights",
          tier: "advanced",
          content:
            "Đặt `dp[mask][u]` = số đường đi từ đỉnh `0` tới đỉnh `u` đi qua chính xác tập đỉnh trong `mask`.\n• Cơ sở: `dp[1 << 0][0] = 1`.\n• Duyệt `mask` tăng dần từ `1` đến `(1 << n) - 1` (bỏ qua nếu bit `0` tắt hoặc bit `n-1` bật khi chưa đủ mask).\n• Nếu `dp[mask][u] > 0`, với mọi cạnh `u -> v` mà bit `v` chưa bật trong `mask`: `dp[mask | (1 << v)][v] += dp[mask][u]` (mod $10^9+7$).",
        },
        {
          heading: "2. Khuôn mẫu Rerooting 2-Pass tổng quát (không cần phép trừ/chia)",
          tier: "olympiad",
          content:
            "Khi phép gộp các con là `max` hoặc nhân modulo (có thể gặp 0 nên không chia ngược được), ta dùng **Prefix & Suffix** trên danh sách con của đỉnh `u` trong Pass 2: đóng góp từ mọi anh em của con `v_i` bằng `merge(prefix[i - 1], suffix[i + 1])` — tổng thời gian vẫn tuyệt đối $O(N)$!",
        },
      ],
      concreteWorkedExample: {
        inputDescription: "Cây 5 đỉnh: (1,2), (1,3), (3,4), (3,5). Tính tổng khoảng cách từ mọi đỉnh bằng Rerooting.",
        walkthrough:
          "• Pass 1 (gốc 1): `sz = [1:5, 2:1, 3:3, 4:1, 5:1]`; `ans[1] = 1 + 1 + 2 + 2 = 6`.\n• Pass 2:\n  - Sang con 2: `ans[2] = 6 + 5 - 2*1 = 9`.\n  - Sang con 3: `ans[3] = 6 + 5 - 2*3 = 5`.\n  - Từ 3 sang 4: `ans[4] = 5 + 5 - 2*1 = 8`; tương tự `ans[5] = 8`.",
        finalResult: "ans = [6, 9, 5, 8, 8].",
      },
    },
    simulation: {
      visualizerType: "trace_table",
      title: "Mô phỏng 2-Pass Rerooting DP cho CSES 1133 Tree Distances II",
      sampleInput: "Cây 5 đỉnh: 1-2, 1-3, 3-4, 3-5",
      steps: [
        { stepIndex: 0, title: "Pass 1 (DFS Bottom-up tại gốc 1)", explanation: "Tính sz[u] và subSum[u]: sz=[5,1,3,1,1], ans[1] = 6.", variables: { pass: "Pass 1", "sz[1..5]": "[5, 1, 3, 1, 1]", "ans[1]": 6 } },
        { stepIndex: 1, title: "Pass 2: Dời gốc 1 -> 2", explanation: "ans[2] = ans[1] + N - 2*sz[2] = 6 + 5 - 2(1) = 9.", variables: { edge: "1 -> 2", "sz[2]": 1, "ans[2]": 9 } },
        { stepIndex: 2, title: "Pass 2: Dời gốc 1 -> 3", explanation: "ans[3] = ans[1] + N - 2*sz[3] = 6 + 5 - 2(3) = 5.", variables: { edge: "1 -> 3", "sz[3]": 3, "ans[3]": 5 } },
        { stepIndex: 3, title: "Pass 2: Dời gốc 3 -> 4 và 3 -> 5", explanation: "ans[4] = 5 + 5 - 2(1) = 8; ans[5] = 8. Xong tất cả 5 đỉnh trong O(N)!", variables: { "ans[4]": 8, "ans[5]": 8, final: "[6, 9, 5, 8, 8]" } },
      ],
    },
    codeVariants: [
      {
        id: "dp-rerooting-cses-1133",
        label: "Rerooting DP O(N) — CSES 1133 Tree Distances II (C++17)",
        description: "2 lượt DFS gọn gàng tính tổng khoảng cách cho tất cả N đỉnh.",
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

    vector<int> parent(n + 1, 0), order;
    order.reserve(n);
    order.push_back(1);
    for (int i = 0; i < n; ++i) {
        int u = order[i];
        for (int v : adj[u]) {
            if (v == parent[u]) continue;
            parent[v] = u;
            order.push_back(v);
        }
    }

    // Pass 1 (Bottom-Up): duyệt ngược order để hoàn toàn không tràn Stack
    vector<long long> sz(n + 1, 1), subDist(n + 1, 0);
    for (int i = n - 1; i >= 1; --i) {
        int u = order[i];
        int p = parent[u];
        sz[p] += sz[u];
        subDist[p] += subDist[u] + sz[u];
    }

    // Pass 2 (Top-Down Rerooting): duyệt xuôi order từ gốc 1
    vector<long long> ans(n + 1, 0);
    ans[1] = subDist[1];
    for (int i = 1; i < n; ++i) {
        int u = order[i];
        int p = parent[u];
        ans[u] = ans[p] + (n - 2 * sz[u]);
    }

    for (int i = 1; i <= n; ++i) {
        cout << ans[i] << (i == n ? '\\n' : ' ');
    }
    return 0;
}`,
        lineAnnotations: [
          { lines: "20-30", explanation: "Thu thập thứ tự BFS vào mảng order[] giúp làm Tree DP & Rerooting bằng vòng lặp thuần — tuyệt đối không bao giờ Stack Overflow trên cây 2×10^5 đỉnh!" },
          { lines: "47", explanation: "Công thức đổi gốc O(1): dời từ cha p xuống con u." },
        ],
        keyVariables: [
          { name: "sz[u]", role: "Số đỉnh trong cây con gốc u." },
          { name: "ans[u]", role: "Tổng khoảng cách từ u đến mọi đỉnh khác." },
        ],
        commonPitfalls: [
          {
            bug: "Dùng int cho subDist và ans",
            whyWrong: "Trên cây đường thẳng N = 2×10^5, tổng khoảng cách đạt N*(N-1)/2 ≈ 2×10^10 > int!",
            fix: "Luôn dùng long long cho tổng khoảng cách trên cây.",
          },
        ],
      },
      {
        id: "dp-bitmask-hamilton",
        label: "Bitmask DP — CSES 1690 Hamiltonian Flights (C++17)",
        description: "Đếm số đường đi từ đỉnh 1 tới đỉnh N thăm mọi đỉnh đúng 1 lần trong O(N^2 · 2^N).",
        cpp17Code: `#include <iostream>
#include <vector>
using namespace std;

static constexpr int MOD = 1'000'000'007;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m;
    if (!(cin >> n >> m)) return 0;

    vector<vector<int>> adj(n);
    for (int i = 0; i < m; ++i) {
        int u, v;
        cin >> u >> v;
        adj[u - 1].push_back(v - 1);
    }

    int full = 1 << n;
    vector<vector<int>> dp(full, vector<int>(n, 0));
    dp[1][0] = 1;

    for (int mask = 1; mask < full; ++mask) {
        if (!(mask & 1)) continue; // Phải luôn xuất phát từ đỉnh 0
        if ((mask & (1 << (n - 1))) && mask != full - 1) continue; // Không tới đích sớm
        for (int u = 0; u < n; ++u) {
            int ways = dp[mask][u];
            if (ways == 0) continue;
            for (int v : adj[u]) {
                if (mask & (1 << v)) continue;
                int nmask = mask | (1 << v);
                dp[nmask][v] += ways;
                if (dp[nmask][v] >= MOD) dp[nmask][v] -= MOD;
            }
        }
    }

    cout << dp[full - 1][n - 1] << '\\n';
    return 0;
}`,
        lineAnnotations: [
          { lines: "26-27", explanation: "Hai dòng cắt nhánh bỏ qua ~75% trạng thái không hợp lệ, giúp N = 20 chạy cực nhanh." },
          { lines: "34-35", explanation: "Tránh phép chia dư % chậm bên trong vòng lặp trong cùng bằng if (val >= MOD) val -= MOD." },
        ],
        keyVariables: [
          { name: "dp[mask][u]", role: "Số đường đi thăm đúng tập mask và dừng tại u." },
        ],
        commonPitfalls: [
          {
            bug: "Quên xử lý đa cạnh giữa cùng 2 thành phố hoặc dùng % MOD bên trong vòng lặp nóng",
            whyWrong: "Đồ thị có thể có nhiều chuyến bay trùng (u, v) nên danh sách kề vector vẫn cộng đúng từng cạnh; dùng trừ MOD nhanh hơn phép chia % đáng kể khi N = 20.",
            fix: "Giữ danh sách kề đầy đủ và dùng phép trừ khi >= MOD.",
          },
        ],
      },
    ],
    analysis: {
      timeComplexity: "Rerooting DP: O(N); Bitmask DP: O((V + E) · 2^V)",
      timeDerivation: "Rerooting thăm mỗi cạnh đúng 2 lần (1 lần lên, 1 lần xuống).",
      spaceComplexity: "Rerooting: O(N); Bitmask DP: O(N · 2^N)",
      spaceDerivation: "Với N = 20, dp[2^20][20] kiểu int tốn ~84 MB (vừa đẹp dưới 256 MB).",
      correctnessProof: "Với Rerooting: mọi cạnh (p, u) tách cây thành đúng 2 thành phần rời nhau có kích thước sz[u] và N - sz[u]. Chuyển gốc qua cạnh (p, u) làm giảm 1 đơn vị khoảng cách tới mọi đỉnh thuộc phía u và tăng 1 tới phía p.",
      applicabilityConditions: ["Bitmask DP: N <= 20..22.", "Rerooting DP: đồ thị là cây."],
      limitationsAndCounterexamples: ["Bitmask DP không mở rộng được lên N = 30 vì 2^30 > 10^9."],
    },
    comparison: [
      {
        algorithm: "DFS từ từng đỉnh (Naive)",
        coreIdea: "Chạy DFS N lần từ mỗi gốc u",
        timeComplexity: "O(N^2)",
        spaceComplexity: "O(N)",
        pros: "Rất dễ viết, dùng kiểm tra Stress Test",
        cons: "TLE khi N > 5000",
        whenToUse: "Subtask 1 (N <= 2000)",
      },
      {
        algorithm: "2-Pass Rerooting DP",
        coreIdea: "Pass 1 tính cây con, Pass 2 dời gốc từ cha sang con",
        timeComplexity: "O(N)",
        spaceComplexity: "O(N)",
        pros: "Tối ưu tuyệt đối O(N)",
        cons: "Cần tìm công thức chuyển cha -> con (hoặc prefix/suffix)",
        whenToUse: "Mọi bài hỏi giá trị hàm cây tại tất cả N đỉnh",
      },
    ],
    problemSlugs: [
      "cses-tree-distances-2",
      "cses-hamiltonian-flights",
      "cses-elevator-rides",
      "atcoder-dp-independent-set",
      "atcoder-dp-matching",
      "atcoder-dp-slimes",
      "atcoder-dp-digit-sum",
      "atcoder-dp-longest-path",
      "hsg-dp-rerooting-bug",
      "hsg-dp-tree-max-matching",
    ],
  },
];
