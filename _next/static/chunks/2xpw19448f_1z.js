(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,75972,a=>{"use strict";var b=a.i(43476),c=a.i(71645),d=a.i(22016),e=a.i(18566),f=a.i(64155),g=a.i(11241),h=a.i(68877),i=a.i(79411),j=a.i(51757),k=a.i(74544),l=a.i(82022),m=a.i(6537),n=a.i(28623),o=a.i(34557),p=a.i(28523),q=a.i(21357),r=a.i(95925),s=a.i(56420);let t={name:"skip-back",size:24,node:[["path",{d:"M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z",key:"15892j"}],["path",{d:"M3 20V4",key:"1ptbpl"}]]};t.node;let u=(0,s.f)(t),v={name:"skip-forward",size:24,node:[["path",{d:"M21 4v16",key:"7j8fe9"}],["path",{d:"M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z",key:"zs4d6"}]]};v.node;let w=(0,s.f)(v);var x=a.i(42522);function y({simulation:a}){let[d,e]=(0,c.useState)(0),[f,g]=(0,c.useState)(!1);(0,c.useEffect)(()=>{e(0),g(!1)},[a]);let h=a.steps,i=h[d]??h[0];return((0,c.useEffect)(()=>{if(!f)return;if(d>=h.length-1)return void g(!1);let a=setTimeout(()=>{e(a=>Math.min(a+1,h.length-1))},1500);return()=>clearTimeout(a)},[f,d,h.length]),i)?(0,b.jsxs)("div",{className:"surface stack-md",children:[(0,b.jsxs)("div",{className:"row-between",children:[(0,b.jsxs)("div",{children:[(0,b.jsx)("div",{style:{fontWeight:700,fontSize:15.5},children:a.title}),(0,b.jsxs)("div",{className:"mono",style:{fontSize:12.5,color:"var(--text-muted)",marginTop:2},children:["Input minh họa: ",a.sampleInput]})]}),(0,b.jsxs)("div",{className:"row",style:{gap:6},children:[(0,b.jsx)("button",{type:"button",className:"btn btn-sm",onClick:()=>{g(!1),e(0)},"aria-label":"Về bước đầu",title:"Về bước đầu",children:(0,b.jsx)(r.f,{size:14})}),(0,b.jsxs)("button",{type:"button",className:"btn btn-sm",disabled:0===d,onClick:()=>{g(!1),e(a=>Math.max(0,a-1))},children:[(0,b.jsx)(u,{size:14})," Trước"]}),(0,b.jsxs)("button",{type:"button",className:"btn btn-sm btn-primary",onClick:()=>{d>=h.length-1?(e(0),g(!0)):g(a=>!a)},children:[f?(0,b.jsx)(p.f,{size:14}):(0,b.jsx)(q.f,{size:14}),f?"Tạm dừng":"Chạy tự động"]}),(0,b.jsxs)("button",{type:"button",className:"btn btn-sm",disabled:d>=h.length-1,onClick:()=>{g(!1),e(a=>Math.min(h.length-1,a+1))},children:["Tiếp ",(0,b.jsx)(w,{size:14})]})]})]}),(0,b.jsxs)("div",{className:"row",style:{gap:6},children:[h.map((a,c)=>(0,b.jsxs)("button",{type:"button",onClick:()=>{g(!1),e(c)},className:`btn btn-sm ${c===d?"btn-primary":""}`,style:{minWidth:36},children:["B",c+1]},a.stepIndex)),(0,b.jsxs)("span",{style:{fontSize:12.5,color:"var(--text-muted)",marginLeft:6},children:["Bước ",d+1," / ",h.length]})]}),(0,b.jsxs)("div",{className:"callout",children:[(0,b.jsx)("div",{style:{fontWeight:700,fontSize:14.5,marginBottom:4},children:(0,b.jsx)(x.f,{inline:!0,text:i.title})}),(0,b.jsx)("div",{style:{fontSize:13.5,color:"var(--text-secondary)"},children:(0,b.jsx)(x.f,{inline:!0,text:i.explanation})})]}),i.arrayState&&i.arrayState.length>0&&(0,b.jsxs)("div",{children:[(0,b.jsx)("div",{style:{fontSize:12,fontWeight:700,color:"var(--text-muted)",textTransform:"uppercase"},children:"Trạng thái mảng dữ liệu"}),(0,b.jsx)("div",{className:"viz-array",children:i.arrayState.map((a,c)=>(0,b.jsxs)("div",{className:`viz-cell ${a.highlight??"default"}`,children:[(0,b.jsxs)("div",{className:"viz-cell-idx mono",children:["[",a.index,"]"]}),(0,b.jsx)("div",{className:"viz-cell-val mono",children:a.value}),a.label&&(0,b.jsx)("div",{className:"viz-cell-lbl mono",children:a.label})]},`${a.index}-${c}`))})]}),i.secondaryArray&&(0,b.jsxs)("div",{children:[(0,b.jsx)("div",{style:{fontSize:12,fontWeight:700,color:"var(--text-muted)",textTransform:"uppercase"},children:i.secondaryArray.name}),(0,b.jsx)("div",{className:"viz-array",children:i.secondaryArray.cells.map(a=>(0,b.jsxs)("div",{className:`viz-cell ${a.highlight??"default"}`,children:[(0,b.jsxs)("div",{className:"viz-cell-idx mono",children:["[",a.index,"]"]}),(0,b.jsx)("div",{className:"viz-cell-val mono",children:a.value})]},`sec-${a.index}`))})]}),i.graphState&&(0,b.jsx)("div",{style:{border:"1px solid var(--border-subtle)",borderRadius:"var(--radius-sm)",background:"var(--bg-subtle)",padding:12,overflowX:"auto"},children:(0,b.jsxs)("svg",{viewBox:"0 0 500 230",style:{width:"100%",maxWidth:560,height:"auto",display:"block",margin:"0 auto"},children:[i.graphState.edges.map((a,c)=>{let d=i.graphState?.nodes.find(b=>b.id===a.from),e=i.graphState?.nodes.find(b=>b.id===a.to);if(!d||!e)return null;let f=a.active?"var(--accent)":a.relaxed?"var(--success)":"var(--border-strong)",g=18>Math.abs(d.x-e.x),h=(d.x+e.x)/2+14*!!g,j=(d.y+e.y)/2+(g?4:-9);return(0,b.jsxs)("g",{children:[(0,b.jsx)("line",{x1:d.x,y1:d.y,x2:e.x,y2:e.y,stroke:f,strokeWidth:a.active||a.relaxed?3:1.75}),void 0!==a.weight&&(0,b.jsx)("text",{x:h,y:j,textAnchor:"middle",fontSize:"12",fontWeight:"700",fill:"var(--text-primary)",children:a.weight})]},c)}),i.graphState.nodes.map(a=>{let c="current"===a.state?"var(--accent)":"queued"===a.state?"var(--warning-soft)":"visited"===a.state?"var(--success-soft)":"var(--bg-surface)",d="current"===a.state?"var(--accent)":"queued"===a.state?"var(--warning)":"visited"===a.state?"var(--success)":"var(--border-strong)",e="current"===a.state?"#ffffff":"var(--text-primary)",f=a.y<80?a.y-28:a.y+37;return(0,b.jsxs)("g",{children:[(0,b.jsx)("circle",{cx:a.x,cy:a.y,r:21,fill:c,stroke:d,strokeWidth:2.5}),(0,b.jsx)("text",{x:a.x,y:a.y+4,textAnchor:"middle",fontSize:"13",fontWeight:"700",fill:e,children:a.id}),void 0!==a.dist&&(0,b.jsxs)("text",{x:a.x,y:f,textAnchor:"middle",fontSize:"11.5",fontWeight:"600",fill:"var(--text-secondary)",children:["d=",a.dist]})]},a.id)})]})}),i.dpTable&&(0,b.jsx)("div",{className:"table-wrap",children:(0,b.jsxs)("table",{className:"data-table mono",children:[(0,b.jsx)("thead",{children:(0,b.jsxs)("tr",{children:[(0,b.jsx)("th",{children:"Trạng thái"}),i.dpTable.colLabels.map(a=>(0,b.jsx)("th",{children:a},a))]})}),(0,b.jsx)("tbody",{children:i.dpTable.cells.map((a,c)=>(0,b.jsxs)("tr",{children:[(0,b.jsx)("td",{style:{fontWeight:700},children:i.dpTable?.rowLabels[c]}),a.map((a,d)=>{let e=i.dpTable?.activeCell?.[0]===c&&i.dpTable?.activeCell?.[1]===d,f=i.dpTable?.dependencyCells?.some(([a,b])=>a===c&&b===d);return(0,b.jsx)("td",{style:{fontWeight:e?700:500,background:e?"var(--accent-soft)":f?"var(--warning-soft)":void 0,color:e?"var(--accent-text)":void 0},children:a},d)})]},c))})]})}),(0,b.jsx)("div",{className:"table-wrap",children:(0,b.jsxs)("table",{className:"data-table",children:[(0,b.jsx)("thead",{children:(0,b.jsxs)("tr",{children:[(0,b.jsx)("th",{children:"Biến / Đại lượng theo dõi"}),(0,b.jsxs)("th",{children:["Giá trị tại Bước ",d+1]})]})}),(0,b.jsx)("tbody",{children:Object.entries(i.variables).map(([a,c])=>(0,b.jsxs)("tr",{children:[(0,b.jsx)("td",{className:"mono",style:{fontWeight:600},children:a}),(0,b.jsx)("td",{className:"mono",children:(0,b.jsx)(x.f,{inline:!0,text:String(c)})})]},a))})]})})]}):null}var z=a.i(66828);let A=[{topicId:"t-0-5",topicSlug:"cpp-big-o",version:"1.0.0",tier:"foundation",intro:{problemSolved:"Trước khi viết bất kỳ dòng code nào trong phòng thi HSG, bạn cần biết thuật toán của mình chạy trong 0.05 giây hay 50 năm, tốn 4 MB hay 2 GB RAM. Độ phức tạp thuật toán (Big O) là thước đo toán học giúp dự đoán chính xác tốc độ và bộ nhớ chương trình theo kích thước dữ liệu đầu vào $N$.",whyLearn:"Cùng một bài toán, lời giải $O(N^2)$ chỉ chạy được với $N \\le 10^4$, trong khi lời giải $O(N \\log N)$ xử lý mượt $N = 2 \\times 10^5$ và $O(N)$ chạy được tới $N = 10^7$. Hiểu Big O giúp bạn đọc giới hạn $N$ trong đề bài để khoanh vùng ngay thuật toán cần thiết, tránh mất 45 phút code một thuật toán chắc chắn bị Time Limit Exceeded (TLE).",whenToUse:["Ngay sau khi đọc xong phần giới hạn (Constraints) của mọi bài toán Tin học.","Khi so sánh 2 hướng tiếp cận thuật toán khác nhau trước khi bắt tay cài đặt.","Khi tính dung lượng mảng cần khai báo để không vượt quá Memory Limit (thường 256 MB hoặc 512 MB)."],problemPatterns:["Dự đoán thuật toán từ giới hạn $N$ ($N \\le 20 \\Rightarrow O(2^N)$, $N \\le 500 \\Rightarrow O(N^3)$, $N \\le 5000 \\Rightarrow O(N^2)$, $N \\le 2 \\cdot 10^5 \\Rightarrow O(N \\log N)$, $N \\le 10^{18} \\Rightarrow O(\\log N)$).","Tối ưu vòng lặp lồng nhau từ $O(N^2)$ xuống $O(N)$ hoặc $O(N \\log N)$.","Kiểm soát độ phức tạp bộ nhớ (Space Complexity) tránh tràn RAM / Stack Overflow."]},theory:{glossary:[{term:"Phép toán sơ cấp (Elementary Operation)",definition:"Một thao tác cơ bản mà CPU thực hiện trong thời gian hằng số không phụ thuộc vào $N$, chẳng hạn phép cộng, so sánh hai số, gán biến hoặc truy cập phần tử mảng a[i].",example:"a[i] + b[i], if (x < y), cnt++"},{term:"Ký hiệu $O(f(N))$ (Big O)",definition:"Chặn trên tiệm cận của tốc độ tăng số phép toán khi $N$ lớn dần. Ta viết $T(N) = O(f(N))$ nếu tồn tại hằng số $c > 0$ và $N_0$ sao cho $T(N) \\le c \\cdot f(N)$ với mọi $N \\ge N_0$.",example:"3N^2 + 10N + 50 = O(N^2)"},{term:"Amortized Complexity (Độ phức tạp trừ dần / khấu hao)",definition:"Chi phí trung bình của một thao tác xét trên toàn bộ chuỗi thao tác, ngay cả khi có vài thao tác đơn lẻ tốn nhiều thời gian hơn.",example:"vector::push_back có lúc phải cấp phát lại mảng tốn O(N), nhưng tổng M lần push_back chỉ tốn O(M) nên chi phí khấu hao là O(1)."},{term:"TLE (Time Limit Exceeded) & MLE (Memory Limit Exceeded)",definition:"TLE xảy ra khi chương trình chạy vượt thời gian cho phép (thường 1–2 giây). MLE xảy ra khi tổng RAM sử dụng vượt giới hạn (thường 256 MB)."}],intuitionFirst:"Hãy tưởng tượng bạn cần tìm tên một học sinh trong danh bạ $N = 1\\,000\\,000$ dòng. Nếu đọc lần lượt từng dòng từ đầu đến cuối, trường hợp xấu nhất bạn phải đọc $1\\,000\\,000$ dòng ($O(N)$). Nếu danh bạ đã sắp xếp theo bảng chữ cái và bạn luôn mở chính giữa để loại bỏ một nửa, bạn chỉ cần tối đa $\\lceil \\log_2(1\\,000\\,000) \\rceil = 20$ lần mở sách ($O(\\log N)$). Big O không đo chính xác từng mili-giây trên máy cụ thể, mà đo xem khi $N$ tăng gấp 10 lần thì khối lượng công việc tăng gấp 10 lần, 100 lần hay chỉ thêm vài bước.",stepByStepIdea:[{heading:"1. Quy tắc tính Big O từ cấu trúc vòng lặp",tier:"foundation",content:"• Hai đoạn lệnh nối tiếp có độ phức tạp $O(A)$ và $O(B)$ thì tổng là $O(A + B) = O(\\max(A, B))$.\n• Vòng lặp chạy $A$ lần, bên trong chứa đoạn lệnh $O(B)$ thì tổng là $O(A \\cdot B)$.\n• Luôn bỏ hệ số hằng và số hạng bậc thấp hơn: $5N^2 + 100N + 999 \\to O(N^2)$.\n• Chú ý vòng lặp biến đổi theo lũy thừa (`for (int i = 1; i <= n; i *= 2)`) chỉ chạy $\\lfloor \\log_2 N \\rfloor + 1 = O(\\log N)$ lần."},{heading:"2. Quy tắc vàng 10^8 phép toán/giây trong C++17",tier:"foundation",content:"Trên các hệ thống chấm bài HSGQG / Codeforces / CSES hiện đại, C++17 biên dịch với `-O2` thực hiện an toàn khoảng **$10^7$ đến $10^8$ phép toán sơ cấp mỗi giây** (tùy hệ số hằng: phép cộng/bit nhanh hơn phép chia `%` và cấp phát bộ nhớ động).\n• $N \\le 10$: $O(N!)$\n• $N \\le 20$: $O(2^N \\cdot N)$\n• $N \\le 500$: $O(N^3)$\n• $N \\le 5\\,000$: $O(N^2)$\n• $N \\le 2 \\cdot 10^5$: $O(N \\log N)$ hoặc $O(N \\sqrt{N})$ với hằng số nhỏ\n• $N \\le 10^7$: $O(N)$\n• $N \\le 10^{18}$: $O(\\log N)$ hoặc $O(1)$."},{heading:"3. Ước lượng Bộ nhớ (Space Complexity) & Bẫy ẩn",tier:"advanced",content:"1 byte = 8 bit; $1\\text{ MB} \\approx 10^6\\text{ byte}$.\n• `bool` / `char`: 1 byte ($10^6$ phần tử $\\approx 1\\text{ MB}$).\n• `int`: 4 byte ($10^6$ phần tử $\\approx 4\\text{ MB}$).\n• `long long` / `double`: 8 byte ($10^6$ phần tử $\\approx 8\\text{ MB}$).\n**Cảnh báo Olympic**: Một mảng 2 chiều `long long dp[5005][5005]` tốn $25 \\cdot 10^6 \\times 8 \\approx 200\\text{ MB}$ — rất sát ngưỡng 256 MB! Nếu khai báo `dp[10005][10005]` sẽ lập tức bị MLE (~800 MB)."},{heading:"4. Định lý Harmonic Sum — Bẫy nhìn như O(N^2) nhưng thực chất O(N log N)",tier:"olympiad",content:"Xét vòng lặp lồng nhau:\n`for (int i = 1; i <= n; ++i) for (int j = i; j <= n; j += i) ...`\nSố lần chạy chính xác là $\\sum_{i=1}^{N} \\lfloor N/i \\rfloor \\approx N (1 + \\frac{1}{2} + \\frac{1}{3} + \\dots + \\frac{1}{N}) = N \\cdot H_N \\approx N \\ln N = O(N \\log N)$. Đây là lý do vòng lặp duyệt bội chạy mượt với $N = 10^6$!"}],concreteWorkedExample:{inputDescription:"Cho mảng $A$ gồm $N = 2 \\times 10^5$ số nguyên. Đếm số cặp $(i, j)$ với $1 \\le i < j \\le N$ sao cho $A[i] + A[j]$ là số chẵn.",walkthrough:"• **Cách 1 (Ngây thơ)**: Duyệt 2 vòng `for` kiểm tra mọi cặp $(i, j)$. Số phép toán là $\\frac{N(N-1)}{2} \\approx 2 \\times 10^{10}$ phép toán $\\Rightarrow$ mất ~200 giây $\\Rightarrow$ **chắc chắn TLE**.\n• **Cách 2 (Phân tích bản chất toán học)**: Tổng hai số chẵn khi và chỉ khi cả hai cùng chẵn hoặc cả hai cùng lẻ. Đếm số phần tử chẵn $E$ và lẻ $O$ trong 1 vòng lặp duy nhất.\n• Đáp án chính xác bằng $\\frac{E(E-1)}{2} + \\frac{O(O-1)}{2}$. Chỉ cần $N = 2 \\times 10^5$ phép toán ($O(N)$), chạy trong **0.01 giây**!",finalResult:"Giảm từ O(N^2) (~200 giây) xuống O(N) (~0.01 giây) và bộ nhớ O(1)."}},simulation:{visualizerType:"trace_table",title:"So sánh số phép toán thực tế giữa O(N^2) và O(N) khi N tăng",sampleInput:"N ∈ {10, 100, 1000, 10000, 200000}",steps:[{stepIndex:0,title:"N = 10 — Cả hai đều tức thì",explanation:"Với N rất nhỏ, sự khác biệt giữa O(N^2) và O(N) hầu như không nhận thấy.",variables:{N:10,"O(N) ops":10,"O(N log N) ops":33,"O(N^2) ops":100,Verdict:"AC cả hai"}},{stepIndex:1,title:"N = 1,000 — Ngưỡng an toàn của O(N^2)",explanation:"N^2 = 10^6 phép toán, chạy hết khoảng 0.005 giây trên C++17.",variables:{N:1e3,"O(N) ops":1e3,"O(N log N) ops":1e4,"O(N^2) ops":"1,000,000",Verdict:"AC cả hai"}},{stepIndex:2,title:"N = 10,000 — Vùng ranh giới O(N^2)",explanation:"N^2 = 10^8 phép toán — rất sát ngưỡng 1 giây, phụ thuộc hệ số hằng.",variables:{N:1e4,"O(N) ops":1e4,"O(N log N) ops":"133,000","O(N^2) ops":"100,000,000",Verdict:"O(N^2) sát TLE"}},{stepIndex:3,title:"N = 200,000 — Chuẩn bài HSG Tỉnh/Quốc gia",explanation:"N^2 = 4×10^10 phép toán (chắc chắn TLE ~400 giây), trong khi O(N log N) chỉ ~3.5×10^6 phép toán (<0.05 giây).",variables:{N:2e5,"O(N) ops":"200,000","O(N log N) ops":"3,520,000","O(N^2) ops":"40,000,000,000",Verdict:"O(N^2) TLE nặng"}}]},codeVariants:[{id:"big-o-even-pairs",label:"Phiên bản chuẩn O(N) Time, O(1) Space — Đếm cặp tổng chẵn",description:"Đọc trực tiếp từng phần tử, không cần lưu mảng, dùng long long chống tràn số.",cpp17Code:`#include <iostream>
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
}`,lineAnnotations:[{lines:"5-6",explanation:"Tắt đồng bộ giữa cin/cout và stdio để đạt tốc độ đọc ~10^6 số trong <0.1s."},{lines:"11",explanation:"Dùng long long cho biến đếm để tích evenCnt * (evenCnt - 1) không tràn int khi N = 2×10^5 (tích lên tới 4×10^10)."},{lines:"15",explanation:"Trong C++, với số âm lẻ (như -3), (-3) % 2 == -1 != 0, nên viết x % 2 == 0 là an toàn cho cả số âm!"}],keyVariables:[{name:"evenCnt / oddCnt",role:"Số lượng phần tử chẵn và lẻ trong dãy."},{name:"ans",role:"Tổng số cặp (i, j) có tổng chẵn, lưu bằng long long."}],commonPitfalls:[{bug:"Viết if (x % 2 == 1) để kiểm tra số lẻ",whyWrong:"Trong C++, phép chia dư số âm giữ dấu tử số: (-5) % 2 == -1, nên điều kiện == 1 sẽ bị sai với số lẻ âm!",fix:"Luôn viết if (x % 2 != 0) hoặc kiểm tra bit cuối (x & 1)."},{bug:"Khai báo int evenCnt rồi tính long long ans = evenCnt * (evenCnt - 1) / 2;",whyWrong:"Phép nhân giữa hai biến int được tính theo kiểu int TRƯỚC khi ép sang long long -> tràn số (integer overflow).",fix:"Khai báo trực tiếp evenCnt là long long hoặc ép kiểu 1LL * evenCnt * (evenCnt - 1) / 2."}]},{id:"big-o-harmonic",label:"Minh họa Harmonic Sum O(N log N) — Đếm số ước của mọi số từ 1 đến N",description:"Thay vì kiểm tra √i cho mỗi số tốn O(N√N), duyệt bội chạy trong O(N log N).",cpp17Code:`#include <iostream>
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
}`,lineAnnotations:[{lines:"13-17",explanation:"Mỗi số i cộng 1 vào tất cả bội số của nó (i, 2i, 3i, ...). Tổng số bước là N/1 + N/2 + ... + N/N = O(N log N)."}],keyVariables:[{name:"divCount[j]",role:"Lưu số lượng ước nguyên dương của j."}],commonPitfalls:[{bug:"Nhầm vòng lặp 2 tầng luôn là O(N^2)",whyWrong:"Bước nhảy j += i tăng theo i nên số vòng lặp trong giảm nhanh theo 1/i.",fix:"Luôn tính tổng số lần thực hiện phần thân trong cùng thay vì chỉ đếm số chữ for."}]}],analysis:{timeComplexity:"O(N) cho đếm cặp chẵn; O(N log N) cho Harmonic Sum",timeDerivation:"Mỗi phần tử đọc đúng 1 lần trong O(1). Với Harmonic Sum: ∑_{i=1}^N ⌊N/i⌋ ≤ N(1 + ln N) = O(N log N).",spaceComplexity:"O(1) cho đếm cặp; O(N) cho mảng divCount",spaceDerivation:"Không lưu mảng đầu vào khi chỉ cần thống kê chẵn/lẻ.",correctnessProof:"Với mọi cặp số nguyên (a, b), a + b chẵn ⇔ a ≡ b (mod 2). Do đó tập cặp tổng chẵn là hợp rời của tập cặp (chẵn, chẵn) có C(E, 2) phần tử và tập cặp (lẻ, lẻ) có C(O, 2) phần tử.",applicabilityConditions:["Áp dụng phân tích Big O cho mọi thuật toán trước khi lập trình."],limitationsAndCounterexamples:["Big O bỏ qua hằng số (constant factor): một thuật toán O(N log N) với hằng số 50 (như nhiều cấp phát map/set lồng nhau) đôi khi có thể chậm hơn O(N√N) với phép toán bit cực nhẹ khi N = 10^5.","Luôn kiểm tra worst-case (trường hợp xấu nhất), không chỉ average-case (ví dụ unordered_map có thể bị hack từ O(1) lên O(N))."]},comparison:[{algorithm:"Vét cạn 2 vòng for",coreIdea:"Kiểm tra trực tiếp mọi cặp (i, j)",timeComplexity:"O(N^2)",spaceComplexity:"O(N)",pros:"Dễ nghĩ, ít sai sót, dùng tốt làm Brute Checker",cons:"TLE khi N > 10^4",whenToUse:"Subtask 1 (N <= 5000) hoặc viết trình kiểm tra Stress Test"},{algorithm:"Phân loại theo đồng dư (Counting)",coreIdea:"Đếm số phần tử cùng tính chẵn/lẻ rồi dùng công thức tổ hợp",timeComplexity:"O(N)",spaceComplexity:"O(1)",pros:"Tối ưu tuyệt đối cả thời gian lẫn bộ nhớ",cons:"Đòi hỏi nhận xét toán học trước khi code",whenToUse:"Full subtask với N lên đến 10^7"}],problemSlugs:["cses-weird-algorithm","cses-missing-number","cses-repetitions","cses-increasing-array","hsg-even-pairs-overflow","hsg-divisor-sum-harmonic","hsg-bigo-bug-hunt-1","hsg-submatrix-memory-limit","hsg-triple-sum-reduction","hsg-olympiad-constant-opt"]},{topicId:"t-0-6",topicSlug:"cpp-recursion-stl",version:"1.0.0",tier:"foundation",intro:{problemSolved:"Nhiều bài toán phức tạp (sinh cấu hình, chia để trị, duyệt cây, quy hoạch động) có cấu trúc tự đồng dạng: bài toán lớn được giải thông qua các bài toán con nhỏ hơn có cùng bản chất. Đệ quy diễn đạt tự nhiên tư duy đó, trong khi STL C++17 cung cấp sẵn các công cụ tối ưu (`vector`, `pair`, `sort`) giúp cài đặt sạch và an toàn.",whyLearn:"Không nắm vững đệ quy và ngăn xếp lời gọi hàm (Call Stack), học sinh sẽ gặp bế tắc ngay khi học DFS trên đồ thị, Segment Tree và Quy hoạch động có nhớ (Memoization).",whenToUse:["Khi bài toán có thể tách thành các bài toán con cùng dạng (sinh tập con, Tháp Hà Nội, chia để trị).","Khi cần lưu mảng kích thước động (`vector`), ghép cặp khóa-giá trị (`pair`) hoặc sắp xếp O(N log N) (`std::sort`)."],problemPatterns:["Sinh toàn bộ tập con / tổ hợp / hoán vị bằng quay lui đệ quy.","Chia để trị (Divide and Conquer) xử lý hai nửa bài toán.","Sắp xếp đối tượng phức tạp theo nhiều tiêu chí bằng `std::sort` và lambda comparator."]},theory:{glossary:[{term:"Trường hợp cơ sở (Base Case)",definition:"Điều kiện dừng của hàm đệ quy khi bài toán đủ nhỏ để trả về đáp án trực tiếp mà không gọi lại chính nó."},{term:"Ngăn xếp lời gọi (Call Stack)",definition:"Vùng bộ nhớ lưu trạng thái các biến cục bộ và địa chỉ trở về của từng lời gọi hàm đang chờ hoàn tất. Đệ quy quá sâu (thường > 10^5 tầng) có thể gây Stack Overflow."},{term:"Strict Weak Ordering",definition:"Tính chất bắt buộc của hàm so sánh `cmp(a, b)` truyền vào `std::sort`: `cmp(a, a)` phải luôn là `false`, và nếu `cmp(a, b)` đúng thì `cmp(b, a)` phải sai."}],intuitionFirst:"Đệ quy giống như nguyên lý quy nạp toán học: để chứng minh mệnh đề đúng với mọi $N$, bạn chỉ cần chứng minh nó đúng với $N = 0$ (base case) và giả sử đã giải được cho $N - 1$, hãy chỉ ra cách xây dựng đáp án cho $N$. Bạn không cần tự mô phỏng trong đầu hàng nghìn tầng gọi hàm cùng lúc — hãy tin vào giả thiết quy nạp ở mức $N - 1$!",stepByStepIdea:[{heading:"1. Ba bước thiết kế một hàm đệ quy không bao giờ lỗi",tier:"foundation",content:"1) **Định nghĩa rõ ý nghĩa hàm**: Ví dụ `gen(idx, currentSum)` nghĩa là 'đã quyết định xong các phần tử $0..idx-1$ với tổng `currentSum`, hãy tiếp tục xét từ vị trí `idx`'.\n2) **Viết Base Case đầu tiên**: Khi `idx == n`, cập nhật kết quả và `return`.\n3) **Chuyển trạng thái & Khôi phục (Backtrack)**: Thử chọn phần tử `idx` (gọi `gen(idx+1, ...)`), rồi bỏ chọn phần tử `idx` (gọi `gen(idx+1, ...)`)."},{heading:"2. STL C++17 cốt lõi: vector, pair, tuple và std::sort",tier:"foundation",content:"• `std::vector<int> a(n)`: mảng động cấp phát trên Heap (không lo tràn Stack), hỗ trợ `push_back` O(1) amortized, `size()`, `empty()`.\n• `std::pair<int, int>`: lưu cặp `(first, second)`, mặc định so sánh theo `first` trước rồi đến `second`.\n• `std::sort(a.begin(), a.end(), cmp)`: cài đặt bằng Introsort đảm bảo worst-case $O(N \\log N)$ (khác QuickSort thuần có worst-case $O(N^2)$)."},{heading:"3. Cảnh báo hiệu năng khi dùng đệ quy và STL",tier:"advanced",content:"• Luôn truyền `const vector<int>&` vào hàm đệ quy (KHÔNG truyền theo giá trị `vector<int>` vì mỗi lần gọi sẽ sao chép toàn bộ mảng tốn $O(N)$!).\n• Nếu không lưu kết quả trùng lặp, đệ quy Fibonacci $F(n) = F(n-1) + F(n-2)$ tốn $O(\\phi^n) \\approx O(1.618^n)$ — đây là cầu nối tự nhiên sang Quy hoạch động ở Phase 5."}],concreteWorkedExample:{inputDescription:"Cho mảng A = [2, 3, 5] và mục tiêu S = 5. Đếm số tập con có tổng bằng S bằng đệ quy quay lui.",walkthrough:"• Bắt đầu `dfs(idx=0, sum=0)`.\n• Nhánh 1 (chọn 2): `dfs(1, 2)` -> chọn 3: `dfs(2, 5)` -> bỏ 5: `dfs(3, 5)` => **đạt S=5 (+1)**; chọn 5: `dfs(3, 10)` (vượt).\n• Nhánh 2 (bỏ 2): `dfs(1, 0)` -> bỏ 3: `dfs(2, 0)` -> chọn 5: `dfs(3, 5)` => **đạt S=5 (+1)**.\n• Tổng cộng có 2 tập con thỏa mãn: `{2, 3}` và `{5}`.",finalResult:"2 tập con ({2, 3} và {5})."}},simulation:{visualizerType:"trace_table",title:"Mô phỏng ngăn xếp lời gọi (Call Stack) đệ quy sinh tập con tổng = 5 trên [2, 3, 5]",sampleInput:"A = [2, 3, 5], S = 5",steps:[{stepIndex:0,title:"Gọi gốc dfs(0, 0)",explanation:"Đứng tại chỉ số 0 (giá trị 2), tổng hiện tại = 0.",variables:{idx:0,sum:0,subset:"{}",found:0}},{stepIndex:1,title:"Chọn A[0]=2 → dfs(1, 2)",explanation:"Đẩy nhánh chọn 2 vào call stack.",variables:{idx:1,sum:2,subset:"{2}",found:0}},{stepIndex:2,title:"Chọn A[1]=3 → dfs(2, 5)",explanation:"Tổng đạt 5, tiếp tục xét A[2].",variables:{idx:2,sum:5,subset:"{2,3}",found:0}},{stepIndex:3,title:"Bỏ A[2]=5 → dfs(3, 5) [Base Case]",explanation:"idx == 3 và sum == 5 -> Tăng biến đếm found lên 1!",variables:{idx:3,sum:5,subset:"{2,3}",found:1}},{stepIndex:4,title:"Quay lui nhánh bỏ 2, bỏ 3, chọn 5 → dfs(3, 5)",explanation:"Tìm thấy tập con thứ hai {5} -> found = 2.",variables:{idx:3,sum:5,subset:"{5}",found:2}}]},codeVariants:[{id:"rec-subset-sum",label:"Đệ quy quay lui đếm tập con tổng S (C++17)",description:"Minh họa truyền const reference, cắt nhánh sớm khi mảng không âm.",cpp17Code:`#include <iostream>
#include <vector>
using namespace std;

long long countSubsets(int idx, long long curSum, long long target, const vector<long long>& a) {
    if (curSum > target) return 0; // Cắt nh\xe1nh khi mọi a[i] >= 0
    if (idx == static_cast<int>(a.size())) {
        return curSum == target ? 1 : 0;
    }
    // Nh\xe1nh 1: Kh\xf4ng chọn a[idx], Nh\xe1nh 2: Chọn a[idx]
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
}`,lineAnnotations:[{lines:"5",explanation:"Truyền const vector<long long>& a tránh copy mảng ở mỗi lời gọi đệ quy."},{lines:"6",explanation:"Cắt nhánh sớm (pruning): chỉ đúng khi các phần tử trong mảng đều >= 0!"}],keyVariables:[{name:"idx",role:"Vị trí phần tử đang xét trong mảng a."},{name:"curSum",role:"Tổng các phần tử đã chọn trên nhánh hiện tại."}],commonPitfalls:[{bug:"Quên dấu & trong vector<long long> a ở tham số hàm đệ quy",whyWrong:"Mỗi trong số 2^N lời gọi đều sao chép toàn bộ N phần tử -> độ phức tạp tăng vọt lên O(N · 2^N) và có thể MLE.",fix:"Luôn dùng const vector<long long>& a."},{bug:"Dùng cắt nhánh if (curSum > target) khi mảng có số âm",whyWrong:"Phần tử phía sau có thể âm làm giảm curSum trở lại đúng target -> mất nghiệm đúng!",fix:"Chỉ cắt nhánh kiểu này khi đề bài đảm bảo mọi a[i] >= 0."}]},{id:"stl-custom-sort",label:"STL std::sort với struct & lambda Strict Weak Ordering (C++17)",description:"Sắp xếp danh sách thí sinh theo điểm giảm dần, nếu bằng điểm thì theo tên tăng dần.",cpp17Code:`#include <algorithm>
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
        return a.name < b.name;                           // Bằng điểm: t\xean từ điển nhỏ hơn đứng trước
    });

    for (const auto& st : list) {
        cout << st.name << ' ' << st.score << '\\n';
    }
    return 0;
}`,lineAnnotations:[{lines:"23-26",explanation:"Comparator dùng > và < chặt để thỏa mãn Strict Weak Ordering."}],keyVariables:[{name:"list",role:"Vector lưu danh sách struct Student."}],commonPitfalls:[{bug:"Viết return a.score >= b.score; trong comparator của std::sort",whyWrong:"Vi phạm Strict Weak Ordering (comp(x, x) trả về true), gây lỗi truy cập bộ nhớ ngoài mảng (Segmentation Fault) trên GCC!",fix:"Luôn dùng phép so sánh chặt < hoặc >."}]}],analysis:{timeComplexity:"Đệ quy sinh tập con: O(2^N); std::sort: O(N log N)",timeDerivation:"Mỗi phần tử có 2 lựa chọn (chọn/bỏ) tạo cây nhị phân độ sâu N với tối đa 2^(N+1)-1 nút.",spaceComplexity:"O(N) cho Call Stack đệ quy; O(log N) phụ trợ cho std::sort",spaceDerivation:"Chiều sâu tối đa của ngăn xếp lời gọi bằng N.",correctnessProof:"Mỗi tập con của {0..N-1} tương ứng 1-1 với một dãy nhị phân độ dài N (chọn/bỏ tại từng vị trí), nên cây đệ quy duyệt đủ và không lặp mọi tập con.",applicabilityConditions:["Đệ quy sinh tập con áp dụng khi N <= 20..22.","std::sort áp dụng cho N <= 10^6."],limitationsAndCounterexamples:["Khi N = 40, O(2^40) không thể chạy trực tiếp -> phải nâng cấp lên Meet in the Middle (Phase 2) hoặc Quy hoạch động Knapsack (Phase 5)."]},comparison:[{algorithm:"Đệ quy quay lui",coreIdea:"Thử mọi tổ hợp lựa chọn",timeComplexity:"O(2^N)",spaceComplexity:"O(N)",pros:"Cài ngắn, dễ cắt nhánh, tìm được mọi cấu hình",cons:"Bùng nổ hàm mũ khi N > 22",whenToUse:"N <= 20 hoặc ăn Subtask 1"},{algorithm:"Sinh tập con bằng Bitmask (vòng lặp)",coreIdea:"Duyệt mask từ 0 đến (1<<N)-1",timeComplexity:"O(N · 2^N)",spaceComplexity:"O(1)",pros:"Không tốn Call Stack, dễ chuyển thành Bitmask DP",cons:"Khó cắt nhánh sớm giữa chừng như quay lui",whenToUse:"Khi không cần cắt nhánh hoặc chuẩn bị sang Meet in the Middle"}],problemSlugs:["cses-weird-algorithm","hsg-subset-sum-backtrack","hsg-sort-comparator-bug","hsg-hanoi-moves","hsg-permutation-lex","hsg-even-pairs-overflow","cses-missing-number","hsg-n-queens-count","hsg-recursion-stack-trace","hsg-meet-preview-n20"]},{topicId:"t-1-3",topicSlug:"prefix-sum-diff",version:"1.0.0",tier:"foundation",intro:{problemSolved:"Cho mảng $N$ phần tử và $Q$ truy vấn yêu cầu tính tổng các phần tử trên đoạn $[L, R]$ (hoặc cộng thêm giá trị $V$ vào mọi phần tử trên đoạn $[L, R]$). Nếu mỗi truy vấn ta chạy vòng lặp từ $L$ đến $R$, tổng chi phí là $O(N \\cdot Q)$ — quá chậm khi $N, Q = 2 \\times 10^5$.",whyLearn:"Prefix Sum (Mảng cộng dồn) và Difference Array (Mảng hiệu) là hai kỹ thuật tiền xử lý nền tảng nhất trong lập trình thi đấu, xuất hiện trực tiếp hoặc gián tiếp trong hàng trăm bài HSG (từ xử lý mảng 1D/2D đến tối ưu Quy hoạch động).",whenToUse:["Mảng tĩnh (không thay đổi giá trị xen kẽ truy vấn) và cần tính tổng / XOR trên nhiều đoạn $[L, R]$ hoặc hình chữ nhật con 2D.","Có nhiều thao tác cộng một lượng $V$ vào cả đoạn $[L, R]$, và chỉ cần biết giá trị mảng sau khi thực hiện xong tất cả cập nhật."],problemPatterns:["Static Range Sum Queries 1D & 2D.","Cập nhật cộng nhiều đoạn $[L, R]$ rồi tìm giá trị lớn nhất của mảng cuối (ví dụ: đếm số sự kiện đang diễn ra đồng thời).","Kết hợp Prefix Sum với Binary Search, Two Pointers hoặc Hash Map."]},theory:{glossary:[{term:"Mảng cộng dồn (Prefix Sum Array)",definition:"Mảng $P$ trong đó $P[i] = A[1] + A[2] + \\dots + A[i]$ (quy ước $P[0] = 0$).",example:"Với A = [3, 2, 4, 5, 1] thì P = [0, 3, 5, 9, 14, 15]."},{term:"Mảng hiệu (Difference Array)",definition:"Mảng $D$ định nghĩa bởi $D[i] = A[i] - A[i-1]$ (với $A[0] = 0$). Tính chất cốt lõi: tổng tiền tố của $D$ chính là mảng $A$ gốc!"},{term:"Nguyên lý Bao hàm - Loại trừ (Inclusion-Exclusion)",definition:"Cách tính tổng vùng giao/hợp bằng cộng các vùng lớn rồi trừ phần bị cộng trùng hai lần."}],intuitionFirst:"Hãy tưởng tượng bạn đi dọc quốc lộ có các cột mốc ghi tổng quãng đường tính từ Km 0. Để biết khoảng cách từ thị trấn $L$ đến thị trấn $R$, bạn không cần đo lại từng mét từ $L$ đến $R$ — bạn chỉ lấy số km ở mốc $R$ trừ đi số km ở mốc $L-1$! Đó chính là Prefix Sum: chỉ 1 phép trừ duy nhất ($O(1)$).",stepByStepIdea:[{heading:"1. Prefix Sum 1 chiều (1-based indexing)",tier:"foundation",content:"Quy ước đánh số mảng từ $1$ đến $N$ và đặt $P[0] = 0$ để không bao giờ phải viết `if (L == 0)`:\n• Xây dựng trong $O(N)$: $P[i] = P[i - 1] + A[i]$.\n• Truy vấn tổng đoạn $[L, R]$ trong $O(1)$: $\\text{Sum}(L, R) = P[R] - P[L - 1]$."},{heading:"2. Difference Array — Cộng toàn đoạn [L, R] trong O(1)",tier:"foundation",content:"Khi muốn cộng thêm $V$ vào mọi phần tử $A[L], A[L+1], \\dots, A[R]$, hãy nhìn sự thay đổi trên mảng hiệu $D[i] = A[i] - A[i-1]$:\n• Tại vị trí $L$: $A[L]$ tăng $V$, $A[L-1]$ giữ nguyên $\\Rightarrow D[L] \\mathrel{+}= V$.\n• Từ $L+1$ đến $R$: cả $A[i]$ và $A[i-1]$ đều tăng $V$ nên hiệu $D[i]$ **không đổi**!\n• Tại vị trí $R+1$: $A[R+1]$ giữ nguyên, $A[R]$ tăng $V$ $\\Rightarrow D[R+1] \\mathrel{-}= V$.\nSau $Q$ thao tác ($O(Q)$), chỉ cần tính Prefix Sum của $D$ một lần duy nhất ($O(N)$) để thu được toàn bộ mảng $A$ mới!"},{heading:"3. Prefix Sum 2 chiều trên bảng M × N",tier:"advanced",content:"Đặt $P[r][c]$ là tổng hình chữ nhật từ góc $(1, 1)$ đến $(r, c)$:\n• Công thức xây dựng: $P[r][c] = A[r][c] + P[r-1][c] + P[r][c-1] - P[r-1][c-1]$.\n• Truy vấn hình chữ nhật $(r_1, c_1) \\to (r_2, c_2)$:\n$$\\text{Sum} = P[r_2][c_2] - P[r_1-1][c_2] - P[r_2][c_1-1] + P[r_1-1][c_1-1]$$"}],concreteWorkedExample:{inputDescription:"A = [3, 2, 4, 5, 1, 1, 5, 3] (1-based). Tính tổng đoạn [2, 4] và [5, 6].",walkthrough:"• Xây mảng cộng dồn $P = [0, 3, 5, 9, 14, 15, 16, 21, 24]$.\n• Tổng đoạn $[2, 4] = P[4] - P[1] = 14 - 3 = 11$ (kiểm tra: $2 + 4 + 5 = 11$).\n• Tổng đoạn $[5, 6] = P[6] - P[4] = 16 - 14 = 2$ (kiểm tra: $1 + 1 = 2$).",finalResult:"Sum(2, 4) = 11; Sum(5, 6) = 2."}},simulation:{visualizerType:"prefix_sum",title:"Mô phỏng xây dựng Prefix Sum và truy vấn đoạn [2, 4]",sampleInput:"A = [3, 2, 4, 5, 1], Query [L=2, R=4]",steps:[{stepIndex:0,title:"Khởi tạo P[0] = 0",explanation:"Đặt phần tử canh lề P[0] = 0 để công thức P[R] - P[L-1] hoạt động cả khi L = 1.",variables:{i:0,"P[0]":0},arrayState:[{index:1,value:3,highlight:"default"},{index:2,value:2,highlight:"default"},{index:3,value:4,highlight:"default"},{index:4,value:5,highlight:"default"},{index:5,value:1,highlight:"default"}],secondaryArray:{name:"Prefix P",cells:[{index:0,value:0,highlight:"active"},{index:1,value:"?",highlight:"default"},{index:2,value:"?",highlight:"default"},{index:3,value:"?",highlight:"default"},{index:4,value:"?",highlight:"default"},{index:5,value:"?",highlight:"default"}]}},{stepIndex:1,title:"Tính P[1] = P[0] + A[1] = 3",explanation:"Cộng phần tử A[1] vào tổng tiền tố trước đó.",variables:{i:1,"A[1]":3,"P[1]":3},arrayState:[{index:1,value:3,highlight:"active"},{index:2,value:2,highlight:"default"},{index:3,value:4,highlight:"default"},{index:4,value:5,highlight:"default"},{index:5,value:1,highlight:"default"}],secondaryArray:{name:"Prefix P",cells:[{index:0,value:0,highlight:"sorted"},{index:1,value:3,highlight:"active"},{index:2,value:"?",highlight:"default"},{index:3,value:"?",highlight:"default"},{index:4,value:"?",highlight:"default"},{index:5,value:"?",highlight:"default"}]}},{stepIndex:2,title:"Hoàn thiện P[2..5] = [5, 9, 14, 15]",explanation:"Mỗi bước chỉ tốn 1 phép cộng P[i] = P[i-1] + A[i].",variables:{"P[2]":5,"P[3]":9,"P[4]":14,"P[5]":15},arrayState:[{index:1,value:3,highlight:"sorted"},{index:2,value:2,highlight:"sorted"},{index:3,value:4,highlight:"sorted"},{index:4,value:5,highlight:"sorted"},{index:5,value:1,highlight:"sorted"}],secondaryArray:{name:"Prefix P",cells:[{index:0,value:0,highlight:"sorted"},{index:1,value:3,highlight:"sorted"},{index:2,value:5,highlight:"sorted"},{index:3,value:9,highlight:"sorted"},{index:4,value:14,highlight:"sorted"},{index:5,value:15,highlight:"sorted"}]}},{stepIndex:3,title:"Truy vấn Sum(2, 4) = P[4] - P[1] = 14 - 3 = 11",explanation:"Lấy tổng 4 phần tử đầu trừ tổng 1 phần tử đầu, thu được chính xác tổng đoạn [2, 4] trong O(1)!",variables:{L:2,R:4,"P[R]":14,"P[L-1]":3,Answer:11},arrayState:[{index:1,value:3,highlight:"eliminated"},{index:2,value:2,highlight:"window"},{index:3,value:4,highlight:"window"},{index:4,value:5,highlight:"window"},{index:5,value:1,highlight:"default"}],secondaryArray:{name:"Prefix P",cells:[{index:0,value:0,highlight:"default"},{index:1,value:3,highlight:"pivot"},{index:2,value:5,highlight:"default"},{index:3,value:9,highlight:"default"},{index:4,value:14,highlight:"found"},{index:5,value:15,highlight:"default"}]}}]},codeVariants:[{id:"prefix-sum-1d",label:"Prefix Sum 1D chuẩn C++17 (CSES Static Range Sum Queries)",description:"Đánh chỉ số 1-based, dùng long long chống tràn số khi tổng đạt 2×10^14.",cpp17Code:`#include <iostream>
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
}`,lineAnnotations:[{lines:"12",explanation:"Khai báo pref kích thước n + 1 và gán sẵn 0 để pref[0] = 0."},{lines:"22",explanation:"Mỗi truy vấn chỉ tốn đúng 1 phép trừ O(1)."}],keyVariables:[{name:"pref[i]",role:"Tổng A[1] + ... + A[i] (kiểu long long)."}],commonPitfalls:[{bug:"Dùng vector<int> pref thay vì vector<long long> pref",whyWrong:"Khi N = 2×10^5 và A[i] = 10^9, tổng đạt 2×10^14 vượt xa giới hạn int (2.1×10^9).",fix:"Luôn khai báo mảng cộng dồn bằng long long."},{bug:"Cố dùng Prefix Sum để truy vấn Giá trị nhỏ nhất (Min) trên đoạn [L, R]",whyWrong:"Phép toán min không có phép ngược (không thể lấy min(1..R) 'trừ' min(1..L-1)).",fix:"Với Min/Max đoạn tĩnh, dùng Sparse Table (Phase 3) hoặc Segment Tree."}]},{id:"diff-array-1d",label:"Difference Array — Q thao tác cộng đoạn [L, R] thêm V",description:"Cập nhật đoạn O(1), tái tạo mảng cuối trong O(N).",cpp17Code:`#include <iostream>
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
        diff[r + 1] -= val; // An to\xe0n nhờ k\xedch thước n + 2
    }

    long long cur = 0;
    for (int i = 1; i <= n; ++i) {
        cur += diff[i];
        cout << cur << (i == n ? '\\n' : ' ');
    }
    return 0;
}`,lineAnnotations:[{lines:"12",explanation:"Cấp phát n + 2 phần tử để diff[r + 1] luôn hợp lệ ngay cả khi r == n."},{lines:"17-18",explanation:"Đánh dấu bắt đầu tăng +val tại l và kết thúc (giảm -val) tại r + 1."}],keyVariables:[{name:"diff",role:"Mảng hiệu lưu độ chênh lệch tại hai đầu mỗi đoạn cập nhật."}],commonPitfalls:[{bug:"Khai báo diff(n + 1) rồi truy cập diff[r + 1] khi r == n",whyWrong:"Truy cập ngoài biên mảng (Out-of-bounds / Undefined Behavior).",fix:"Luôn cấp phát kích thước n + 2 cho mảng hiệu 1-based."}]}],analysis:{timeComplexity:"Tiền xử lý O(N), mỗi truy vấn O(1) -> Tổng O(N + Q)",timeDerivation:"1 vòng lặp xây dựng dài N + Q truy vấn hằng số.",spaceComplexity:"O(N) cho 1D; O(M · N) cho 2D",spaceDerivation:"Chỉ lưu mảng pref kích thước N+1 (hoặc (M+1)×(N+1)).",correctnessProof:"Theo tính chất rút gọn chuỗi (telescoping sum): P[R] - P[L-1] = (A[1]+...+A[R]) - (A[1]+...+A[L-1]) = A[L]+...+A[R].",applicabilityConditions:["Phép toán phải có phần tử nghịch đảo (Cộng/Trừ, XOR, Nhân modulo khi mọi phần tử nguyên tố cùng nhau với M).","Không có cập nhật xen kẽ truy vấn (nếu có xen kẽ, dùng Fenwick Tree hoặc Segment Tree)."],limitationsAndCounterexamples:["Không dùng được cho RMQ (Min/Max) trên đoạn bất kỳ.","Nếu vừa cập nhật A[i] vừa hỏi tổng [L, R] xen kẽ nhau, mỗi lần cập nhật phải xây lại Prefix Sum tốn O(N) -> nâng cấp lên BIT (Phase 3)."]},comparison:[{algorithm:"Prefix Sum",coreIdea:"Lưu tổng tiền tố P[i]",timeComplexity:"Build O(N), Query O(1), Update O(N)",spaceComplexity:"O(N)",pros:"Nhanh nhất có thể cho truy vấn tĩnh, code 5 dòng",cons:"Không hỗ trợ cập nhật online",whenToUse:"Mảng tĩnh hoặc chỉ cập nhật 1 đợt bằng Difference Array"},{algorithm:"Fenwick Tree (BIT)",coreIdea:"Lưu tổng tiền tố phân cấp theo bit",timeComplexity:"Build O(N), Query O(log N), Update O(log N)",spaceComplexity:"O(N)",pros:"Hỗ trợ cập nhật và truy vấn xen kẽ",cons:"Chậm hơn O(1) một nhân tử log N",whenToUse:"Khi có cả cập nhật lẫn truy vấn xen kẽ nhau"}],problemSlugs:["cses-static-range-sum","cses-maximum-subarray-sum","cses-subarray-sums-2","hsg-diff-array-lights","hsg-prefix-2d-forest","hsg-prefix-bug-hunt","hsg-subarray-divisible-k","hsg-max-overlap-events","hsg-prefix-xor-queries","hsg-2d-diff-submatrix"]},{topicId:"t-1-4",topicSlug:"binary-search",version:"1.0.0",tier:"foundation",intro:{problemSolved:"Tìm kiếm vị trí một phần tử (hoặc phần tử đầu tiên $\\ge X$) trong một dãy đã sắp xếp gồm $N$ phần tử. Duyệt tuần tự tốn $O(N)$, nhưng khai thác tính đơn điệu giúp giảm xuống chỉ còn $O(\\log N)$ bước.",whyLearn:"Binary Search là kỹ thuật bắt buộc phải nắm đến mức phản xạ: nó xuất hiện trong rời rạc hóa, LIS $O(N \\log N)$, Meet in the Middle, và đặc biệt là nhánh bài cực phổ biến ở HSG: **Chặt nhị phân trên đáp án (Phase 2)**.",whenToUse:["Dữ liệu có thứ tự tăng dần hoặc giảm dần (tính đơn điệu).","Cần đếm số phần tử nằm trong khoảng giá trị $[L, R]$ của một mảng tĩnh bằng `upper_bound - lower_bound`."],problemPatterns:["Tìm vị trí đầu tiên thỏa mãn điều kiện $P(x) = \\text{true}$ trong mảng đơn điệu `FFF...FTTT...T`.","Tìm vị trí cuối cùng thỏa mãn điều kiện $P(x) = \\text{true}$ trong mảng `TTT...TFFF...F`.","Đếm số phần tử trong đoạn giá trị $[A, B]$ sau khi sắp xếp."]},theory:{glossary:[{term:"Tính đơn điệu (Monotonicity)",definition:"Tính chất hàm kiểm tra $P(i)$ chỉ chuyển trạng thái đúng/sai tối đa 1 lần dọc theo dãy (ví dụ `False, False, ..., True, True`)."},{term:"lower_bound(x)",definition:"Vị trí ĐẦU TIÊN trong dãy tăng dần có giá trị $\\ge x$ (nếu không có thì trả về `end()`)."},{term:"upper_bound(x)",definition:"Vị trí ĐẦU TIÊN trong dãy tăng dần có giá trị $> x$. Số lượng phần tử đúng bằng $x$ là `upper_bound(x) - lower_bound(x)`."}],intuitionFirst:"Thay vì nhớ máy móc hàng loạt biến thể `lo <= hi`, `lo < hi`, `mid + 1`, `mid - 1` rồi dễ mắc lỗi lặp vô hạn, hãy luôn quy mọi bài tìm kiếm nhị phân về **một mô hình bất biến duy nhất**: đặt hai con trỏ sao cho `lo` luôn thuộc vùng FALSE (hoặc ứng viên trái), `hi` luôn thuộc vùng TRUE (đáp án hợp lệ). Mỗi bước kiểm tra điểm giữa `mid`, co đoạn `[lo, hi]` lại một nửa mà vẫn giữ nguyên bất biến!",stepByStepIdea:[{heading:"1. Khuôn mẫu chuẩn chống lặp vô hạn (Tìm phần tử đầu tiên >= X)",tier:"foundation",content:"Đặt `lo = 0, hi = n` (lưu ý `hi = n` là phần tử giả định thỏa mãn ngoài biên phải). Bất biến: đáp án luôn nằm trong `[lo, hi]`.\n• Khi `lo < hi`: tính `mid = lo + (hi - lo) / 2` (làm tròn XUỐNG, nên luôn có `mid < hi`).\n• Nếu `a[mid] >= x`: `mid` có thể là đáp án, loại bỏ phần bên phải `mid` $\\Rightarrow$ `hi = mid`.\n• Ngược lại (`a[mid] < x`): `mid` chắc chắn sai $\\Rightarrow$ `lo = mid + 1`.\n• Khi vòng lặp dừng (`lo == hi`), `lo` là vị trí đầu tiên thỏa `a[lo] >= x` (nếu `lo == n` nghĩa là không có)."},{heading:"2. Tại sao phải dùng lo + (hi - lo) / 2?",tier:"foundation",content:"Nếu `lo = 1.5e9` và `hi = 2e9` (kiểu `int`), phép cộng `lo + hi = 3.5e9` bị **tràn số int** thành số âm! Công thức `lo + (hi - lo) / 2` tính hiệu trước nên không bao giờ tràn số và còn làm tròn chính xác về phía `lo` ngay cả khi `lo` âm."},{heading:"3. Sử dụng STL std::lower_bound và std::upper_bound",tier:"advanced",content:"Trong C++17, số phần tử thuộc đoạn giá trị $[L, R]$ trên vector đã sắp xếp `a` viết gọn 1 dòng:\n`int cnt = upper_bound(a.begin(), a.end(), R) - lower_bound(a.begin(), a.end(), L);`\nChú ý: KHÔNG dùng `std::lower_bound(s.begin(), s.end(), x)` cho `std::set` vì iterator của `set` không hỗ trợ nhảy ngẫu nhiên (sẽ chậm $O(N)$) — với `set` phải gọi hàm thành viên `s.lower_bound(x)` để đạt $O(\\log N)$!"}],concreteWorkedExample:{inputDescription:"A = [2, 5, 8, 12, 16, 23, 38, 56], tìm vị trí đầu tiên có A[i] >= 16.",walkthrough:"• Khởi tạo `lo = 0, hi = 8`.\n• Bước 1: `mid = 4`, `A[4] = 16 >= 16` -> `hi = 4`.\n• Bước 2: `mid = 2`, `A[2] = 8 < 16` -> `lo = 3`.\n• Bước 3: `mid = 3`, `A[3] = 12 < 16` -> `lo = 4`.\n• Dừng vì `lo == hi == 4`. Kết quả: chỉ số 4 (giá trị 16).",finalResult:"Chỉ số 4 (chỉ sau 3 phép so sánh thay vì 5)."}},simulation:{visualizerType:"binary_search",title:"Mô phỏng Binary Search tìm lower_bound(16) trên mảng tăng dần",sampleInput:"A = [2, 5, 8, 12, 16, 23, 38, 56], X = 16",steps:[{stepIndex:0,title:"Khởi tạo [lo=0, hi=8], mid=4",explanation:"A[4] = 16 >= 16 (TRUE) -> Giữ lại nửa trái [0..4] bằng cách gán hi = 4.",variables:{lo:0,hi:8,mid:4,"A[mid]":16,Condition:"16 >= 16 (TRUE)"},arrayState:[{index:0,value:2,highlight:"window"},{index:1,value:5,highlight:"window"},{index:2,value:8,highlight:"window"},{index:3,value:12,highlight:"window"},{index:4,value:16,highlight:"pivot"},{index:5,value:23,highlight:"window"},{index:6,value:38,highlight:"window"},{index:7,value:56,highlight:"window"}]},{stepIndex:1,title:"Thu hẹp [lo=0, hi=4], mid=2",explanation:"A[2] = 8 < 16 (FALSE) -> Loại bỏ [0..2], đặt lo = mid + 1 = 3.",variables:{lo:0,hi:4,mid:2,"A[mid]":8,Condition:"8 < 16 (FALSE)"},arrayState:[{index:0,value:2,highlight:"window"},{index:1,value:5,highlight:"window"},{index:2,value:8,highlight:"pivot"},{index:3,value:12,highlight:"window"},{index:4,value:16,highlight:"window"},{index:5,value:23,highlight:"eliminated"},{index:6,value:38,highlight:"eliminated"},{index:7,value:56,highlight:"eliminated"}]},{stepIndex:2,title:"Thu hẹp [lo=3, hi=4], mid=3",explanation:"A[3] = 12 < 16 (FALSE) -> Loại bỏ vị trí 3, đặt lo = 4.",variables:{lo:3,hi:4,mid:3,"A[mid]":12,Condition:"12 < 16 (FALSE)"},arrayState:[{index:0,value:2,highlight:"eliminated"},{index:1,value:5,highlight:"eliminated"},{index:2,value:8,highlight:"eliminated"},{index:3,value:12,highlight:"pivot"},{index:4,value:16,highlight:"window"},{index:5,value:23,highlight:"eliminated"},{index:6,value:38,highlight:"eliminated"},{index:7,value:56,highlight:"eliminated"}]},{stepIndex:3,title:"Hội tụ lo == hi == 4 -> Tìm thấy!",explanation:"Vòng lặp dừng, chỉ số đầu tiên có A[i] >= 16 là i = 4.",variables:{lo:4,hi:4,Answer:"index 4 (val = 16)"},arrayState:[{index:0,value:2,highlight:"eliminated"},{index:1,value:5,highlight:"eliminated"},{index:2,value:8,highlight:"eliminated"},{index:3,value:12,highlight:"eliminated"},{index:4,value:16,highlight:"found"},{index:5,value:23,highlight:"eliminated"},{index:6,value:38,highlight:"eliminated"},{index:7,value:56,highlight:"eliminated"}]}]},codeVariants:[{id:"bs-manual",label:"Binary Search cài tay chuẩn bất biến [lo, hi] (C++17)",description:"Tìm vị trí đầu tiên >= x (lower_bound) không bao giờ lặp vô hạn.",cpp17Code:`#include <algorithm>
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
    return lo; // Trả về a.size() nếu kh\xf4ng c\xf3 phần tử >= x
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
}`,lineAnnotations:[{lines:"7",explanation:"hi = a.size() (không phải size - 1) để biểu diễn trường hợp không tìm thấy."},{lines:"9",explanation:"lo + (hi - lo) / 2 đảm bảo an toàn tràn số và luôn thỏa mid < hi khi lo < hi."}],keyVariables:[{name:"lo, hi",role:"Hai đầu khoảng ứng viên chứa đáp án [lo, hi]."},{name:"mid",role:"Điểm chia đôi khoảng tìm kiếm."}],commonPitfalls:[{bug:"Khi tìm giá trị LỚN NHẤT thỏa mãn (TTT...TFFF), vẫn dùng mid = lo + (hi - lo) / 2 với lo = mid",whyWrong:"Khi hi = lo + 1, mid == lo. Nếu điều kiện đúng và gán lo = mid thì lo không đổi -> lặp vô hạn (TLE)!",fix:"Khi nhánh đúng gán lo = mid, bắt buộc làm tròn LÊN: mid = lo + (hi - lo + 1) / 2."}]},{id:"bs-stl",label:"Phiên bản STL — Đếm phần tử trong đoạn [L, R]",description:"Kết hợp sort + lower_bound + upper_bound cực gọn.",cpp17Code:`#include <algorithm>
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
}`,lineAnnotations:[{lines:"19-21",explanation:"itL trỏ phần tử đầu >= l, itR trỏ phần tử đầu > r. Hiệu 2 random-access iterator chạy trong O(1)."}],keyVariables:[{name:"itL, itR",role:"Iterator đánh dấu biên trái và biên phải của đoạn giá trị [l, r]."}],commonPitfalls:[{bug:"Quên sort(a.begin(), a.end()) trước khi gọi lower_bound",whyWrong:"lower_bound giả định dãy đã sắp xếp; nếu chưa sắp xếp kết quả sẽ sai hoàn toàn mà không báo lỗi.",fix:"Luôn đảm bảo mảng có tính đơn điệu trước khi chặt nhị phân."}]}],analysis:{timeComplexity:"O(log N) mỗi truy vấn (cộng O(N log N) nếu cần sắp xếp trước)",timeDerivation:"Sau k bước, độ dài đoạn tìm kiếm là N / 2^k. Dừng khi N / 2^k <= 1 ⇔ k = ⌈log2 N⌉.",spaceComplexity:"O(1) bộ nhớ phụ",spaceDerivation:"Chỉ dùng 3 biến nguyên lo, hi, mid.",correctnessProof:"Bất biến vòng lặp: mọi chỉ số < lo đều có A[i] < x, và nếu tồn tại đáp án thì nó nằm trong [lo, hi]. Độ dài hi - lo giảm nghiêm ngặt mỗi bước (vì lo <= mid < hi), nên thuật toán chắc chắn dừng tại lo == hi là đáp án nhỏ nhất >= x.",applicabilityConditions:["Dãy hoặc hàm đánh giá có tính đơn điệu.","Cấu trúc lưu trữ cho phép truy cập ngẫu nhiên O(1) (mảng, vector)."],limitationsAndCounterexamples:["Không dùng được trên danh sách liên kết (linked list) do không truy cập phần tử giữa trong O(1)."]},comparison:[{algorithm:"Linear Search",coreIdea:"Duyệt tuần tự từ đầu đến cuối",timeComplexity:"O(N)",spaceComplexity:"O(1)",pros:"Không cần mảng đã sắp xếp",cons:"Quá chậm nếu có nhiều truy vấn Q",whenToUse:"Chỉ tìm 1 lần duy nhất trên mảng chưa sắp xếp"},{algorithm:"Binary Search",coreIdea:"Chia đôi khoảng tìm kiếm dựa trên tính đơn điệu",timeComplexity:"O(log N)",spaceComplexity:"O(1)",pros:"Cực nhanh (~20 bước cho N = 10^6), bộ nhớ O(1)",cons:"Đòi hỏi tính đơn điệu",whenToUse:"Mảng tĩnh có Q truy vấn, hoặc chặt trên không gian đáp án"},{algorithm:"Hash Map (unordered_map)",coreIdea:"Băm giá trị vào bảng băm",timeComplexity:"O(1) trung bình, O(N) worst-case",spaceComplexity:"O(N)",pros:"Tra cứu sự tồn tại chính xác rất nhanh",cons:"Không trả lời được truy vấn >= x hoặc đếm trong đoạn [L, R]",whenToUse:"Chỉ cần kiểm tra bằng nhau tuyệt đối"}],problemSlugs:["cf-worms-binary-search","cf-interesting-drink","hsg-bs-range-count","hsg-bs-infinite-loop-bug","cses-factory-machines","cses-array-division","cf-maximum-median","hsg-bs-sqrt-precision","hsg-bs-rotated-array","hsg-bs-kth-pair-sum"]},{topicId:"t-1-5",topicSlug:"two-pointers-sliding-window",version:"1.0.0",tier:"foundation",intro:{problemSolved:"Tìm cặp phần tử thỏa điều kiện tổng hoặc tìm đoạn con liên tiếp ngắn nhất/dài nhất thỏa điều kiện (như tổng $\\le S$, có tối đa $K$ giá trị phân biệt) trong thời gian tuyến tính $O(N)$ thay vì $O(N^2)$ hay $O(N \\log N)$.",whyLearn:"Hai con trỏ và Cửa sổ trượt khai thác trực tiếp tính đơn điệu của đoạn con để loại bỏ các phép kiểm tra dư thừa. Đây là kỹ thuật chủ lực trong đề HSG Tỉnh và là tiền đề cho Monotonic Queue (Phase 3) và Mo's Algorithm (Phase 6).",whenToUse:["Tìm cặp $(i, j)$ trong mảng đã sắp xếp có $A[i] + A[j] = X$ (hai con trỏ ngược chiều).","Tìm đoạn con liên tiếp $[L, R]$ trên mảng số dương có tổng $\\le S$ hoặc $\\ge S$ (cửa sổ trượt cùng chiều).","Gộp hai mảng đã sắp xếp trong $O(N + M)$."],problemPatterns:["Opposite-direction Two Pointers (2Sum, 3Sum trên mảng đã sắp xếp).","Variable-size Sliding Window (đoạn dài nhất có tổng $\\le T$, tối đa $K$ phần tử khác nhau).","Fixed-size Sliding Window (cửa sổ độ dài đúng $K$)."]},theory:{glossary:[{term:"Cửa sổ trượt (Sliding Window)",definition:"Đoạn con liên tiếp $[L, R]$ được mở rộng bằng cách tăng $R$ và thu hẹp bằng cách tăng $L$, cập nhật trạng thái gia tăng trong $O(1)$ mỗi lần dịch chuyển."},{term:"Tính đơn điệu của đoạn (Segment Monotonicity)",definition:"Khi mở rộng đoạn $[L, R] \\to [L, R+1]$, đại lượng cần xét chỉ thay đổi theo một chiều (ví dụ tổng luôn tăng khi các phần tử dương)."}],intuitionFirst:"Giả sử bạn đọc một dãy sách có thời gian đọc từng cuốn là $a_1, a_2, \\dots, a_N > 0$ và bạn có tối đa $T$ phút (bài Codeforces 279B — Books). Nếu bắt đầu từ cuốn $L = 1$ bạn đọc được xa nhất tới cuốn $R = 5$, thì khi chuyển sang bắt đầu từ cuốn $L = 2$, tổng thời gian đoạn $[2, 5]$ CHẮC CHẮN nhỏ hơn đoạn $[1, 5]$, nên bạn KHÔNG BAO GIỜ phải kéo $R$ lùi lại nhỏ hơn $5$! Do $L$ và $R$ chỉ tiến về phía trước, tổng số bước dịch chuyển tối đa là $2N = O(N)$.",stepByStepIdea:[{heading:"1. Mô hình Cửa sổ trượt chuẩn (Mở rộng R, co L)",tier:"foundation",content:"Đặt `L = 0, curSum = 0, best = 0`. Cho `R` chạy từ `0` đến `n - 1`:\n1) Thêm `a[R]` vào cửa sổ (`curSum += a[R]`).\n2) Trong khi cửa sổ bị vi phạm (`curSum > T`), loại `a[L]` và tăng `L` (`curSum -= a[L]; ++L;`).\n3) Cập nhật đáp án `best = max(best, R - L + 1)`."},{heading:"2. Hai con trỏ ngược chiều (2Sum trên mảng đã sắp xếp)",tier:"foundation",content:"Sắp xếp các cặp `(giá trị, chỉ số gốc)` tăng dần. Đặt `L = 0, R = n - 1`:\n• Nếu `a[L] + a[R] == X`: tìm thấy!\n• Nếu `a[L] + a[R] < X`: tổng quá nhỏ, vì `a[R]` đã lớn nhất có thể nên `a[L]` không thể ghép với bất kỳ phần tử nào trong `[L+1..R]` $\\Rightarrow$ loại `L` (`++L`).\n• Ngược lại (`> X`): loại `R` (`--R`)."},{heading:"3. Cảnh báo sống còn: Khi nào Sliding Window SAI?",tier:"advanced",content:"Nếu mảng **chứa số âm**, khi `curSum > T`, mở rộng thêm `R` về phía sau CÓ THỂ gặp số âm làm tổng giảm xuống $\\le T$ trở lại! Vì mất tính đơn điệu, Sliding Window sẽ bỏ sót nghiệm đúng. Khi có số âm và hỏi tổng bằng $K$, hãy chuyển sang **Prefix Sum + Hash Map (Phase 2)**."}],concreteWorkedExample:{inputDescription:"A = [3, 1, 2, 1], T = 5. Tìm độ dài đoạn con liên tiếp dài nhất có tổng <= 5.",walkthrough:"• R=0 (val 3): [3], sum=3 <= 5, best=1.\n• R=1 (val 1): [3,1], sum=4 <= 5, best=2.\n• R=2 (val 2): [3,1,2], sum=6 > 5 -> co L=0 (bỏ 3), còn [1,2], sum=3 <= 5, best=2.\n• R=3 (val 1): [1,2,1], sum=4 <= 5 -> độ dài 3, best=3!",finalResult:"Độ dài tối đa = 3 (đoạn [1, 2, 1])."}},simulation:{visualizerType:"array_pointers",title:"Mô phỏng Sliding Window tìm đoạn dài nhất có tổng <= 5",sampleInput:"A = [3, 1, 2, 1], T = 5",steps:[{stepIndex:0,title:"R = 0: Thêm A[0]=3",explanation:"sum = 3 <= 5 (hợp lệ), cửa sổ [0..0], best = 1.",variables:{L:0,R:0,sum:3,best:1},arrayState:[{index:0,value:3,label:"L,R",highlight:"window"},{index:1,value:1,highlight:"default"},{index:2,value:2,highlight:"default"},{index:3,value:1,highlight:"default"}]},{stepIndex:1,title:"R = 1: Thêm A[1]=1",explanation:"sum = 4 <= 5 (hợp lệ), cửa sổ [0..1], best = 2.",variables:{L:0,R:1,sum:4,best:2},arrayState:[{index:0,value:3,label:"L",highlight:"window"},{index:1,value:1,label:"R",highlight:"window"},{index:2,value:2,highlight:"default"},{index:3,value:1,highlight:"default"}]},{stepIndex:2,title:"R = 2: Thêm A[2]=2 -> sum = 6 > 5 -> Co L lên 1",explanation:"Tổng vượt 5, loại A[0]=3 và tăng L=1. Cửa sổ còn [1..2], sum = 3 <= 5.",variables:{L:1,R:2,sum:3,best:2},arrayState:[{index:0,value:3,highlight:"eliminated"},{index:1,value:1,label:"L",highlight:"window"},{index:2,value:2,label:"R",highlight:"window"},{index:3,value:1,highlight:"default"}]},{stepIndex:3,title:"R = 3: Thêm A[3]=1 -> Đạt độ dài tối ưu 3!",explanation:"Cửa sổ [1..3] có sum = 4 <= 5, độ dài 3 -> best = 3.",variables:{L:1,R:3,sum:4,best:3},arrayState:[{index:0,value:3,highlight:"eliminated"},{index:1,value:1,label:"L",highlight:"found"},{index:2,value:2,highlight:"found"},{index:3,value:1,label:"R",highlight:"found"}]}]},codeVariants:[{id:"sliding-window-books",label:"Sliding Window O(N) — Đoạn dài nhất có tổng <= T (CF 279B Books)",description:"Mỗi con trỏ L và R chạy tối đa N lần.",cpp17Code:`#include <algorithm>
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
}`,lineAnnotations:[{lines:"21-24",explanation:"Dù while nằm trong for, biến l chỉ tăng tối đa n lần trên toàn bộ chương trình -> tổng số bước <= 2n = O(N)."}],keyVariables:[{name:"l, r",role:"Biên trái và biên phải của cửa sổ hiện tại."},{name:"curSum",role:"Tổng các phần tử trong đoạn [l..r]."}],commonPitfalls:[{bug:"Áp dụng đoạn code này khi mảng có phần tử âm",whyWrong:"Không đảm bảo tính đơn điệu của curSum khi co/giãn cửa sổ.",fix:"Chỉ dùng Sliding Window tổng khi a[i] >= 0; nếu có số âm dùng Prefix Sum + Hash Map hoặc Binary Search trên Prefix Min."}]},{id:"two-pointers-2sum",label:"Two Pointers ngược chiều — Sum of Two Values (CSES 1640)",description:"Lưu kèm chỉ số gốc rồi sắp xếp và khép 2 đầu L, R.",cpp17Code:`#include <algorithm>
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
}`,lineAnnotations:[{lines:"18",explanation:"Bắt buộc lưu chỉ số gốc trước khi sort vì sort sẽ làm xáo trộn thứ tự ban đầu."}],keyVariables:[{name:"a[i]",role:"Cặp {giá trị, vị trí ban đầu}."}],commonPitfalls:[{bug:"Quên lưu chỉ số gốc trước khi sort hoặc dùng điều kiện while (l <= r)",whyWrong:"Nếu l == r thì một phần tử sẽ tự cộng với chính nó (trùng chỉ số)!",fix:"Luôn dùng điều kiện chặt while (l < r)."}]}],analysis:{timeComplexity:"Sliding Window: O(N); Two Pointers có sort: O(N log N)",timeDerivation:"Mỗi bước vòng lặp tăng r (tối đa N lần) hoặc tăng l (tối đa N lần) -> tổng thao tác <= 2N = O(N).",spaceComplexity:"O(N) để lưu mảng đầu vào",spaceDerivation:"Cửa sổ trượt chỉ thêm O(1) biến phụ.",correctnessProof:"Với mỗi biên phải r, l dừng lại ở chỉ số nhỏ nhất sao cho Sum(l, r) <= T. Mọi l' < l đều có Sum(l', r) > T, nên [l, r] là đoạn hợp lệ dài nhất kết thúc tại r.",applicabilityConditions:["Tính chất đoạn phải đơn điệu khi thêm/bớt phần tử ở hai đầu."],limitationsAndCounterexamples:["Thất bại với mảng có số âm (ví dụ A = [5, -4, 2], T = 3: tại R=0 tổng 5>3, cửa sổ đẩy L=1 bỏ mất đoạn [5, -4, 2] có tổng = 3!)."]},comparison:[{algorithm:"Sliding Window",coreIdea:"Dịch chuyển hai biên L, R đơn điệu",timeComplexity:"O(N)",spaceComplexity:"O(1) phụ",pros:"Nhanh nhất, code ngắn gọn",cons:"Chỉ đúng khi có tính đơn điệu (a[i] >= 0)",whenToUse:"Mảng không âm, đếm phần tử phân biệt trong đoạn"},{algorithm:"Prefix Sum + Binary Search",coreIdea:"Với mỗi L, chặt nhị phân tìm R xa nhất",timeComplexity:"O(N log N)",spaceComplexity:"O(N)",pros:"Mở rộng được sang bài toán truy vấn nhiều vị trí bất kỳ",cons:"Chậm hơn O(N) một nhân tử log N",whenToUse:"Khi mảng không âm và cần trả lời truy vấn độc lập"}],problemSlugs:["cf-books-two-pointers","cses-sum-of-two-values","cses-sum-of-three-values","cses-subarray-sums-1","hsg-tp-at-most-k-distinct","hsg-tp-negative-bug-hunt","hsg-tp-shortest-subarray-ge-s","hsg-tp-merge-sorted","hsg-tp-count-pairs-diff","hsg-tp-three-arrays-closest"]},{topicId:"t-1-7",topicSlug:"number-theory-mod",version:"1.0.0",tier:"foundation",intro:{problemSolved:"Nhiều bài toán đếm tổ hợp hoặc lũy thừa cho đáp án khổng lồ (như $2^{10^9}$), nên đề bài yêu cầu in kết quả theo modulo $M$ (thường $M = 10^9 + 7$ hoặc $998\\,244\\,353$). Làm sao tính $a^b \\bmod M$ khi $b = 10^{18}$ và làm sao thực hiện phép chia $\\frac{A}{B} \\bmod M$?",whyLearn:"Số học Modulo và Lũy thừa nhị phân là nền tảng cho Tổ hợp $C_n^k \\bmod p$ (Phase 2), String Hashing (Phase 6), Nhân ma trận (Phase 6) và hầu hết các bài Quy hoạch động đếm số cách trong đề HSGQG.",whenToUse:["Tính $a^b \\bmod M$ với $b$ lên đến $10^{18}$.","Tính nghịch đảo modulo $a^{-1} \\bmod p$ khi $p$ là số nguyên tố (để chia modulo).","Tính $a^{b^c} \\bmod p$ bằng Định lý Fermat nhỏ."],problemPatterns:["Binary Exponentiation (Lũy thừa nhị phân) trên số nguyên và mở rộng lên ma trận.","Tính $C_n^k \\bmod (10^9+7)$ bằng mảng giai thừa và nghịch đảo giai thừa.","Xử lý hiệu modulo âm `((a - b) % M + M) % M`."]},theory:{glossary:[{term:"Đồng dư thức (Congruence)",definition:"$a \\equiv b \\pmod M$ nghĩa là $a - b$ chia hết cho $M$."},{term:"Nghịch đảo Modulo (Modular Multiplicative Inverse)",definition:"Số nguyên $x \\in [0, M-1]$ sao cho $a \\cdot x \\equiv 1 \\pmod M$. Tồn tại khi và chỉ khi $\\gcd(a, M) = 1$."},{term:"Định lý Fermat nhỏ (Fermat's Little Theorem)",definition:"Nếu $p$ là số nguyên tố và $a$ không chia hết cho $p$, thì $a^{p-1} \\equiv 1 \\pmod p$, suy ra $a^{-1} \\equiv a^{p-2} \\pmod p$."}],intuitionFirst:"Để tính $3^{13}$, bạn không cần nhân 13 lần! Hãy viết số mũ $13$ ở hệ nhị phân: $13 = 8 + 4 + 1 = (1101)_2$. Khi đó $3^{13} = 3^8 \\cdot 3^4 \\cdot 3^1$. Ta chỉ cần bình phương liên tiếp $3^1 \\to 3^2 \\to 3^4 \\to 3^8$ rồi nhân những lũy thừa tương ứng với bit `1` của số mũ. Với $b = 10^{18}$, số bit nhị phân chỉ là 60, nên chỉ cần đúng **60 bước**!",stepByStepIdea:[{heading:"1. Quy tắc phép toán Modulo an toàn trong C++17",tier:"foundation",content:"• Cộng: `(a + b) % M`\n• Trừ (tránh kết quả âm trong C++): `((a - b) % M + M) % M`\n• Nhân (tránh tràn `int`): `(1LL * (a % M) * (b % M)) % M`\n• **Tuyệt đối SAI**: `(a / b) % M != ((a % M) / (b % M)) % M`!"},{heading:"2. Lũy thừa nhị phân (Fast Exponentiation) lặp",tier:"foundation",content:"Khởi tạo `res = 1`, `base = a % M`. Chừng nào `exp > 0`:\n• Nếu `exp` lẻ (`exp & 1`): `res = (res * base) % M`.\n• Bình phương cơ số: `base = (base * base) % M`.\n• Dịch phải số mũ: `exp >>= 1`."},{heading:"3. Lũy thừa tầng a^(b^c) mod p (CSES Exponentiation II)",tier:"advanced",content:"Vì $p$ nguyên tố, theo Fermat nhỏ $a^{p-1} \\equiv 1 \\pmod p$ (khi $p \\nmid a$), nên ta tính số mũ $e = b^c \\bmod (p - 1)$ TRƯỚC, sau đó mới tính $a^e \\bmod p$! (Lưu ý trường hợp quy ước $0^0 = 1$)."}],concreteWorkedExample:{inputDescription:"Tính $3^{13} \\bmod 100$.",walkthrough:"• Khởi tạo `res = 1, base = 3, exp = 13 (1101_2)`.\n• Bit 0 = 1: `res = 1*3 = 3`, `base = 9`, `exp = 6`.\n• Bit 1 = 0: `res = 3`, `base = 81`, `exp = 3`.\n• Bit 2 = 1: `res = 3*81 % 100 = 43`, `base = 81*81 % 100 = 61`, `exp = 1`.\n• Bit 3 = 1: `res = 43*61 % 100 = 23`, `base = 21`, `exp = 0`.",finalResult:"3^13 mod 100 = 23 (kiểm tra: 3^13 = 1,594,323 ≡ 23 mod 100)."}},simulation:{visualizerType:"trace_table",title:"Bảng mô phỏng Lũy thừa nhị phân tính 3^13 mod 100",sampleInput:"a = 3, b = 13 (1101_2), M = 100",steps:[{stepIndex:0,title:"Khởi tạo",explanation:"exp = 13 (nhị phân 1101), res = 1, base = 3.",variables:{exp:"13 (1101)","exp & 1":1,base:3,res:1}},{stepIndex:1,title:"Bước 1 (bit 1)",explanation:"exp lẻ -> nhân res với 3 -> res = 3; bình phương base = 9; exp >>= 1 thành 6.",variables:{exp:"6 (110)","exp & 1":0,base:9,res:3}},{stepIndex:2,title:"Bước 2 (bit 0)",explanation:"exp chẵn -> giữ nguyên res = 3; bình phương base = 81; exp >>= 1 thành 3.",variables:{exp:"3 (11)","exp & 1":1,base:81,res:3}},{stepIndex:3,title:"Bước 3 (bit 1)",explanation:"exp lẻ -> res = 3*81 % 100 = 43; base = 81*81 % 100 = 61; exp = 1.",variables:{exp:"1 (1)","exp & 1":1,base:61,res:43}},{stepIndex:4,title:"Bước 4 (bit 1) -> Kết thúc",explanation:"exp lẻ -> res = 43*61 % 100 = 23; exp = 0 -> Trả về 23.",variables:{exp:"0","exp & 1":0,base:21,res:23}}]},codeVariants:[{id:"fast-exp-std",label:"Lũy thừa nhị phân & Nghịch đảo Modulo chuẩn C++17",description:"Chạy trong O(log b), hỗ trợ cả tính C(n, k) mod 10^9+7.",cpp17Code:`#include <iostream>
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
}`,lineAnnotations:[{lines:"8-9",explanation:"Chuẩn hóa base về [0, mod - 1] trước khi nhân để tránh tràn số hoặc modulo âm."},{lines:"18-20",explanation:"Nghịch đảo modulo bằng Fermat nhỏ, CHỈ đúng khi primeMod là số nguyên tố và a % primeMod != 0."}],keyVariables:[{name:"res",role:"Tích các lũy thừa ứng với bit 1 của exp."},{name:"base",role:"Lưu giá trị a^(2^k) mod M tại bước k."}],commonPitfalls:[{bug:"Dùng modPow(a, m - 2, m) khi m KHÔNG phải số nguyên tố (ví dụ m = 10^9)",whyWrong:"Định lý Fermat nhỏ chỉ đúng với số nguyên tố p.",fix:"Với m hợp số (và gcd(a, m) == 1), dùng Extended Euclidean Algorithm (Phase 6)."},{bug:"Nhân res * base khi mod > 3×10^9",whyWrong:"Tích 2 số cỡ 10^10 sẽ tràn long long (~9.2×10^18).",fix:"Dùng kiểu __int128 trên GCC 64-bit: (long long)((__int128)res * base % mod)."}]},{id:"fast-exp-tower",label:"Lũy thừa tầng a^(b^c) mod (10^9+7) — CSES Exponentiation II",description:"Áp dụng Định lý Fermat nhỏ giảm số mũ theo (MOD - 1).",cpp17Code:`#include <iostream>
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
}`,lineAnnotations:[{lines:"26-27",explanation:"Số mũ b^c được rút gọn theo MOD - 1 (vì MOD là số nguyên tố), rồi mới tính a^e mod MOD."}],keyVariables:[{name:"e",role:"Số mũ rút gọn b^c mod (MOD - 1)."}],commonPitfalls:[{bug:"Tính e = modPow(b, c, MOD) thay vì MOD - 1",whyWrong:"Sai định lý Fermat nhỏ! Chu kỳ lũy thừa modulo p nguyên tố là p - 1 chứ không phải p.",fix:"Luôn lấy số mũ theo MOD - 1."}]}],analysis:{timeComplexity:"O(log b)",timeDerivation:"Mỗi vòng lặp dịch phải exp 1 bit, lặp tối đa ⌊log2 b⌋ + 1 lần.",spaceComplexity:"O(1)",spaceDerivation:"Cài đặt vòng lặp không tốn ngăn xếp đệ quy.",correctnessProof:"Biểu diễn nhị phân b = ∑ k_i · 2^i (k_i ∈ {0, 1}) kéo theo a^b = ∏_{k_i = 1} a^(2^i). Phép nhân giữ nguyên quan hệ đồng dư theo mod M.",applicabilityConditions:["Mọi phép toán có tính kết hợp (nhân số nguyên, nhân ma trận, hợp ánh xạ)."],limitationsAndCounterexamples:["Nếu M > 3×10^9 thì (a * b) tràn long long -> phải dùng __int128 hoặc phép nhân Ấn Độ (binary multiplication)."]},comparison:[{algorithm:"Nhân lặp b lần",coreIdea:"Chạy vòng for i = 1..b",timeComplexity:"O(b)",spaceComplexity:"O(1)",pros:"Đơn giản",cons:"TLE ngay khi b > 10^8",whenToUse:"Không bao giờ dùng trong thi đấu khi có lũy thừa nhị phân"},{algorithm:"Fast Exponentiation",coreIdea:"Phân tách nhị phân số mũ",timeComplexity:"O(log b)",spaceComplexity:"O(1)",pros:"Xử lý được b = 10^18 chỉ trong 60 bước",cons:"Cần cẩn thận tràn số khi mod > 3×10^9",whenToUse:"Mọi bài lũy thừa, nghịch đảo modulo, nhân ma trận"}],problemSlugs:["cses-exponentiation","cses-exponentiation-2","hsg-mod-subtract-bug","hsg-sieve-prime-count","hsg-ncr-mod-queries","hsg-gcd-lcm-safe","hsg-spf-factorization","hsg-mod-big-mul-128","hsg-fermat-tower-edge","hsg-divisor-sum-harmonic"]}],B=[{topicId:"t-2-3",topicSlug:"binary-search-answer",version:"1.0.0",tier:"advanced",intro:{problemSolved:"Nhiều bài toán tối ưu yêu cầu 'tìm giá trị NHỎ NHẤT của chi phí lớn nhất' (Min-of-Max) hoặc 'tìm khoảng cách LỚN NHẤT của cặp gần nhất' (Max-of-Min). Tìm trực tiếp đáp án rất khó, nhưng nếu giả sử trước một đáp án ứng viên $X$ và hỏi: 'Với giới hạn $X$, liệu có làm được không?' thì bài toán kiểm tra lại trở nên cực kỳ đơn giản!",whyLearn:"Chặt nhị phân trên đáp án là một trong những kỹ thuật xuất hiện dày đặc nhất trong đề thi HSG cấp Tỉnh và HSGQG, giúp giải gọn các bài toán khó mà nếu dùng Quy hoạch động sẽ bị $O(N^2)$ hoặc $O(N \\cdot K)$ quá chậm.",whenToUse:["Đề bài có dấu hiệu 'nhỏ nhất có thể của giá trị lớn nhất' hoặc 'lớn nhất có thể của giá trị nhỏ nhất'.","Hàm kiểm tra `check(X)` có tính đơn điệu: nếu đạt được với $X$ thì chắc chắn đạt được với mọi $X' > X$ (hoặc mọi $X' < X$)."],problemPatterns:["Chia mảng thành $K$ đoạn sao cho tổng lớn nhất của một đoạn là nhỏ nhất (CSES Array Division).","Sản xuất $T$ sản phẩm trong thời gian ngắn nhất với $N$ máy (CSES Factory Machines).","Đặt $C$ điểm trên trục số sao cho khoảng cách nhỏ nhất giữa hai điểm bất kỳ là lớn nhất."]},theory:{glossary:[{term:"Hàm kiểm tra tính khả thi (Feasibility Predicate `check(X)`)",definition:"Hàm trả về `true` nếu tồn tại một phương án hợp lệ đạt ngưỡng $X$, ngược lại trả về `false`."},{term:"Không gian đáp án (Answer Space `[lo, hi]`)",definition:"Đoạn số nguyên (hoặc số thực) chắc chắn chứa đáp án tối ưu. Phải tính cận trên `hi` cực kỳ cẩn thận để không thiếu nghiệm và không tràn số."}],intuitionFirst:"Thay vì hỏi 'Cần ít nhất bao nhiêu giây để $N$ máy sản xuất đủ $T$ sản phẩm?', hãy đảo ngược câu hỏi thành: 'Nếu cho đúng $X$ giây, tất cả $N$ máy sản xuất được tổng cộng bao nhiêu sản phẩm?' Trong $X$ giây, máy thứ $i$ làm được $\\lfloor X / k_i \\rfloor$ sản phẩm — tính tổng trong $O(N)$ cực dễ! Nếu tổng $\\ge T$ thì $X$ giây là ĐỦ (và mọi thời gian $> X$ cũng đủ), ngược lại là THIẾU. Vì hàm `check(X)` đơn điệu `FFF...TTT`, ta chặt nhị phân tìm $X$ nhỏ nhất!",stepByStepIdea:[{heading:"1. Quy trình 4 bước giải mọi bài Binary Search on Answer",tier:"foundation",content:"1) **Kiểm chứng tính đơn điệu**: Chứng minh `check(X) == true` kéo theo `check(X + 1) == true` (với bài tìm Min) hoặc `check(X - 1) == true` (với bài tìm Max).\n2) **Xác định biên chặt `[lo, hi]`**: Ví dụ với Factory Machines ($T \\le 10^9, \\min k_i \\le 10^9$), `hi = (long long)min_k * T` (tối đa $10^{18}$).\n3) **Viết `check(mid)` cẩn thận chống tràn số**: Khi cộng dồn $\\lfloor \\text{mid}/k_i \\rfloor$, nếu tổng đã $\\ge T$ thì lập tức `return true` ngay để tránh tràn `long long`!\n4) **Đánh giá độ phức tạp**: $O(T_{\\text{check}} \\cdot \\log(\\text{hi} - \\text{lo}))$. Với $\\text{hi} = 10^{18}$, $\\log_2(10^{18}) \\approx 60$ lần gọi `check`."},{heading:"2. Chặt nhị phân trên số thực (Real-valued Binary Search)",tier:"advanced",content:"Khi đáp án là số thực (sai số $10^{-6}$), **ĐỪNG** viết `while (hi - lo > 1e-9)` vì sai số biểu diễn `double` khi giá trị lớn có thể khiến vòng lặp chạy vô hạn! Hãy luôn dùng số vòng lặp cố định `for (int iter = 0; iter < 80; ++iter)` — 80 lần chia đôi thu hẹp sai số xuống $2^{-80} \\approx 8 \\times 10^{-25}$!"}],concreteWorkedExample:{inputDescription:"3 máy có thời gian làm 1 sản phẩm là [3, 2, 5], cần làm T = 7 sản phẩm (CSES Factory Machines).",walkthrough:"• Đặt `lo = 0, hi = 2 * 7 = 14`.\n• `mid = 7`: máy làm được $\\lfloor 7/3 \\rfloor + \\lfloor 7/2 \\rfloor + \\lfloor 7/5 \\rfloor = 2 + 3 + 1 = 6 < 7$ (FALSE) $\\Rightarrow$ `lo = 8`.\n• `mid = 11`: $3 + 5 + 2 = 10 \\ge 7$ (TRUE) $\\Rightarrow$ `hi = 11`.\n• `mid = 9`: $3 + 4 + 1 = 8 \\ge 7$ (TRUE) $\\Rightarrow$ `hi = 9`.\n• `mid = 8`: $2 + 4 + 1 = 7 \\ge 7$ (TRUE) $\\Rightarrow$ `hi = 8`.\n• Dừng tại `lo = hi = 8`.",finalResult:"Thời gian ngắn nhất = 8 giây."}},simulation:{visualizerType:"trace_table",title:"Mô phỏng Binary Search on Answer — Factory Machines ([3, 2, 5], T = 7)",sampleInput:"k = [3, 2, 5], T = 7",steps:[{stepIndex:0,title:"Thử mid = 7",explanation:"Tổng sản phẩm = ⌊7/3⌋ + ⌊7/2⌋ + ⌊7/5⌋ = 2+3+1 = 6 < 7 -> Không đủ, tăng lo = 8.",variables:{lo:0,hi:14,mid:7,produced:6,check:"FALSE"}},{stepIndex:1,title:"Thử mid = 11",explanation:"Tổng sản phẩm = 3+5+2 = 10 >= 7 -> Đủ, giảm hi = 11.",variables:{lo:8,hi:14,mid:11,produced:10,check:"TRUE"}},{stepIndex:2,title:"Thử mid = 9",explanation:"Tổng sản phẩm = 3+4+1 = 8 >= 7 -> Đủ, giảm hi = 9.",variables:{lo:8,hi:11,mid:9,produced:8,check:"TRUE"}},{stepIndex:3,title:"Thử mid = 8 -> Hội tụ!",explanation:"Tổng sản phẩm = 2+4+1 = 7 >= 7 -> Đủ, hi = 8 == lo -> Đáp án = 8.",variables:{lo:8,hi:9,mid:8,produced:7,check:"TRUE (Đáp án = 8)"}}]},codeVariants:[{id:"bs-ans-factory",label:"CSES 1620 Factory Machines — C++17 chống tràn số tuyệt đối",description:"Thoát sớm trong check(mid) ngay khi đạt T để không tràn long long.",cpp17Code:`#include <algorithm>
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
            if (total >= t) return true; // Tho\xe1t sớm chống tr\xe0n long long!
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
}`,lineAnnotations:[{lines:"25",explanation:"Nếu không thoát sớm, tổng 2×10^5 máy × 10^18 có thể vượt 9×10^18 gây tràn số âm và trả về sai!"},{lines:"30",explanation:"Cận trên chắc chắn đạt: chỉ riêng máy nhanh nhất minK làm đủ t sản phẩm tốn minK * t."}],keyVariables:[{name:"canProduce",role:"Hàm kiểm tra đơn điệu O(N) trả về true nếu đủ sản phẩm trong timeLimit giây."}],commonPitfalls:[{bug:"Đặt hi = 1e18 rồi cộng hết total += mid / ki mà không thoát sớm",whyWrong:"Khi n = 2×10^5 và ki = 1, total cộng tới 10^23 gây tràn long long thành số âm!",fix:"Luôn kiểm tra if (total >= t) return true; ngay bên trong vòng lặp cộng."}]},{id:"bs-ans-array-div",label:"CSES 1085 Array Division — Chia mảng thành <= K đoạn có tổng lớn nhất nhỏ nhất",description:"Kết hợp Binary Search on Answer + kiểm tra tham lam O(N).",cpp17Code:`#include <algorithm>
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
        lo = max(lo, a[i]); // Đ\xe1p \xe1n kh\xf4ng thể nhỏ hơn phần tử lớn nhất
        hi += a[i];         // Đ\xe1p \xe1n kh\xf4ng thể lớn hơn tổng cả mảng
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
}`,lineAnnotations:[{lines:"16-17",explanation:"Cận dưới bắt buộc là max(a[i]) để mỗi phần tử đơn lẻ đều nằm vừa trong 1 đoạn."}],keyVariables:[{name:"groups",role:"Số đoạn ít nhất cần dùng khi mỗi đoạn có tổng <= maxSum."}],commonPitfalls:[{bug:"Đặt lo = 0 mà không kiểm tra x > maxSum trong canSplit",whyWrong:"Nếu maxSum < max(a[i]), một phần tử đơn lẻ đã vượt maxSum nhưng code vẫn đếm là hợp lệ!",fix:"Luôn đặt lo = max(a[i])."}]}],analysis:{timeComplexity:"O(N · log(Range))",timeDerivation:"Mỗi bước gọi check tốn O(N); số lần chia đôi đoạn [lo, hi] là ⌈log2(hi - lo)⌉ <= 60.",spaceComplexity:"O(N)",spaceDerivation:"Chỉ lưu mảng đầu vào.",correctnessProof:"Với Array Division, chiến lược tham lam gom càng nhiều phần tử liên tiếp vào đoạn hiện tại càng tốt luôn cho số đoạn tối thiểu (chứng minh bằng quy nạp: nếu một cách chia tối ưu ngắt sớm hơn, ta luôn có thể dịch điểm ngắt sang phải mà không làm tăng số đoạn phía sau). Do đó canSplit(X) đúng ⇔ tồn tại cách chia <= K đoạn.",applicabilityConditions:["Hàm check(X) đơn điệu toàn cục trên [lo, hi]."],limitationsAndCounterexamples:["Nếu bài toán chỉ có tính lồi/lõm (tăng rồi giảm) thay vì đơn điệu, không dùng Binary Search — phải dùng Ternary Search hoặc kỹ thuật khác."]},comparison:[{algorithm:"Binary Search on Answer + Greedy Check",coreIdea:"Chặt ngưỡng tối đa X, kiểm tra tính khả thi trong O(N)",timeComplexity:"O(N log(ΣA))",spaceComplexity:"O(N)",pros:"Cực nhanh, chạy được với N = 2×10^5, K = 2×10^5",cons:"Chỉ dùng khi bài toán có tính đơn điệu",whenToUse:"Các bài Min-Max, Max-Min với giới hạn lớn"},{algorithm:"Quy hoạch động dp[k][i]",coreIdea:"Tính trực tiếp tổng lớn nhất nhỏ nhất cho i phần tử đầu chia k đoạn",timeComplexity:"O(K · N^2)",spaceComplexity:"O(K · N)",pros:"Xử lý được cả khi mảng có số âm",cons:"TLE khi N, K > 500",whenToUse:"Khi mảng có số âm (mất tính đơn điệu)"}],problemSlugs:["cses-factory-machines","cses-array-division","cf-maximum-median","hsg-bsa-aggressive-cows","hsg-bsa-overflow-bug","hsg-bsa-rope-cutting-real","hsg-bsa-kth-multiplication","hsg-bsa-min-max-edge-path","hsg-bs-range-count","hsg-bsa-subarray-avg"]},{topicId:"t-2-4",topicSlug:"greedy-proofs",version:"1.0.0",tier:"advanced",intro:{problemSolved:"Tại mỗi bước, ta đưa ra lựa chọn có vẻ tối ưu nhất ở thời điểm hiện tại (lựa chọn cục bộ) với hy vọng dẫn tới nghiệm tối ưu toàn cục, thường chỉ tốn $O(N \\log N)$ nhờ sắp xếp hoặc Priority Queue.",whyLearn:"Tham lam là 'con dao hai lưỡi' nguy hiểm nhất trong phòng thi HSG: khi đúng, code chỉ 20 dòng và đạt 100 điểm; khi sai, nó vượt qua hết test mẫu nhưng nhận 0 điểm test ẩn! Học Tham lam cốt lõi là học **cách chứng minh tính đúng đắn** và **cách tìm phản ví dụ để bác bỏ tham lam sai**.",whenToUse:["Bài toán lập lịch khoảng thời gian (Interval Scheduling), tối thiểu hóa tổng trễ hạn, gộp phần tử nhỏ nhất (Huffman).","Khi bạn có thể chứng minh bằng Exchange Argument (hoán đổi hai phần tử kề nhau) hoặc Stay Ahead."],problemPatterns:["Chọn nhiều đoạn không giao nhau nhất -> Sắp xếp theo **điểm kết thúc $R$ tăng dần**.","Tối ưu tổng $\\sum (d_i - f_i)$ với thời lượng $a_i$ -> Sắp xếp theo $a_i$ tăng dần (CSES Tasks and Deadlines).","Sắp xếp theo tiêu chí tỉ số / biểu thức hoán đổi $a_i b_j < a_j b_i$ (Exchange Argument)."]},theory:{glossary:[{term:"Exchange Argument (Lập luận hoán đổi)",definition:"Phương pháp chứng minh kinh điển cho Tham lam: giả sử tồn tại một nghiệm tối ưu $O^*$ khác với nghiệm tham lam $G$; chứng minh rằng bằng cách hoán đổi một cặp lựa chọn trong $O^*$ để tiến gần $G$ hơn, giá trị mục tiêu KHÔNG xấu đi."},{term:"Stay Ahead (Luôn dẫn trước)",definition:"Chứng minh bằng quy nạp rằng sau $k$ bước, nghiệm tham lam $G$ luôn ở trạng thái thuận lợi hơn hoặc bằng mọi nghiệm hợp lệ khác (ví dụ kết thúc sớm hơn)."}],intuitionFirst:"Xét bài toán **Movie Festival (CSES 1629)**: có $N$ bộ phim chiếu trong khoảng $[L_i, R_i]$, bạn muốn xem nhiều phim nhất có thể mà không trùng giờ.\n• Nếu tham lam chọn phim **bắt đầu sớm nhất**: SAI! Phản ví dụ: 1 phim dài `[1, 100]` sẽ chặn 2 phim ngắn `[2, 5]` và `[6, 10]`.\n• Nếu tham lam chọn phim **ngắn nhất**: SAI! Phản ví dụ: phim ngắn `[4, 7]` chặn cả hai phim `[1, 5]` và `[6, 10]`.\n• Nếu tham lam chọn phim **kết thúc sớm nhất ($R_i$ nhỏ nhất)**: ĐÚNG! Vì chọn phim kết thúc sớm nhất giải phóng toàn bộ quỹ thời gian còn lại lớn nhất cho các phim phía sau (Stay Ahead).",stepByStepIdea:[{heading:"1. Kỹ thuật Exchange Argument — Tìm tiêu chí sắp xếp bằng Đại số",tier:"advanced",content:"Giả sử có $N$ công việc, công việc $i$ mất thời gian $a_i$ và có hệ số phạt $w_i$ mỗi giây chờ đợi. Ta cần xếp thứ tự để tối thiểu hóa $\\sum w_i \\cdot C_i$ (với $C_i$ là thời điểm hoàn thành).\nXét 2 việc kề nhau $(i, j)$ bắt đầu ở thời điểm $T$:\n• Nếu xếp $i$ trước $j$: chi phí đóng góp là $w_i(T + a_i) + w_j(T + a_i + a_j)$.\n• Nếu xếp $j$ trước $i$: chi phí đóng góp là $w_j(T + a_j) + w_i(T + a_j + a_i)$.\nHiệu hai chi phí: $(i \\text{ trước } j) < (j \\text{ trước } i) \\iff w_j a_i < w_i a_j \\iff \\frac{a_i}{w_i} < \\frac{a_j}{w_j}$!\nChú ý: trong code C++17 viết `a.time * b.weight < b.time * a.weight` để tránh sai số số thực `double`!"},{heading:"2. Regret Greedy (Tham lam có hối hận bằng Priority Queue)",tier:"olympiad",content:"Nhiều bài Olympic không thể chốt lựa chọn vĩnh viễn ngay một lần: ta vẫn chọn tham lam khi đi từ trái sang phải, nhưng lưu các lựa chọn đã lấy vào một Max-Heap (`priority_queue`). Khi gặp bế tắc (ví dụ tổng thời gian vượt deadline), ta 'hối hận' bằng cách loại bỏ lựa chọn tốn kém nhất đã lấy trước đó!"}],concreteWorkedExample:{inputDescription:"4 bộ phim: [3, 5], [4, 9], [5, 8], [1, 4]. Tìm số phim tối đa xem được.",walkthrough:"• Sắp xếp theo thời điểm kết thúc $R$ tăng dần: `[1, 4], [3, 5], [5, 8], [4, 9]`.\n• Chọn `[1, 4]` (`lastEnd = 4`, `cnt = 1`).\n• Xét `[3, 5]`: $3 < 4$ -> bỏ qua.\n• Xét `[5, 8]`: $5 \\ge 4$ -> chọn (`lastEnd = 8`, `cnt = 2`).\n• Xét `[4, 9]`: $4 < 8$ -> bỏ qua.",finalResult:"Xem được tối đa 2 bộ phim ([1, 4] và [5, 8])."}},simulation:{visualizerType:"trace_table",title:"Mô phỏng Tham lam Interval Scheduling (Sắp xếp theo R tăng dần)",sampleInput:"Phim đã sort theo R: [1,4], [3,5], [5,8], [4,9]",steps:[{stepIndex:0,title:"Xét phim [1, 4]",explanation:"L = 1 >= lastEnd (-∞) -> Chọn! Cập nhật lastEnd = 4.",variables:{movie:"[1, 4]",lastEnd:4,selected:1,action:"CHỌN"}},{stepIndex:1,title:"Xét phim [3, 5]",explanation:"L = 3 < lastEnd (4) -> Bị trùng giờ với phim trước -> Bỏ qua.",variables:{movie:"[3, 5]",lastEnd:4,selected:1,action:"BỎ QUA"}},{stepIndex:2,title:"Xét phim [5, 8]",explanation:"L = 5 >= lastEnd (4) -> Không trùng -> Chọn! Cập nhật lastEnd = 8.",variables:{movie:"[5, 8]",lastEnd:8,selected:2,action:"CHỌN"}},{stepIndex:3,title:"Xét phim [4, 9]",explanation:"L = 4 < lastEnd (8) -> Trùng giờ -> Bỏ qua. Kết thúc: 2 phim.",variables:{movie:"[4, 9]",lastEnd:8,selected:2,action:"BỎ QUA"}}]},codeVariants:[{id:"greedy-movie-festival",label:"Interval Scheduling chuẩn C++17 (CSES 1629 Movie Festival)",description:"Sắp xếp theo thời điểm kết thúc tăng dần trong O(N log N).",cpp17Code:`#include <algorithm>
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
}`,lineAnnotations:[{lines:"18-21",explanation:"Tiêu chí cốt lõi: sắp xếp theo thời điểm kết thúc end tăng dần."},{lines:"25",explanation:"Dùng Structured Bindings của C++17: const auto& [start, end]."}],keyVariables:[{name:"lastEnd",role:"Thời điểm kết thúc của bộ phim gần nhất đã chọn."}],commonPitfalls:[{bug:"Sắp xếp theo thời điểm bắt đầu start hoặc độ dài (end - start)",whyWrong:"Cả hai đều có phản ví dụ nhỏ dễ dàng đánh bại.",fix:"Luôn chứng minh bằng Stay Ahead -> sắp xếp theo end tăng dần."}]},{id:"greedy-tasks-deadlines",label:"CSES 1630 Tasks and Deadlines — Chứng minh bằng Exchange Argument",description:"Tổng thưởng Σ(d_i - f_i) = Σd_i - Σf_i, tối ưu hóa bằng sắp xếp thời lượng a_i tăng dần.",cpp17Code:`#include <algorithm>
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
}`,lineAnnotations:[{lines:"18",explanation:"Vì sum(deadline) là hằng số bất biến, ta chỉ cần tối thiểu hóa tổng thời điểm hoàn thành -> xếp việc ngắn trước!"}],keyVariables:[{name:"curTime",role:"Thời điểm hoàn thành tích lũy sau khi làm công việc hiện tại."}],commonPitfalls:[{bug:"Bị đánh lừa bởi cột deadline rồi sắp xếp theo deadline tăng dần",whyWrong:"Phản ví dụ: việc A (dur=10, dead=10), việc B (dur=1, dead=12). Xếp A trước B được (10-10)+(12-11)=1; xếp B trước A được (12-1)+(10-11)=10!",fix:"Tách biểu thức mục tiêu Σ(d_i - f_i) = Σd_i - Σf_i để thấy deadline không ảnh hưởng thứ tự."}]}],analysis:{timeComplexity:"O(N log N)",timeDerivation:"Chi phối bởi bước sắp xếp std::sort; vòng duyệt tham lam tốn O(N).",spaceComplexity:"O(N)",spaceDerivation:"Lưu danh sách phần tử.",correctnessProof:"Với Interval Scheduling: gọi g_1..g_k là các đoạn tham lam và o_1..o_m là nghiệm tối ưu bất kỳ. Quy nạp cho thấy end(g_i) <= end(o_i) với mọi i <= k. Nếu m > k thì o_{k+1} bắt đầu sau end(o_k) >= end(g_k), vô lý vì tham lam sẽ chọn thêm được ít nhất 1 đoạn nữa -> k = m.",applicabilityConditions:["Bài toán có tính chất lựa chọn tham lam (Greedy Choice Property) và cấu trúc con tối ưu."],limitationsAndCounterexamples:["Bài toán Đổi tiền (Coin Change) với mệnh giá {1, 3, 4}, cần đổi 6: Tham lam chọn 4+1+1 (3 đồng), nhưng tối ưu là 3+3 (2 đồng) -> PHẢI dùng Quy hoạch động!"]},comparison:[{algorithm:"Tham lam (Greedy)",coreIdea:"Chọn phương án cục bộ tốt nhất có chứng minh",timeComplexity:"O(N log N)",spaceComplexity:"O(N)",pros:"Rất nhanh, cài gọn",cons:"Dễ sai nếu không chứng minh chặt chẽ",whenToUse:"Khi chứng minh được bằng Exchange Argument / Stay Ahead"},{algorithm:"Quy hoạch động (DP)",coreIdea:"Xét mọi quyết định chuyển trạng thái và lưu tối ưu",timeComplexity:"Thường O(N^2) hoặc O(N·W)",spaceComplexity:"O(N) – O(N·W)",pros:"Luôn đúng ngay cả khi tham lam thất bại",cons:"Tốn thời gian và bộ nhớ hơn",whenToUse:"Khi tồn tại phản ví dụ bác bỏ tham lam (như Coin Change tổng quát, Weighted Interval Scheduling)"}],problemSlugs:["cses-movie-festival","cses-tasks-and-deadlines","hsg-greedy-coin-counterexample","hsg-greedy-exchange-jobs","hsg-greedy-bug-hunt","hsg-greedy-regret-heap","hsg-greedy-huffman-merge","hsg-greedy-min-platforms","hsg-greedy-stick-lengths","hsg-greedy-towers-multiset"]},{topicId:"t-2-5",topicSlug:"bitmask-mitm",version:"1.0.0",tier:"advanced",intro:{problemSolved:"Làm thế nào biểu diễn và thao tác một tập con gồm $\\le 20$ phần tử chỉ trong **1 số nguyên duy nhất** ($O(1)$)? Và khi $N = 40$ khiến vét cạn $O(2^{40}) \\approx 10^{12}$ bị TLE, làm sao giải bài toán tổng tập con trong chưa đầy 0.2 giây?",whyLearn:"Thao tác bit là nền tảng của Fenwick Tree (`i & -i`), Bitmask DP (Phase 5) và SOS DP (Phase 6). Meet in the Middle là vũ khí chuyên trị dải giới hạn kinh điển $22 < N \\le 42$ trong đề thi HSGQG.",whenToUse:["Cần lưu trạng thái đã thăm/đã chọn của $N \\le 20$ đối tượng.","Giới hạn $N \\le 40$ mà $W$ hoặc giá trị quá lớn ($10^9$) khiến Quy hoạch động Knapsack bất khả thi."],problemPatterns:["Duyệt toàn bộ tập con bằng `for (int mask = 0; mask < (1 << n); ++mask)`.","Duyệt mọi tập con `sub` của `mask` trong tổng $O(3^N)$: `for (int sub = mask; sub > 0; sub = (sub - 1) & mask)`.","Meet in the Middle: tách $N$ thành $N_1 = N/2$ và $N_2 = N - N_1$, sinh hai danh sách tổng rồi ghép bằng Binary Search / Two Pointers."]},theory:{glossary:[{term:"Bitmask (Mặt nạ bit)",definition:"Số nguyên không âm mà bit thứ $i$ bằng `1` nếu phần tử $i$ thuộc tập hợp, bằng `0` nếu không thuộc.",example:"mask = 13 = (1101)_2 biểu diễn tập {0, 2, 3}."},{term:"Meet in the Middle (Gặp nhau ở giữa)",definition:"Kỹ thuật chia không gian tìm kiếm mũ $2^N$ thành hai nửa kích thước $2^{N/2}$, giải độc lập hai nửa rồi ghép kết quả."}],intuitionFirst:"Với $N = 40$, số tập con là $2^{40} \\approx 1.1 \\times 10^{12}$ — máy tính chạy mất hàng giờ. Nhưng nếu cắt đôi mảng thành nửa trái 20 phần tử và nửa phải 20 phần tử, mỗi nửa chỉ có $2^{20} \\approx 10^6$ tập con! Ta tính hết mọi tổng $S_L$ của nửa trái và mọi tổng $S_R$ của nửa phải, sắp xếp $S_R$, rồi với mỗi $s \\in S_L$ chỉ cần đếm số lần xuất hiện của $X - s$ trong $S_R$ bằng `equal_range` hoặc Two Pointers!",stepByStepIdea:[{heading:"1. Bộ 6 phép toán Bit bắt buộc thuộc nằm lòng",tier:"foundation",content:"• Kiểm tra bit $i$ có bật không: `(mask >> i) & 1`\n• Bật bit $i$: `mask | (1LL << i)`\n• Tắt bit $i$: `mask & ~(1LL << i)`\n• Đảo bit $i$: `mask ^ (1LL << i)`\n• Bit 1 thấp nhất (lowbit): `mask & (-mask)`\n• Đếm số bit 1 trong GCC C++17: `__builtin_popcount(mask)` (32-bit) / `__builtin_popcountll(mask)` (64-bit)."},{heading:"2. Bẫy ưu tiên toán tử & Tràn dịch bit 1 << 31",tier:"foundation",content:"• Toán tử bit `&`, `|`, `^` có độ ưu tiên THẤP HƠN `==` và `!=`! Viết `if (mask & 1 == 0)` bị hiểu là `mask & (1 == 0)` = 0! **Luôn bọc ngoặc**: `if ((mask & 1) == 0)`.\n• `1 << 31` là Undefined Behavior với `int` 32-bit có dấu -> luôn dùng `1LL << i` khi $i \\ge 30$."},{heading:"3. Thuật toán Meet in the Middle cho CSES 1628",tier:"advanced",content:"1) Chia mảng $A[0..N-1]$ thành nửa trái $L$ ($m = N/2$ phần tử) và nửa phải $R$ ($N - m$ phần tử).\n2) Sinh mảng tổng `sumL` (kích thước $2^m$) và `sumR` (kích thước $2^{N-m}$).\n3) Sắp xếp `sumR` tăng dần (hoặc tối ưu hơn: dùng merge-sort từng bước khi sinh tập con để mảng đã có thứ tự sẵn trong $O(2^{N/2})$!).\n4) Với mỗi $v \\in \\text{sumL}$, cộng thêm số lượng phần tử bằng $X - v$ trong `sumR`."}],concreteWorkedExample:{inputDescription:"A = [1, 2, 3, 2], X = 5. Đếm số tập con có tổng = 5 bằng Meet in the Middle.",walkthrough:"• Nửa trái [1, 2] -> `sumL = [0, 1, 2, 3]`.\n• Nửa phải [3, 2] -> `sumR = [0, 2, 3, 5]` (đã sắp xếp).\n• Ghép từng phần tử $v \\in \\text{sumL}$ tìm $5 - v$ trong `sumR`:\n  - $v=0$: tìm $5$ (1 cách)\n  - $v=1$: tìm $4$ (0 cách)\n  - $v=2$: tìm $3$ (1 cách)\n  - $v=3$: tìm $2$ (1 cách)\n• Tổng cộng: $1 + 0 + 1 + 1 = 3$ tập con (`{3,2}`, `{2,3}`, `{1,2,2}`).",finalResult:"3 tập con có tổng bằng 5."}},simulation:{visualizerType:"trace_table",title:"Mô phỏng Meet in the Middle trên A = [1, 2, 3, 2], X = 5",sampleInput:"Left=[1,2], Right=[3,2], Target X=5",steps:[{stepIndex:0,title:"Sinh tổng nửa trái & nửa phải",explanation:"sumL = [0, 1, 2, 3], sumR = [0, 2, 3, 5].",variables:{sumL:"[0, 1, 2, 3]",sumR:"[0, 2, 3, 5]",ans:0}},{stepIndex:1,title:"Ghép v = 0 -> tìm 5 trong sumR",explanation:"Tìm thấy 1 lần xuất hiện của 5 -> ans = 1.",variables:{v:0,need:5,matchesInR:1,ans:1}},{stepIndex:2,title:"Ghép v = 2 -> tìm 3 trong sumR",explanation:"Tìm thấy 1 lần xuất hiện của 3 -> ans = 2.",variables:{v:2,need:3,matchesInR:1,ans:2}},{stepIndex:3,title:"Ghép v = 3 -> tìm 2 trong sumR -> Hoàn tất",explanation:"Tìm thấy 1 lần xuất hiện của 2 -> ans = 3.",variables:{v:3,need:2,matchesInR:1,ans:3}}]},codeVariants:[{id:"mitm-cses",label:"Meet in the Middle chuẩn C++17 (CSES 1628)",description:"Sinh tổng 2 nửa, sort + Two Pointers ghép trong O(2^(N/2) · N).",cpp17Code:`#include <algorithm>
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
}`,lineAnnotations:[{lines:"30-31",explanation:"reserve() cấp phát sẵn bộ nhớ cho 2^(N/2) phần tử, tránh cấp phát lại nhiều lần."},{lines:"41-42",explanation:"equal_range trả về cặp [lower_bound, upper_bound] đếm chính xác số lần xuất hiện của need."}],keyVariables:[{name:"leftSums, rightSums",role:"Danh sách mọi tổng tập con <= target của nửa trái và nửa phải."}],commonPitfalls:[{bug:"Dùng unordered_map<long long, int> lưu rightSums",whyWrong:"Hash map với 10^6 phần tử tốn rất nhiều RAM, hằng số chậm gấp 5–10 lần vector + sort và dễ bị TLE/MLE.",fix:"Ưu tiên vector + sort + equal_range (hoặc Two Pointers trên cả 2 vector đã sắp xếp)."}]},{id:"bitmask-submasks",label:"Kỹ thuật duyệt mọi tập con của mọi mask trong O(3^N)",description:"Template cốt lõi cho nhiều bài Bitmask & SOS DP.",cpp17Code:`#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    if (!(cin >> n)) return 0;

    long long totalPairs = 0;
    for (int mask = 0; mask < (1 << n); ++mask) {
        for (int sub = mask; ; sub = (sub - 1) & mask) {
            ++totalPairs; // Đếm cặp (sub, mask) thỏa sub ⊆ mask -> lu\xf4n bằng 3^n
            if (sub == 0) break;
        }
    }

    cout << totalPairs << '\\n';
    return 0;
}`,lineAnnotations:[{lines:"13-16",explanation:"Phép (sub - 1) & mask nhảy trực tiếp sang tập con nhỏ hơn kế tiếp của mask trong O(1)."}],keyVariables:[{name:"sub",role:"Tập con thực sự đang duyệt bên trong mask."}],commonPitfalls:[{bug:"Viết for (int sub = mask; sub >= 0; sub = (sub - 1) & mask)",whyWrong:"Khi sub == 0, (0 - 1) & mask = (-1) & mask = mask -> lặp vô hạn!",fix:"Dừng vòng lặp bằng if (sub == 0) break; ngay sau khi xử lý sub == 0."}]}],analysis:{timeComplexity:"O(N · 2^(N/2)) cho Meet in the Middle; O(3^N) cho duyệt mọi submask",timeDerivation:"Mỗi nửa có tối đa M = 2^(N/2) phần tử; sắp xếp và tìm kiếm tốn O(M log M) = O(N · 2^(N/2)). Với submask: mỗi phần tử trong N phần tử có 3 trạng thái (không thuộc mask, thuộc mask không thuộc sub, thuộc cả hai) => tổng chính xác 3^N.",spaceComplexity:"O(2^(N/2))",spaceDerivation:"2^20 × 8 byte ≈ 8 MB cho mỗi nửa — hoàn toàn thoải mái dưới 256 MB.",correctnessProof:"Mọi tập con S của {0..N-1} phân hoạch duy nhất thành S_L ∪ S_R với S_L ⊆ Left và S_R ⊆ Right, và sum(S) = sum(S_L) + sum(S_R).",applicabilityConditions:["20 < N <= 40..44 và bài toán có thể tách thành hai nửa độc lập ghép lại được."],limitationsAndCounterexamples:["Khi N = 60, 2^30 ≈ 10^9 vẫn quá lớn cho Meet in the Middle."]},comparison:[{algorithm:"Quay lui thuần",coreIdea:"Duyệt toàn bộ 2^N tập con",timeComplexity:"O(2^N)",spaceComplexity:"O(N)",pros:"Bộ nhớ cực nhỏ",cons:"Chỉ chạy được N <= 22",whenToUse:"N <= 20"},{algorithm:"Meet in the Middle",coreIdea:"Chia đôi N thành hai nửa N/2 rồi ghép",timeComplexity:"O(N · 2^(N/2))",spaceComplexity:"O(2^(N/2))",pros:"Giải mượt N <= 40 bất kể giá trị A[i] lên đến 10^9",cons:"Tốn RAM O(2^(N/2))",whenToUse:"20 < N <= 42 và tổng mục tiêu quá lớn cho DP Knapsack"}],problemSlugs:["cses-meet-in-the-middle","hsg-bitmask-operator-bug","hsg-bitmask-subset-xor","hsg-mitm-max-sum-mod-m","hsg-bit-popcount-pairs","hsg-mitm-4sum-zero","hsg-submask-count-3n","hsg-bitmask-lights-toggle","hsg-mitm-knapsack-big-w","hsg-bit-single-number-xor"]},{topicId:"t-3-2",topicSlug:"dsu",version:"1.0.0",tier:"advanced",intro:{problemSolved:"Quản lý một tập hợp các phần tử được chia thành nhiều nhóm rời nhau (Connected Components) và hỗ trợ hai thao tác cực nhanh: **hợp nhất hai nhóm** (`unite(u, v)`) và **kiểm tra hai phần tử có cùng nhóm không** (`find(u) == find(v)`).",whyLearn:"DSU chỉ dài khoảng 20 dòng code nhưng chạy gần như $O(1)$ mỗi thao tác ($O(\\alpha(N))$), là xương sống của thuật toán Kruskal tìm Cây khung nhỏ nhất (Phase 4) và vô số bài toán truy vấn đồ thị động ngoại tuyến.",whenToUse:["Thêm cạnh dần dần vào đồ thị vô hướng và hỏi liên thông / số thành phần liên thông / kích thước thành phần lớn nhất.","Thuật toán Kruskal (MST).","Bài toán **xóa cạnh** offline: đảo ngược thứ tự truy vấn thành **thêm cạnh**!"],problemPatterns:["Đếm số thành phần liên thông và kích thước lớn nhất sau mỗi lần thêm cạnh (CSES Road Construction).","Phát hiện chu trình trên đồ thị vô hướng khi thêm cạnh.","DSU đảo ngược thời gian (Offline edge deletion) và DSU có trọng số / 2-coloring (Bipartite DSU)."]},theory:{glossary:[{term:"Path Compression (Nén đường đi)",definition:"Khi tìm gốc `root` của nút $u$, ta gán trực tiếp cha của mọi nút dọc đường đi thành `root`, làm cây phẳng xuống độ cao gần như 1."},{term:"Union by Size / Rank (Gộp theo kích thước)",definition:"Luôn gắn gốc của cây NHỎ HƠN vào dưới gốc của cây LỚN HƠN để chiều cao cây không vượt quá $\\log_2 N$."},{term:"Hàm ngược Ackermann $\\alpha(N)$",definition:"Hàm tăng cực kỳ chậm: với mọi $N \\le 10^{80}$ (số nguyên tử trong vũ trụ), $\\alpha(N) \\le 4$."}],intuitionFirst:"Mỗi nhóm giống như một câu lạc bộ có đúng một đội trưởng (gốc đại diện — root). Muốn biết An và Bình có cùng câu lạc bộ không, ta chỉ cần hỏi 'đội trưởng của An là ai?' và 'đội trưởng của Bình là ai?'. Khi sáp nhập hai câu lạc bộ, câu lạc bộ ít người hơn nhận đội trưởng của câu lạc bộ đông người hơn làm đội trưởng mới; đồng thời mỗi lần ai đó hỏi thăm lên tới đội trưởng, họ nhớ luôn số điện thoại trực tiếp của đội trưởng để lần sau hỏi chỉ tốn đúng 1 bước!",stepByStepIdea:[{heading:"1. Biểu diễn cực gọn bằng 1 mảng duy nhất `parent` (hoặc 2 mảng `parent`, `sz`)",tier:"foundation",content:"Khởi tạo mỗi đỉnh $i$ là một tập riêng: `parent[i] = i`, `sz[i] = 1`.\n• `find(u)`: nếu `parent[u] == u` trả về `u`; ngược lại `return parent[u] = find(parent[u])` (nén đường).\n• `unite(u, v)`: tìm `u = find(u)`, `v = find(v)`. Nếu `u == v` thì đã cùng nhóm (`return false`). Nếu `sz[u] < sz[v]` thì `swap(u, v)`. Gán `parent[v] = u`, `sz[u] += sz[v]`, `return true`."},{heading:"2. Kỹ thuật đảo ngược thời gian cho truy vấn xóa cạnh",tier:"olympiad",content:"DSU thuần không thể tách nhóm (xóa cạnh) nhanh. Nhưng nếu đề bài cho trước toàn bộ danh sách các cạnh sẽ bị phá hủy theo thứ tự $e_1, e_2, \\dots, e_q$, hãy xây DSU từ trạng thái CUỐI CÙNG (các cạnh không bao giờ bị xóa), rồi duyệt ngược từ $e_q$ về $e_1$ để **thêm từng cạnh lại**!"}],concreteWorkedExample:{inputDescription:"5 thành phố, lần lượt xây 3 con đường: (1, 2), (1, 3), (4, 5) (CSES Road Construction).",walkthrough:"• Ban đầu: 5 thành phần, maxSize = 1.\n• Thêm (1, 2): gộp {1} và {2} -> còn 4 thành phần, maxSize = 2.\n• Thêm (1, 3): find(1)=1, find(3)=3 -> gộp {1,2} và {3} -> còn 3 thành phần, maxSize = 3.\n• Thêm (4, 5): gộp {4} và {5} -> còn 2 thành phần, maxSize = 3.",finalResult:"(4, 2), (3, 3), (2, 3)."}},simulation:{visualizerType:"trace_table",title:"Mô phỏng DSU (Union by Size + Path Compression) trên 5 đỉnh",sampleInput:"N = 5, edges = [(1,2), (1,3), (4,5), (3,5)]",steps:[{stepIndex:0,title:"Khởi tạo 5 tập rời nhau",explanation:"Mỗi đỉnh là gốc của chính nó, sz[i] = 1.",variables:{parent:"[1,2,3,4,5]",size:"[1,1,1,1,1]",components:5,maxSz:1}},{stepIndex:1,title:"unite(1, 2)",explanation:"Gắn 2 dưới 1 -> sz[1] = 2, giảm số thành phần còn 4.",variables:{parent:"[1,1,3,4,5]",size:"[2,1,1,1,1]",components:4,maxSz:2}},{stepIndex:2,title:"unite(1, 3)",explanation:"sz[1]=2 >= sz[3]=1 -> gắn 3 dưới 1 -> sz[1]=3, còn 3 thành phần.",variables:{parent:"[1,1,1,4,5]",size:"[3,1,1,1,1]",components:3,maxSz:3}},{stepIndex:3,title:"unite(4, 5)",explanation:"Gắn 5 dưới 4 -> sz[4]=2, còn 2 thành phần.",variables:{parent:"[1,1,1,4,4]",size:"[3,1,1,2,1]",components:2,maxSz:3}},{stepIndex:4,title:"unite(3, 5)",explanation:"find(3)=1 (sz=3), find(5)=4 (sz=2) -> gắn 4 dưới 1 -> sz[1]=5, còn 1 thành phần!",variables:{parent:"[1,1,1,1,4]",size:"[5,1,1,2,1]",components:1,maxSz:5}}]},codeVariants:[{id:"dsu-road-construction",label:"DSU chuẩn C++17 (CSES 1676 Road Construction)",description:"Struct DSU đóng gói sạch, kết hợp Path Compression + Union by Size.",cpp17Code:`#include <algorithm>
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
}`,lineAnnotations:[{lines:"14",explanation:"std::iota gán nhanh parent[i] = i cho toàn bộ vector."},{lines:"24",explanation:"Kiểm tra u == v rất quan trọng: nếu bỏ qua, sz[u] sẽ bị nhân đôi sai và components giảm oan!"}],keyVariables:[{name:"parent[u]",role:"Cha trực tiếp của u trong cây đại diện."},{name:"sz[u]",role:"Kích thước thành phần liên thông (chính xác tại các nút gốc)."}],commonPitfalls:[{bug:"Quên kiểm tra if (u == v) return false; trước khi cộng sz[u] += sz[v]",whyWrong:"Khi hợp nhất 2 đỉnh đã cùng nhóm, parent[u] = u không hỏng cấu trúc nhưng sz[u] tăng gấp đôi và components giảm sai!",fix:"Luôn đặt if (u == v) return false; ngay sau khi gọi find(u), find(v)."}]},{id:"dsu-rollback-info",label:"DSU hỗ trợ Hoàn tác (Rollback DSU — không nén đường)",description:"Dùng Union by Size + stack lịch sử để hoàn tác phép unite trong O(log N) cho các bài Olympic.",cpp17Code:`#include <iostream>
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
        while (parent[u] != u) u = parent[u]; // Kh\xf4ng n\xe9n đường để rollback được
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
}`,lineAnnotations:[{lines:"16-19",explanation:"Bỏ nén đường để giữ nguyên cây khi cần quay lui; độ sâu vẫn đảm bảo <= log2(N) nhờ Union by Size."}],keyVariables:[{name:"history",role:"Ngăn xếp lưu thay đổi của mỗi thao tác unite để hoàn tác O(1)."}],commonPitfalls:[{bug:"Vừa nén đường vừa dùng RollbackDSU",whyWrong:"Nén đường sửa nhiều nút cha khiến không khôi phục được chỉ bằng 1 mục history.",fix:"RollbackDSU chỉ dùng Union by Size (O(log N) mỗi thao tác)."}]}],analysis:{timeComplexity:"O(α(N)) amortized mỗi thao tác find/unite (gần như O(1))",timeDerivation:"Tarjan (1975) chứng minh kết hợp Path Compression + Union by Size cho M thao tác trên N phần tử tốn O(M · α(N)).",spaceComplexity:"O(N)",spaceDerivation:"Hai mảng nguyên kích thước N+1.",correctnessProof:"Mỗi tập rời nhau được biểu diễn bởi một cây có gốc duy nhất. Mọi phép nén đường giữ nguyên gốc đại diện; phép unite nối 2 gốc khác nhau thành 1 cây duy nhất.",applicabilityConditions:["Quan hệ tương đương (phản xạ, đối xứng, bắc cầu), thêm cạnh không xóa online."],limitationsAndCounterexamples:["Không trả lời trực tiếp được truy vấn xóa cạnh online (nếu cần xóa cạnh online thực sự, phải dùng Link-Cut Tree hoặc Offline Dynamic Connectivity với Segment Tree theo thời gian + Rollback DSU)."]},comparison:[{algorithm:"DSU",coreIdea:"Cây đại diện + nén đường + gộp theo kích thước",timeComplexity:"O(α(N))",spaceComplexity:"O(N)",pros:"Nhanh nhất cho liên thông động chỉ thêm cạnh",cons:"Không hỗ trợ tìm đường đi cụ thể giữa u và v",whenToUse:"Kruskal, đếm thành phần liên thông khi thêm cạnh, offline xóa cạnh"},{algorithm:"DFS / BFS",coreIdea:"Duyệt toàn đồ thị từ đầu",timeComplexity:"O(V + E) mỗi lần duyệt",spaceComplexity:"O(V + E)",pros:"Tìm được đường đi thực sự giữa u và v",cons:"Quá chậm nếu đồ thị thay đổi sau mỗi truy vấn",whenToUse:"Đồ thị tĩnh cần tìm đường đi hoặc cây DFS"}],problemSlugs:["cses-road-construction","cses-road-reparation","cf-roads-not-only-in-berland","hsg-dsu-offline-delete","hsg-dsu-bug-hunt-size","hsg-dsu-bipartite-check","hsg-dsu-next-unpainted","hsg-dsu-weighted-diff","hsg-dsu-grid-islands","hsg-dsu-minimum-max-edge"]},{topicId:"t-3-4",topicSlug:"fenwick-tree",version:"1.0.0",tier:"advanced",intro:{problemSolved:"Khi mảng vừa có thao tác **cập nhật giá trị tại một vị trí $A[i] \\mathrel{+}= \\Delta$**, vừa có thao tác **truy vấn tổng đoạn $[L, R]$** xen kẽ nhau, Prefix Sum tốn $O(N)$ mỗi lần cập nhật. Fenwick Tree (Binary Indexed Tree — BIT) thực hiện CẢ HAI thao tác trong chỉ **$O(\\log N)$** với đúng 10 dòng code!",whyLearn:"BIT là cấu trúc dữ liệu được yêu thích nhất trong phòng thi HSGQG khi bài toán chỉ cần tổng tiền tố / đếm nghịch thế / tối ưu LIS: tốc độ thực tế nhanh gấp 3–4 lần Segment Tree, bộ nhớ đúng $N$ ô và gần như không thể viết sai.",whenToUse:["Cập nhật điểm (Point Update) + Truy vấn tổng đoạn (Range Sum Query).","Đếm số cặp nghịch thế (Inversion Count) kết hợp Rời rạc hóa.","Tìm phần tử nhỏ thứ $K$ trong tập động (Walk on BIT / Binary Lifting trên BIT trong $O(\\log N)$)."],problemPatterns:["Dynamic Range Sum Queries (CSES 1648).","Đếm số cặp $(i < j)$ có $A[i] > A[j]$.","Euler Tour + BIT cho truy vấn cây con."]},theory:{glossary:[{term:"lowbit(i) = i & (-i)",definition:"Giá trị của bit `1` thấp nhất trong biểu diễn nhị phân của số nguyên dương $i$ (dựa trên biểu diễn số bù 2 trong C++).",example:"12 = (1100)_2 -> lowbit(12) = (0100)_2 = 4."},{term:"Trách nhiệm của nút bit[i]",definition:"Ô `bit[i]` lưu tổng của đúng `lowbit(i)` phần tử kết thúc tại $i$: $\\text{bit}[i] = \\sum_{k = i - \\text{lowbit}(i) + 1}^{i} A[k]$."}],intuitionFirst:"Mọi số nguyên dương $i$ đều tách được duy nhất thành tổng các lũy thừa của 2. Ví dụ $13 = 8 + 4 + 1$: do đó tổng tiền tố $[1..13]$ được ghép từ đúng **3 đoạn rời nhau**: $[1..8]$ (lưu tại `bit[8]`), $[9..12]$ (lưu tại `bit[12]`) và $[13..13]$ (lưu tại `bit[13]`). Để đi từ `13` về `0`, ta chỉ việc bóc dần bit 1 thấp nhất: $13 \\to 12 \\to 8 \\to 0$ (tối đa $\\log_2 N$ bước)! Ngược lại, khi cập nhật vị trí $i$, ta cộng dần `lowbit(i)` để cập nhật mọi đoạn cấp trên chứa $i$: $5 \\to 6 \\to 8 \\to 16 \\dots$",stepByStepIdea:[{heading:"1. Quy tắc 1-based BẮT BUỘC",tier:"foundation",content:"Fenwick Tree **BẮT BUỘC đánh chỉ số từ 1 đến $N$**! Nếu gọi `add(0, val)` thì `0 & (-0) == 0`, vòng lặp `for (int i = idx; i <= n; i += i & -i)` sẽ **lặp vô hạn**!"},{heading:"2. Hai hàm cốt lõi chỉ 6 dòng",tier:"foundation",content:"• `add(idx, delta)`: `for (; idx <= n; idx += idx & -idx) bit[idx] += delta;`\n• `prefixSum(idx)`: `for (; idx > 0; idx -= idx & -idx) sum += bit[idx];`\n• `rangeSum(l, r) = prefixSum(r) - prefixSum(l - 1)`."},{heading:"3. Binary Lifting (Walk on BIT) tìm vị trí nhỏ nhất có tổng >= K trong O(log N)",tier:"olympiad",content:"Thay vì chặt nhị phân bên ngoài gọi `prefixSum` tốn $O(\\log^2 N)$, ta nhảy trực tiếp từ bit cao nhất $2^{\\lfloor \\log_2 N \\rfloor}$ xuống $2^0$: nếu `pos + step <= n` và `bit[pos + step] < K` thì tiến sang phải `pos += step; K -= bit[pos];`. Tổng thời gian chỉ $O(\\log N)$!"}],concreteWorkedExample:{inputDescription:"Mảng A = [3, 2, 4, 5, 1, 1, 5, 3] (1-based). Tính tổng tiền tố đến vị trí 7.",walkthrough:"• `7 = (111)_2`: cộng `bit[7]` (đoạn [7..7] = 5), nhảy $7 - 1 = 6$.\n• `6 = (110)_2`: cộng `bit[6]` (đoạn [5..6] = 2), nhảy $6 - 2 = 4$.\n• `4 = (100)_2`: cộng `bit[4]` (đoạn [1..4] = 14), nhảy $4 - 4 = 0$ -> Dừng.\n• Kết quả: $5 + 2 + 14 = 21$.",finalResult:"prefixSum(7) = 21 chỉ sau 3 bước nhảy."}},simulation:{visualizerType:"trace_table",title:"Mô phỏng truy vấn prefixSum(7) và cập nhật add(5, +3) trên Fenwick Tree (N = 8)",sampleInput:"N = 8, Query prefixSum(7) & Update add(5, +3)",steps:[{stepIndex:0,title:"prefixSum(7): Đứng tại i = 7 (111_2)",explanation:"lowbit(7)=1 -> lấy bit[7] (đoạn [7..7]), nhảy sang i = 7 - 1 = 6.",variables:{op:"QUERY",i:7,binary:"111",lowbit:1,segment:"[7..7]"}},{stepIndex:1,title:"prefixSum(7): Nhảy tới i = 6 (110_2)",explanation:"lowbit(6)=2 -> lấy bit[6] (đoạn [5..6]), nhảy sang i = 6 - 2 = 4.",variables:{op:"QUERY",i:6,binary:"110",lowbit:2,segment:"[5..6]"}},{stepIndex:2,title:"prefixSum(7): Nhảy tới i = 4 (100_2) -> i = 0",explanation:"lowbit(4)=4 -> lấy bit[4] (đoạn [1..4]), i = 0 kết thúc!",variables:{op:"QUERY",i:4,binary:"100",lowbit:4,segment:"[1..4]"}},{stepIndex:3,title:"add(5, +3): Cập nhật chuỗi cha chứa 5",explanation:"5 (101) -> +1 thành 6 (110) -> +2 thành 8 (1000) -> dừng vì 8+8 > 8.",variables:{op:"UPDATE",path:"5 -> 6 -> 8",delta:"+3",nodesTouched:3}}]},codeVariants:[{id:"bit-dynamic-range-sum",label:"Fenwick Tree chuẩn C++17 (CSES 1648 Dynamic Range Sum Queries)",description:"Hỗ trợ gán giá trị mới A[k] = u và tính tổng đoạn [a, b] trong O(log N).",cpp17Code:`#include <iostream>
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
            fw.add(k, u - a[k]); // Chuyển g\xe1n mới th\xe0nh cộng hiệu delta
            a[k] = u;
        } else {
            int l, r;
            cin >> l >> r;
            cout << fw.rangeSum(l, r) << '\\n';
        }
    }
    return 0;
}`,lineAnnotations:[{lines:"51-52",explanation:"Để gán A[k] = u trên BIT, phải truyền độ chênh lệch delta = u - a[k] và cập nhật lại a[k] = u."}],keyVariables:[{name:"bit",role:"Mảng cây chỉ số nhị phân 1-based kích thước n + 1."}],commonPitfalls:[{bug:"Gọi fw.add(0, delta) do nhầm mảng 0-based",whyWrong:"0 & (-0) == 0 dẫn đến vòng lặp vô hạn (TLE)!",fix:"Luôn dịch chỉ số sang 1-based (idx >= 1)."},{bug:"Truyền trực tiếp u thay vì u - a[k] khi đề yêu cầu gán A[k] = u",whyWrong:"BIT cộng dồn thêm u vào giá trị cũ thay vì thay thế.",fix:"Lưu kèm mảng a[] hiện tại và cộng hiệu u - a[k]."}]},{id:"bit-inversions",label:"Ứng dụng BIT + Rời rạc hóa: Đếm số cặp nghịch thế trong O(N log N)",description:"Nén giá trị tới 10^9 về [1..N] rồi đếm số phần tử đứng trước lớn hơn A[i].",cpp17Code:`#include <algorithm>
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
        // Số phần tử đ\xe3 xuất hiện c\xf3 gi\xe1 trị > a[i] = tổng đ\xe3 ch\xe8n (i) - số <= a[i]
        inversions += i - query(id);
        add(id, 1);
    }

    cout << inversions << '\\n';
    return 0;
}`,lineAnnotations:[{lines:"15-17",explanation:"Rời rạc hóa mảng a về miền [1..m] để dùng làm chỉ số BIT."},{lines:"34",explanation:"Ở bước i (đã có i phần tử trước đó), query(id) đếm số phần tử <= a[i]; lấy i - query(id) ra số phần tử > a[i]."}],keyVariables:[{name:"inversions",role:"Số cặp nghịch thế (có thể tới N*(N-1)/2 -> bắt buộc dùng long long!)."}],commonPitfalls:[{bug:"Dùng int cho biến inversions",whyWrong:"Khi mảng giảm dần với N = 2×10^5, số nghịch thế là ~2×10^10 > 2^31.",fix:"Luôn dùng long long cho kết quả đếm cặp."}]}],analysis:{timeComplexity:"O(log N) cho add & query; O(N log N) xây dựng (hoặc O(N) build tuyến tính)",timeDerivation:"Mỗi bước query tắt ít nhất 1 bit 1; mỗi bước add đẩy bit 1 lên vị trí cao hơn -> tối đa ⌊log2 N⌋ + 1 bước.",spaceComplexity:"O(N)",spaceDerivation:"Chính xác N + 1 phần tử — gọn hơn 4 lần so với Segment Tree.",correctnessProof:"Với mọi j và mọi x ∈ (j - lowbit(j), j], quá trình x -> x + lowbit(x) chắc chắn đi qua j (vì cộng lowbit(x) không bao giờ vượt qua bit 1 cao hơn tại vị trí lowbit(j) mà chỉ có thể chạm đúng nó).",applicabilityConditions:["Phép toán kết hợp và có phần tử nghịch đảo (cộng/trừ, XOR) cho truy vấn [L, R]."],limitationsAndCounterexamples:["Không hỗ trợ truy vấn Min/Max trên đoạn [L, R] tùy ý (chỉ làm được Min/Max tiền tố [1, R] khi cập nhật chỉ giảm/chỉ tăng). Với RMQ động tổng quát, dùng Segment Tree!"]},comparison:[{algorithm:"Fenwick Tree (BIT)",coreIdea:"Phân rã tiền tố theo bit thấp nhất lowbit",timeComplexity:"O(log N) (hằng số cực nhỏ)",spaceComplexity:"O(N)",pros:"Code 10 dòng, nhanh nhất, tốn ít RAM nhất",cons:"Khó mở rộng sang phép toán không có nghịch đảo (RMQ, Max Subarray Sum)",whenToUse:"Range Sum, Inversion Count, LIS, Euler Tour Sum"},{algorithm:"Segment Tree",coreIdea:"Cây nhị phân phân đoạn tổng quát",timeComplexity:"O(log N) (hằng số ~3x BIT)",spaceComplexity:"O(4N)",pros:"Xử lý mọi phép toán kết hợp và Lazy Propagation phức tạp",cons:"Code dài hơn, tốn 4N bộ nhớ",whenToUse:"RMQ động, Range Assign + Add, Max Subarray Sum trên đoạn"}],problemSlugs:["cses-dynamic-range-sum","cses-range-update-queries","hsg-bit-inversion-count","hsg-bit-zero-index-bug","hsg-bit-kth-order-walk","cses-subtree-queries","hsg-bit-2d-sum","hsg-bit-range-add-range-sum","hsg-bit-lis-count","hsg-bit-offline-distinct"]},{topicId:"t-3-6",topicSlug:"segment-tree-lazy",version:"1.0.0",tier:"advanced",intro:{problemSolved:"Khi bài toán yêu cầu vừa **cập nhật cả một đoạn dài $[L, R]$** (ví dụ: cộng thêm $X$ vào mọi phần tử trong $[L, R]$, hoặc gán toàn đoạn bằng $X$), vừa **truy vấn trên đoạn $[U, V]$** (tổng, min, max) xen kẽ nhau với $N, Q \\le 2 \\times 10^5$, việc cập nhật từng lá tốn $O(N \\log N)$ mỗi lệnh là quá chậm. **Lazy Propagation (Cập nhật lười)** giải quyết cả hai trong $O(\\log N)$!",whyLearn:"Segment Tree + Lazy Propagation là cấu trúc dữ liệu 'vạn năng' số 1 trong kỳ thi HSGQG: làm nền trực tiếp cho Heavy-Light Decomposition (Phase 6), tối ưu Quy hoạch động (Phase 5) và Sweep Line tính diện tích hình chữ nhật.",whenToUse:["Cập nhật đoạn (Range Add / Range Set) kết hợp Truy vấn đoạn (Range Sum / Min / Max).","Cần ghép thông tin phức tạp giữa hai nửa (ví dụ: tổng đoạn con liên tiếp lớn nhất trong $[L, R]$).","Tìm vị trí đầu tiên trên cây thỏa điều kiện (Walk on Segment Tree) trong $O(\\log N)$."],problemPatterns:["Range Add + Range Sum / Range Min.","Range Assign + Range Add + Range Sum (CSES 1735 Range Updates and Sums).","Walk on Segment Tree (Tìm phần tử đầu tiên $\\ge X$ trong đoạn $[L, R]$)."]},theory:{glossary:[{term:"Nút cây phân đoạn (Segment Node)",definition:"Mỗi nút `id` quản lý một đoạn $[l, r]$. Nếu $l < r$, nó chia thành con trái `2*id` quản lý $[l, mid]$ và con phải `2*id+1` quản lý $[mid+1, r]$."},{term:"Nhãn lười (Lazy Tag)",definition:"Thông tin cập nhật đã áp dụng xong cho giá trị tổng hợp của nút `id`, nhưng CHƯA truyền xuống các nút con bên dưới nó."},{term:"Push Down (Đẩy lười)",definition:"Thao tác chuyển nhãn lười từ nút cha `id` xuống 2 con `2*id` và `2*id+1` ngay trước khi ta đi sâu xuống con, rồi xóa sạch nhãn lười ở cha."}],intuitionFirst:"Hãy tưởng tượng bạn là hiệu trưởng muốn thưởng cho toàn bộ khối 11 mỗi học sinh 10 điểm. Thay vì gõ cửa từng em trong 500 học sinh, bạn chỉ ghi lên bảng thông báo của **Khối 11**: '+10 điểm' (gắn Lazy Tag) và cập nhật tổng điểm của Khối 11 tăng thêm `500 × 10`. Chỉ khi nào có ai hỏi cụ thể điểm của lớp 11A1, trưởng khối mới đọc thông báo '+10' đó chuyển xuống cho 11A1 và 11A2 rồi xóa thông báo ở cấp khối! Nhờ vậy mọi cập nhật chỉ chạm tối đa $O(\\log N)$ nút trên cây.",stepByStepIdea:[{heading:"1. Bất biến quan trọng nhất của Lazy Propagation",tier:"foundation",content:"Tại mọi thời điểm: `tree[id]` PHẢI LUÔN lưu giá trị ĐÚNG của đoạn `[l, r]` (đã tính cả `lazy[id]`), còn `lazy[id]` là phần nợ chưa báo cho 2 con.\nKhi một hàm `apply(id, l, r, val)` cập nhật trực tiếp lên nút `id`: nó vừa cập nhật `tree[id] += val * (r - l + 1)` vừa cộng dồn `lazy[id] += val`. Nhờ vậy ta chỉ cần gọi `push(id, l, r)` trước khi rẽ nhánh xuống con trái/con phải!"},{heading:"2. Kết hợp hai phép cập nhật: Range Assign + Range Add (CSES 1735)",tier:"olympiad",content:"Đặt hai nhãn `lazySet` (kèm cờ `hasSet`) và `lazyAdd`. Quy tắc thứ tự áp dụng lên một nút:\n• Khi nhận lệnh **SET = v**: ghi đè toàn bộ quá khứ -> `hasSet = true; lazySet = v; lazyAdd = 0;` và `tree[id] = v * len`.\n• Khi nhận lệnh **ADD = v**: nếu đang có `hasSet`, có thể cộng trực tiếp vào `lazySet += v` (hoặc giữ riêng `lazyAdd += v`, khi `push` thì đẩy `SET` trước rồi đẩy `ADD` sau!). Nguyên tắc: luôn viết 1 hàm `applySet` và `applyAdd` duy nhất để không bao giờ nhầm thứ tự."}],concreteWorkedExample:{inputDescription:"Mảng A = [2, 3, 1, 1, 5, 3] (1-based). Cộng +2 vào đoạn [2, 5], sau đó hỏi tổng [3, 6].",walkthrough:"• Cập nhật +2 trên [2, 5]: gốc [1..6] tách xuống [1..3] (cập nhật nút [2..2] và [3..3]) và [4..6] (cập nhật nút [4..5] — gắn `lazy = +2`, `tree += 2*2 = +4`, KHÔNG đi sâu xuống lá 4 và 5!).\n• Truy vấn [3, 6]: khi đi qua nút [4..5] khớp trọn trong [3, 6], trả thẳng `tree[4..5]` mà vẫn chưa cần push! Kết quả: `(1+2) + (1+2) + (5+2) + 3 = 16`.",finalResult:"Tổng đoạn [3, 6] sau cập nhật = 16."}},simulation:{visualizerType:"segment_tree",title:"Mô phỏng Segment Tree + Lazy Propagation trên mảng [2, 3, 1, 5]",sampleInput:"A = [2, 3, 1, 5], Update Add([1..2], +4), Query Sum([2..3])",steps:[{stepIndex:0,title:"Khởi tạo cây Segment Tree",explanation:"Nút gốc [1..4]=11; con trái [1..2]=5; con phải [3..4]=6; lá = [2, 3, 1, 5].",variables:{"node[1..4]":"sum=11, lazy=0","node[1..2]":"sum=5, lazy=0","node[3..4]":"sum=6, lazy=0"},arrayState:[{index:1,value:2,highlight:"default"},{index:2,value:3,highlight:"default"},{index:3,value:1,highlight:"default"},{index:4,value:5,highlight:"default"}]},{stepIndex:1,title:"Update Add([1..2], +4) -> Dừng ngay tại nút [1..2]!",explanation:"Đoạn [1..2] nằm trọn trong truy vấn: cập nhật sum[1..2] += 4*2 = 13, gắn lazy[1..2] = +4, KHÔNG xuống lá 1, 2! Kéo lên sum[1..4] = 19.",variables:{"node[1..4]":"sum=19, lazy=0","node[1..2]":"sum=13, lazy=+4","leaves[1,2]":"chưa đổi (2, 3)"},arrayState:[{index:1,value:"2 (+4 lazy)",highlight:"window"},{index:2,value:"3 (+4 lazy)",highlight:"window"},{index:3,value:1,highlight:"default"},{index:4,value:5,highlight:"default"}]},{stepIndex:2,title:"Query Sum([2..3]) -> Push Down từ [1..2] xuống lá!",explanation:"Vì cần truy vấn đúng lá 2, nút [1..2] đẩy lazy=+4 xuống lá 1 (2→6) và lá 2 (3→7), xóa lazy[1..2]=0.",variables:{pushDown:"[1..2] -> lá 1 (=6) & lá 2 (=7)","lazy[1..2]":0,"Sum[2..3]":"7 + 1 = 8"},arrayState:[{index:1,value:6,highlight:"sorted"},{index:2,value:7,highlight:"found"},{index:3,value:1,highlight:"found"},{index:4,value:5,highlight:"default"}]}]},codeVariants:[{id:"segtree-lazy-add-set",label:"Segment Tree Lazy: Range Add + Range Assign + Range Sum (CSES 1735)",description:"Template đầy đủ, an toàn tuyệt đối cho cả cộng đoạn lẫn gán đoạn.",cpp17Code:`#include <iostream>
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
        lazyAdd[id] = 0; // G\xe1n đoạn x\xf3a sạch mọi lệnh cộng trước đ\xf3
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
}`,lineAnnotations:[{lines:"29-40",explanation:"Tách riêng applySet và applyAdd giúp không bao giờ nhầm lẫn tương tác giữa gán đoạn và cộng đoạn."},{lines:"66, 78",explanation:"Sau khi cập nhật 2 con, luôn kéo lại tree[id] = tree[2*id] + tree[2*id+1]."}],keyVariables:[{name:"tree[id]",role:"Tổng hiện tại chính xác của đoạn [l, r]."},{name:"hasSet[id], lazySet[id], lazyAdd[id]",role:"Trạng thái nhãn lười chưa đẩy xuống con."}],commonPitfalls:[{bug:"Quên gọi push(id, l, r) bên trong hàm query()",whyWrong:"Khi truy vấn đi sâu vào con của nút đang giữ nhãn lười, giá trị con chưa được cập nhật -> trả về sai!",fix:"Luôn gọi push(id, l, r) ở cả update lẫn query trước khi rẽ nhánh xuống con."},{bug:"Khai báo mảng tree kích thước 2*n thay vì 4*n",whyWrong:"Cây đệ quy có chỉ số nút lá tối đa có thể đạt ~4*n khi n không phải lũy thừa của 2 -> Out-of-bounds crash!",fix:"Luôn cấp phát 4 * n + 5 cho Segment Tree đệ quy."}]},{id:"segtree-iterative-rmq",label:"Segment Tree lặp cực nhẹ (Point Update + Range Min — CSES 1647/1649)",description:"Không đệ quy, bộ nhớ chỉ 2*N, hằng số nhanh gần ngang BIT.",cpp17Code:`#include <algorithm>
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
}`,lineAnnotations:[{lines:"15-17",explanation:"Segment Tree Bottom-Up: lá nằm ở [n..2n-1], nút cha của i là i>>1."}],keyVariables:[{name:"seg",role:"Mảng cây kích thước 2*n."}],commonPitfalls:[{bug:"Dùng nửa khoảng [l, r) nhưng quên truyền b thay vì b-1 ở biên phải",whyWrong:"Truy vấn 1-based [a, b] tương đương 0-based nửa khoảng [a - 1, b).",fix:"Ghi rõ chú thích [l, r) ngay đầu hàm query."}]}],analysis:{timeComplexity:"Build O(N); Update & Query O(log N)",timeDerivation:"Mỗi tầng cây phân đoạn chỉ có tối đa 2 nút bị cắt dở dang (nút biên trái và biên phải của [ql, qr]), nên tổng số nút đi qua tối đa là 4 · log2(N) = O(log N).",spaceComplexity:"O(4N) cho đệ quy; O(2N) cho lặp",spaceDerivation:"Chiều cao cây ⌈log2 N⌉ + 1 dẫn tới chỉ số nút lớn nhất < 4N.",correctnessProof:"Mỗi đoạn [ql, qr] phân hoạch thành hợp rời các nút chuẩn trên cây. Nhờ bất biến tree[id] luôn phản ánh đầy đủ cả lazy[id] và push() được gọi trước mọi lần đi xuống, kết quả ghép từ các nút chuẩn luôn bằng giá trị thật trên mảng.",applicabilityConditions:["Phép toán truy vấn có tính kết hợp (associative) và phép cập nhật đoạn phân phối hợp lệ lên giá trị tổng hợp nút."],limitationsAndCounterexamples:["Cập nhật 'gán A[i] = A[i] % X' hoặc 'căn bậc 2 từng phần tử' không đẩy lười tuyến tính đơn giản được -> phải dùng Segment Tree Beats hoặc dừng khi max(node) <= 1."]},comparison:[{algorithm:"Segment Tree + Lazy",coreIdea:"Chia đoạn nhị phân + trì hoãn đẩy cập nhật",timeComplexity:"O(log N) cho cả Range Update & Range Query",spaceComplexity:"O(4N)",pros:"Đa năng nhất, giải quyết gần như mọi bài truy vấn đoạn",cons:"Code dài (~70 dòng), dễ lỗi ở hàm push nếu không theo chuẩn",whenToUse:"Range Set/Add + Range Min/Max/Sum, HLD, Walk on Tree"},{algorithm:"Sparse Table",coreIdea:"Tiền xử lý lũy thừa 2^k",timeComplexity:"Build O(N log N), Query O(1)",spaceComplexity:"O(N log N)",pros:"Query O(1) cực nhanh cho Min/Max/GCD",cons:"Không hỗ trợ cập nhật",whenToUse:"RMQ hoàn toàn tĩnh với Q rất lớn (> 10^6)"}],problemSlugs:["cses-range-updates-sums","cses-static-range-min","cf-xenia-bit-operations","hsg-segtree-max-subarray","hsg-segtree-lazy-bug-hunt","hsg-segtree-walk-first-ge","hsg-segtree-range-min-add","hsg-segtree-brackets-query","hsg-segtree-sweep-area","cses-range-update-queries"]}],C=[{topicId:"t-4-2",topicSlug:"dfs-bfs-components",version:"1.0.0",tier:"foundation",intro:{problemSolved:"Khám phá cấu trúc của một đồ thị $V$ đỉnh, $E$ cạnh: tìm xem từ $S$ có đi được đến $T$ không, đếm số thành phần liên thông, tìm **đường đi ngắn nhất theo số cạnh** (BFS), kiểm tra đồ thị hai phía (2-coloring) và phát hiện chu trình.",whyLearn:"DFS và BFS là hai viên gạch nền tảng của toàn bộ Lý thuyết Đồ thị. Mọi thuật toán nâng cao sau này — Euler Tour, LCA, Topo Sort, Tarjan SCC, Dinic Max Flow — đều xây trực tiếp trên khung của DFS và BFS.",whenToUse:["Cần tìm đường đi ngắn nhất trên đồ thị **không trọng số** (hoặc lưới 2D đi 4 hướng) $\\Rightarrow$ dùng **BFS**.","Cần duyệt cây, phân tích cấu trúc chu trình, tính kích thước cây con, kiểm tra liên thông $\\Rightarrow$ dùng **DFS**.","Đồ thị có trọng số chỉ gồm `0` và `1` $\\Rightarrow$ dùng **0-1 BFS** với `std::deque` trong $O(V + E)$."],problemPatterns:["Đếm số phòng/đảo trên lưới 2D (CSES Counting Rooms) và tìm đường thoát mê cung (CSES Labyrinth).","Kiểm tra đồ thị hai phía / chia 2 đội không có cặp đối thủ (CSES Building Teams).","Truy vết đường đi ngắn nhất bằng mảng `parent[]`."]},theory:{glossary:[{term:"Danh sách kề (Adjacency List)",definition:"`vector<vector<int>> adj(n + 1)` lưu với mỗi đỉnh $u$ danh sách các đỉnh kề với $u$. Tốn bộ nhớ $O(V + E)$."},{term:"Đồ thị hai phía (Bipartite Graph)",definition:"Đồ thị có thể tô 2 màu `{0, 1}` cho mọi đỉnh sao cho không có cạnh nào nối 2 đỉnh cùng màu (tương đương: không chứa chu trình độ dài lẻ)."},{term:"BFS Wavefront (Duyệt theo tầng khoảng cách)",definition:"Hàng đợi `queue` của BFS luôn chứa các đỉnh theo thứ tự khoảng cách không giảm $d, d, \\dots, d+1, d+1$. Nhờ đó lần ĐẦU TIÊN chạm tới đỉnh $v$ chắc chắn là đường đi ngắn nhất!"}],intuitionFirst:"Hãy tưởng tượng bạn đứng giữa mê cung:\n• **DFS** giống như đi sâu hết một hành lang cho tới khi gặp ngõ cụt rồi mới quay lại ngã rẽ gần nhất để rẽ nhánh khác (dùng Ngăn xếp / Đệ quy).\n• **BFS** giống như thả một giọt nước loang đều thành từng vòng sóng đồng tâm: đầu tiên thăm tất cả các phòng cách 1 bước, rồi mới tới tất cả các phòng cách 2 bước, 3 bước... Vì loang đều theo từng vòng, phòng nào sóng chạm tới trước CHẮC CHẮN gần hơn!",stepByStepIdea:[{heading:"1. Khung chuẩn BFS tìm đường đi ngắn nhất & truy vết",tier:"foundation",content:"1) Khởi tạo `dist(n + 1, -1)`, `parent(n + 1, -1)`.\n2) Gán `dist[start] = 0`, đẩy `start` vào `queue<int> q`.\n3) Chừng nào `!q.empty()`: lấy `u = q.front(); q.pop();`. Với mọi `v` kề `u`: nếu `dist[v] == -1`, **ĐÁNH DẤU NGAY** `dist[v] = dist[u] + 1; parent[v] = u; q.push(v);`.\n4) Truy vết ngược từ `target` về `start` theo `parent[]` rồi `reverse`."},{heading:"2. Lỗi kinh điển trong BFS: Đánh dấu visited khi pop thay vì khi push!",tier:"foundation",content:"Nếu bạn chỉ đánh dấu `vis[u] = true` lúc `pop()` ra khỏi queue thay vì lúc `push()`, cùng một đỉnh $v$ có thể bị đẩy vào hàng đợi hàng nghìn lần bởi nhiều đỉnh cha cùng tầng $\\Rightarrow$ bùng nổ thành $O(V \\cdot E)$ gây TLE và MLE!"},{heading:"3. Kiểm tra đồ thị hai phía (2-Coloring) bằng BFS/DFS",tier:"advanced",content:"Tô màu `color[start] = 0`. Khi đi từ `u` sang đỉnh kề `v`:\n• Nếu `v` chưa tô màu (`-1`): gán `color[v] = color[u] ^ 1` và duyệt tiếp.\n• Nếu `color[v] == color[u]`: phát hiện mâu thuẫn (chu trình lẻ) $\\Rightarrow$ kết luận `IMPOSSIBLE`!\nLưu ý: Đồ thị có thể **không liên thông**, phải chạy vòng `for (int i = 1; i <= n; ++i)` cho mọi đỉnh chưa thăm!"}],concreteWorkedExample:{inputDescription:"Đồ thị vô hướng 5 đỉnh, các cạnh (1,2), (1,3), (2,4), (3,4), (4,5). Tìm đường ngắn nhất từ 1 đến 5 bằng BFS.",walkthrough:"• Tầng 0: `q = [1]`, `dist[1] = 0`.\n• Pop 1 -> thăm 2, 3 (`dist[2]=1, dist[3]=1`, `parent=1`), `q = [2, 3]`.\n• Pop 2 -> thăm 4 (`dist[4]=2, parent[4]=2`), `q = [3, 4]`.\n• Pop 3 -> 4 đã thăm -> bỏ qua.\n• Pop 4 -> thăm 5 (`dist[5]=3, parent[5]=4`).\n• Truy vết ngược: `5 <- 4 <- 2 <- 1` -> đường đi `1 -> 2 -> 4 -> 5` (3 cạnh).",finalResult:"Độ dài ngắn nhất = 3 cạnh (4 đỉnh: 1 -> 2 -> 4 -> 5)."}},simulation:{visualizerType:"graph_traversal",title:"Mô phỏng BFS từng tầng tìm đường ngắn nhất 1 -> 5",sampleInput:"V = 5, E = {(1,2),(1,3),(2,4),(3,4),(4,5)}, Start = 1",steps:[{stepIndex:0,title:"Khởi tạo: Đẩy đỉnh 1 vào Queue",explanation:"dist[1] = 0, các đỉnh khác = ∞.",variables:{queue:"[1]",current:1,dist1:0,dist5:"∞"},graphState:{nodes:[{id:"1",x:70,y:110,dist:0,state:"current"},{id:"2",x:190,y:50,dist:"∞",state:"unvisited"},{id:"3",x:190,y:170,dist:"∞",state:"unvisited"},{id:"4",x:310,y:110,dist:"∞",state:"unvisited"},{id:"5",x:430,y:110,dist:"∞",state:"unvisited"}],edges:[{from:"1",to:"2"},{from:"1",to:"3"},{from:"2",to:"4"},{from:"3",to:"4"},{from:"4",to:"5"}]}},{stepIndex:1,title:"Mở rộng từ 1 -> Khám phá 2 và 3 (Tầng 1)",explanation:"Đánh dấu ngay dist[2]=1, dist[3]=1 khi đẩy vào queue.",variables:{queue:"[2, 3]",visited:"{1}",discovered:"2, 3 (d=1)"},graphState:{nodes:[{id:"1",x:70,y:110,dist:0,state:"visited"},{id:"2",x:190,y:50,dist:1,state:"queued"},{id:"3",x:190,y:170,dist:1,state:"queued"},{id:"4",x:310,y:110,dist:"∞",state:"unvisited"},{id:"5",x:430,y:110,dist:"∞",state:"unvisited"}],edges:[{from:"1",to:"2",active:!0},{from:"1",to:"3",active:!0},{from:"2",to:"4"},{from:"3",to:"4"},{from:"4",to:"5"}]}},{stepIndex:2,title:"Pop 2 -> Khám phá 4 (Tầng 2)",explanation:"dist[4] = dist[2] + 1 = 2, parent[4] = 2.",variables:{queue:"[3, 4]",current:2,discovered:"4 (d=2)"},graphState:{nodes:[{id:"1",x:70,y:110,dist:0,state:"visited"},{id:"2",x:190,y:50,dist:1,state:"current"},{id:"3",x:190,y:170,dist:1,state:"queued"},{id:"4",x:310,y:110,dist:2,state:"queued"},{id:"5",x:430,y:110,dist:"∞",state:"unvisited"}],edges:[{from:"1",to:"2",relaxed:!0},{from:"1",to:"3"},{from:"2",to:"4",active:!0},{from:"3",to:"4"},{from:"4",to:"5"}]}},{stepIndex:3,title:"Pop 4 -> Chạm đích 5 (Tầng 3)!",explanation:"dist[5] = 3, parent[5] = 4. Đường đi ngắn nhất: 1 -> 2 -> 4 -> 5.",variables:{queue:"[5]",current:4,shortestPath:"1 -> 2 -> 4 -> 5 (3 cạnh)"},graphState:{nodes:[{id:"1",x:70,y:110,dist:0,state:"visited"},{id:"2",x:190,y:50,dist:1,state:"visited"},{id:"3",x:190,y:170,dist:1,state:"visited"},{id:"4",x:310,y:110,dist:2,state:"current"},{id:"5",x:430,y:110,dist:3,state:"queued"}],edges:[{from:"1",to:"2",relaxed:!0},{from:"1",to:"3"},{from:"2",to:"4",relaxed:!0},{from:"3",to:"4"},{from:"4",to:"5",active:!0}]}}]},codeVariants:[{id:"bfs-message-route",label:"BFS tìm đường ngắn nhất & truy vết (CSES 1667 Message Route)",description:"Đánh dấu dist ngay lúc push, truy vết ngược bằng parent[].",cpp17Code:`#include <algorithm>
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
}`,lineAnnotations:[{lines:"31-35",explanation:"Cập nhật dist[v] NGAY KHI push vào queue đảm bảo mỗi đỉnh chỉ vào queue đúng 1 lần."},{lines:"45-48",explanation:"Truy vết từ n về 1 rồi đảo ngược vector."}],keyVariables:[{name:"dist[u]",role:"Số cạnh ngắn nhất từ 1 tới u (-1 nếu chưa thăm)."},{name:"parent[u]",role:"Đỉnh đứng ngay trước u trên đường ngắn nhất."}],commonPitfalls:[{bug:"Quên xử lý trường hợp đồ thị không liên thông (dist[n] == -1)",whyWrong:"Truy vết sẽ chỉ in ra [n] hoặc lỗi logic.",fix:"Kiểm tra if (dist[n] == -1) trước khi truy vết."}]},{id:"bfs-bipartite",label:"Kiểm tra Đồ thị hai phía 2-Coloring (CSES 1668 Building Teams)",description:"Duyệt mọi thành phần liên thông bằng BFS tô 2 màu 1 và 2.",cpp17Code:`#include <iostream>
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

    vector<int> color(n + 1, 0); // 0 = chưa t\xf4, 1 v\xe0 2 l\xe0 2 m\xe0u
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
                    color[v] = 3 - color[u]; // Đảo m\xe0u 1 <-> 2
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
}`,lineAnnotations:[{lines:"22-23",explanation:"Vòng lặp ngoài bắt buộc để không bỏ sót các thành phần liên thông rời rạc!"}],keyVariables:[{name:"color[u]",role:"Màu của đỉnh u (1 hoặc 2; 0 nghĩa là chưa thăm)."}],commonPitfalls:[{bug:"Chỉ chạy BFS bắt đầu từ đỉnh 1",whyWrong:"Nếu đỉnh 4-5-6 tạo thành một tam giác rời ngoài thành phần của đỉnh 1, chương trình sẽ bỏ sót!",fix:"Luôn lặp qua tất cả đỉnh 1..n nếu color[i] == 0."}]}],analysis:{timeComplexity:"O(V + E)",timeDerivation:"Mỗi đỉnh được đưa vào queue / gọi DFS tối đa 1 lần; mỗi cạnh được duyệt tối đa 2 lần (đồ thị vô hướng).",spaceComplexity:"O(V + E)",spaceDerivation:"Danh sách kề lưu 2E phần tử, mảng dist/parent/queue tốn O(V).",correctnessProof:"Quy nạp theo k = dist[u]: mọi đỉnh ở khoảng cách k đều được khám phá trước khi bất kỳ đỉnh ở khoảng cách k+1 nào được pop, nên lần đầu đặt dist[v] luôn tối thiểu.",applicabilityConditions:["Đồ thị không trọng số (trọng số mọi cạnh bằng 1)."],limitationsAndCounterexamples:["BFS KHÔNG tìm đúng đường ngắn nhất nếu các cạnh có trọng số dương khác nhau (ví dụ cạnh 1->3 nặng 10, đường 1->2->3 nặng 1+1=2). Khi đó dùng Dijkstra!"]},comparison:[{algorithm:"BFS",coreIdea:"Duyệt theo tầng bằng Queue",timeComplexity:"O(V + E)",spaceComplexity:"O(V + E)",pros:"Tìm đường ngắn nhất không trọng số, không lo Stack Overflow",cons:"Không tạo cây DFS (không dùng cho Tarjan Khớp/Cầu)",whenToUse:"Đường ngắn nhất không trọng số, lưới 2D, đa nguồn (Multi-source BFS)"},{algorithm:"DFS",coreIdea:"Đi sâu hết nhánh bằng đệ quy / Stack",timeComplexity:"O(V + E)",spaceComplexity:"O(V + E)",pros:"Rất ngắn trên cây, tạo thứ tự tin/tout cho Euler Tour & Tarjan",cons:"Không tìm đường ngắn nhất; đồ thị hình đường thẳng V=2×10^5 có thể tràn stack nếu stack limit nhỏ",whenToUse:"Duyệt cây, Euler Tour, Topo Sort, Tarjan SCC/Bridges"}],problemSlugs:["cses-counting-rooms","cses-labyrinth","cses-building-roads","cses-message-route","cses-building-teams","hsg-bfs-mark-on-pop-bug","hsg-bfs-multi-source-fire","hsg-bfs-01-deque","hsg-dfs-cycle-directed","cses-course-schedule"]},{topicId:"t-4-5",topicSlug:"lca-binary-lifting",version:"1.0.0",tier:"advanced",intro:{problemSolved:"Cho cây có gốc gồm $N \\le 2 \\times 10^5$ đỉnh và $Q \\le 2 \\times 10^5$ truy vấn tìm **Tổ tiên chung gần nhất (Lowest Common Ancestor — LCA)** của hai đỉnh $(u, v)$, tìm tổ tiên thứ $K$ của $u$, hoặc tính khoảng cách / giá trị lớn nhất trên đường đi từ $u$ đến $v$.",whyLearn:"LCA bằng Binary Lifting là một trong những kỹ thuật cây quan trọng nhất bậc HSGQG: nó cho phép quy mọi truy vấn đường đi $(u, v)$ trên cây về hai đoạn hướng lên gốc $(u \\to \\text{LCA})$ và $(v \\to \\text{LCA})$, đồng thời mở rộng trực tiếp sang bài toán đồ thị hàm (Functional Graph nhảy $10^{18}$ bước).",whenToUse:["Tìm tổ tiên thứ $K$ của đỉnh $u$ trong $O(\\log N)$.","Tìm $\\text{LCA}(u, v)$ và khoảng cách $\\text{dist}(u, v) = d[u] + d[v] - 2 \\cdot d[\\text{LCA}(u, v)]$.","Tính tổng / max / min trọng số cạnh trên đường đi $(u, v)$ trên cây tĩnh."],problemPatterns:["Company Queries I & II (CSES 1687, 1688).","Khoảng cách giữa 2 đỉnh trên cây có/không trọng số.","Difference Array trên cây (Tree Prefix Sum: `+1` tại `u`, `+1` tại `v`, `-1` tại `lca`, `-1` tại `parent[lca]`)."]},theory:{glossary:[{term:"Tổ tiên chung gần nhất (LCA)",definition:"Đỉnh có độ sâu LỚN NHẤT đồng thời là tổ tiên của cả $u$ và $v$ (mỗi đỉnh được coi là tổ tiên của chính nó)."},{term:"Bảng nhảy nhị phân `up[u][j]`",definition:"Tổ tiên thứ $2^j$ phía trên đỉnh $u$ (với `up[u][0]` là cha trực tiếp của $u$). Công thức: `up[u][j] = up[up[u][j-1]][j-1]`."}],intuitionFirst:"Nếu muốn leo từ đỉnh $u$ lên tổ tiên thứ $K = 13$ mà đi từng bước 1 cha một thì mất $O(N)$. Nhưng giống như Lũy thừa nhị phân và Sparse Table, ta chỉ cần lưu sẵn bước nhảy dài $1, 2, 4, 8, 16, \\dots$ cho mỗi đỉnh! Vì $13 = 8 + 4 + 1$, ta chỉ cần **3 cú nhảy** để đi từ $u$ lên tổ tiên thứ 13. Còn để tìm $\\text{LCA}(u, v)$: trước hết kéo đỉnh sâu hơn lên cùng độ sâu với đỉnh kia; nếu trùng nhau thì đó là LCA, ngược lại cho cả hai cùng nhảy các bước $2^j$ lớn nhất có thể sao cho **vẫn chưa gặp nhau** (`up[u][j] != up[v][j]`) — khi dừng lại, cha trực tiếp của chúng chính là $\\text{LCA}(u, v)$!",stepByStepIdea:[{heading:"1. Tiền xử lý bảng up[u][j] trong O(N log N)",tier:"foundation",content:"Đặt `LOG = 18` hoặc `19` (đủ cho $N \\le 2 \\times 10^5$ vì $2^{18} = 262\\,144$). Quy ước `up[root][0] = root` (hoặc `0` tùy bài):\n• Khi DFS từ cha `p` xuống con `u`: `depth[u] = depth[p] + 1`, `up[u][0] = p`.\n• Tính `for (int j = 1; j < LOG; ++j) up[u][j] = up[up[u][j - 1]][j - 1];` ngay khi bước vào `u` (vì mọi tổ tiên của `u` đã được tính xong!)."},{heading:"2. Truy vấn LCA(u, v) chuẩn 15 dòng không bao giờ sai",tier:"foundation",content:"1) Nếu `depth[u] < depth[v]`, `swap(u, v)`.\n2) Nâng `u` lên đúng `diff = depth[u] - depth[v]` bước theo các bit 1 của `diff`.\n3) Nếu `u == v`, trả về `u` ngay!\n4) Duyệt `j` từ `LOG - 1` giảm về `0`: nếu `up[u][j] != up[v][j]` thì nhảy cả hai (`u = up[u][j]; v = up[v][j];`).\n5) Trả về `up[u][0]`."}],concreteWorkedExample:{inputDescription:"Cây gốc 1: cạnh (1,2), (1,3), (2,4), (2,5), (4,6). Tìm LCA(6, 5).",walkthrough:"• Độ sâu: `depth[1]=0, depth[2]=1, depth[4]=2, depth[5]=2, depth[6]=3`.\n• `diff = depth[6] - depth[5] = 1` -> nâng 6 lên 1 bước thành `u = 4` (cùng độ sâu 2 với `v = 5`).\n• `u=4 != v=5`: thử nhảy $2^0 = 1$: `up[4][0] = 2 == up[5][0] = 2` -> không nhảy.\n• Kết thúc: trả về `up[4][0] = 2`.",finalResult:"LCA(6, 5) = 2; dist(6, 5) = 3 + 2 - 2*1 = 3."}},simulation:{visualizerType:"trace_table",title:"Mô phỏng Binary Lifting tìm LCA(6, 5) trên cây",sampleInput:"Tree: 1-2, 1-3, 2-4, 2-5, 4-6; Query LCA(6, 5)",steps:[{stepIndex:0,title:"Cân bằng độ sâu: u=6 (d=3), v=5 (d=2)",explanation:"diff = 3 - 2 = 1 = (1)_2 -> nâng u lên up[6][0] = 4.",variables:{u:6,v:5,diff:1,action:"u = up[6][0] = 4"}},{stepIndex:1,title:"Kiểm tra u == v?",explanation:"u = 4, v = 5 (khác nhau, cùng độ sâu 2).",variables:{u:4,v:5,depth:2,equal:"NO"}},{stepIndex:2,title:"Thử nhảy j = 1 (2 bước), j = 0 (1 bước)",explanation:"up[4][0] = 2 == up[5][0] = 2 nên không nhảy vượt qua LCA.",variables:{"up[4][0]":2,"up[5][0]":2,jump:"NO"}},{stepIndex:3,title:"Trả về cha trực tiếp up[u][0] = 2",explanation:"LCA(6, 5) = 2; khoảng cách dist = 3 + 2 - 2×1 = 3.",variables:{LCA:2,dist:3}}]},codeVariants:[{id:"lca-cses-company-2",label:"Binary Lifting chuẩn C++17 — Tổ tiên thứ K & LCA (CSES 1687/1688)",description:"Chạy mượt N, Q = 2×10^5 trong ~0.15 giây, dùng BFS/stack tránh tràn stack khi cây suy biến thành đường thẳng.",cpp17Code:`#include <algorithm>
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

    // D\xf9ng BFS t\xednh depth v\xe0 up[][] để tuyệt đối kh\xf4ng tr\xe0n Stack khi c\xe2y s\xe2u 2\xd710^5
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
}`,lineAnnotations:[{lines:"17",explanation:"Lưu up[j][u] thay vì up[u][j] giúp truy cập bộ nhớ liên tiếp theo tầng j thân thiện với CPU cache hơn!"},{lines:"27-41",explanation:"BFS tính bảng nhảy hoàn toàn không đệ quy — miễn nhiễm lỗi Stack Overflow trên cây đường thẳng N = 2×10^5."}],keyVariables:[{name:"up[j][u]",role:"Tổ tiên thứ 2^j của đỉnh u (0 nếu vượt quá gốc)."}],commonPitfalls:[{bug:"Quên kiểm tra if (u == v) return u; sau khi cân bằng độ sâu",whyWrong:"Nếu u vốn là tổ tiên của v, sau khi nâng v lên bằng u thì vòng lặp phía sau không nhảy và trả về up[0][u] (cha của u — sai 1 bậc!).",fix:"Luôn đặt if (u == v) return u; ngay sau vòng nâng cân bằng độ sâu."}]},{id:"lca-kth-ancestor",label:"Tìm Tổ tiên thứ K (CSES 1687 Company Queries I)",description:"Nhảy trực tiếp theo các bit bật của K trong O(log K).",cpp17Code:`#include <iostream>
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
}`,lineAnnotations:[{lines:"16-20",explanation:"Khi đầu vào cho sẵn cha của mọi đỉnh, chỉ cần 2 vòng for gọn gàng (tầng j ngoài, đỉnh u trong) để dựng toàn bộ bảng up!"}],keyVariables:[{name:"up[j][u]",role:"Tổ tiên thứ 2^j của u."}],commonPitfalls:[{bug:"Đặt vòng lặp u bên ngoài, j bên trong khi chưa theo thứ tự cha trước con sau",whyWrong:"up[j-1][u] có thể trỏ tới một đỉnh có chỉ số lớn hơn u chưa tính xong up[j-1].",fix:"Luôn đặt vòng j = 1..LOG-1 ở NGOÀI CÙNG."}]}],analysis:{timeComplexity:"Tiền xử lý O(N log N); mỗi truy vấn LCA / K-th Ancestor: O(log N)",timeDerivation:"Bảng kích thước LOG × N; mỗi truy vấn lặp qua LOG bit.",spaceComplexity:"O(N log N)",spaceDerivation:"Với N = 2×10^5, LOG = 19: 19 × 200,000 × 4 byte ≈ 15.2 MB.",correctnessProof:"Sau bước cân bằng độ sâu, giả sử khoảng cách từ u (và v) lên LCA là D > 0. Vòng lặp j giảm dần xây dựng biểu diễn nhị phân của đúng D - 1 (số bước nhảy lớn nhất mà vẫn giữ u != v), do đó dừng lại ngay dưới LCA đúng 1 cạnh -> up[0][u] == LCA.",applicabilityConditions:["Đồ thị là cây (hoặc rừng) có gốc cố định."],limitationsAndCounterexamples:["Nếu Q rất lớn (Q = 10^7) cần trả lời LCA trong O(1), chuyển sang Euler Tour + Sparse Table RMQ (tiền xử lý O(N log N), truy vấn O(1))."]},comparison:[{algorithm:"Binary Lifting LCA",coreIdea:"Nhảy lũy thừa 2^j",timeComplexity:"Build O(N log N), Query O(log N)",spaceComplexity:"O(N log N)",pros:"Tìm được cả K-th Ancestor và tổng/max trọng số trên đường đi u-v",cons:"Truy vấn O(log N) thay vì O(1)",whenToUse:"Hầu hết bài LCA và truy vấn đường đi tĩnh trên cây"},{algorithm:"Euler Tour + Sparse Table",coreIdea:"LCA là đỉnh nông nhất giữa 2 lần xuất hiện của u, v trong Euler Tour",timeComplexity:"Build O(N log N), Query O(1)",spaceComplexity:"O(N log N)",pros:"Truy vấn LCA cực nhanh O(1)",cons:"Không tự tìm được K-th Ancestor hoặc max cạnh trên đường đi",whenToUse:"Cần gọi LCA hàng triệu lần (ví dụ Virtual Tree)"}],problemSlugs:["cses-company-queries-1","cses-company-queries-2","cses-tree-diameter","cses-tree-distances-1","hsg-lca-tree-distance","hsg-lca-missing-equal-bug","hsg-lca-max-edge-path","hsg-lca-tree-diff-paths","hsg-lca-kth-on-path","cses-subtree-queries"]},{topicId:"t-4-7",topicSlug:"dijkstra-shortest-path",version:"1.0.0",tier:"advanced",intro:{problemSolved:"Tìm đường đi ngắn nhất từ một đỉnh nguồn $S$ tới tất cả các đỉnh khác trên đồ thị có **trọng số cạnh không âm** (Dijkstra), có **trọng số âm / phát hiện chu trình âm** (Bellman-Ford), hoặc giữa **mọi cặp đỉnh** (Floyd-Warshall).",whyLearn:"Bài toán Đường đi ngắn nhất (và biến thể mở rộng đồ thị trạng thái — State-Space Dijkstra như 'được miễn phí 1 vé máy bay') là dạng bài tủ cực kỳ phổ biến ở cả HSG Tỉnh và HSGQG.",whenToUse:["Đồ thị trọng số **không âm** ($w \\ge 0$), $V, E \\le 2 \\times 10^5$ $\\Rightarrow$ **Dijkstra + Min-Heap** $O((V + E) \\log V)$.","Đồ thị có **cạnh âm** hoặc cần kiểm tra **chu trình âm**, $V \\cdot E \\le 10^7$ $\\Rightarrow$ **Bellman-Ford**.","Cần khoảng cách giữa **mọi cặp $(u, v)$** và $V \\le 500$ $\\Rightarrow$ **Floyd-Warshall** $O(V^3)$."],problemPatterns:["Shortest Routes I (CSES 1671 — Dijkstra chuẩn) & Shortest Routes II (CSES 1672 — Floyd-Warshall).","State-Space Dijkstra: đỉnh mở rộng thành `(u, số_vé_giảm_giá_đã_dùng)` hoặc `(u, dư_mod_K)`.","Đếm số đường đi ngắn nhất và đường đi ngắn nhì bằng Dijkstra."]},theory:{glossary:[{term:"Thao tác Nới lỏng cạnh (Edge Relaxation)",definition:"Với cạnh $(u, v)$ trọng số $w$: nếu `dist[u] + w < dist[v]`, ta cập nhật `dist[v] = dist[u] + w`."},{term:"Min-Heap Priority Queue",definition:"`priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<>>` luôn lấy ra đỉnh chưa cố định có `dist` nhỏ nhất trong $O(\\log V)$."},{term:"Chu trình âm (Negative Cycle)",definition:"Chu trình có tổng trọng số các cạnh $< 0$. Nếu đi qua nó, ta có thể giảm độ dài đường đi xuống $-\\infty$ vô hạn lần."}],intuitionFirst:"Tại sao Dijkstra hoạt động đúng với cạnh không âm nhưng lại **SAI** khi có cạnh âm? Hãy nghĩ như sau: ở mỗi bước, Dijkstra chọn đỉnh `u` chưa chốt có khoảng cách `dist[u]` **NHỎ NHẤT** hiện tại và tuyên bố: 'Không thể có đường nào khác ngắn hơn tới `u` nữa!' Điều này ĐÚNG khi mọi cạnh đều $\\ge 0$, vì bất kỳ con đường vòng nào đi qua một đỉnh khác `x` (đang có `dist[x] >= dist[u]`) rồi cộng thêm các cạnh $\\ge 0$ chắc chắn chỉ dài hơn hoặc bằng `dist[u]`. Nhưng nếu có một cạnh âm `-100`, đường vòng qua `x` có thể đột ngột ngắn hơn `dist[u]` sau khi ta đã chốt `u`!",stepByStepIdea:[{heading:"1. Dòng code sống còn chống TLE trong Dijkstra: if (d > dist[u]) continue;",tier:"foundation",content:"Vì `std::priority_queue` không hỗ trợ giảm khóa (`decrease_key`), mỗi khi nới lỏng đỉnh `v` thành công ta đẩy một bản sao mới `{dist[v], v}` vào heap. Do đó cùng một đỉnh `u` có thể nằm trong heap nhiều lần với các khoảng cách cũ lớn hơn. Khi lấy `{d, u}` ra khỏi heap, **BẮT BUỘC kiểm tra `if (d > dist[u]) continue;`** để bỏ qua bản sao lỗi thời — nếu quên dòng này, thuật toán có thể bị kéo chậm về $O(E^2)$ gây TLE!"},{heading:"2. State-Space Dijkstra — Tư duy đỉnh mở rộng (Olympic)",tier:"olympiad",content:"Ví dụ bài CSES Flight Discount: bạn có 1 phiếu giảm nửa giá cho đúng 1 chuyến bay. Đừng cố sửa công thức Dijkstra — hãy **nhân đôi số đỉnh**: đỉnh `(u, 0)` nghĩa là tới thành phố `u` chưa dùng phiếu; đỉnh `(u, 1)` nghĩa là tới `u` đã dùng phiếu. Từ `(u, 0)` có 2 loại cạnh: đi bình thường sang `(v, 0)` tốn `w`, hoặc dùng phiếu sang `(v, 1)` tốn `w / 2`! Chạy Dijkstra chuẩn một lần là xong!"}],concreteWorkedExample:{inputDescription:"Đồ thị có hướng 4 đỉnh: (1->2, 4), (1->3, 1), (3->2, 2), (2->4, 1), (3->4, 5). Tìm dist từ 1.",walkthrough:"• Khởi tạo `dist = [∞, 0, ∞, ∞, ∞]`, `pq = {(0, 1)}`.\n• Pop `(0, 1)`: relax `2` (dist=4), `3` (dist=1). `pq = {(1, 3), (4, 2)}`.\n• Pop `(1, 3)`: relax `2` thành `1+2 = 3 < 4` (đẩy `(3, 2)`), relax `4` thành `1+5 = 6`. `pq = {(3, 2), (4, 2), (6, 4)}`.\n• Pop `(3, 2)`: relax `4` thành `3+1 = 4 < 6` (đẩy `(4, 4)`).\n• Pop `(4, 2)`: `4 > dist[2]=3` -> **bỏ qua**! Pop `(4, 4)`: chốt `dist[4] = 4`.",finalResult:"dist = [1:0, 2:3, 3:1, 4:4]."}},simulation:{visualizerType:"graph_traversal",title:"Mô phỏng Dijkstra Min-Heap & Lazy Deletion trên đồ thị có trọng số",sampleInput:"1->2(4), 1->3(1), 3->2(2), 2->4(1), 3->4(5)",steps:[{stepIndex:0,title:"Pop (0, 1) -> Nới lỏng 2 (4) và 3 (1)",explanation:"Đẩy (1, 3) và (4, 2) vào Min-Heap.",variables:{popped:"(0, 1)",pq:"{(1,3), (4,2)}",dist:"[0, 4, 1, ∞]"},graphState:{nodes:[{id:"1",x:70,y:110,dist:0,state:"current"},{id:"2",x:230,y:45,dist:4,state:"queued"},{id:"3",x:230,y:175,dist:1,state:"queued"},{id:"4",x:390,y:110,dist:"∞",state:"unvisited"}],edges:[{from:"1",to:"2",weight:4,active:!0},{from:"1",to:"3",weight:1,active:!0},{from:"3",to:"2",weight:2},{from:"2",to:"4",weight:1},{from:"3",to:"4",weight:5}]}},{stepIndex:1,title:"Pop (1, 3) -> Cải thiện dist[2]: 4 -> 3 và dist[4]: ∞ -> 6",explanation:"Đường 1->3->2 ngắn hơn 1->2 trực tiếp! Đẩy bản mới (3, 2) và (6, 4) vào heap.",variables:{popped:"(1, 3)",pq:"{(3,2), (4,2), (6,4)}",dist:"[0, 3, 1, 6]"},graphState:{nodes:[{id:"1",x:70,y:110,dist:0,state:"visited"},{id:"2",x:230,y:45,dist:3,state:"queued"},{id:"3",x:230,y:175,dist:1,state:"current"},{id:"4",x:390,y:110,dist:6,state:"queued"}],edges:[{from:"1",to:"2",weight:4},{from:"1",to:"3",weight:1,relaxed:!0},{from:"3",to:"2",weight:2,active:!0},{from:"2",to:"4",weight:1},{from:"3",to:"4",weight:5,active:!0}]}},{stepIndex:2,title:"Pop (3, 2) -> Cải thiện dist[4]: 6 -> 4",explanation:"Đường 1->3->2->4 có tổng 4 < 6! Đẩy (4, 4) vào heap.",variables:{popped:"(3, 2)",pq:"{(4,2 stale), (4,4), (6,4 stale)}",dist:"[0, 3, 1, 4]"},graphState:{nodes:[{id:"1",x:70,y:110,dist:0,state:"visited"},{id:"2",x:230,y:45,dist:3,state:"current"},{id:"3",x:230,y:175,dist:1,state:"visited"},{id:"4",x:390,y:110,dist:4,state:"queued"}],edges:[{from:"1",to:"2",weight:4},{from:"1",to:"3",weight:1,relaxed:!0},{from:"3",to:"2",weight:2,relaxed:!0},{from:"2",to:"4",weight:1,active:!0},{from:"3",to:"4",weight:5}]}},{stepIndex:3,title:"Bỏ qua (4, 2) cũ & Chốt (4, 4) -> Hoàn tất!",explanation:"4 > dist[2]=3 nên bỏ qua ngay! Toàn bộ khoảng cách ngắn nhất đã cố định: [0, 3, 1, 4].",variables:{skipped:"(4,2), (6,4)",finalDist:"1:0, 2:3, 3:1, 4:4"},graphState:{nodes:[{id:"1",x:70,y:110,dist:0,state:"visited"},{id:"2",x:230,y:45,dist:3,state:"visited"},{id:"3",x:230,y:175,dist:1,state:"visited"},{id:"4",x:390,y:110,dist:4,state:"visited"}],edges:[{from:"1",to:"2",weight:4},{from:"1",to:"3",weight:1,relaxed:!0},{from:"3",to:"2",weight:2,relaxed:!0},{from:"2",to:"4",weight:1,relaxed:!0},{from:"3",to:"4",weight:5}]}}]},codeVariants:[{id:"dijkstra-cses-1671",label:"Dijkstra chuẩn C++17 (CSES 1671 Shortest Routes I)",description:"Min-Heap Priority Queue + Lazy Deletion, dùng long long INF an toàn.",cpp17Code:`#include <functional>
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
        if (d > dist[u]) continue; // BẮT BUỘC: bỏ qua trạng th\xe1i lỗi thời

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
}`,lineAnnotations:[{lines:"24",explanation:"Chia 4 giá trị max của long long để cộng thêm trọng số cạnh không bao giờ bị tràn số âm."},{lines:"35",explanation:"Lazy Deletion: chỉ xử lý trạng thái đầu tiên khớp dist[u] nhỏ nhất."}],keyVariables:[{name:"pq",role:"Min-Heap lưu các cặp {khoảng cách tạm, đỉnh}."}],commonPitfalls:[{bug:"Quên dòng if (d > dist[u]) continue;",whyWrong:"Một đỉnh bị relax nhiều lần sẽ duyệt lại toàn bộ danh sách kề nhiều lần -> TLE trên đồ thị dày!",fix:"Luôn kiểm tra if (d > dist[u]) continue; ngay sau pq.pop()."},{bug:"Đặt INF = 1e9 khi có n = 10^5 cạnh nặng 10^9",whyWrong:"Đường đi dài nhất có thể đạt 10^14 > 10^9!",fix:"Luôn đặt INF >= 4e18 (numeric_limits<long long>::max() / 4)."}]},{id:"floyd-warshall-cses",label:"Floyd-Warshall mọi cặp đỉnh O(V^3) (CSES 1672 Shortest Routes II)",description:"3 vòng lặp gọn gàng — nhớ k (đỉnh trung gian) PHẢI nằm ngoài cùng!",cpp17Code:`#include <algorithm>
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
        // Ch\xfa \xfd đa cạnh: lu\xf4n lấy min!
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
}`,lineAnnotations:[{lines:"22-23",explanation:"Xử lý đa cạnh (multiple edges) giữa cùng 2 đỉnh bằng min(d[u][v], w)."},{lines:"26",explanation:"Vòng lặp đỉnh trung gian k BẮT BUỘC đặt ngoài cùng!"}],keyVariables:[{name:"d[i][j]",role:"Khoảng cách ngắn nhất giữa i và j chỉ dùng các đỉnh trung gian trong {1..k}."}],commonPitfalls:[{bug:"Đặt vòng lặp i, j bên ngoài, k bên trong trong Floyd-Warshall",whyWrong:"Vi phạm thứ tự quy hoạch động -> bỏ sót đường đi qua nhiều đỉnh trung gian.",fix:"Luôn viết thứ tự k -> i -> j."}]}],analysis:{timeComplexity:"Dijkstra: O((V + E) log V); Bellman-Ford: O(V · E); Floyd-Warshall: O(V^3)",timeDerivation:"Mỗi cạnh gây tối đa 1 lần push vào heap (tối đa E phần tử), mỗi thao tác heap tốn O(log E) = O(log V).",spaceComplexity:"Dijkstra: O(V + E); Floyd-Warshall: O(V^2)",spaceDerivation:"Danh sách kề cho Dijkstra và ma trận kề cho Floyd.",correctnessProof:"Với w >= 0, tại thời điểm u được lấy ra đầu tiên từ Min-Heap với dist[u] nhỏ nhất trong tập chưa chốt, mọi đường khác tới u phải đi qua một đỉnh x chưa chốt khác đầu tiên, nên độ dài >= dist[x] + (>=0) >= dist[u]. Vậy dist[u] là tối ưu tuyệt đối.",applicabilityConditions:["Dijkstra: w >= 0.","Bellman-Ford: mọi trọng số thực, phát hiện chu trình âm."],limitationsAndCounterexamples:["Dijkstra sai trên đồ thị có cạnh âm (ví dụ 1->2 trọng số 3, 1->3 trọng số 5, 3->2 trọng số -10: Dijkstra chốt 2 trước với 3 rồi bỏ qua đường 1->3->2 dài -5)."]},comparison:[{algorithm:"Dijkstra (Min-Heap)",coreIdea:"Tham lam chốt đỉnh gần nhất",timeComplexity:"O((V + E) log V)",spaceComplexity:"O(V + E)",pros:"Rất nhanh cho đồ thị lớn V, E <= 2×10^5",cons:"SAI khi có cạnh trọng số âm",whenToUse:"Mọi bài đường đi ngắn nhất trọng số không âm"},{algorithm:"Bellman-Ford",coreIdea:"Nới lỏng toàn bộ E cạnh trong V-1 lượt",timeComplexity:"O(V · E)",spaceComplexity:"O(V + E)",pros:"Xử lý cạnh âm, phát hiện chu trình âm",cons:"Chậm khi V, E lớn",whenToUse:"Có cạnh âm hoặc cần phát hiện chu trình âm (V <= 2500)"},{algorithm:"Floyd-Warshall",coreIdea:"Quy hoạch động theo đỉnh trung gian k",timeComplexity:"O(V^3)",spaceComplexity:"O(V^2)",pros:"Code 6 dòng, trả lời mọi cặp (u, v) trong O(1)",cons:"Chỉ chạy được khi V <= 500",whenToUse:"All-pairs shortest paths với V <= 500"}],problemSlugs:["cses-shortest-routes-1","cses-shortest-routes-2","cses-high-score","cf-dijkstra-path","hsg-dijkstra-stale-bug","hsg-dijkstra-discount-state","hsg-dijkstra-count-paths","hsg-dijkstra-multi-source","hsg-floyd-k-order-bug","hsg-dijkstra-k-shortest"]},{topicId:"t-5-1",topicSlug:"dp-foundation-lis",version:"1.0.0",tier:"foundation",intro:{problemSolved:"Nhiều bài toán tối ưu hoặc đếm số cách khi giải bằng đệ quy vét cạn phải tính đi tính lại cùng một bài toán con hàng tỷ lần (như Fibonacci tốn $O(2^N)$, hoặc tìm Dãy con tăng dài nhất LIS tốn $O(2^N)$). **Quy hoạch động (Dynamic Programming — DP)** lưu lại đáp án mỗi trạng thái để mỗi bài toán con chỉ tính ĐÚNG MỘT LẦN!",whyLearn:"Quy hoạch động chiếm tỷ trọng lớn nhất trong đề thi HSG Tỉnh và HSGQG (thường ít nhất 1–2/3 bài mỗi ngày thi). Nắm vững tư duy thiết kế trạng thái 4 bước ở bài này là nền tảng cho toàn bộ Phase 5.",whenToUse:["Bài toán có **Cấu trúc con tối ưu** (Optimal Substructure) và **Bài toán con gối nhau** (Overlapping Subproblems).","Đề bài hỏi: 'Giá trị lớn nhất / nhỏ nhất', 'Số cách (modulo $10^9+7$)', hoặc 'Có tồn tại cách đạt trạng thái X không?'."],problemPatterns:["1D DP cơ bản: Frog 1/2 (AtCoder DP A/B), Dice Combinations, Minimizing Coins (CSES).","LIS (Longest Increasing Subsequence) $O(N^2)$ và tối ưu $O(N \\log N)$ bằng Patience Sorting (`lower_bound`).","DP theo lựa chọn cuối cùng: House Robber / Boredom (CF 455A)."]},theory:{glossary:[{term:"Trạng thái (DP State)",definition:"Tập tham số tối thiểu mô tả hoàn chỉnh một bài toán con sao cho các quyết định tiếp theo chỉ phụ thuộc vào trạng thái hiện tại, KHÔNG phụ thuộc cách ta đã đi tới đó."},{term:"Công thức chuyển trạng thái (Transition)",definition:"Phương trình liên hệ giá trị của trạng thái hiện tại với các trạng thái nhỏ hơn đã biết."},{term:"Dãy con tăng dài nhất (LIS)",definition:"Dãy con (không nhất thiết liên tiếp, nhưng giữ nguyên thứ tự gốc) dài nhất sao cho các phần tử tăng nghiêm ngặt $a_{i_1} < a_{i_2} < \\dots < a_{i_k}$."}],intuitionFirst:"Đừng bao giờ cố 'học thuộc công thức DP'! Hãy luôn đặt câu hỏi: **'Nếu tôi chỉ biết duy nhất thông tin ở bước hiện tại, tôi cần mang theo những con số gì để ra quyết định tiếp theo?'**\n• Với bài LIS: ban đầu ta định nghĩa `dp[i]` = độ dài LIS kết thúc tại vị trí `i` $\\Rightarrow$ `dp[i] = 1 + max(dp[j])` với $j < i, a[j] < a[i]$ ($O(N^2)$).\n• Để tối ưu lên $O(N \\log N)$: hãy **đảo ngược góc nhìn**! Thay vì lưu *vị trí $\\to$ độ dài*, hãy lưu **độ dài $\\to$ giá trị kết thúc NHỎ NHẤT có thể**: đặt `tails[len]` là phần tử kết thúc nhỏ nhất của một dãy tăng có độ dài `len + 1`. Tại sao nhỏ nhất? Vì đuôi càng nhỏ càng dễ nối thêm phần tử mới ở phía sau! Tuyệt vời hơn nữa: mảng `tails` LUÔN TĂNG NGHIÊM NGẶT, nên với mỗi `x`, ta chỉ cần dùng `lower_bound` thay thế phần tử đầu tiên $\\ge x$ trong $O(\\log N)$!",stepByStepIdea:[{heading:"1. Quy trình 4 bước giải mọi bài Quy hoạch động",tier:"foundation",content:"1) **Định nghĩa trạng thái rõ bằng lời Tiếng Việt** (ví dụ: `dp[i]` = chi phí nhỏ nhất để nhảy từ hòn đá 1 đến hòn đá `i`).\n2) **Tìm công thức chuyển**: xét bước nhảy cuối cùng đến `i` (từ `i-1` hay `i-2`?).\n3) **Khởi tạo cơ sở (Base cases)**: `dp[1] = 0`, các trạng thái chưa tính đặt `+INF` (với bài Min) hoặc `-INF` (với bài Max).\n4) **Thứ tự tính & Đáp án**: kiểm tra trạng thái tính sau chỉ dùng trạng thái đã tính trước (DAG)."},{heading:"2. Tối ưu LIS từ O(N^2) lên O(N log N) — Phân biệt tăng chặt vs không giảm",tier:"advanced",content:"• Nếu đề yêu cầu **tăng nghiêm ngặt** ($<$): dùng `lower_bound(tails.begin(), tails.end(), x)`.\n• Nếu đề yêu cầu **không giảm** ($\\le$): dùng `upper_bound(tails.begin(), tails.end(), x)`.\n• Chú ý: mảng `tails` chỉ đảm bảo **độ dài** đúng (`tails.size()`), bản thân nội dung `tails` KHÔNG PHẢI lúc nào cũng là dãy LIS thật! Để truy vết dãy LIS thật, lưu thêm `tailIdx[len]` và `prevIdx[i]`."}],concreteWorkedExample:{inputDescription:"Tìm độ dài LIS tăng chặt của A = [7, 3, 5, 3, 6, 2, 9, 8] bằng mảng tails[].",walkthrough:"• x=7: `tails = [7]`\n• x=3: thay 7 -> `tails = [3]`\n• x=5: lớn hơn 3 -> đẩy cuối `tails = [3, 5]`\n• x=3: `lower_bound(3)` trỏ 3 -> thay 3 -> `tails = [3, 5]`\n• x=6: đẩy cuối `tails = [3, 5, 6]`\n• x=2: thay 3 -> `tails = [2, 5, 6]`\n• x=9: đẩy cuối `tails = [2, 5, 6, 9]`\n• x=8: thay 9 -> `tails = [2, 5, 6, 8]` (độ dài = 4, dãy thật là `[3, 5, 6, 8]`).",finalResult:"Độ dài LIS = 4."}},simulation:{visualizerType:"array_pointers",title:"Mô phỏng mảng tails[] của thuật toán LIS O(N log N) trên [7, 3, 5, 6, 2, 9, 8]",sampleInput:"A = [7, 3, 5, 6, 2, 9, 8]",steps:[{stepIndex:0,title:"x = 7 -> tails = [7]",explanation:"Đẩy 7 vào cuối tails -> độ dài LIS tạm = 1.",variables:{x:7,action:"push_back(7)",LIS_len:1},arrayState:[{index:0,value:7,label:"len 1",highlight:"active"}]},{stepIndex:1,title:"x = 3 -> Thay tails[0]: 7 -> 3",explanation:"lower_bound(3) tại chỉ số 0 -> đuôi độ dài 1 tốt hơn là 3.",variables:{x:3,action:"tails[0] = 3",LIS_len:1},arrayState:[{index:0,value:3,label:"len 1",highlight:"pivot"}]},{stepIndex:2,title:"x = 5, rồi x = 6 -> Mở rộng tails = [3, 5, 6]",explanation:"5 > 3 và 6 > 5 -> lần lượt đẩy cuối, LIS đạt độ dài 3.",variables:{x:"5, 6",action:"push_back(5), push_back(6)",LIS_len:3},arrayState:[{index:0,value:3,label:"len 1",highlight:"sorted"},{index:1,value:5,label:"len 2",highlight:"sorted"},{index:2,value:6,label:"len 3",highlight:"active"}]},{stepIndex:3,title:"x = 2 -> Thay tails[0]=2; x = 9 -> đẩy cuối; x = 8 -> thay 9",explanation:"tails cuối cùng là [2, 5, 6, 8] -> Độ dài LIS = 4! (Chú ý: dãy thật là [3,5,6,8], không phải [2,5,6,8]).",variables:{x:"2, 9, 8",finalTails:"[2, 5, 6, 8]",LIS_len:4},arrayState:[{index:0,value:2,label:"len 1",highlight:"window"},{index:1,value:5,label:"len 2",highlight:"found"},{index:2,value:6,label:"len 3",highlight:"found"},{index:3,value:8,label:"len 4",highlight:"found"}]}]},codeVariants:[{id:"dp-lis-nlogn",label:"LIS O(N log N) + Truy vết đầy đủ dãy con (CSES 1145)",description:"Dùng lower_bound trên mảng tails[] kèm mảng prevIdx để khôi phục dãy LIS thật.",cpp17Code:`#include <algorithm>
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

    vector<int> tails;       // Gi\xe1 trị kết th\xfac nhỏ nhất của LIS độ d\xe0i len+1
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
}`,lineAnnotations:[{lines:"20",explanation:"lower_bound cho LIS tăng chặt (<); đổi sang upper_bound nếu đề cho phép không giảm (<=)."},{lines:"29",explanation:"Ghi nhớ phần tử đứng ngay trước a[i] trong dãy LIS tối ưu để truy vết khi đề yêu cầu in dãy."}],keyVariables:[{name:"tails",role:"Mảng tăng chặt lưu giá trị đuôi nhỏ nhất ứng với mỗi độ dài LIS."}],commonPitfalls:[{bug:"In trực tiếp mảng tails[] ra làm dãy LIS thật",whyWrong:"Ví dụ A = [3, 5, 6, 2] cho tails = [2, 5, 6] — nhưng số 2 đứng SAU 5 và 6 trong mảng gốc!",fix:"Luôn truy vết ngược từ tailIdx.back() bằng mảng prevIdx[]."}]},{id:"dp-coin-min",label:"1D DP kinh điển — Minimizing Coins (CSES 1634)",description:"Minh họa rõ nơi Tham lam thất bại và Quy hoạch động 1D giải chính xác trong O(N · X).",cpp17Code:`#include <algorithm>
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
}`,lineAnnotations:[{lines:"16-17",explanation:"Base case dp[0] = 0 (cần 0 đồng để tạo tổng 0), mọi tổng khác khởi tạo INF."}],keyVariables:[{name:"dp[sum]",role:"Số đồng xu ít nhất cần dùng để tạo ra đúng tổng sum."}],commonPitfalls:[{bug:"Khởi tạo INF = INT_MAX rồi cộng dp[sum - c] + 1",whyWrong:"INT_MAX + 1 bị tràn số sang số âm (-2147483648), làm min chọn nhầm trạng thái không đạt được!",fix:"Luôn chọn INF = 1e9 (với int) hoặc kiểm tra dp[sum - c] < INF trước khi cộng."}]}],analysis:{timeComplexity:"LIS: O(N log N); Minimizing Coins: O(N · X)",timeDerivation:"Mỗi trong N phần tử thực hiện đúng 1 lần lower_bound tốn O(log N).",spaceComplexity:"O(N) cho LIS; O(X) cho Coin Change",spaceDerivation:"Lưu mảng tails/prevIdx độ dài <= N.",correctnessProof:"Quy nạp theo chỉ số i: sau khi xử lý i phần tử đầu, tails[k] luôn là phần tử kết thúc nhỏ nhất của mọi dãy tăng độ dài k+1 chỉ dùng tiền tố A[0..i], và dãy tails tăng nghiêm ngặt.",applicabilityConditions:["Bài toán có cấu trúc con tối ưu không tạo chu trình trạng thái."],limitationsAndCounterexamples:["Nếu cần đếm SỐ LƯỢNG dãy LIS dài nhất (thay vì chỉ tìm độ dài), mảng tails đơn thuần không đủ — hãy dùng Fenwick Tree / Segment Tree lưu cặp {độ dài lớn nhất, số cách} trong O(N log N)!"]},comparison:[{algorithm:"LIS DP O(N^2)",coreIdea:"dp[i] = 1 + max(dp[j]) với j < i, a[j] < a[i]",timeComplexity:"O(N^2)",spaceComplexity:"O(N)",pros:"Dễ biến tấu thêm ràng buộc phức tạp giữa i và j",cons:"TLE khi N > 5000",whenToUse:"N <= 5000 hoặc có điều kiện phụ giữa a[i] và a[j]"},{algorithm:"LIS Patience Sorting (tails[])",coreIdea:"Duy trì đuôi nhỏ nhất cho từng độ dài + lower_bound",timeComplexity:"O(N log N)",spaceComplexity:"O(N)",pros:"Cực nhanh, code 10 dòng",cons:"Khó mở rộng để đếm số lượng LIS",whenToUse:"Tìm độ dài/truy vết 1 dãy LIS với N <= 2×10^5"}],problemSlugs:["atcoder-dp-frog-1","atcoder-dp-frog-2","atcoder-dp-vacation","cses-dice-combinations","cses-minimizing-coins","cses-coin-combinations-1","cses-coin-combinations-2","cses-increasing-subsequence","cf-boredom-dp","hsg-dp-lis-trace-bug"]},{topicId:"t-5-3",topicSlug:"dp-knapsack-2d",version:"1.0.0",tier:"advanced",intro:{problemSolved:"Cho $N$ đồ vật, vật thứ $i$ có trọng lượng $w_i$ và giá trị $v_i$, và một cái túi sức chứa tối đa $W$. Tìm cách chọn đồ vật đạt tổng giá trị lớn nhất với tổng trọng lượng $\\le W$ (mỗi vật chọn tối đa 1 lần — **0/1 Knapsack**, hoặc chọn vô hạn lần — **Unbounded Knapsack**, hoặc kiểm tra có tạo được đúng tổng $S$ — **Subset Sum**).",whyLearn:"Knapsack không chỉ là bài toán cái túi: nó là khuôn mẫu cốt lõi cho hàng chục bài HSGQG về phân hoạch tập hợp, chọn tài nguyên, và dạy hai kỹ thuật tối ưu tư duy quan trọng bậc nhất: **Rolling Array 1D (duyệt ngược vs duyệt xuôi)** và **Đổi trục trạng thái (State Axis Swap)**.",whenToUse:["Chọn tập con các đối tượng dưới ràng buộc tổng chi phí/trọng lượng $W \\le 10^5$.","Khi $W$ khổng lồ ($10^9$) nhưng tổng giá trị $\\sum v_i \\le 10^5$ $\\Rightarrow$ **Đổi trục**: `dp[val] = trọng lượng nhỏ nhất` (AtCoder Knapsack 2)!"],problemPatterns:["0/1 Knapsack (CSES Book Shop, AtCoder DP D).","Đổi trục trạng thái (AtCoder DP E — Knapsack 2).","Subset Sum & tối ưu bằng `std::bitset` tăng tốc gấp 64 lần ($O(NW / 64)$)."]},theory:{glossary:[{term:"0/1 Knapsack",definition:"Mỗi đồ vật chỉ có 2 lựa chọn: bỏ qua (0) hoặc chọn đúng 1 lần (1)."},{term:"Unbounded Knapsack",definition:"Mỗi loại đồ vật có thể được chọn lặp lại không giới hạn số lần."},{term:"Đổi trục trạng thái (Swapping State and Value)",definition:"Khi một chiều trạng thái quá lớn ($W = 10^9$) nhưng miền giá trị đáp án lại nhỏ ($\\sum v_i \\le 10^5$), ta hoán đổi vai trò của trạng thái và giá trị hàm DP."}],intuitionFirst:"Điểm học sinh hay nhầm nhất ở Knapsack 1D là: **TẠI SAO 0/1 Knapsack phải duyệt `w` GIẢM DẦN từ `W` về `w[i]`, còn Unbounded Knapsack lại duyệt `w` TĂNG DẦN từ `w[i]` đến `W`?**\nHãy nhìn công thức: `dp[w] = max(dp[w], dp[w - w_i] + v_i)`.\n• Khi duyệt **GIẢM DẦN**, lúc tính `dp[w]`, giá trị `dp[w - w_i]` vẫn đang là giá trị của **tầng cũ `i - 1`** (chưa hề dùng vật `i`) $\\Rightarrow$ vật `i` chỉ được dùng tối đa 1 lần!\n• Khi duyệt **TĂNG DẦN**, lúc tính `dp[w]`, giá trị `dp[w - w_i]` đã được cập nhật ở **tầng mới `i`** (có thể đã chứa 1, 2, ... lần vật `i`) $\\Rightarrow$ vật `i` được dùng bao nhiêu lần tùy thích!",stepByStepIdea:[{heading:"1. Công thức 2D -> Nén xuống 1D tiết kiệm 100x bộ nhớ",tier:"foundation",content:"Bản 2D: `dp[i][w] = max(dp[i-1][w], dp[i-1][w - w_i] + v_i)`. Với $N = 1000, W = 10^5$, mảng 2D `long long` tốn $10^8 \\times 8 = 800\\text{ MB}$ $\\Rightarrow$ **MLE**!\nNén xuống mảng 1D `dp[W + 1]` chỉ tốn **0.8 MB** (giảm 1000 lần RAM) và nhanh hơn nhiều nhờ CPU cache!"},{heading:"2. Kỹ thuật Đổi trục trạng thái (AtCoder Knapsack 2)",tier:"advanced",content:"Cho $N \\le 100, W \\le 10^9, v_i \\le 10^3$. Tổng giá trị tối đa $V_{\\max} = \\sum v_i \\le 10^5$.\nĐặt `dp[val]` = **tổng trọng lượng nhỏ nhất** để đạt chính xác tổng giá trị `val` (khởi tạo `INF`, `dp[0] = 0`).\nVới mỗi vật $(w_i, v_i)$, duyệt `val` giảm dần từ $V_{\\max}$ về $v_i$: `dp[val] = min(dp[val], dp[val - v_i] + w_i)`. Đáp án là giá trị `val` lớn nhất có `dp[val] <= W`!"},{heading:"3. Tối ưu Subset Sum bằng std::bitset (Olympic)",tier:"olympiad",content:"Với bài chỉ hỏi 'có tạo được tổng $s$ không?' (CSES Money Sums), thay vì vòng `for`, dùng `bitset<100005> bs; bs[0] = 1;` và với mỗi đồng xu `x` chỉ cần **1 dòng duy nhất**: `bs |= (bs << x);`! Chạy trong $O(N \\cdot S / 64)$ — xử lý $N = 1000, S = 10^5$ trong 0.002 giây!"}],concreteWorkedExample:{inputDescription:"W = 5, 3 vật: (w=2, v=3), (w=3, v=4), (w=4, v=5). Giải 0/1 Knapsack.",walkthrough:"• Ban đầu: `dp = [0, 0, 0, 0, 0, 0]`.\n• Vật 1 (2, 3) duyệt `w = 5..2`: `dp = [0, 0, 3, 3, 3, 3]`.\n• Vật 2 (3, 4) duyệt `w = 5..3`: `dp[5] = max(3, dp[2]+4=7) = 7`, `dp[4]=4`, `dp[3]=4` -> `dp = [0, 0, 3, 4, 4, 7]`.\n• Vật 3 (4, 5) duyệt `w = 5..4`: `dp[5] = max(7, dp[1]+5=5) = 7`, `dp[4] = max(4, dp[0]+5=5) = 5` -> `dp = [0, 0, 3, 4, 5, 7]`.",finalResult:"Giá trị lớn nhất = 7 (chọn vật 1 và vật 2, tổng trọng lượng 5)."}},simulation:{visualizerType:"dp_table",title:"Bảng trạng thái 0/1 Knapsack (W = 5, 3 vật: (2,3), (3,4), (4,5))",sampleInput:"W = 5, items = [(2,3), (3,4), (4,5)]",steps:[{stepIndex:0,title:"Khởi tạo hàng 0 (chưa chọn vật nào)",explanation:"Với 0 vật, giá trị mọi sức chứa đều bằng 0.",variables:{item:"None",maxVal:0},dpTable:{rowLabels:["0 vật","Vật 1 (2,3)","Vật 2 (3,4)","Vật 3 (4,5)"],colLabels:["w=0","w=1","w=2","w=3","w=4","w=5"],cells:[[0,0,0,0,0,0],["-","-","-","-","-","-"],["-","-","-","-","-","-"],["-","-","-","-","-","-"]],activeCell:[0,0]}},{stepIndex:1,title:"Xét Vật 1 (w=2, v=3)",explanation:"Từ w >= 2, có thể chọn Vật 1 đạt giá trị 3.",variables:{item:"(w=2, v=3)",formula:"dp[w] = max(dp[w], dp[w-2] + 3)"},dpTable:{rowLabels:["0 vật","Vật 1 (2,3)","Vật 2 (3,4)","Vật 3 (4,5)"],colLabels:["w=0","w=1","w=2","w=3","w=4","w=5"],cells:[[0,0,0,0,0,0],[0,0,3,3,3,3],["-","-","-","-","-","-"],["-","-","-","-","-","-"]],activeCell:[1,2],dependencyCells:[[0,0]]}},{stepIndex:2,title:"Xét Vật 2 (w=3, v=4) -> Ô (2, 5) đạt 7!",explanation:"dp[2][5] = max(dp[1][5]=3, dp[1][2]+4 = 3+4 = 7).",variables:{item:"(w=3, v=4)","dp[2][5]":"max(3, 3+4) = 7"},dpTable:{rowLabels:["0 vật","Vật 1 (2,3)","Vật 2 (3,4)","Vật 3 (4,5)"],colLabels:["w=0","w=1","w=2","w=3","w=4","w=5"],cells:[[0,0,0,0,0,0],[0,0,3,3,3,3],[0,0,3,4,4,7],["-","-","-","-","-","-"]],activeCell:[2,5],dependencyCells:[[1,5],[1,2]]}},{stepIndex:3,title:"Xét Vật 3 (w=4, v=5) -> Hoàn tất: Đáp án = 7",explanation:"dp[3][4] cải thiện lên 5, nhưng dp[3][5] giữ nguyên tối ưu 7.",variables:{item:"(w=4, v=5)",finalAnswer:7},dpTable:{rowLabels:["0 vật","Vật 1 (2,3)","Vật 2 (3,4)","Vật 3 (4,5)"],colLabels:["w=0","w=1","w=2","w=3","w=4","w=5"],cells:[[0,0,0,0,0,0],[0,0,3,3,3,3],[0,0,3,4,4,7],[0,0,3,4,5,7]],activeCell:[3,5],dependencyCells:[[2,5],[2,1]]}}]},codeVariants:[{id:"dp-knapsack-01-1d",label:"0/1 Knapsack tối ưu 1D O(W) bộ nhớ (AtCoder DP D / CSES Book Shop)",description:"Duyệt ngược w từ W về w_i để đảm bảo mỗi vật chọn tối đa 1 lần.",cpp17Code:`#include <algorithm>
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
}`,lineAnnotations:[{lines:"19-21",explanation:"Chiều vòng lặp giảm dần là điểm quyết định giữa 0/1 Knapsack và Unbounded Knapsack!"}],keyVariables:[{name:"dp[cap]",role:"Tổng giá trị lớn nhất đạt được với sức chứa tối đa cap."}],commonPitfalls:[{bug:"Viết for (int cap = w; cap <= W; ++cap) cho bài 0/1 Knapsack",whyWrong:"Vòng lặp tăng dần cho phép chọn cùng một vật nhiều lần (biến thành Unbounded Knapsack)!",fix:"Luôn duyệt ngược for (int cap = W; cap >= w; --cap) cho 0/1 Knapsack."}]},{id:"dp-knapsack-swap-axis",label:"AtCoder DP E — Knapsack 2 (W <= 10^9, Σv_i <= 10^5 — Đổi trục trạng thái)",description:"Lưu trọng lượng nhỏ nhất ứng với từng tổng giá trị.",cpp17Code:`#include <algorithm>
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
}`,lineAnnotations:[{lines:"23-24",explanation:"Trạng thái bây giờ là tổng giá trị v (<= 10^5), còn giá trị lưu trong dp[v] là trọng lượng tối thiểu."}],keyVariables:[{name:"dp[v]",role:"Tổng trọng lượng nhỏ nhất cần thiết để đạt chính xác tổng giá trị v."}],commonPitfalls:[{bug:"Đặt kích thước dp theo W (10^9)",whyWrong:"Cấp phát 10^9 phần tử lập tức MLE (> 8 GB RAM)!",fix:"Luôn nhìn vào miền giá trị nhỏ nhất (N·max(v_i) = 10^5) để chọn làm trục trạng thái."}]}],analysis:{timeComplexity:"O(N · W) cho bản chuẩn; O(N · Σv_i) cho bản đổi trục",timeDerivation:"Mỗi trong N đồ vật duyệt qua W (hoặc Σv_i) trạng thái.",spaceComplexity:"O(W) (giảm từ O(N · W))",spaceDerivation:"Chỉ giữ 1 mảng 1D nhờ cập nhật ngược.",correctnessProof:"Khi duyệt cap giảm dần từ W về w_i, tại bước tính dp[cap], ô dp[cap - w_i] chưa bị ghi đè trong vòng i, nên nó mang đúng giá trị dp_{i-1}[cap - w_i].",applicabilityConditions:["Tổng trọng lượng W hoặc tổng giá trị Σv_i nhỏ (<= 10^6), hoặc N <= 40 (chuyển sang Meet in the Middle)."],limitationsAndCounterexamples:["Nếu vừa W = 10^9, vừa Σv_i = 10^9 và N <= 40, cả 2 bản DP đều không dùng được -> phải chuyển sang Meet in the Middle (Phase 2)!"]},comparison:[{algorithm:"0/1 Knapsack chuẩn",coreIdea:"dp[w] = max value với sức chứa w",timeComplexity:"O(N · W)",spaceComplexity:"O(W)",pros:"Trực quan, giải được W <= 10^5",cons:"Bó tay khi W = 10^9",whenToUse:"N · W <= 10^8"},{algorithm:"Knapsack Đổi trục",coreIdea:"dp[v] = min weight để đạt giá trị v",timeComplexity:"O(N · Σv_i)",spaceComplexity:"O(Σv_i)",pros:"Giải mượt W = 10^9 khi Σv_i nhỏ",cons:"Không dùng được nếu cả W lẫn v_i đều tới 10^9",whenToUse:"W lớn nhưng N · max(v_i) <= 10^7"}],problemSlugs:["atcoder-dp-knapsack-1","atcoder-dp-knapsack-2","cses-book-shop","cses-money-sums","atcoder-dp-lcs","cses-edit-distance","atcoder-dp-grid-1","hsg-knapsack-loop-dir-bug","hsg-knapsack-bitset-subset","hsg-knapsack-bounded-binary"]},{topicId:"t-5-7",topicSlug:"dp-tree-bitmask",version:"1.0.0",tier:"olympiad",intro:{problemSolved:"Khi trạng thái không chỉ là một chỉ số mảng mà là **một tập con các đỉnh đã thăm** (Bitmask DP cho $N \\le 20$, ví dụ đếm đường đi Hamilton) hoặc **một cây con gốc $u$** (Tree DP & kỹ thuật Đổi gốc Rerooting DP tính kết quả cho MỌI đỉnh làm gốc trong $O(N)$).",whyLearn:"Bitmask DP và Tree DP / Rerooting là hai dạng bài phân loại giải Quốc gia phổ biến bậc nhất trong VOI. Làm chủ kỹ thuật 2-pass Rerooting giúp bạn giải hàng loạt bài truy vấn trên cây mà không cần dùng cấu trúc dữ liệu nặng nề.",whenToUse:["Đề bài có $N \\le 20$ và yêu cầu ghép cặp/đi qua mỗi đỉnh đúng 1 lần $\\Rightarrow$ **Bitmask DP**.","Đề bài cho một **Cây** ($N \\le 2 \\times 10^5$) và yêu cầu tối ưu/đếm trên cây con hoặc tính giá trị cho **tất cả $N$ gốc** $\\Rightarrow$ **Tree DP & Rerooting DP**."],problemPatterns:["Hamiltonian Flights (CSES 1690) & Elevator Rides (CSES 1653) — Bitmask DP.","Independent Set trên cây (AtCoder DP P) — Tree DP 2 trạng thái (chọn/không chọn đỉnh u).","Tree Distances II (CSES 1133) — Tổng khoảng cách từ MỌI đỉnh tới tất cả đỉnh còn lại trong $O(N)$ bằng Rerooting!"]},theory:{glossary:[{term:"Bitmask DP",definition:"Quy hoạch động với trạng thái `dp[mask][...]` trong đó `mask` là số nguyên $N$-bit mã hóa tập các đối tượng đã xử lý."},{term:"Tree DP (Post-order DFS)",definition:"Tính `dp[u]` sau khi đã đệ quy tính xong `dp[v]` của mọi nút con $v$ thuộc cây con gốc $u$."},{term:"Rerooting DP (Đổi gốc 2 lượt)",definition:"Pass 1 (Bottom-Up): tính đóng góp từ cây con bên dưới mỗi đỉnh $u$. Pass 2 (Top-Down): truyền đóng góp từ phần 'phía ngoài cây con $u$' xuống các con khi dời gốc từ cha $u$ sang con $v$."}],intuitionFirst:"Xét bài **Tree Distances II (CSES 1133)**: với mỗi đỉnh $u \\in [1..N]$, tính tổng khoảng cách từ $u$ tới mọi đỉnh khác. Nếu chạy DFS $N$ lần từ mỗi đỉnh sẽ tốn $O(N^2)$.\nNhưng hãy nhìn xem điều gì xảy ra khi ta **dời gốc từ cha `u` sang con trực tiếp `v`** qua đúng 1 cạnh:\n• Toàn bộ `sz[v]` đỉnh nằm trong cây con gốc `v` đều **GẦN HƠN 1 bước** ($-\\text{sz}[v]$).\n• Toàn bộ `N - sz[v]` đỉnh nằm ngoài cây con gốc `v` đều **XA HƠN 1 bước** ($+(N - \\text{sz}[v])$).\nVậy công thức đổi gốc chỉ đúng **1 dòng $O(1)$**:\n$$\\text{ans}[v] = \\text{ans}[u] - \\text{sz}[v] + (N - \\text{sz}[v]) = \\text{ans}[u] + N - 2 \\cdot \\text{sz}[v]$$",stepByStepIdea:[{heading:"1. Khuôn mẫu Bitmask DP — CSES Hamiltonian Flights",tier:"advanced",content:"Đặt `dp[mask][u]` = số đường đi từ đỉnh `0` tới đỉnh `u` đi qua chính xác tập đỉnh trong `mask`.\n• Cơ sở: `dp[1 << 0][0] = 1`.\n• Duyệt `mask` tăng dần từ `1` đến `(1 << n) - 1` (bỏ qua nếu bit `0` tắt hoặc bit `n-1` bật khi chưa đủ mask).\n• Nếu `dp[mask][u] > 0`, với mọi cạnh `u -> v` mà bit `v` chưa bật trong `mask`: `dp[mask | (1 << v)][v] += dp[mask][u]` (mod $10^9+7$)."},{heading:"2. Khuôn mẫu Rerooting 2-Pass tổng quát (không cần phép trừ/chia)",tier:"olympiad",content:"Khi phép gộp các con là `max` hoặc nhân modulo (có thể gặp 0 nên không chia ngược được), ta dùng **Prefix & Suffix** trên danh sách con của đỉnh `u` trong Pass 2: đóng góp từ mọi anh em của con `v_i` bằng `merge(prefix[i - 1], suffix[i + 1])` — tổng thời gian vẫn tuyệt đối $O(N)$!"}],concreteWorkedExample:{inputDescription:"Cây 5 đỉnh: (1,2), (1,3), (3,4), (3,5). Tính tổng khoảng cách từ mọi đỉnh bằng Rerooting.",walkthrough:"• Pass 1 (gốc 1): `sz = [1:5, 2:1, 3:3, 4:1, 5:1]`; `ans[1] = 1 + 1 + 2 + 2 = 6`.\n• Pass 2:\n  - Sang con 2: `ans[2] = 6 + 5 - 2*1 = 9`.\n  - Sang con 3: `ans[3] = 6 + 5 - 2*3 = 5`.\n  - Từ 3 sang 4: `ans[4] = 5 + 5 - 2*1 = 8`; tương tự `ans[5] = 8`.",finalResult:"ans = [6, 9, 5, 8, 8]."}},simulation:{visualizerType:"trace_table",title:"Mô phỏng 2-Pass Rerooting DP cho CSES 1133 Tree Distances II",sampleInput:"Cây 5 đỉnh: 1-2, 1-3, 3-4, 3-5",steps:[{stepIndex:0,title:"Pass 1 (DFS Bottom-up tại gốc 1)",explanation:"Tính sz[u] và subSum[u]: sz=[5,1,3,1,1], ans[1] = 6.",variables:{pass:"Pass 1","sz[1..5]":"[5, 1, 3, 1, 1]","ans[1]":6}},{stepIndex:1,title:"Pass 2: Dời gốc 1 -> 2",explanation:"ans[2] = ans[1] + N - 2*sz[2] = 6 + 5 - 2(1) = 9.",variables:{edge:"1 -> 2","sz[2]":1,"ans[2]":9}},{stepIndex:2,title:"Pass 2: Dời gốc 1 -> 3",explanation:"ans[3] = ans[1] + N - 2*sz[3] = 6 + 5 - 2(3) = 5.",variables:{edge:"1 -> 3","sz[3]":3,"ans[3]":5}},{stepIndex:3,title:"Pass 2: Dời gốc 3 -> 4 và 3 -> 5",explanation:"ans[4] = 5 + 5 - 2(1) = 8; ans[5] = 8. Xong tất cả 5 đỉnh trong O(N)!",variables:{"ans[4]":8,"ans[5]":8,final:"[6, 9, 5, 8, 8]"}}]},codeVariants:[{id:"dp-rerooting-cses-1133",label:"Rerooting DP O(N) — CSES 1133 Tree Distances II (C++17)",description:"2 lượt DFS gọn gàng tính tổng khoảng cách cho tất cả N đỉnh.",cpp17Code:`#include <iostream>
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

    // Pass 1 (Bottom-Up): duyệt ngược order để ho\xe0n to\xe0n kh\xf4ng tr\xe0n Stack
    vector<long long> sz(n + 1, 1), subDist(n + 1, 0);
    for (int i = n - 1; i >= 1; --i) {
        int u = order[i];
        int p = parent[u];
        sz[p] += sz[u];
        subDist[p] += subDist[u] + sz[u];
    }

    // Pass 2 (Top-Down Rerooting): duyệt xu\xf4i order từ gốc 1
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
}`,lineAnnotations:[{lines:"20-30",explanation:"Thu thập thứ tự BFS vào mảng order[] giúp làm Tree DP & Rerooting bằng vòng lặp thuần — tuyệt đối không bao giờ Stack Overflow trên cây 2×10^5 đỉnh!"},{lines:"47",explanation:"Công thức đổi gốc O(1): dời từ cha p xuống con u."}],keyVariables:[{name:"sz[u]",role:"Số đỉnh trong cây con gốc u."},{name:"ans[u]",role:"Tổng khoảng cách từ u đến mọi đỉnh khác."}],commonPitfalls:[{bug:"Dùng int cho subDist và ans",whyWrong:"Trên cây đường thẳng N = 2×10^5, tổng khoảng cách đạt N*(N-1)/2 ≈ 2×10^10 > int!",fix:"Luôn dùng long long cho tổng khoảng cách trên cây."}]},{id:"dp-bitmask-hamilton",label:"Bitmask DP — CSES 1690 Hamiltonian Flights (C++17)",description:"Đếm số đường đi từ đỉnh 1 tới đỉnh N thăm mọi đỉnh đúng 1 lần trong O(N^2 · 2^N).",cpp17Code:`#include <iostream>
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
        if (!(mask & 1)) continue; // Phải lu\xf4n xuất ph\xe1t từ đỉnh 0
        if ((mask & (1 << (n - 1))) && mask != full - 1) continue; // Kh\xf4ng tới đ\xedch sớm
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
}`,lineAnnotations:[{lines:"26-27",explanation:"Hai dòng cắt nhánh bỏ qua ~75% trạng thái không hợp lệ, giúp N = 20 chạy cực nhanh."},{lines:"34-35",explanation:"Tránh phép chia dư % chậm bên trong vòng lặp trong cùng bằng if (val >= MOD) val -= MOD."}],keyVariables:[{name:"dp[mask][u]",role:"Số đường đi thăm đúng tập mask và dừng tại u."}],commonPitfalls:[{bug:"Quên xử lý đa cạnh giữa cùng 2 thành phố hoặc dùng % MOD bên trong vòng lặp nóng",whyWrong:"Đồ thị có thể có nhiều chuyến bay trùng (u, v) nên danh sách kề vector vẫn cộng đúng từng cạnh; dùng trừ MOD nhanh hơn phép chia % đáng kể khi N = 20.",fix:"Giữ danh sách kề đầy đủ và dùng phép trừ khi >= MOD."}]}],analysis:{timeComplexity:"Rerooting DP: O(N); Bitmask DP: O((V + E) · 2^V)",timeDerivation:"Rerooting thăm mỗi cạnh đúng 2 lần (1 lần lên, 1 lần xuống).",spaceComplexity:"Rerooting: O(N); Bitmask DP: O(N · 2^N)",spaceDerivation:"Với N = 20, dp[2^20][20] kiểu int tốn ~84 MB (vừa đẹp dưới 256 MB).",correctnessProof:"Với Rerooting: mọi cạnh (p, u) tách cây thành đúng 2 thành phần rời nhau có kích thước sz[u] và N - sz[u]. Chuyển gốc qua cạnh (p, u) làm giảm 1 đơn vị khoảng cách tới mọi đỉnh thuộc phía u và tăng 1 tới phía p.",applicabilityConditions:["Bitmask DP: N <= 20..22.","Rerooting DP: đồ thị là cây."],limitationsAndCounterexamples:["Bitmask DP không mở rộng được lên N = 30 vì 2^30 > 10^9."]},comparison:[{algorithm:"DFS từ từng đỉnh (Naive)",coreIdea:"Chạy DFS N lần từ mỗi gốc u",timeComplexity:"O(N^2)",spaceComplexity:"O(N)",pros:"Rất dễ viết, dùng kiểm tra Stress Test",cons:"TLE khi N > 5000",whenToUse:"Subtask 1 (N <= 2000)"},{algorithm:"2-Pass Rerooting DP",coreIdea:"Pass 1 tính cây con, Pass 2 dời gốc từ cha sang con",timeComplexity:"O(N)",spaceComplexity:"O(N)",pros:"Tối ưu tuyệt đối O(N)",cons:"Cần tìm công thức chuyển cha -> con (hoặc prefix/suffix)",whenToUse:"Mọi bài hỏi giá trị hàm cây tại tất cả N đỉnh"}],problemSlugs:["cses-tree-distances-2","cses-hamiltonian-flights","cses-elevator-rides","atcoder-dp-independent-set","atcoder-dp-matching","atcoder-dp-slimes","atcoder-dp-digit-sum","atcoder-dp-longest-path","hsg-dp-rerooting-bug","hsg-dp-tree-max-matching"]}],D=[{topicId:"t-6-1",topicSlug:"string-hashing-kmp",version:"1.0.0",tier:"advanced",intro:{problemSolved:"Cho văn bản $T$ độ dài $N \\le 10^6$ và xâu mẫu $P$ độ dài $M \\le 10^6$. Làm sao đếm mọi vị trí xuất hiện của $P$ trong $T$, hoặc so sánh hai xâu con bất kỳ $S[l_1..r_1]$ và $S[l_2..r_2]$ chỉ trong **$O(1)$** thay vì $O(N)$?",whyLearn:"Xử lý xâu (Strings) là mảng chuyên sâu rất hay xuất hiện trong đề thi HSGQG. **KMP** cho lời giải tất định $O(N + M)$ tuyệt đối, còn **Rolling Hash (Double Hash)** là công cụ đa năng giúp so sánh xâu con $O(1)$, tìm xâu đối xứng dài nhất bằng Binary Search và giải nhanh nhiều bài xâu khó trong phòng thi.",whenToUse:["Tìm kiếm mẫu, tìm chu kỳ nhỏ nhất của xâu, xây dựng Automaton KMP $\\Rightarrow$ dùng **KMP**.","So sánh nhanh hàng trăm nghìn cặp xâu con, đếm xâu con phân biệt, kết hợp Binary Search tìm LCP của hai hậu tố trong $O(\\log N)$ $\\Rightarrow$ dùng **Double Rolling Hash**."],problemPatterns:["String Matching (CSES 1753).","Tìm xâu vừa là tiền tố, vừa là hậu tố, vừa xuất hiện ở giữa (CF 126B Password).","So sánh thứ tự từ điển 2 xâu con trong $O(\\log N)$ bằng Rolling Hash + Binary Search."]},theory:{glossary:[{term:"Hàm tiền tố KMP (Prefix Function $\\pi[i]$)",definition:"Độ dài lớn nhất của tiền tố thực sự (ngắn hơn $i+1$) của $S[0..i]$ mà đồng thời cũng là hậu tố của $S[0..i]$.",example:"Với S = 'ababa': π = [0, 0, 1, 2, 3]."},{term:"Polynomial Rolling Hash",definition:"Ánh xạ xâu $S[1..n]$ thành số nguyên $\\sum_{i=1}^n S[i] \\cdot B^{n-i} \\bmod M$. Mã băm đoạn $[l, r]$ tính trong $O(1)$: `(H[r] - H[l-1] * powB[r - l + 1]) mod M`."},{term:"Hash Collision (Đụng độ băm)",definition:"Hai xâu khác nhau cho cùng giá trị Hash. Theo Nghịch lý Ngày sinh (Birthday Paradox), dùng 1 modulo $10^9+7$ khi so sánh nhiều cặp có xác suất đụng độ đáng kể $\\Rightarrow$ **BẮT BUỘC dùng Double Hash** (2 modulo nguyên tố lớn khác nhau)!"}],intuitionFirst:"Trong thuật toán khớp mẫu ngây thơ, khi so khớp $P$ tới ký tự thứ 10 rồi gặp sai khác, ta vứt bỏ hết công sức và lùi lại thử từ vị trí kế tiếp. **KMP** thông minh hơn: nó nhận ra rằng đoạn đã khớp trước đó có một **hậu tố trùng với tiền tố của $P$** (lưu sẵn trong $\\pi[j - 1]$), nên ta nhảy thẳng con trỏ `j = pi[j - 1]` mà KHÔNG BAO GIỜ lùi con trỏ `i` trên văn bản $T$! Vì `j` chỉ tăng tối đa $N$ lần và mỗi bước nhảy giảm `j` ít nhất 1, tổng số bước nhảy toàn chương trình không vượt quá $N$ $\\Rightarrow$ tổng thời gian $O(N + M)$!",stepByStepIdea:[{heading:"1. Thuật toán KMP chuẩn 10 dòng",tier:"foundation",content:"Xây mảng `pi` cho xâu `S`: đặt `pi[0] = 0`. Cho `i = 1..n-1`:\n• `int j = pi[i - 1];`\n• `while (j > 0 && s[i] != s[j]) j = pi[j - 1];`\n• `if (s[i] == s[j]) ++j;`\n• `pi[i] = j;`\nĐể tìm mọi vị trí của `P` trong `T`: tạo xâu `P + '#' + T` (với `#` không xuất hiện trong bảng chữ cái) rồi đếm mọi vị trí có `pi[i] == P.size()`!"},{heading:"2. Double Rolling Hash chống mọi bộ test Anti-Hash",tier:"advanced",content:"Chọn 2 cặp `(Base, Mod)` độc lập, ví dụ `(311, 10^9 + 7)` và `(313, 10^9 + 9)` (hoặc sinh `Base` ngẫu nhiên bằng `mt19937` theo đồng hồ thời gian). Hai xâu con được coi là bằng nhau khi và chỉ khi **cả hai giá trị hash `(h1, h2)` đều bằng nhau** — xác suất sai nhỏ hơn $10^{-18}$!"}],concreteWorkedExample:{inputDescription:"Tính mảng π cho S = 'ababcabab'.",walkthrough:"• i=0 ('a'): π[0]=0\n• i=1 ('b'): π[1]=0\n• i=2 ('a'): khớp S[0]='a' -> π[2]=1\n• i=3 ('b'): khớp S[1]='b' -> π[3]=2\n• i=4 ('c'): không khớp S[2]='a' -> nhảy j=π[1]=0 -> π[4]=0\n• i=5..8 ('abab'): khớp lần lượt -> π[5..8] = [1, 2, 3, 4].",finalResult:"π = [0, 0, 1, 2, 0, 1, 2, 3, 4]."}},simulation:{visualizerType:"array_pointers",title:"Mô phỏng tính mảng Prefix Function π của KMP trên 'ababcabab'",sampleInput:'S = "ababcabab"',steps:[{stepIndex:0,title:"Khởi tạo i=0..3 ('abab') -> π = [0, 0, 1, 2]",explanation:"Tiền tố 'ab' trùng hậu tố 'ab' tại vị trí 3 -> π[3] = 2.",variables:{i:3,j:2,char:"'b'","pi[3]":2},arrayState:[{index:0,value:"a",label:"0",highlight:"sorted"},{index:1,value:"b",label:"0",highlight:"sorted"},{index:2,value:"a",label:"1",highlight:"window"},{index:3,value:"b",label:"2",highlight:"active"},{index:4,value:"c",label:"?",highlight:"default"},{index:5,value:"a",label:"?",highlight:"default"}]},{stepIndex:1,title:"i = 4 ('c'): Không khớp S[2]='a' -> Nhảy ngược j = π[1] = 0",explanation:"Không có tiền tố nào kết thúc bằng 'c' -> π[4] = 0.",variables:{i:4,char:"'c'",fallback:"j: 2 -> 0","pi[4]":0},arrayState:[{index:0,value:"a",label:"0",highlight:"default"},{index:1,value:"b",label:"0",highlight:"default"},{index:2,value:"a",label:"1",highlight:"eliminated"},{index:3,value:"b",label:"2",highlight:"default"},{index:4,value:"c",label:"0",highlight:"pivot"},{index:5,value:"a",label:"?",highlight:"default"}]},{stepIndex:2,title:"i = 5..8 ('abab') -> π tăng liên tiếp 1, 2, 3, 4!",explanation:"Hậu tố 'abab' khớp hoàn toàn tiền tố độ dài 4 của S!",variables:{i:8,"pi[5..8]":"[1, 2, 3, 4]",longestBorder:'"abab" (len 4)'},arrayState:[{index:0,value:"a",label:"0",highlight:"found"},{index:1,value:"b",label:"0",highlight:"found"},{index:2,value:"a",label:"1",highlight:"found"},{index:3,value:"b",label:"2",highlight:"found"},{index:4,value:"c",label:"0",highlight:"default"},{index:5,value:"a",label:"1",highlight:"window"},{index:6,value:"b",label:"2",highlight:"window"},{index:7,value:"a",label:"3",highlight:"window"},{index:8,value:"b",label:"4",highlight:"active"}]}]},codeVariants:[{id:"kmp-cses-1753",label:"KMP chuẩn C++17 — O(N + M) tất định (CSES 1753 String Matching)",description:"Tính mảng prefix function cho P + '#' + T.",cpp17Code:`#include <iostream>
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
}`,lineAnnotations:[{lines:"11",explanation:"Nhảy về tiền tố dài nhất nhỏ hơn khớp với hậu tố hiện tại -> tổng số lần nhảy toàn vòng for <= n."},{lines:"25",explanation:"Ký tự ngăn cách '#' đảm bảo giá trị pi không bao giờ vượt quá độ dài của pattern."}],keyVariables:[{name:"pi[i]",role:"Độ dài border (tiền tố = hậu tố thực sự) dài nhất tại vị trí i."}],commonPitfalls:[{bug:"Không chèn ký tự phân cách '#' giữa pattern và text",whyWrong:"pi[i] có thể kéo dài vượt quá |pattern| gây đếm thiếu hoặc sai vị trí khớp.",fix:"Luôn chèn ký tự sentinel không nằm trong bảng chữ cái của dữ liệu."}]},{id:"double-rolling-hash",label:"Double Rolling Hash C++17 — So sánh xâu con bất kỳ trong O(1)",description:"Dùng 2 modulo nguyên tố lớn 10^9+7 và 10^9+9 chống va chạm.",cpp17Code:`#include <iostream>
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
}`,lineAnnotations:[{lines:"30-33",explanation:"Xử lý hiệu modulo âm bằng if (x < 0) x += M để đảm bảo hash luôn nằm trong [0, M-1]."}],keyVariables:[{name:"h1, h2",role:"Mã băm tiền tố theo 2 cơ số & modulo độc lập."}],commonPitfalls:[{bug:"Chỉ dùng 1 modulo 10^9 + 7 trên các kỳ thi có test anti-hash (Codeforces)",whyWrong:"Có thể tạo 2 xâu Thue-Morse gây collision cho 1 modulo cố định -> WA!",fix:"Luôn dùng Double Hash (2 modulo khác nhau)."}]}],analysis:{timeComplexity:"KMP: O(N + M); Double Hash: Build O(N), Query O(1)",timeDerivation:"Trong KMP, giá trị j tăng tối đa 1 ở mỗi bước i (tối đa N lần tăng), mà mỗi vòng while giảm j ít nhất 1 -> tổng số bước while <= N.",spaceComplexity:"O(N + M)",spaceDerivation:"Mảng pi hoặc mảng h1, h2, p1, p2.",correctnessProof:"Với KMP, chuỗi j, pi[j-1], pi[pi[j-1]-1], ... liệt kê đầy đủ theo thứ tự giảm dần MỌI border của tiền tố S[0..i-1], nên phần tử đầu tiên mở rộng được bằng S[i] chắc chắn là border dài nhất của S[0..i].",applicabilityConditions:["Mọi bài khớp xâu và truy vấn so sánh xâu con."],limitationsAndCounterexamples:["Nếu có nhiều mẫu P_1..P_k cùng lúc, chạy KMP k lần tốn O(kN) -> nâng cấp lên Aho-Corasick!"]},comparison:[{algorithm:"KMP",coreIdea:"Mảng tiền tố π tất định",timeComplexity:"O(N + M)",spaceComplexity:"O(N + M)",pros:"Chính xác 100%, không bao giờ va chạm",cons:"Không so sánh trực tiếp 2 đoạn [l1, r1] và [l2, r2] bất kỳ trong O(1)",whenToUse:"Khớp mẫu, chu kỳ xâu, border, Automaton DP"},{algorithm:"Double Rolling Hash",coreIdea:"Đa thức băm theo 2 modulo",timeComplexity:"Build O(N), Query O(1)",spaceComplexity:"O(N)",pros:"Cực đa năng (so sánh đoạn O(1), Binary Search LCP, Palindrome)",cons:"Có xác suất va chạm cực nhỏ (~10^-18 với Double Hash)",whenToUse:"Truy vấn so sánh nhiều xâu con hoặc kết hợp Binary Search / Hash Set"}],problemSlugs:["cses-string-matching","cf-password-kmp","hsg-kmp-min-period","hsg-hash-single-mod-bug","hsg-hash-longest-palindrome-bs","hsg-hash-distinct-substrings","hsg-kmp-automaton-dp","hsg-z-function-matching","hsg-hash-lex-compare-sub","hsg-kmp-two-patterns"]},{topicId:"t-6-11",topicSlug:"max-flow-dinic",version:"1.0.0",tier:"olympiad",intro:{problemSolved:"Cho mạng vận tải có hướng với khả năng thông qua (capacity) trên từng cạnh, một nguồn $S$ và một đích $T$. Tìm **luồng cực đại (Max Flow)** truyền được từ $S$ tới $T$ và **lát cắt nhỏ nhất (Min Cut)** tách rời $S$ khỏi $T$.",whyLearn:"Luồng cực đại & Lát cắt nhỏ nhất (Max Flow / Min Cut) là 'vũ khí tối thượng' của HSGQG/IOI: rất nhiều bài toán ghép cặp, phân công, chọn dự án phụ thuộc (Project Selection), cắt cạnh bảo vệ mạng đều quy về một mạng luồng và giải sạch bằng **Thuật toán Dinic**.",whenToUse:["Đề bài hỏi lưu lượng tối đa, số đường đi không chung cạnh/không chung đỉnh tối đa, hoặc cặp ghép hai phía cực đại.","Đề bài hỏi chi phí nhỏ nhất để phá hủy/tách tập đối tượng thành 2 nhóm (Min Cut — Định lý Max-Flow Min-Cut)."],problemPatterns:["Download Speed (CSES 1694 — Max Flow thuần).","Police Chase (CSES 1695 — Truy vết đúng các cạnh thuộc Lát cắt nhỏ nhất Min Cut).","School Dance (CSES 1696 — Cặp ghép cực đại hai phía giải bằng Dinic trong $O(E\\sqrt{V})$)."]},theory:{glossary:[{term:"Đồ thị thặng dư (Residual Graph)",definition:"Mỗi cạnh xuôi $(u \\to v, c)$ luôn đi kèm một **cạnh ngược** $(v \\to u, 0)$. Khi đẩy thêm luồng $f$ qua $(u \\to v)$, khả năng còn lại của cạnh xuôi giảm $f$ còn cạnh ngược tăng $f$ — cho phép thuật toán 'rút lại' luồng đã đẩy sai để chuyển sang nhánh tối ưu hơn!"},{term:"Đồ thị tầng (Level Graph)",definition:"Xây bằng BFS từ $S$ chỉ đi qua các cạnh còn dung lượng $> 0$, gán `level[v] = level[u] + 1`."},{term:"Luồng chặn (Blocking Flow)",definition:"Tập các luồng đẩy dọc theo Level Graph sao cho mọi đường từ $S$ tới $T$ trên Level Graph đều có ít nhất 1 cạnh bão hòa. Nhờ con trỏ `ptr[u]` (Current Arc Optimization), tìm Blocking Flow tốn $O(V \\cdot E)$."}],intuitionFirst:"Điểm thần kỳ nhất của Max Flow chính là **cạnh ngược (reverse edge)**: nó đóng vai trò nút 'Undo' (hoàn tác). Nếu ban đầu bạn lỡ đẩy 5 đơn vị luồng đi qua một đường làm tắc đường tối ưu khác, đường tăng sau này chỉ cần đi ngược lại trên cạnh ngược để tự động điều hướng lại 5 đơn vị đó mà không cần quay lui vét cạn! Thuật toán **Dinic** đẩy nhanh quá trình này bằng cách xây bản đồ khoảng cách ngắn nhất `level[]` bằng BFS rồi đẩy đồng loạt toàn bộ luồng trên các đường ngắn nhất đó bằng DFS + `ptr[u]`.",stepByStepIdea:[{heading:"1. Quy trình Dinic chuẩn 40 dòng",tier:"olympiad",content:"Lặp chừng nào BFS từ $S$ vẫn tới được $T$ (`level[T] != -1`):\n1) Reset mảng con trỏ cạnh hiện tại `ptr` về `0`.\n2) Gọi `dfs(S, INF)` liên tục cho đến khi trả về `0`, cộng dồn luồng đẩy được vào `totalFlow`.\n3) Trong `dfs(u, pushed)`: dùng tham chiếu `for (int& cid = ptr[u]; cid < adj[u].size(); ++cid)` để **không bao giờ xét lại các cạnh ngõ cụt** trong cùng một phase BFS!"},{heading:"2. Truy vết Lát cắt nhỏ nhất (Min Cut — CSES Police Chase)",tier:"olympiad",content:"Sau khi Dinic dừng (BFS không thể tới $T$ được nữa), gọi $A$ là tập tất cả các đỉnh vẫn tới được từ $S$ trên đồ thị thặng dư (`level[u] != -1`), và $B = V \\setminus A$ (`level[v] == -1`). Tập mọi cạnh gốc $(u \\to v)$ có $u \\in A$ và $v \\in B$ chính là **Lát cắt nhỏ nhất** với tổng dung lượng bằng đúng Max Flow!"}],concreteWorkedExample:{inputDescription:"Mạng 4 đỉnh S=1, T=4: 1->2(3), 1->3(2), 2->3(2), 2->4(2), 3->4(3).",walkthrough:"• BFS 1: `level = [1:0, 2:1, 3:1, 4:2]`.\n• Blocking flow 1: đẩy 2 qua `1->2->4`, đẩy 2 qua `1->3->4` (tổng = 4).\n• BFS 2 trên mạng thặng dư: `1->2` còn 1, `2->3` còn 2, `3->4` còn 1 -> đường tăng `1->2->3->4` đẩy thêm 1 (tổng = 5).\n• BFS 3: không còn đường từ 1 đến 4 -> Max Flow = 5! Tập $A = \\{1\\}$ vì cả `1->2` và `1->3` đều bão hòa (3+2 = 5).",finalResult:"Max Flow = Min Cut = 5."}},simulation:{visualizerType:"graph_traversal",title:"Mô phỏng thuật toán Dinic (Level Graph & Blocking Flow) từ S=1 đến T=4",sampleInput:"1->2(3), 1->3(2), 2->3(2), 2->4(2), 3->4(3)",steps:[{stepIndex:0,title:"BFS 1: Dựng Level Graph (dist = [0, 1, 1, 2])",explanation:"Các đường ngắn nhất dài 2 cạnh: 1->2->4 và 1->3->4.",variables:{phase:"BFS 1",levels:"1:0, 2:1, 3:1, 4:2",flow:0},graphState:{nodes:[{id:"1",x:70,y:110,dist:"L0",state:"current"},{id:"2",x:230,y:45,dist:"L1",state:"queued"},{id:"3",x:230,y:175,dist:"L1",state:"queued"},{id:"4",x:390,y:110,dist:"L2",state:"queued"}],edges:[{from:"1",to:"2",weight:3,active:!0},{from:"1",to:"3",weight:2,active:!0},{from:"2",to:"3",weight:2},{from:"2",to:"4",weight:2,active:!0},{from:"3",to:"4",weight:3,active:!0}]}},{stepIndex:1,title:"Blocking Flow 1: Đẩy +2 qua 1->2->4 và +2 qua 1->3->4",explanation:"Tổng luồng đạt 4. Cạnh 1->2 còn 1, 2->3 còn 2, 3->4 còn 1.",variables:{phase:"DFS 1",pushed:"+2 +2 = 4",totalFlow:4},graphState:{nodes:[{id:"1",x:70,y:110,dist:"L0",state:"visited"},{id:"2",x:230,y:45,dist:"L1",state:"visited"},{id:"3",x:230,y:175,dist:"L1",state:"visited"},{id:"4",x:390,y:110,dist:"L2",state:"visited"}],edges:[{from:"1",to:"2",weight:1,relaxed:!0},{from:"1",to:"3",weight:0,relaxed:!0},{from:"2",to:"3",weight:2},{from:"2",to:"4",weight:0,relaxed:!0},{from:"3",to:"4",weight:1,relaxed:!0}]}},{stepIndex:2,title:"BFS 2 + DFS 2: Đường tăng mới 1->2->3->4 (+1) -> Max Flow = 5!",explanation:"Cạnh 1->2 và 3->4 đều về 0. BFS tiếp theo không chạm được 4 -> Kết thúc với Max Flow = 5!",variables:{phase:"BFS 2 / Done",pushed:"+1",totalFlow:5,minCut:"{(1,2), (1,3)} = 5"},graphState:{nodes:[{id:"1",x:70,y:110,dist:"A",state:"current"},{id:"2",x:230,y:45,dist:"B",state:"visited"},{id:"3",x:230,y:175,dist:"B",state:"visited"},{id:"4",x:390,y:110,dist:"B",state:"visited"}],edges:[{from:"1",to:"2",weight:0,active:!0},{from:"1",to:"3",weight:0,active:!0},{from:"2",to:"3",weight:1},{from:"2",to:"4",weight:0},{from:"3",to:"4",weight:0}]}}]},codeVariants:[{id:"dinic-cses-1694",label:"Thuật toán Dinic chuẩn C++17 (CSES 1694 Download Speed)",description:"Gồm Level Graph BFS, DFS Current-Arc Optimization và truy vết tập cắt A.",cpp17Code:`#include <algorithm>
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
}`,lineAnnotations:[{lines:"21-26",explanation:"Mỗi cạnh xuôi luôn đi kèm 1 cạnh ngược cap=0 với chỉ số rev trỏ ngược lại chính xác."},{lines:"48",explanation:"Tham chiếu int& cid = ptr[u] là chìa khóa giúp Dinic đạt O(V^2 E) thay vì O(V · E^2)."}],keyVariables:[{name:"level[u]",role:"Khoảng cách BFS từ nguồn S trên đồ thị thặng dư."},{name:"ptr[u]",role:"Con trỏ cạnh hiện tại tránh duyệt lại ngõ cụt trong DFS."}],commonPitfalls:[{bug:"Quên dấu tham chiếu & ở for (int& cid = ptr[u]; ...)",whyWrong:"Con trỏ ptr[u] không được cập nhật -> DFS duyệt lại vô số nhánh chết gây TLE!",fix:"Bắt buộc dùng int& cid = ptr[u]."},{bug:"Dùng int cho biến flow và cap khi dung lượng cạnh tới 10^9",whyWrong:"Tổng luồng cực đại có thể lên tới M × 10^9 vượt xa int!",fix:"Luôn dùng long long cho cap và flow."}]},{id:"dinic-bipartite",label:"Ứng dụng Dinic giải Cặp ghép hai phía cực đại O(E√V) (CSES 1696 School Dance)",description:"Nối nguồn S tới tập trái (cap=1), tập trái sang phải (cap=1), tập phải tới T (cap=1).",cpp17Code:`#include <iostream>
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
}`,lineAnnotations:[{lines:"72-74",explanation:"Cạnh từ tập trái u sang tập phải (n + v) có cap còn lại bằng 0 nghĩa là đã được ghép!"}],keyVariables:[{name:"S, T",role:"Siêu nguồn 0 và siêu đích n + m + 1."}],commonPitfalls:[{bug:"Quên đánh số lại tập phải thành n + v dẫn tới trùng chỉ số đỉnh với tập trái",whyWrong:"Trộn lẫn đỉnh hai bên đồ thị hai phía!",fix:"Luôn dịch chỉ số tập phải thêm +n."}]}],analysis:{timeComplexity:"Tổng quát O(V^2 · E); Mạng đơn vị / Bipartite Matching: O(E √V)",timeDerivation:"Mỗi lượt BFS làm tăng khoảng cách level[T] nghiêm ngặt ít nhất 1 (tối đa V lượt); mỗi lượt Blocking Flow tốn O(V · E).",spaceComplexity:"O(V + E)",spaceDerivation:"Lưu 2E cạnh xuôi & ngược.",correctnessProof:"Theo Định lý Ford-Fulkerson (Max-Flow Min-Cut): khi không còn đường tăng trong đồ thị thặng dư, tập A các đỉnh tới được từ S định nghĩa một lát cắt (A, V\\A) bão hòa hoàn toàn có dung lượng bằng đúng giá trị luồng hiện tại -> cả luồng lẫn lát cắt đều tối ưu tuyệt đối.",applicabilityConditions:["Mọi bài toán tối ưu hóa luồng / lát cắt trên mạng dung lượng không âm."],limitationsAndCounterexamples:["Nếu cạnh còn có thêm CHI PHÍ (cost) mỗi đơn vị luồng cần tối thiểu hóa, phải nâng cấp lên Min-Cost Max-Flow (SPFA / Dijkstra với Johnson Potential)."]},comparison:[{algorithm:"Edmonds-Karp",coreIdea:"Tìm từng đường tăng ngắn nhất bằng BFS",timeComplexity:"O(V · E^2)",spaceComplexity:"O(V + E)",pros:"Dễ hiểu nhất",cons:"Quá chậm cho bài HSGQG",whenToUse:"Chỉ dùng để học khái niệm đường tăng"},{algorithm:"Dinic",coreIdea:"Level Graph + Blocking Flow + Current Arc",timeComplexity:"O(V^2 E) / O(E√V) mạng đơn vị",spaceComplexity:"O(V + E)",pros:"Chuẩn mực thi đấu HSGQG/IOI, thực tế chạy cực nhanh",cons:"Cần viết chính xác tham chiếu ptr[u]",whenToUse:"Mọi bài Max Flow, Min Cut, Bipartite Matching lớn"}],problemSlugs:["cses-download-speed","cses-police-chase","cses-school-dance","hsg-flow-ptr-bug","hsg-flow-vertex-capacity","hsg-flow-project-selection","hsg-flow-disjoint-paths","hsg-flow-grid-min-cut","hsg-flow-circulation-demand","hsg-flow-matching-konig"]},{topicId:"t-7-1",topicSlug:"hsgqg-strategy-partial",version:"1.0.0",tier:"olympiad",intro:{problemSolved:"Rất nhiều thí sinh nắm vững kiến thức thuật toán nhưng vẫn trượt giải HSGQG (VOI) vì sai chiến thuật phòng thi: sa đà 2 tiếng vào một ý tưởng sai chưa kiểm chứng, bỏ trống 2 bài còn lại, hoặc nộp bài có lỗi biên nhỏ mà không chạy Stress Test.",whyLearn:"Trong kỳ thi HSGQG (2 ngày × 180 phút × 3 bài, mỗi bài chia 3–5 Subtask có trọng số riêng), chênh lệch giữa giải Khuyến khích và giải Nhì/Nhất thường nằm ở **kỷ luật ăn điểm từng Subtask (Partial Scoring)** và **quy trình Stress Testing tự động**.",whenToUse:["Trong mọi kỳ thi thử 180 phút và kỳ thi HSG Tỉnh / Quốc gia chính thức.","Bất cứ khi nào bạn nghi ngờ lời giải tối ưu của mình có thể còn bug ở trường hợp biên."],problemPatterns:["Chiến lược phân rã Subtask: Subtask 1 vét cạn (20–30%) $\\to$ Subtask 2 DP/DS cơ bản (20–30%) $\\to$ Subtask Full.","Kỹ thuật gộp nhiều thuật toán khác nhau trong cùng 1 file C++17 (if N <= 20 chạy Subtask 1, else chạy thuật toán lớn).","Stress Testing 4 thành phần: `gen.cpp` (sinh test ngẫu nhiên N nhỏ) + `brute.cpp` (thuật toán ngây thơ chắc chắn đúng) + `sol.cpp` (thuật toán tối ưu) + vòng lặp đối chiếu."]},theory:{glossary:[{term:"Partial Scoring (Ăn điểm thành phần)",definition:"Chiến thuật ưu tiên cài đặt nhanh và chắc chắn các thuật toán đơn giản giải quyết trọn vẹn từng Subtask trước khi dành thời gian tối ưu lên Subtask 100%."},{term:"Stress Testing (Kiểm thử áp lực ngẫu nhiên)",definition:"Chạy song song lời giải tối ưu (`sol`) và lời giải vét cạn chắc chắn đúng (`brute`) trên hàng nghìn bộ test nhỏ sinh ngẫu nhiên cho tới khi hai kết quả khác nhau — lập tức lộ ra test phản ví dụ nhỏ nhất để debug!"}],intuitionFirst:"Hãy tính một bài toán thực tế phòng thi HSGQG: mỗi ngày có 3 bài, tối đa 21 điểm (7 điểm/bài). Một thí sinh dành 170 phút cố lấy 7 điểm bài 1 (lỡ sai 1 lỗi biên còn 2 điểm) và bỏ trắng bài 2, bài 3 -> tổng **2/21 điểm**. Trong khi thí sinh có kỷ luật Partial Scoring ăn chắc 4 điểm bài 1 (Subtask 1+2), 4 điểm bài 2 (Subtask 1+2), 3.5 điểm bài 3 (Subtask 1+2) trong 110 phút đầu -> chắc chắn **11.5/21 điểm** trong tay trước khi bình tĩnh nghĩ Full ở 70 phút cuối!",stepByStepIdea:[{heading:"1. Quy trình 180 phút vàng trong phòng thi VOI",tier:"olympiad",content:"• **Phút 0–20**: Đọc KỸ cả 3 bài (không bỏ bài nào!), gạch chân giới hạn từng Subtask, phân loại độ khó và lên kế hoạch thứ tự ăn điểm.\n• **Phút 20–90**: Thu hoạch chắc chắn mọi Subtask dễ và trung bình ở cả 3 bài + cài đặt lời giải Full cho bài dễ nhất. Nhớ tận dụng luôn code Subtask 1 làm `brute` để Stress Test cho lời giải Full!\n• **Phút 90–160**: Tập trung giải quyết thuật toán tối ưu cho 1–2 bài có triển vọng nhất.\n• **Phút 160–180**: **KHÔNG viết thuật toán mới nữa!** Kiểm tra kỹ tên file I/O (`freopen`), biên dịch `-Wall -Wextra`, test biên ($N=1$, tràn số, giới hạn bộ nhớ) và kiểm tra lại từng file nộp."},{heading:"2. Giải mã giới hạn Subtask thành gợi ý thuật toán",tier:"olympiad",content:"• Subtask có **$N \\le 20$**: Vét cạn quay lui hoặc Bitmask DP.\n• Subtask có **đồ thị là Đường thẳng (Line) hoặc Cây (Tree)**: gợi ý mạnh hãy nghĩ về Prefix Sum / Segment Tree (trên đường thẳng) rồi tổng quát hóa lên Euler Tour / HLD (trên cây)!\n• Subtask có **mọi giá trị $A_i \\le 100$**: DP theo giá trị hoặc đếm tần suất.\n• Subtask **không có thao tác cập nhật**: dùng thuật toán tĩnh (Prefix Sum, Sparse Table, Offline)."}],concreteWorkedExample:{inputDescription:"Giả sử bạn cài thuật toán Tham lam/DP tối ưu cho một bài mảng, test mẫu đúng hết nhưng bạn muốn kiểm chứng chắc chắn 100% trước khi nộp.",walkthrough:"• Viết `brute()` vét cạn chỉ 12 dòng cho $N \\le 8$.\n• Viết vòng lặp chạy 10,000 test ngẫu nhiên với `mt19937 rng(42)`, $N \\in [1, 8]$, $A_i \\in [-5, 5]$.\n• Ở test thứ 47, `brute` ra `12` còn `sol` ra `10` với mảng `A = [3, -2, 4, -1, 5]` -> bạn có ngay bộ test tối giản 5 phần tử để nhìn thấu lỗi sai trong 30 giây!",finalResult:"Phát hiện lỗi biên trước khi nộp bài, cứu trọn 100% điểm bài thi."}},simulation:{visualizerType:"trace_table",title:"Mô phỏng luồng Stress Testing tự động phát hiện phản ví dụ nhỏ nhất",sampleInput:"10,000 random tests (N ∈ [1..8], A[i] ∈ [-5..5])",steps:[{stepIndex:0,title:"Test #1..#46: brute == sol",explanation:"46 bộ test ngẫu nhiên đầu tiên cho kết quả khớp nhau.",variables:{testId:"1..46",status:"PASS",mismatches:0}},{stepIndex:1,title:"Test #47: PHÁT HIỆN SAI KHÁC!",explanation:"Input: N=5, A=[3, -2, 4, -1, 5]. brute=9, sol=7 (sol quên xét số âm!).",variables:{testId:47,brute:9,sol:7,status:"COUNTEREXAMPLE FOUND!"}},{stepIndex:2,title:"Sửa lỗi trong sol() và chạy lại 10,000 test",explanation:"Sau khi sửa điều kiện biên, 10,000/10,000 test đều khớp tuyệt đối!",variables:{testId:"1..10000",status:"ALL PASSED (100%)",confidence:"Rất cao"}}]},codeVariants:[{id:"stress-test-template",label:"Bộ khung Stress Testing tích hợp 1 file C++17 (mt19937)",description:"Chạy ngay trên mọi máy tính trong phòng thi mà không cần viết script bash phức tạp.",cpp17Code:`#include <algorithm>
#include <iostream>
#include <random>
#include <vector>
using namespace std;

// Lời giải v\xe9t cạn O(N^2) — chắc chắn đ\xfang cho N nhỏ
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
            a[i] = static_cast<long long>(rng() % 21) - 10; // [-10, 10] gồm cả số \xe2m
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
}`,lineAnnotations:[{lines:"35",explanation:"Dùng mt19937_64 (chuẩn C++17) thay cho rand() vì rand() chỉ có biên độ nhỏ và chất lượng ngẫu nhiên kém."},{lines:"40",explanation:"Luôn sinh giá trị nhỏ gồm cả số âm, số 0 và giá trị trùng lặp để dễ kích hoạt edge cases nhất!"}],keyVariables:[{name:"rng",role:"Bộ sinh số ngẫu nhiên 64-bit Mersenne Twister với seed cố định dễ tái lập."}],commonPitfalls:[{bug:"Sinh test ngẫu nhiên với N = 1000 và A[i] ∈ [1..10^9] khi Stress Test",whyWrong:"Test quá lớn làm chậm vòng lặp và khó tạo ra các trường hợp trùng nhau/bằng 0/số âm, lại không thể debug bằng tay khi fail!",fix:"Luôn sinh test NHỎ (N <= 10, giá trị trong [-5..5]) để tìm phản ví dụ ngắn gọn nhất."}]},{id:"partial-scoring-dispatcher",label:"Khuôn mẫu phân nhánh Subtask (Partial Scoring) an toàn trong 1 file",description:"Đảm bảo ăn trọn Subtask 1 (N <= 20) trong khi tách biệt hoàn toàn với thuật toán Full.",cpp17Code:`#include <iostream>
#include <vector>
using namespace std;

long long solveSubtask1(int n, const vector<long long>& a) {
    // V\xed dụ: thuật to\xe1n O(N^2) cực an to\xe0n cho Subtask N <= 2000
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
}`,lineAnnotations:[{lines:"36-37",explanation:"Khi nghi ngờ lời giải Full ở trường hợp đặc biệt, việc giữ nguyên nhánh Subtask nhỏ giúp bảo toàn tuyệt đối điểm số các subtask đầu."}],keyVariables:[{name:"solveSubtask1 / solveFull",role:"Hai hàm độc lập cho từng ngưỡng giới hạn N."}],commonPitfalls:[{bug:"Quên kiểm tra giới hạn bộ nhớ của mảng toàn cục khi ghép nhiều subtask",whyWrong:"Khai báo mảng O(N^2) toàn cục cho Subtask 1 sẽ gây MLE ở Subtask Full dù không chạy vào nhánh đó!",fix:"Chỉ cấp phát mảng cục bộ (vector) BÊN TRONG từng hàm solveSubtaskK()."}]}],analysis:{timeComplexity:"Stress Test 2,000 test nhỏ (N <= 10) chạy trong < 0.05 giây",timeDerivation:"Mỗi test N = 10 chạy brute O(N^2) chỉ tốn ~100 phép toán.",spaceComplexity:"O(N)",spaceDerivation:"Cấp phát bộ nhớ động theo từng hàm subtask.",correctnessProof:"Stress Testing không thay thế chứng minh toán học, nhưng với không gian dữ liệu nhỏ dày đặc edge case, nó loại bỏ > 95% lỗi cài đặt, off-by-one và giả thuyết tham lam sai.",applicabilityConditions:["Mọi bài toán thi đấu HSG Tỉnh, Chọn đội tuyển và HSGQG."],limitationsAndCounterexamples:["Stress Test với N nhỏ không bắt được lỗi tràn số `int` (chỉ xảy ra khi A[i] = 10^9) hoặc TLE/MLE -> cần thêm 1 bước chạy max-test (sinh 1 test cực đại N = max, A[i] = max) để đo thời gian & kiểm tra tràn số!"]},comparison:[{algorithm:"Chỉ test bằng ví dụ trong đề",coreIdea:"Chạy đúng 1-2 test mẫu rồi nộp ngay",timeComplexity:"Nhanh (~1 phút)",spaceComplexity:"-",pros:"Tiết kiệm vài phút ngắn hạn",cons:"Rủi ro cực cao nhận 0 điểm vì lỗi biên ẩn (edge case / tràn số)",whenToUse:"Không bao giờ nên áp dụng cho bài quyết định giải thưởng"},{algorithm:"Stress Test + Max Test",coreIdea:"Đối chiếu brute trên 2000 test nhỏ + đo giờ trên 1 test cực đại",timeComplexity:"Tốn ~5 phút viết bộ sinh",spaceComplexity:"-",pros:"Phát hiện hầu hết bug logic, off-by-one, TLE và tràn số trước khi nộp",cons:"Cần thành thạo mẫu code mt19937",whenToUse:"Bắt buộc cho mọi bài quan trọng trong phòng thi HSGQG"}],problemSlugs:["hsg-subtask-bridge-toll","hsg-stress-test-bug-hunt","hsg-max-test-overflow-trap","hsg-partial-tree-to-line","hsg-memory-rolling-256mb","hsg-constant-factor-cache","cses-maximum-subarray-sum","cses-array-division","cses-shortest-routes-1","cses-range-updates-sums"]}],E={"cpp-basics-io":{label:"Fast I/O, kiểu long long & chống tràn số C++17",description:"Khung đọc/ghi tốc độ cao, ép kiểu an toàn sang 64-bit và định dạng số thực chuẩn HSG.",cpp17Code:`#include <iomanip>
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
}`,timeComplexity:"$O(1)$",spaceComplexity:"$O(1)$",keyVariables:[{name:"a, b",role:"Dùng `long long` (64-bit, tới $\\approx 9 \\times 10^{18}$) để tránh tràn số khi nhân $10^9 \\times 10^9$."},{name:"ios::sync_with_stdio(false)",role:"Tắt đồng bộ `cin/cout` với `scanf/printf`, tăng tốc I/O gấp 5–10 lần."}],pitfall:{bug:"Dùng `endl` trong vòng lặp lớn và tính `int * int` rồi mới gán vào `long long`",whyWrong:"`endl` xả bộ đệm mỗi lần gây TLE; `int * int` tràn 32-bit trước khi ép kiểu sang `long long`.",fix:"Luôn xuất `'\\n'` và khai báo hoặc ép kiểu `1LL * a * b` ngay khi tính toán."}},"cpp-control-flow":{label:"Rẽ nhánh (if/else, switch) & Vòng lặp phân tích chữ số",description:"Minh họa kết hợp `for`, `while`, `if/else` tách chữ số và phân loại giá trị an toàn với số âm.",cpp17Code:`#include <cmath>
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
}`,timeComplexity:"$O(Q \\cdot \\log_{10} |X|)$",spaceComplexity:"$O(1)$",keyVariables:[{name:"t = llabs(x)",role:"Lấy trị tuyệt đối trước khi chia dư 10 để tránh chữ số âm."},{name:"do ... while",role:"Đảm bảo trường hợp biên $x = 0$ vẫn thực hiện đúng 1 vòng lặp."}],pitfall:{bug:"Kiểm tra số lẻ bằng `x % 2 == 1` khi `x` có thể âm",whyWrong:"Trong C++, `(-3) % 2 == -1` nên nhánh lẻ bị bỏ sót.",fix:"Dùng `x % 2 != 0` hoặc kiểm tra chẵn `x % 2 == 0`."}},"cpp-arrays-strings":{label:"Mảng 1D/2D (vector) & Xử lý xâu std::string",description:"Đếm tần suất ký tự chuẩn O(|S|) và duyệt ma trận 2 chiều theo hàng/cột tối ưu bộ nhớ đệm.",cpp17Code:`#include <array>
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
}`,timeComplexity:"$O(|S| + R \\cdot C)$",spaceComplexity:"$O(R \\cdot C)$",keyVariables:[{name:"freq",role:"Mảng 26 phần tử đếm số lần xuất hiện từng ký tự thường `'a'..'z'`."},{name:"grid",role:"Ma trận 2 chiều cấp phát trên Heap an toàn bằng `vector<vector<long long>>`."}],pitfall:{bug:"Khai báo mảng C kích thước lớn bên trong hàm `main()` (Stack Overflow) hoặc viết `s = s + c` trong vòng lặp",whyWrong:"Stack mặc định chỉ vài MB; `s = s + c` sao chép toàn bộ xâu mỗi bước tạo $O(|S|^2)$.",fix:"Dùng `std::vector` trên Heap và nối ký tự bằng `s.push_back(c)` hoặc `s += c`."}},"cpp-functions-struct":{label:"Hàm truyền tham chiếu (&) & Struct tùy biến",description:"Tổ chức dữ liệu bản ghi với `struct`, truyền tham chiếu hằng `const T&` tránh sao chép tốn thời gian.",cpp17Code:`#include <algorithm>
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
}`,timeComplexity:"$O(N \\log N)$",spaceComplexity:"$O(N)$",keyVariables:[{name:"operator<",role:"Định nghĩa thứ tự yếu nghiêm ngặt (Strict Weak Ordering) cho `std::sort`."},{name:"const Contestant&",role:"Truyền tham chiếu hằng tránh sao chép `std::string` tốn $O(|S|)$ mỗi phép so sánh."}],pitfall:{bug:"Truyền `vector` theo giá trị vào hàm đệ quy hoặc dùng `<=` trong `operator<`",whyWrong:"Sao chép `vector` mỗi lời gọi làm độ phức tạp nổ lên $O(N^2)$; `<=` gây UB/Crash trong `std::sort`.",fix:"Luôn truyền `const vector<T>&` hoặc `vector<T>&` và dùng so sánh nghiêm ngặt `<` / `>`."}},"cpp-debug-edge-cases":{label:"Kiểm thử biên (Edge Cases) & Bảo vệ tràn số",description:"Mẫu xử lý các biên nguy hiểm ($N = 1$, mảng toàn số âm, tràn 64-bit) với `limits` và `assert`.",cpp17Code:`#include <algorithm>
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
}`,timeComplexity:"$O(N)$",spaceComplexity:"$O(N)$",keyVariables:[{name:"numeric_limits<long long>::lowest()",role:"Khởi tạo cực tiểu an toàn tuyệt đối kể cả khi toàn bộ mảng âm."},{name:"assert(...)",role:"Bắt ngay vi phạm bất biến trong lúc kiểm thử cục bộ."}],pitfall:{bug:"Khởi tạo `best = 0` hoặc `INF = 1e9` cho bài toán dùng `long long`",whyWrong:"Sai ngay trên test toàn số âm hoặc khi đáp án thực tế vượt $10^9$.",fix:"Khởi tạo theo `a[0]` hoặc `const long long INF = (1LL << 60)`."}},"brute-force-enumeration":{label:"Quay lui (Backtracking) & Sinh hoán vị (next_permutation)",description:"Sinh toàn bộ tập con bằng quay lui có cắt nhánh và duyệt hoán vị bằng STL chuẩn C++17.",cpp17Code:`#include <algorithm>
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
}`,timeComplexity:"$O(2^N)$",spaceComplexity:"$O(N)$ ngăn xếp đệ quy",keyVariables:[{name:"idx",role:"Chỉ số phần tử đang xét quyết định chọn hoặc không chọn."},{name:"sum",role:"Tổng hiện tại của tập con đang xây dựng."}],pitfall:{bug:"Quên sắp xếp mảng trước khi dùng `next_permutation` hoặc quên khôi phục trạng thái (backtrack)",whyWrong:"`next_permutation` chỉ sinh các hoán vị lớn hơn thứ tự từ điển hiện tại nên sẽ sót cấu hình.",fix:"Luôn gọi `sort(p.begin(), p.end())` trước `do { ... } while (next_permutation(...))`."}},"sorting-compression":{label:"Rời rạc hóa tọa độ (Coordinate Compression) & Custom Sort",description:"Nén miền giá trị $[-10^9, 10^9]$ về chỉ số nguyên nhỏ $[1..M]$ bằng `sort`, `unique`, `lower_bound`.",cpp17Code:`#include <algorithm>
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
}`,timeComplexity:"$O(N \\log N)$",spaceComplexity:"$O(N)$",keyVariables:[{name:"vals",role:"Mảng chứa các giá trị phân biệt đã sắp xếp tăng dần."},{name:"compressed",role:"Chỉ số 1-based sau nén, dùng trực tiếp cho BIT / Segment Tree."}],pitfall:{bug:"Quên gọi `vals.erase(unique(...), vals.end())` sau `sort`",whyWrong:"Các phần tử trùng nhau làm lệch chỉ số thứ hạng và phình kích thước cây.",fix:"Luôn đi cặp 3 bước: `sort` → `unique` + `erase` → `lower_bound`."}},"number-theory-sieve":{label:"Sàng Eratosthenes + SPF (Smallest Prime Factor) & GCD/LCM",description:"Tiền xử lý ước nguyên tố nhỏ nhất `spf[x]` giúp phân tích thừa số mọi số $\\le 10^6$ trong $O(\\log X)$.",cpp17Code:`#include <iostream>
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
}`,timeComplexity:"$O(N \\log \\log N)$ sàng, $O(\\log X)$ phân tích mỗi truy vấn",spaceComplexity:"$O(N)$",keyVariables:[{name:"spf[x]",role:"Ước nguyên tố nhỏ nhất của `x`."},{name:"1LL * i * i <= limit",role:"Tránh tràn `int` khi kiểm tra điều kiện lặp."}],pitfall:{bug:"Tính `LCM(a, b) = (a * b) / gcd(a, b)`",whyWrong:"`a * b` có thể tràn `long long` ngay cả khi kết quả LCM nhỏ hơn $10^{18}$.",fix:"Luôn chia trước rồi mới nhân: `(a / std::gcd(a, b)) * b`."}},"stl-containers":{label:"STL Containers trọng yếu: Min-Heap, Set, Map & Deque",description:"Minh họa thao tác chuẩn $O(\\log N)$ với `priority_queue` (Min-Heap), `set::lower_bound` và `map`.",cpp17Code:`#include <functional>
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
}`,timeComplexity:"$O(N \\log N)$",spaceComplexity:"$O(N)$",keyVariables:[{name:"minHeap",role:"Hàng đợi ưu tiên lấy phần tử nhỏ nhất trong $O(\\log N)$."},{name:"uniq",role:"Tập cây đỏ-đen hỗ trợ tìm kiếm nhị phân `uniq.lower_bound(x)`."}],pitfall:{bug:"Gọi `std::lower_bound(s.begin(), s.end(), x)` trên `std::set` hoặc `std::map`",whyWrong:"Iterator của `set/map` không hỗ trợ truy cập ngẫu nhiên nên `std::lower_bound` chạy chậm thành $O(N)$!",fix:"Luôn gọi phương thức thành viên `s.lower_bound(x)` để đạt $O(\\log N)$."}},"prefix-sum-hashmap":{label:"Prefix Sum + Hash Map đếm đoạn con tổng bằng K",description:"Chuyển điều kiện $P[r] - P[l-1] = K$ thành đếm số vị trí $l-1 < r$ có $P[l-1] = P[r] - K$.",cpp17Code:`#include <iostream>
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
}`,timeComplexity:"$O(N \\log N)$ (hoặc $O(N)$ trung bình với custom hash)",spaceComplexity:"$O(N)$",keyVariables:[{name:"cnt[0] = 1",role:"Đại diện cho tiền tố rỗng $P[0] = 0$ để đếm cả các đoạn bắt đầu từ chỉ số 1."},{name:"pref",role:"Tổng tiền tố hiện tại $P[i]$."}],pitfall:{bug:"Quên khởi tạo `cnt[0] = 1` hoặc dùng `unordered_map` không có custom hash trên Codeforces",whyWrong:"Bỏ sót các đoạn con bắt đầu từ đầu mảng; `unordered_map` mặc định dễ bị anti-hash test gây TLE $O(N^2)$.",fix:"Luôn đặt `cnt[0] = 1` trước vòng lặp và dùng `std::map` hoặc `unordered_map` kèm `splitmix64`."}},"sweep-line":{label:"Sweep Line (Đường quét) tìm số đoạn chồng lấn tối đa",description:"Biến mỗi đoạn $[L, R]$ thành 2 sự kiện $(L, +1)$ và $(R, -1)$, sắp xếp tọa độ rồi quét tuyến tính.",cpp17Code:`#include <algorithm>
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

    // Nếu đoạn đ\xf3ng [l, r]: c\xf9ng tọa độ xử l\xfd +1 trước -1 (d\xf9ng tie-break ph\xf9 hợp)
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
}`,timeComplexity:"$O(N \\log N)$",spaceComplexity:"$O(N)$",keyVariables:[{name:"events",role:"Danh sách sự kiện `(tọa độ, +1/-1)` của đường quét."},{name:"cur, best",role:"Số đoạn đang hoạt động tại vị trí đường quét và cực đại đạt được."}],pitfall:{bug:"Sắp xếp sai thứ tự tie-break khi đầu vào và đầu ra trùng cùng tọa độ $x$",whyWrong:"Đoạn đóng $[L, R]$ giao nhau tại biên cần `+1` trước `-1`; đoạn nửa mở $[L, R)$ cần `-1` trước `+1`.",fix:"Đọc kỹ đề bài xem biên $R$ có tính giao nhau không rồi viết comparator tường minh."}},"offline-queries":{label:"Offline Queries: Sắp xếp truy vấn kết hợp Fenwick Tree",description:"Đếm số phần tử $> K$ trên đoạn $[L, R]$ bằng cách sắp xếp giảm dần cả phần tử lẫn truy vấn theo ngưỡng $K$.",cpp17Code:`#include <algorithm>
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
}`,timeComplexity:"$O((N + Q) \\log N)$",spaceComplexity:"$O(N + Q)$",keyVariables:[{name:"qr.id",role:"Lưu chỉ số gốc của truy vấn để khôi phục đúng thứ tự xuất."},{name:"ptr",role:"Con trỏ chỉ tăng dần một chiều chèn từng phần tử thỏa điều kiện vào BIT."}],pitfall:{bug:"Quên lưu `id` gốc hoặc áp dụng Offline Queries cho bài toán buộc Online (XOR đáp án trước)",whyWrong:"In đáp án sai thứ tự truy vấn; bài Online không cho biết trước toàn bộ truy vấn.",fix:"Kiểm tra đề bài có yêu cầu trả lời Online không và luôn gán kết quả vào `ans[qr.id]`."}},"combinatorics-probability":{label:"Tổ hợp Modulo nCr với tiền xử lý Giai thừa & Nghịch đảo",description:"Tính $C(n, k) \\bmod (10^9+7)$ trong $O(1)$ mỗi truy vấn sau $O(N)$ tiền xử lý bằng định lý Fermat nhỏ.",cpp17Code:`#include <iostream>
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
}`,timeComplexity:"$O(N)$ tiền xử lý, $O(1)$ mỗi truy vấn $C(n, r)$",spaceComplexity:"$O(N)$",keyVariables:[{name:"fact[i]",role:"Lưu $i! \\bmod P$."},{name:"invFact[i]",role:"Lưu $(i!)^{-1} \\bmod P$, tính ngược từ `invFact[MAXN]` chỉ cần 1 lần `modPow`."}],pitfall:{bug:"Dùng Fermat nhỏ `modPow(a, MOD - 2)` khi `MOD` không phải số nguyên tố hoặc quên kiểm tra `r < 0 || r > n`",whyWrong:"Fermat nhỏ chỉ đúng khi `MOD` nguyên tố; truy cập `invFact[n - r]` với `r > n` gây UB.",fix:"Luôn chặn `if (r < 0 || r > n) return 0;` và kiểm tra tính nguyên tố của `MOD`."}},"monotonic-stack-queue":{label:"Monotonic Stack (Phần tử nhỏ hơn gần nhất) & Monotonic Deque",description:"Tìm chỉ số phần tử nhỏ hơn gần nhất bên trái và giá trị nhỏ nhất của mọi cửa sổ độ dài $K$ trong $O(N)$.",cpp17Code:`#include <deque>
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
}`,timeComplexity:"$O(N)$ (mỗi phần tử vào và ra stack/deque tối đa 1 lần)",spaceComplexity:"$O(N)$",keyVariables:[{name:"st",role:"Lưu chỉ số sao cho giá trị `a[idx]` tăng nghiêm ngặt từ đáy lên đỉnh."},{name:"dq",role:"Lưu chỉ số trong cửa sổ `[i - k + 1, i]` với giá trị tăng dần từ `front` tới `back`."}],pitfall:{bug:"Đẩy giá trị thay vì chỉ số vào `deque` khiến không biết phần tử ở đầu đã trượt ra ngoài cửa sổ chưa",whyWrong:"Không thể kiểm tra `dq.front() <= i - k` nếu chỉ lưu giá trị.",fix:"Luôn lưu **chỉ số** trong `stack` và `deque`."}},"sparse-table":{label:"Sparse Table (Bảng thưa) — RMQ $O(1)$",description:"Tiền xử lý bảng `st[k][i]` lưu min đoạn dài $2^k$ bắt đầu từ $i$, trả lời mọi truy vấn Min/GCD tĩnh trong $O(1)$.",cpp17Code:`#include <algorithm>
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
}`,timeComplexity:"$O(N \\log N)$ dựng bảng, $O(1)$ mỗi truy vấn",spaceComplexity:"$O(N \\log N)$",keyVariables:[{name:"st[k][i]",role:"Min trên đoạn $[i, i + 2^k - 1]$."},{name:"lg[len]",role:"Lưu sẵn $\\lfloor \\log_2(\\text{len}) \\rfloor$ tránh gọi hàm số thực `std::log2`."}],pitfall:{bug:"Dùng Sparse Table $O(1)$ chồng lấn cho phép toán tổng (Sum) thay vì phép toán lũy đẳng (Min, Max, GCD)",whyWrong:"Hai đoạn dài $2^k$ bị chồng phần giữa nên phép cộng sẽ tính trùng phần giao!",fix:"Chỉ dùng truy vấn $O(1)$ cho phép toán lũy đẳng (`min`, `max`, `gcd`, `&`, `|`)."}},"segment-tree-basic":{label:"Segment Tree cơ bản: Point Update & Range Sum/Min",description:"Cây phân đoạn mảng kích thước $4N$ hỗ trợ cập nhật điểm và truy vấn đoạn trong $O(\\log N)$.",cpp17Code:`#include <iostream>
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
}`,timeComplexity:"$O(N)$ dựng cây, $O(\\log N)$ cập nhật & truy vấn",spaceComplexity:"$O(4N)$",keyVariables:[{name:"tree[id]",role:"Lưu giá trị gộp của đoạn `[l, r]` tại nút `id`."},{name:"id << 1, id << 1 | 1",role:"Chỉ số con trái ($2\\cdot\\text{id}$) và con phải ($2\\cdot\\text{id}+1$)."}],pitfall:{bug:"Cấp phát `tree` chỉ $2N$ thay vì $4N$ cho Segment Tree đệ quy",whyWrong:"Cây đệ quy không đầy có thể chạm chỉ số lớn hơn $2N$ gây tràn bộ nhớ (RE/WA).",fix:"Luôn cấp phát `4 * n + 4` cho Segment Tree đệ quy."}},trie:{label:"Binary Trie tìm cặp XOR lớn nhất & String Trie",description:"Chèn số 30-bit vào Binary Trie và tham lam chọn nhánh bit ngược nhau từ bit cao xuống thấp để tối đa hóa XOR.",cpp17Code:`#include <algorithm>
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
}`,timeComplexity:"$O(N \\cdot B)$ với $B = 30$ bit",spaceComplexity:"$O(N \\cdot B)$ nút Trie",keyVariables:[{name:"nxt[u][0/1]",role:"Con trỏ sang nút con ứng với bit 0 hoặc bit 1."},{name:"b = 29..0",role:"Duyệt từ MSB xuống LSB vì $2^b > \\sum_{k < b} 2^k$."}],pitfall:{bug:"Truy vấn `maxXor` trên Trie rỗng hoặc thiếu kiểm tra tràn bộ nhớ khi dùng mảng tĩnh 26 nhánh cho xâu dài",whyWrong:"Truy cập `nxt[u][bit] == -1` gây crash; mảng 26 nhánh $\\times 10^6$ nút vượt 100MB.",fix:"Luôn chèn phần tử đầu trước khi truy vấn và ước lượng tổng độ dài $\\sum |S|$ để tính RAM."}},"persistent-ds":{label:"Persistent Segment Tree (Cây phân đoạn bền vững)",description:"Mỗi cập nhật điểm chỉ sao chép $O(\\log N)$ nút trên đường từ gốc đến lá, giữ nguyên mọi phiên bản quá khứ.",cpp17Code:`#include <iostream>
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
}`,timeComplexity:"$O(\\log N)$ mỗi phiên bản cập nhật và truy vấn",spaceComplexity:"$O((N + Q) \\log N)$ nút",keyVariables:[{name:"roots[v]",role:"Chỉ số gốc của cây ở phiên bản thời gian `v`."},{name:"leftChild / rightChild",role:"Lưu vào biến tạm trước khi gán để tránh lỗi reference invalidation khi `vector::push_back` cấp phát lại."}],pitfall:{bug:"Viết `nodes[cur].l = update(...)` trực tiếp khi dùng `std::vector<Node>`",whyWrong:"Bên trong `update(...)`, `nodes.push_back()` có thể reallocate vùng nhớ làm tham chiếu `nodes[cur]` phía vế trái bị dangling!",fix:"Luôn gán kết quả `update(...)` vào biến tạm `int child = update(...)` rồi mới gán `nodes[cur].l = child;`."}},"graph-representation":{label:"Biểu diễn Đồ thị bằng Danh sách kề (Adjacency List)",description:"Lưu đồ thị thưa $N, M \\le 2 \\times 10^5$ bằng danh sách kề có trọng số tốn đúng $O(N + M)$ bộ nhớ.",cpp17Code:`#include <iostream>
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
        adj[v].push_back({u, w}); // Bỏ d\xf2ng n\xe0y nếu đồ thị c\xf3 hướng
    }

    for (int u = 1; u <= n; ++u) {
        cout << adj[u].size() << (u == n ? '\\n' : ' ');
    }
    return 0;
}`,timeComplexity:"$O(N + M)$",spaceComplexity:"$O(N + M)$",keyVariables:[{name:"adj[u]",role:"Danh sách các cặp `(đỉnh kề v, trọng số w)` đi ra từ `u`."}],pitfall:{bug:"Dùng ma trận kề `int g[N][N]` khi $N = 10^5$",whyWrong:"Ma trận $10^5 \\times 10^5$ tốn $40\\text{ GB}$ RAM gây MLE tức thì.",fix:"Chỉ dùng ma trận kề khi $N \\le 500$ (ví dụ Floyd-Warshall); mọi bài $N$ lớn dùng danh sách kề."}},"tree-traversal-diameter":{label:"Tìm Đường kính Cây (Tree Diameter) bằng 2 lần BFS",description:"BFS từ đỉnh 1 tìm đỉnh xa nhất $A$, sau đó BFS từ $A$ tìm đỉnh xa nhất $B$ — tránh hoàn toàn tràn stack trên cây $2 \\times 10^5$ đỉnh.",cpp17Code:`#include <iostream>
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
}`,timeComplexity:"$O(N)$",spaceComplexity:"$O(N)$",keyVariables:[{name:"endA",role:"Đỉnh xa gốc nhất — chắc chắn là một đầu mút của đường kính."},{name:"diameter",role:"Khoảng cách từ `endA` tới đỉnh xa nhất `endB`."}],pitfall:{bug:"Áp dụng thuật toán 2-BFS trên cây có cạnh trọng số âm",whyWrong:"Tính chất cực trị của 2-BFS chỉ đúng khi trọng số mọi cạnh $\\ge 0$.",fix:"Nếu cây có trọng số âm, dùng Tree DP tính 2 nhánh dài nhất qua mỗi đỉnh."}},"euler-tour":{label:"Euler Tour (tin/tout) trải phẳng Cây con thành đoạn liên tiếp",description:"Ánh xạ cây con gốc $u$ thành đoạn $[\\text{tin}[u], \\text{tout}[u]]$ để dùng trực tiếp Fenwick Tree / Segment Tree.",cpp17Code:`#include <iostream>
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

    // Iterative DFS tr\xe1nh Stack Overflow khi c\xe2y d\xe0i 2e5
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
}`,timeComplexity:"$O(N)$",spaceComplexity:"$O(N)$",keyVariables:[{name:"tin[u], tout[u]",role:"Đoạn chỉ số `[tin[u], tout[u]]` bao trùm đúng toàn bộ đỉnh thuộc cây con gốc `u`."},{name:"nextChild[u]",role:"Con trỏ duyệt kề trong DFS khử đệ quy giúp an toàn stack tuyệt đối."}],pitfall:{bug:"Tăng `timer` cả khi rời nút làm kích thước mảng gấp đôi mà vẫn chỉ cấp phát BIT cỡ $N$",whyWrong:"Kiểu Subtree Tour (`tin[u] = ++timer`, `tout[u] = timer`) giữ đúng kích thước $N$; chỉ Path Tour mới dùng $2N$.",fix:"Với truy vấn cây con (Subtree), chỉ tăng `timer` khi vào đỉnh."}},"dag-topological-sort":{label:"Topological Sort (Thuật toán Kahn — BFS) & Phát hiện chu trình",description:"Duyệt các đỉnh có bậc vào `indeg[u] == 0` để xuất thứ tự Tô-pô hoặc phát hiện chu trình trong đồ thị có hướng.",cpp17Code:`#include <iostream>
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
}`,timeComplexity:"$O(N + M)$",spaceComplexity:"$O(N + M)$",keyVariables:[{name:"indeg[v]",role:"Số cạnh đi vào đỉnh `v` chưa được xử lý."},{name:"topo.size() < n",role:"Điều kiện cần và đủ để kết luận đồ thị có chu trình có hướng."}],pitfall:{bug:"Không kiểm tra `topo.size() < n` sau khi vòng `while` kết thúc",whyWrong:"Nếu đồ thị có chu trình, thuật toán xuất thiếu đỉnh thay vì báo `IMPOSSIBLE`.",fix:"Luôn so sánh `topo.size() == n`; nếu cần thứ tự từ điển nhỏ nhất, thay `queue` bằng Min-Heap `priority_queue`."}},"mst-kruskal-prim":{label:"Minimum Spanning Tree — Thuật toán Kruskal + DSU",description:"Sắp xếp cạnh theo trọng số tăng dần rồi hợp nhất bằng DSU có nén đường và gộp theo kích thước.",cpp17Code:`#include <algorithm>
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
}`,timeComplexity:"$O(M \\log M)$",spaceComplexity:"$O(N + M)$",keyVariables:[{name:"edges",role:"Danh sách cạnh được sắp xếp tăng dần theo trọng số `w`."},{name:"taken",role:"Số cạnh đã chọn — đủ $N - 1$ cạnh thì đồ thị liên thông và có cây khung."}],pitfall:{bug:"Quên kiểm tra đồ thị không liên thông (`taken != n - 1`) hoặc dùng `int` cho `totalWeight`",whyWrong:"Tổng trọng số tới $10^5 \\times 10^9 = 10^{14}$ vượt xa `int`; đồ thị rời rạc không tồn tại cây khung.",fix:"Dùng `long long` cho tổng trọng số và luôn kiểm tra `taken == n - 1`."}},"scc-bridges-articulation":{label:"Thuật toán Tarjan tìm Thành phần Liên thông Mạnh (SCC)",description:"Duyệt 1 lần DFS duy trì `tin[u]`, `low[u]` và ngăn xếp `onStack` để gom toàn bộ các SCC theo thứ tự ngược Tô-pô.",cpp17Code:`#include <algorithm>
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
}`,timeComplexity:"$O(N + M)$",spaceComplexity:"$O(N + M)$",keyVariables:[{name:"low[u]",role:"Thời gian thăm nhỏ nhất có thể chạm tới từ cây con `u` qua tối đa 1 cạnh ngược còn trên stack."},{name:"onStack[v]",role:"Phân biệt cạnh ngược (cùng SCC đang mở) với cạnh chéo sang SCC đã đóng."}],pitfall:{bug:"Quên kiểm tra `onStack[v]` khi gặp đỉnh đã thăm trong Tarjan SCC",whyWrong:"Cạnh chéo đi sang SCC đã tách trước đó sẽ kéo sai `low[u]` về số nhỏ, gộp nhầm 2 SCC tách biệt!",fix:"Chỉ cập nhật `low[u] = min(low[u], tin[v])` khi `onStack[v] == true`."}},"dp-2d-lcs":{label:"2D DP — Xâu con chung dài nhất (LCS) & Truy vết",description:"Tính độ dài LCS của hai xâu $A, B$ bằng bảng 2 chiều `dp[i][j]` kết hợp truy vết ngược khôi phục xâu kết quả.",cpp17Code:`#include <algorithm>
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
}`,timeComplexity:"$O(|A| \\cdot |B|)$",spaceComplexity:"$O(|A| \\cdot |B|)$ (hoặc $O(\\min(|A|, |B|))$ nếu không cần truy vết)",keyVariables:[{name:"dp[i][j]",role:"Độ dài LCS của tiền tố `a[0..i-1]` và `b[0..j-1]`."}],pitfall:{bug:"Dùng sai chỉ số 0-based của xâu `a[i]` thay vì `a[i - 1]` khi bảng `dp` là 1-based",whyWrong:"Đọc quá cuối xâu `a[n]` và lệch hoàn toàn bảng chuyển trạng thái.",fix:"Với bảng `dp` cỡ `(n+1) x (m+1)`, luôn so sánh `a[i - 1]` với `b[j - 1]`."}},"dp-interval":{label:"Interval DP (QHĐ trên đoạn $[L, R]$) — Gộp đống sỏi tối ưu",description:"Duyệt theo độ dài đoạn `len = 2..N` để đảm bảo mọi đoạn con $[L, k]$ và $[k+1, R]$ đã được tính xong trước.",cpp17Code:`#include <algorithm>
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
}`,timeComplexity:"$O(N^3)$",spaceComplexity:"$O(N^2)$",keyVariables:[{name:"dp[l][r]",role:"Chi phí nhỏ nhất để gộp đoạn $[l, r]$ thành một khối duy nhất."},{name:"len",role:"Độ dài đoạn tăng dần — thứ tự bắt buộc của Interval DP."}],pitfall:{bug:"Duyệt `l` tăng từ `1..N` và `r` tăng từ `l..N` thay vì duyệt theo độ dài `len`",whyWrong:"Khi tính `dp[l][r]` cần `dp[k+1][r]` nhưng `k+1 > l` chưa được tính!",fix:"Luôn lặp `for (int len = 2; len <= n; ++len)` ở vòng ngoài cùng (hoặc `l` giảm dần từ `n` về `1`)."}},"dp-on-dag":{label:"DP on DAG — Đường đi dài nhất trên đồ thị không chu trình",description:"Sắp xếp Tô-pô bằng Kahn rồi đẩy trạng thái `dp[v] = max(dp[v], dp[u] + 1)` theo đúng thứ tự phụ thuộc.",cpp17Code:`#include <algorithm>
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
}`,timeComplexity:"$O(N + M)$",spaceComplexity:"$O(N + M)$",keyVariables:[{name:"dp[u]",role:"Độ dài đường đi dài nhất kết thúc tại đỉnh `u`."}],pitfall:{bug:"Với bài đường đi dài nhất từ nguồn cố định `1 -> N`, quên đánh dấu các đỉnh không đến được từ `1` là `-INF`",whyWrong:"Một đỉnh có `indeg == 0` khác `1` sẽ có `dp = 0` và lan giá trị giả vào đường đi từ `1`.",fix:"Khởi tạo `dp[1] = 0`, mọi đỉnh khác `-INF`, và chỉ chuyển trạng thái khi `dp[u] > -INF`."}},"dp-digit":{label:"Digit DP — Đếm số trong $[0, R]$ có tổng chữ số chia hết cho $D$",description:"Quy hoạch động theo từng chữ số từ trái sang phải với trạng thái `(pos, rem, tight)` có nhớ (memoization).",cpp17Code:`#include <cstring>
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
    long long ans = (solve(0, 0, true) - 1 + MOD) % MOD; // Loại số 0 nếu đề y\xeau cầu [1..R]
    cout << ans << '\\n';
    return 0;
}`,timeComplexity:"$O(|R| \\cdot D \\cdot 10)$",spaceComplexity:"$O(|R| \\cdot D)$",keyVariables:[{name:"tight",role:"`true` nếu các chữ số đã chọn khớp hoàn toàn tiền tố của cận trên `numStr`."},{name:"memo[pos][rem]",role:"Chỉ lưu cache khi `!tight` để tái sử dụng qua nhiều cận trên hoặc truy vấn."}],pitfall:{bug:"Quên trừ số `0` hoặc quên thêm trạng thái `started` (leading zero) khi điều kiện phụ thuộc số 0 ở đầu",whyWrong:"Đếm thừa số `0` hoặc tính nhầm các số 0 vô nghĩa ở đầu là chữ số thực.",fix:"Luôn kiểm tra kỹ số `0` và thêm biến `bool started` nếu đề yêu cầu điều kiện trên từng chữ số có nghĩa."}},"dp-optimization-ds":{label:"Tối ưu QHĐ bằng Fenwick Tree (Đếm số dãy con tăng dài nhất / tổng trọng số)",description:"Giảm vòng lặp chuyển trạng thái $O(N^2)$ xuống $O(N \\log N)$ nhờ truy vấn max/sum tiền tố bằng BIT sau rời rạc hóa.",cpp17Code:`#include <algorithm>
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
}`,timeComplexity:"$O(N \\log N)$",spaceComplexity:"$O(N)$",keyVariables:[{name:"query(id - 1)",role:"Tìm $\\max_{a_j < a_i} dp[j]$ chỉ trong $O(\\log N)$ thay vì duyệt toàn bộ $j < i$."}],pitfall:{bug:"Dùng Fenwick Tree cho bài toán yêu cầu truy vấn trên đoạn bất kỳ $[L, R]$ với phép `max`",whyWrong:"Fenwick Tree chỉ hỗ trợ `max` tiền tố $[1, R]$ vì `max` không có phép nghịch đảo.",fix:"Dùng BIT cho tiền tố `[1, id - 1]`; nếu cần đoạn tổng quát `[L, R]`, chuyển sang Segment Tree."}},"dp-divide-conquer":{label:"Divide & Conquer DP Optimization ($O(K N \\log N)$)",description:"Áp dụng khi điểm cắt tối ưu `opt(k, i)` đơn điệu theo $i$ (thỏa bất đẳng thức tứ giác), giảm $O(K N^2)$ xuống $O(K N \\log N)$.",cpp17Code:`#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

static constexpr long long INF = (1LL << 60);
vector<long long> pref, prevDp, curDp;

long long cost(int l, int r) {
    long long s = pref[r] - pref[l - 1];
    return s * s; // V\xed dụ h\xe0m chi ph\xed thỏa bất đẳng thức tứ gi\xe1c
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
}`,timeComplexity:"$O(K \\cdot N \\log N)$",spaceComplexity:"$O(N)$",keyVariables:[{name:"optL, optR",role:"Khoảng chứa chắc chắn điểm tách tối ưu `opt(mid)` nhờ tính đơn điệu."}],pitfall:{bug:"Áp dụng D&C DP khi chưa kiểm tra tính đơn điệu của `opt(i)`",whyWrong:"Nếu hàm chi phí không thỏa Quadrangle Inequality, `opt(mid)` có thể nằm ngoài `[optL, optR]` gây WA.",fix:"Luôn viết kiểm chứng thực nghiệm trên $N \\le 30$ xem `opt[i] <= opt[i + 1]` có đúng mọi test không."}},"dp-cht":{label:"Convex Hull Trick (CHT) — Tối ưu chuyển trạng thái tuyến tính",description:"Duy trì bao lồi dưới của các đường thẳng $y = m_j x + c_j$ bằng deque khi hệ số góc giảm dần và truy vấn $x$ tăng dần.",cpp17Code:`#include <deque>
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
}`,timeComplexity:"$O(N)$",spaceComplexity:"$O(N)$",keyVariables:[{name:"isBad(l1, l2, l3)",role:"Kiểm tra đường `l2` có bị che hoàn toàn bởi giao điểm của `l1` và `l3` bằng `__int128` chính xác tuyệt đối."}],pitfall:{bug:"Dùng `long long` nhân chéo trong `isBad()` hoặc dùng `double` gây sai số chính xác",whyWrong:"Tích `(c3 - c1) * (m1 - m2)` dễ lên tới $10^{25}$ tràn `long long`.",fix:"Dùng `__int128` trên máy chấm 64-bit (hoặc dùng Li Chao Tree khi hệ số góc không đơn điệu)."}},"z-function":{label:"Hàm Z (Z-Function) tìm mọi vị trí xuất hiện mẫu trong $O(N + M)$",description:"Duy trì Z-box $[l, r]$ xa nhất bên phải để tái sử dụng giá trị `z[i - l]` đã tính.",cpp17Code:`#include <algorithm>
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
}`,timeComplexity:"$O(|S| + |P|)$",spaceComplexity:"$O(|S| + |P|)$",keyVariables:[{name:"z[i]",role:"Độ dài tiền tố chung dài nhất giữa `s` và hậu tố `s[i..]`."},{name:"[l, r]",role:"Đoạn khớp xa nhất về bên phải đã phát hiện."}],pitfall:{bug:"Chọn ký tự ngăn cách `'#'` có xuất hiện trong bộ chữ cái của đề bài",whyWrong:"Tiền tố khớp vượt qua ranh giới `pat` sang `text` gây đếm sai.",fix:"Chọn ký tự sentinel ngoài bảng chữ cái đầu vào (ví dụ `'\\0'` hoặc `'#'` khi input chỉ gồm chữ cái)."}},manacher:{label:"Thuật toán Manacher — Xâu đối xứng dài nhất trong $O(N)$",description:"Chèn ký tự phân cách để hợp nhất palindrome chẵn và lẻ, duy trì tâm đối xứng xa nhất $[l, r]$.",cpp17Code:`#include <algorithm>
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
}`,timeComplexity:"$O(N)$",spaceComplexity:"$O(N)$",keyVariables:[{name:"t",role:"Xâu mở rộng `^#a#b#a#$` với 2 sentinel khác nhau ở 2 đầu giúp bỏ kiểm tra biên."},{name:"p[i]",role:"Bán kính palindrome tâm `i` trên `t` — đúng bằng độ dài palindrome thật trên `s`."}],pitfall:{bug:"Dùng hai sentinel giống nhau ở đầu và cuối `t`",whyWrong:"Vòng `while` sẽ so sánh khớp sentinel đầu-cuối và chạy vượt biên mảng!",fix:"Luôn dùng 2 ký tự khác nhau hoàn toàn ở hai đầu (`'^'` và `'$'`)."}},"aho-corasick":{label:"Aho-Corasick Automaton — Tìm đồng thời nhiều mẫu xâu",description:"Xây dựng Trie từ tập mẫu rồi chạy BFS nối liên kết thất bại (suffix link) để quét văn bản trong $O(|T| + \\sum |P_i|)$.",cpp17Code:`#include <array>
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
}`,timeComplexity:"$O((|T| + \\sum |P_i|) \\cdot |\\Sigma|)$",spaceComplexity:"$O(\\sum |P_i| \\cdot |\\Sigma|)$",keyVariables:[{name:"tr[u].link",role:"Suffix link trỏ về hậu tố thực sự dài nhất của `u` có mặt trong Trie."},{name:"tr[u].outCount",role:"Tổng số mẫu kết thúc tại `u` hoặc trên chuỗi suffix link của `u`."}],pitfall:{bug:"Duyệt ngược theo suffix link tại mỗi ký tự của văn bản để đếm từng mẫu riêng lẻ",whyWrong:"Có thể tạo vòng lặp độ dài $O(K)$ tại mỗi bước, thoái hóa về $O(|T| \\cdot K)$.",fix:"Đếm số lần thăm mỗi nút `cnt[u]` trên văn bản rồi cộng dồn ngược theo cây Suffix Link (thứ tự ngược BFS)."}},"suffix-array":{label:"Suffix Array ($O(N \\log N)$) & Mảng LCP (Kasai $O(N)$)",description:"Xây dựng mảng hậu tố bằng nhân đôi tiền tố kết hợp Counting Sort và tính LCP bằng thuật toán Kasai.",cpp17Code:`#include <algorithm>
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

    // Số x\xe2u con ph\xe2n biệt (bỏ sentinel '$')
    long long distinctSubstrings = 0;
    for (int i = 1; i < n; ++i) {
        int lenWithoutSentinel = (n - 1) - sa[i];
        distinctSubstrings += lenWithoutSentinel - lcp[i];
    }
    cout << distinctSubstrings << '\\n';
    return 0;
}`,timeComplexity:"$O(N \\log^2 N)$ bản `std::sort` (hoặc $O(N \\log N)$ với Radix/Counting Sort); Kasai LCP $O(N)$",spaceComplexity:"$O(N)$",keyVariables:[{name:"sa[i]",role:"Vị trí bắt đầu của hậu tố đứng thứ `i` theo thứ tự từ điển."},{name:"lcp[i]",role:"Độ dài tiền tố chung dài nhất giữa `sa[i]` và `sa[i - 1]`."}],pitfall:{bug:"Quên nối ký tự sentinel `'$'` nhỏ hơn mọi ký tự chữ cái vào cuối xâu",whyWrong:"Hai hậu tố có thể trùng tiền tố mà thiếu phân tách thứ tự chuẩn ở vòng nhân đôi.",fix:"Luôn thêm sentinel nhỏ hơn bảng chữ cái và trừ 1 khi tính độ dài xâu con thực."}},"suffix-automaton":{label:"Suffix Automaton (SAM) — Đếm xâu con phân biệt trong $O(N)$",description:"Xây dựng Automat hậu tố tối thiểu với tối đa $2N - 1$ trạng thái, mỗi trạng thái đóng góp `len[u] - len[link[u]]` xâu con phân biệt.",cpp17Code:`#include <iostream>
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
}`,timeComplexity:"$O(N \\log |\\Sigma|)$ (hoặc $O(N)$ với mảng 26 nhánh)",spaceComplexity:"$O(2N)$ trạng thái",keyVariables:[{name:"st[u].len",role:"Độ dài xâu dài nhất trong lớp tương đương `endpos` của trạng thái `u`."},{name:"clone",role:"Trạng thái tách ra khi `st[p].len + 1 < st[q].len` để giữ đúng tập `endpos`."}],pitfall:{bug:"Đánh dấu `cnt[clone] = 1` khi đếm số lần xuất hiện mỗi xâu con",whyWrong:"Trạng thái `clone` không phải tiền tố mới của xâu nên không được khởi tạo `cnt = 1`!",fix:"Chỉ đặt `cnt[cur] = 1` cho nút gốc của mỗi ký tự mới thêm; giữ `cnt[clone] = 0`."}},"sqrt-decomposition":{label:"SQRT Decomposition (Chia khối $\\sqrt{N}$) — Cập nhật điểm & Tổng đoạn",description:"Chia mảng thành các khối cỡ $B = \\lfloor \\sqrt{N} \\rfloor$, cập nhật điểm $O(1)$ và truy vấn đoạn $O(\\sqrt{N})$.",cpp17Code:`#include <cmath>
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
}`,timeComplexity:"$O(1)$ cập nhật điểm, $O(\\sqrt{N})$ truy vấn đoạn",spaceComplexity:"$O(N)$",keyVariables:[{name:"B",role:"Kích thước khối $\\approx \\sqrt{N}$ cân bằng chi phí 2 đuôi lẻ và số khối nguyên ở giữa."},{name:"bl == br",role:"Trường hợp đặc biệt khi `l` và `r` nằm trong cùng một khối — phải xử lý riêng!"}],pitfall:{bug:"Quên tách nhánh `if (bl == br)` khi `l` và `r` cùng một khối",whyWrong:"Cả hai vòng lặp đuôi trái và đuôi phải sẽ cộng thừa các phần tử nằm ngoài `[l, r]`!",fix:"Luôn tách rõ trường hợp `bl == br` trước khi duyệt đuôi trái, khối giữa và đuôi phải."}},"mos-algorithm":{label:"Mo's Algorithm — Đếm số giá trị phân biệt trên đoạn $[L, R]$",description:"Sắp xếp truy vấn ngoại tuyến theo khối `l / B` (kết hợp thứ tự zic-zac `r`) để tổng số bước dịch con trỏ là $O((N + Q)\\sqrt{N})$.",cpp17Code:`#include <algorithm>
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
}`,timeComplexity:"$O((N + Q)\\sqrt{N})$",spaceComplexity:"$O(N + Q)$",keyVariables:[{name:"bx & 1",role:"Sắp xếp zic-zac (chẵn tăng `r`, lẻ giảm `r`) giúp giảm gần một nửa bước dịch con trỏ `curR`."}],pitfall:{bug:"Đặt vòng `rem` trước vòng `add` khi đoạn `[curL, curR]` đang trống hoặc bị đảo lộn",whyWrong:"Có thể xóa một phần tử chưa tồn tại trong cửa sổ làm `freq` bị âm!",fix:"Luôn mở rộng cửa sổ (`add`: `curL > qr.l` và `curR < qr.r`) trước khi thu hẹp (`rem`)."}},"hld-centroid":{label:"Heavy-Light Decomposition (HLD) — Phân rã đường đi thành $O(\\log N)$ đoạn",description:"Tách cây thành các chuỗi nặng (Heavy Chains) sao cho mọi đường đi giữa hai đỉnh $(u, v)$ chỉ cắt qua tối đa $O(\\log N)$ chuỗi liên tiếp.",cpp17Code:`#include <algorithm>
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

    // Đếm số đoạn li\xean tiếp tr\xean đường đi từ u đến v
    auto countSegments = [&](int u, int v) {
        int segs = 0;
        while (head[u] != head[v]) {
            if (depth[head[u]] < depth[head[v]]) swap(u, v);
            ++segs; // Truy vấn Segment Tree tr\xean [pos[head[u]], pos[u]]
            u = parent[head[u]];
        }
        ++segs; // Đoạn cuối c\xf9ng tr\xean c\xf9ng chuỗi nặng
        return segs;
    };
    cout << countSegments(1, n) << '\\n';
    return 0;
}`,timeComplexity:"$O(N)$ dựng HLD, $O(\\log^2 N)$ truy vấn đường đi kết hợp Segment Tree",spaceComplexity:"$O(N)$",keyVariables:[{name:"heavy[u]",role:"Con có kích thước cây con lớn nhất của `u` — được ưu tiên đánh số `pos[]` liên tiếp."},{name:"head[u]",role:"Đỉnh đầu (gần gốc nhất) của chuỗi nặng chứa `u`."}],pitfall:{bug:"So sánh `depth[u] < depth[v]` thay vì `depth[head[u]] < depth[head[v]]` khi nhảy chuỗi",whyWrong:"Nhảy nhầm đỉnh có đầu chuỗi nông hơn vượt qua LCA của hai đỉnh!",fix:"Luôn so sánh độ sâu của ĐẦU CHUỖI `depth[head[u]] < depth[head[v]]`."}},"bipartite-matching":{label:"Bipartite Matching — Thuật toán Kuhn (Đường tăng luồng)",description:"Tìm cặp ghép cực đại trên đồ thị hai phía $L \\times R$ bằng cách tìm đường tăng luồng DFS từng đỉnh bên trái.",cpp17Code:`#include <iostream>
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
}`,timeComplexity:"$O(V \\cdot E)$ trường hợp xấu nhất (rất nhanh trong thực tế; dùng Hopcroft-Karp/Dinic $O(E\\sqrt{V})$ nếu lớn)",spaceComplexity:"$O(V + E)$",keyVariables:[{name:"matchR[v]",role:"Đỉnh phía trái hiện đang ghép với đỉnh `v` phía phải."},{name:"seen[u] == timer",role:"Dùng dấu thời gian `timer` thay vì `fill(vis, false)` để tăng tốc đáng kể."}],pitfall:{bug:"Quên reset trạng thái thăm giữa các lần tìm đường tăng từ đỉnh `u` mới",whyWrong:"Không tìm thấy đường tăng đi qua đỉnh đã thăm ở lượt trước.",fix:"Tăng `++timer` trước mỗi lượt gọi `dfs(u)`."}},"hungarian-algorithm":{label:"Hungarian Algorithm — Phân công Chi phí Cực tiểu $O(N^3)$",description:"Giải bài toán Assignment Problem chọn $N$ ô khác hàng/cột có tổng chi phí nhỏ nhất bằng tiềm năng đối ngẫu $(u_i, v_j)$.",cpp17Code:`#include <algorithm>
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
}`,timeComplexity:"$O(N^3)$",spaceComplexity:"$O(N^2)$",keyVariables:[{name:"u[i], v[j]",role:"Biến tiềm năng đối ngẫu bảo toàn bất đẳng thức $u_i + v_j \\le \\text{cost}[i][j]$."},{name:"-v[0]",role:"Tổng chi phí cực tiểu tối ưu ngay khi kết thúc vòng lặp hàng $N$."}],pitfall:{bug:"Dùng chỉ số 0-based cho ma trận chi phí với bản cài đặt đặt cột giả tại `0`",whyWrong:"Cột `0` đóng vai trò nút giả (dummy) theo dõi đường tăng; dùng 0-based sẽ đè mất cột thật đầu tiên.",fix:"Luôn đánh chỉ số hàng và cột từ `1..N` với thuật toán Hungarian chuẩn này."}},"matrix-exp-games":{label:"Matrix Exponentiation ($O(K^3 \\log N)$) & Sprague-Grundy (Nim-Sum)",description:"Tính số Fibonacci thứ $N \\le 10^{18}$ bằng lũy thừa ma trận $2 \\times 2$ trong $O(\\log N)$.",cpp17Code:`#include <array>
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
}`,timeComplexity:"$O(K^3 \\log N)$ với kích thước ma trận $K$",spaceComplexity:"$O(K^2)$",keyVariables:[{name:"res",role:"Khởi tạo bằng ma trận đơn vị $I$ (đường chéo chính bằng 1)."},{name:"base",role:"Ma trận chuyển trạng thái tuyến tính."}],pitfall:{bug:"Khởi tạo `res` toàn số 0 thay vì ma trận đơn vị $I$",whyWrong:"Nhân ma trận nào với ma trận 0 cũng ra 0!",fix:"Luôn gán `res[i][i] = 1` trước vòng lặp lũy thừa nhị phân."}},"advanced-number-theory":{label:"Euclid Mở rộng (Extended GCD), Nghịch đảo Modulo & Phi hàm Euler",description:"Tìm nghiệm nguyên $ax + by = \\gcd(a, b)$ để tính nghịch đảo modulo ngay cả khi $M$ không nguyên tố, cùng tính $\\varphi(N)$.",cpp17Code:`#include <iostream>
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
}`,timeComplexity:"$O(\\log \\min(a, m))$ cho Extended GCD; $O(\\sqrt{N})$ cho $\\varphi(N)$",spaceComplexity:"$O(1)$",keyVariables:[{name:"(x % m + m) % m",role:"Chuẩn hóa nghiệm `x` âm về miền $[0, m - 1]$."},{name:"phi(m)",role:"Số lượng số nguyên dương $\\le m$ nguyên tố cùng nhau với $m$."}],pitfall:{bug:"Không kiểm tra `g == 1` trước khi kết luận tồn tại nghịch đảo modulo",whyWrong:"Nghịch đảo $a^{-1} \\bmod m$ chỉ tồn tại khi và chỉ khi $\\gcd(a, m) = 1$.",fix:"Luôn kiểm tra `if (g != 1)` và chuẩn hóa `x` sang không âm."}},"fft-ntt":{label:"Number Theoretic Transform (NTT modulo $998244353$)",description:"Nhân hai đa thức bậc $N$ chính xác tuyệt đối không sai số dấu phẩy động trong $O(N \\log N)$ bằng căn nguyên thủy $g = 3$.",cpp17Code:`#include <algorithm>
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
}`,timeComplexity:"$O((N + M) \\log(N + M))$",spaceComplexity:"$O(N + M)$",keyVariables:[{name:"sz",role:"Lũy thừa của 2 nhỏ nhất $\\ge N + M - 1$ để không bị gập vòng (cyclic wrap-around)."},{name:"MOD = 998244353",role:"Số nguyên tố NTT chuẩn $119 \\times 2^{23} + 1$ hỗ trợ kích thước tới $2^{23}$."}],pitfall:{bug:"Chọn `sz` chỉ lớn hơn `max(n, m)` thay vì `n + m - 1`",whyWrong:"Hệ số bậc cao bị cộng gập vòng sang bậc thấp gây sai kết quả nhân đa thức.",fix:"Luôn đệm 0 tới lũy thừa 2 nhỏ nhất $\\ge n + m - 1$."}},"dp-bitmask-sos-advanced":{label:"Sum Over Subsets (SOS DP) — Tổng trên mọi tập con trong $O(N \\cdot 2^N)$",description:"Thay vì duyệt $O(3^N)$ từng tập con của mọi mask, lặp từng bit $b = 0..N-1$ để cộng dồn giá trị của mọi submask.",cpp17Code:`#include <iostream>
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
}`,timeComplexity:"$O(B \\cdot 2^B)$ (với $B = 20$ chỉ $\\approx 2 \\times 10^7$ phép tính)",spaceComplexity:"$O(2^B)$",keyVariables:[{name:"sos[mask]",role:"Sau bit thứ `b`, lưu tổng `a[sub]` của mọi `sub` chỉ khác `mask` ở các bit $\\le b$."}],pitfall:{bug:"Đảo ngược thứ tự 2 vòng `for` (đặt `mask` bên ngoài, `b` bên trong)",whyWrong:"Đếm trùng một tập con theo nhiều đường chuyển bit khác nhau!",fix:"Bắt buộc đặt vòng `for (int b = 0; b < bits; ++b)` ở NGOÀI CÙNG."}},"hsgqg-proof-design":{label:"Kiểm chứng Bất biến & Tham lam Hoán đổi (Exchange Argument)",description:"Minh họa bài toán tối thiểu hóa tổng thời gian chờ $\\sum w_i C_i$ chứng minh bằng phép hoán đổi 2 phần tử kề nhau.",cpp17Code:`#include <algorithm>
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
}`,timeComplexity:"$O(N \\log N)$",spaceComplexity:"$O(N)$",keyVariables:[{name:"a.duration * b.weight < b.duration * a.weight",role:"So sánh nhân chéo nguyên hoàn toàn chính xác, tránh sai số số thực `duration / weight`."}],pitfall:{bug:"Chia số thực `(double)a.duration / a.weight < ...` khi so sánh tỷ lệ",whyWrong:"Sai số dấu phẩy động ở giá trị lớn $10^9$ làm sai thứ tự hoặc vi phạm Strict Weak Ordering.",fix:"Luôn nhân chéo bằng số nguyên (`long long` hoặc `__int128`)."}},"hsgqg-memory-constant":{label:"Tối ưu Bộ nhớ bằng Rolling Array & Mảng phẳng (Cache-Friendly)",description:"Cắt bộ nhớ DP 2D từ $O(N \\cdot W)$ xuống $O(W)$ và dùng `reserve()` tránh tái cấp phát nhiều lần.",cpp17Code:`#include <algorithm>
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
        swap(prevRow, curRow); // O(1) ho\xe1n đổi con trỏ buffer!
    }
    cout << prevRow[cap] << '\\n';
    return 0;
}`,timeComplexity:"$O(N \\cdot W)$",spaceComplexity:"$O(W)$ (tiết kiệm gấp $N$ lần bộ nhớ so với mảng 2D)",keyVariables:[{name:"swap(prevRow, curRow)",role:"Đổi 2 con trỏ nội bộ của `vector` trong $O(1)$, không sao chép dữ liệu."}],pitfall:{bug:"Dùng `prevRow = curRow` thay vì `swap(prevRow, curRow)` ở cuối mỗi bước",whyWrong:"Phép gán sao chép lại toàn bộ `cap` phần tử làm tăng hằng số thời gian gấp đôi.",fix:"Luôn dùng `std::swap(prevRow, curRow)`."}},"hsgqg-stress-testing":{label:"Stress Testing Tự động trong C++17 (mt19937_64 + Checker)",description:"Sinh hàng nghìn bộ test nhỏ ngẫu nhiên để đối chiếu lời giải tối ưu với hàm vét cạn `brute()` tìm ngay counterexample.",cpp17Code:`#include <algorithm>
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
}`,timeComplexity:"$O(T \\cdot N^2)$ trên test nhỏ ($N \\le 20$)",spaceComplexity:"$O(N)$",keyVariables:[{name:"mt19937_64 rng(42)",role:"Bộ sinh số ngẫu nhiên 64-bit chuẩn C++17 (thay `rand()` yếu 15-bit)."}],pitfall:{bug:"Chỉ sinh số dương khi Stress Test mà bỏ quên số âm, số 0 và trường hợp $N = 1$",whyWrong:"Bỏ sót hoàn toàn các lỗi ở trường hợp toàn số âm hoặc mảng 1 phần tử.",fix:"Luôn trộn test biên ($N=1$, toàn âm, toàn bằng nhau) cùng test ngẫu nhiên nhỏ."}},"hsgqg-editorial-analysis":{label:"Tái cấu trúc lời giải chuẩn phong cách thi đấu (Modular Clean Code)",description:"Tách rõ giai đoạn Đọc dữ liệu → Tiền xử lý → Giải bài toán, giúp dễ đọc, dễ chứng minh và dễ nâng cấp từ Subtask lên Full.",cpp17Code:`#include <algorithm>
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
}`,timeComplexity:"$O(N)$",spaceComplexity:"$O(N)$",keyVariables:[{name:"solveCase(...)",role:"Hàm thuần túy không phụ thuộc biến toàn cục bẩn, dễ gọi lại cho multi-test và Stress Test."}],pitfall:{bug:"Đọc Editorial rồi chép lại code mà không tự viết lại từ đầu sau 24 giờ",whyWrong:"Chỉ tạo ảo giác hiểu bài; vào phòng thi vẫn không nhớ bất biến quan trọng.",fix:"Ghi lại 1 câu tóm tắt ý tưởng cốt lõi rồi đóng Editorial và tự cài lại sạch từ đầu."}},"hsgqg-real-contests":{label:"Chiến thuật Partial Scoring — Điều phối Subtask trong Phòng thi",description:"Mẫu kiến trúc chia nhánh theo giới hạn $N$ để ăn chắc điểm Subtask 1–2 trước khi tối ưu Subtask Full.",cpp17Code:`#include <algorithm>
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
        // Khi l\xe0m xong bản O(N) Monotonic Queue, thay v\xe0o nh\xe1nh n\xe0y v\xe0 giữ SubtaskSmall l\xe0m checker!
        cout << solveSubtaskSmall(a, L, R) << '\\n';
    }
    return 0;
}`,timeComplexity:"Subtask 1: $O(N^2)$ → Full: $O(N)$",spaceComplexity:"$O(N)$",keyVariables:[{name:"if (n <= 2000)",role:"Tách nhánh Subtask rõ ràng giúp giữ chắc điểm khi thời gian thi cạn dần."}],pitfall:{bug:"Dành 120 phút đuổi theo Subtask Full 1 bài khó mà bỏ trắng Subtask dễ của 2 bài còn lại",whyWrong:"Trong thang điểm VOI 21 điểm, lấy đều Subtask ở cả 3 bài luôn mang lại điểm cao và an toàn hơn.",fix:"Chốt trước mục tiêu điểm Subtask trong 60–75 phút đầu rồi mới dồn lực đánh Full."}}};var F=a.i(21365),G=a.i(25979);let H=[...A,...B,...C,...D],I=Object.fromEntries(H.map(a=>[a.topicSlug,a]));var J=a.i(74661);let K=[{id:"A",label:"A. Giới thiệu"},{id:"B",label:"B. Lý thuyết"},{id:"C",label:"C. Mô phỏng"},{id:"D",label:"D. Code C++17"},{id:"E",label:"E. Phân tích"},{id:"F",label:"F. So sánh"},{id:"G",label:"G. Bài tập (10+)"}];a.s(["default",0,function(){let a,p,q=(0,e.useParams)(),{state:r,setTopicStatus:s,logStudySession:t}=(0,o.useAcademy)(),[u,v]=(0,c.useState)("ALL"),[w,A]=(0,c.useState)(0),[B,C]=(0,c.useState)(null);(0,c.useEffect)(()=>{v("ALL"),A(0)},[q.slug]);let D=F.u[q.slug],L=function(a){let b,c,d,e,f;if(I[a])return I[a];let g=F.u[a];return g?(b=F.K[g.phaseId],c=g.prerequisiteIds.map(a=>F.e[a]?.title).filter(Boolean),d=g.relatedTopicIds.map(a=>F.e[a]?.title).filter(Boolean),e=E[g.slug],f=function(a){let b=new Set;for(let c of[...a.prerequisiteIds,...a.relatedTopicIds]){let a=F.e[c];a&&b.add(a.slug)}let c=new Set(F.$.filter(b=>b.phaseId===a.phaseId).map(a=>a.slug)),d=G.s.map(d=>{let e=0;return d.topicSlugs.includes(a.slug)&&(e+=100),d.prerequisiteTopicSlugs.includes(a.slug)&&(e+=60),d.topicSlugs.some(a=>b.has(a))&&(e+=40),d.topicSlugs.some(a=>c.has(a))&&(e+=20),{slug:d.slug,level:d.level,score:e}}).filter(a=>a.score>0).sort((a,b)=>b.score-a.score||a.level-b.level),e=[],f=new Set;for(let a of d){if(e.length>=10)break;f.has(a.slug)||(f.add(a.slug),e.push(a.slug))}if(e.length<10){let b=H.find(b=>F.u[b.topicSlug]?.phaseId===a.phaseId);for(let a of b?b.problemSlugs:H[0].problemSlugs){if(e.length>=10)break;f.has(a)||(f.add(a),e.push(a))}}let g=new Map(G.s.map(a=>[a.slug,a.level]));return e.sort((a,b)=>(g.get(a)??3)-(g.get(b)??3))}(g),{topicId:g.id,topicSlug:g.slug,version:"1.1.0",tier:g.tier,intro:{problemSolved:`Chủ đề **${g.title}** thuộc **${b?.code}: ${b?.title}** giải quyết lớp b\xe0i to\xe1n trọng t\xe2m: ${g.subtitle}.`,whyLearn:c.length>0?`Đ\xe2y l\xe0 mắt x\xedch nối tiếp trực tiếp từ ${c.join(", ")} v\xe0 mở kh\xf3a trực tiếp cho ${d.length>0?d.join(", "):"các bài toán tổng hợp HSGQG"}. Nắm chắc bản chất chủ đề n\xe0y gi\xfap tr\xe1nh hổng nền tảng ở c\xe1c giai đoạn sau.`:"Đây là viên gạch nền tảng đầu tiên trong hệ thống HSG Informatics Academy, cần làm chủ tuyệt đối trước khi bước sang thuật toán cơ bản.",whenToUse:[`Khi ph\xe2n t\xedch đề b\xe0i v\xe0 giới hạn dữ liệu khớp với đặc trưng của ${g.title}.`,"Khi các cách tiếp cận vét cạn hoặc cấu trúc đơn giản hơn bị TLE / MLE."],problemPatterns:g.keyTakeaways},theory:{glossary:[{term:g.title,definition:g.subtitle},{term:"Kiến thức tiên quyết",definition:c.length>0?`Cần nắm vững trước: ${c.join(" • ")}.`:"Không yêu cầu kiến thức lập trình trước đó — bắt đầu từ con số 0."}],intuitionFirst:`Bản chất cốt l\xf5i của **${g.title}** l\xe0 khai th\xe1c cấu tr\xfac to\xe1n học của dữ liệu đầu v\xe0o để loại bỏ c\xe1c ph\xe9p t\xednh lặp lại kh\xf4ng cần thiết. Trước khi viết m\xe3 C++17, h\xe3y lu\xf4n tự đặt v\xed dụ nhỏ ($N = 4..6$) v\xe0 chạy tay để kiểm tra bất biến (invariant) của thuật to\xe1n.`,stepByStepIdea:g.keyTakeaways.map((a,b)=>({heading:`Trọng t\xe2m ${b+1}`,tier:g.tier,content:a})),concreteWorkedExample:{inputDescription:`V\xed dụ minh họa tư duy cho ${g.title} với dữ liệu k\xedch thước nhỏ $N = 5$.`,walkthrough:"1) Đọc giới hạn đầu vào để xác định kiểu dữ liệu an toàn (`long long` khi tổng/tích có thể vượt $2 \\times 10^9$).\n2) Thiết lập trạng thái khởi tạo và trường hợp biên ($N = 1$, tất cả phần tử bằng nhau).\n3) Thực hiện từng bước chuyển theo đúng bất biến của thuật toán và đối chiếu với kết quả tính tay.",finalResult:"Khẳng định tính đúng đắn trên ví dụ nhỏ trước khi tổng quát hóa sang $N$ lớn."}},simulation:{visualizerType:"trace_table",title:`Bảng kiểm tra trạng th\xe1i tư duy — ${g.title}`,sampleInput:"Ví dụ chuẩn hóa kích thước nhỏ (N = 5)",steps:[{stepIndex:0,title:"Bước 1: Khởi tạo & Tiền xử lý",explanation:"Thiết lập cấu trúc dữ liệu, mảng biên và kiểm tra điều kiện tiên quyết.",variables:{stage:"Init",topic:g.slug,tier:g.tier}},{stepIndex:1,title:"Bước 2: Xử lý lõi thuật toán",explanation:g.keyTakeaways[0]??"Thực thi bước chuyển chính theo bất biến.",variables:{stage:"Core Transition",complexityTarget:e?.timeComplexity??"Tối ưu theo giới hạn N"}},{stepIndex:2,title:"Bước 3: Kiểm tra biên & Xuất kết quả",explanation:"Đối chiếu với trường hợp biên nhỏ nhất/lớn nhất và đảm bảo không tràn số.",variables:{stage:"Verify & Output",status:"Ready for OJ"}}]},codeVariants:[{id:`${g.slug}-template`,label:e?.label??`Khung m\xe3 chuẩn C++17 cho ${g.title}`,description:e?.description??"Cài đặt chuẩn C++17 với Fast I/O và xử lý an toàn tràn số.",cpp17Code:e?.cpp17Code??`#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    return 0;
}`,lineAnnotations:[{lines:"1-4",explanation:"Nạp thư viện chuẩn C++17 tương thích tốt với mọi trình chấm `g++ -std=c++17 -O2`."}],keyVariables:e?.keyVariables??[{name:"ios::sync_with_stdio(false)",role:"Tối ưu tốc độ đọc ghi chuẩn thi đấu."}],commonPitfalls:[e?.pitfall??{bug:"Không kiểm tra điều kiện biên $N = 1$ hoặc tràn số nguyên",whyWrong:"Dễ gặp Runtime Error hoặc Wrong Answer ở các test ẩn đầu/cuối.",fix:"Luôn kiểm thử tay với $N = 1$ và kiểm tra biên kiểu dữ liệu trước khi nộp."}]}],analysis:{timeComplexity:e?.timeComplexity??"Đánh giá theo kích thước đầu vào $N, M, Q$ của bài toán cụ thể",timeDerivation:"Ước lượng tổng số phép toán sơ cấp $\\le 10^8$ trong giới hạn 1 giây của C++17 (`-O2`).",spaceComplexity:e?.spaceComplexity??"Đảm bảo tổng bộ nhớ các mảng $\\le 256\\text{ MB}$",spaceDerivation:"Ưu tiên tái sử dụng mảng trên Heap (`std::vector`), tránh tràn Stack và cấp phát lồng nhau thừa.",correctnessProof:"Kiểm chứng bằng bất biến vòng lặp (loop invariant) hoặc quy nạp toán học trên kích thước bài toán con.",applicabilityConditions:[`Đ\xe3 nắm chắc kiến thức ti\xean quyết: ${c.length?c.join(", "):"Nền tảng C++17"}.`],limitationsAndCounterexamples:["Luôn tự thử phản ví dụ nhỏ ($N \\le 6$) và đối chiếu bằng Stress Testing khi nghi ngờ giả thuyết thuật toán."]},comparison:[{algorithm:"Hướng vét cạn (Brute Force)",coreIdea:"Thử trực tiếp mọi cấu hình / truy vấn tuần tự",timeComplexity:"Thường $O(N^2)$ hoặc $O(2^N)$",spaceComplexity:"$O(N)$",pros:"Rất dễ kiểm chứng đúng sai, dùng ăn Subtask 1 và làm checker",cons:"TLE ở các Subtask lớn",whenToUse:"Khi $N$ nhỏ hoặc viết trình kiểm tra đối chiếu"},{algorithm:g.title,coreIdea:g.subtitle,timeComplexity:e?.timeComplexity??"Tối ưu theo yêu cầu bài toán",spaceComplexity:e?.spaceComplexity??"Tối ưu bộ nhớ",pros:"Giải quyết được giới hạn dữ liệu chuẩn HSG Tỉnh & HSGQG",cons:"Đòi hỏi cài đặt cẩn thận điều kiện biên",whenToUse:"Full subtask trong kỳ thi"}],problemSlugs:f}):null}(q.slug),M=(0,c.useMemo)(()=>L?L.problemSlugs.map(a=>G.d[a]).filter(a=>!!a):[],[L]);if(!D||!L)return(0,b.jsx)("div",{className:"page-content",children:(0,b.jsxs)("div",{className:"surface stack-sm",children:[(0,b.jsx)("h1",{children:"Không tìm thấy bài học"}),(0,b.jsx)(d.default,{href:"/roadmap",className:"btn btn-primary",style:{width:"fit-content"},children:"Quay về Roadmap"})]})});let N=F.K[D.phaseId],O=r?(0,J.g)(r,D):null,P=O?.status??"not_started",Q=a=>"ALL"===u||u===a;return(0,b.jsxs)("div",{className:"page-content stack-lg",children:[(0,b.jsxs)("div",{className:"row-between",children:[(0,b.jsxs)("div",{className:"row",style:{fontSize:13,color:"var(--text-secondary)"},children:[(0,b.jsxs)(d.default,{href:"/roadmap",className:"row",style:{gap:4},children:[(0,b.jsx)(g.f,{size:14})," Roadmap"]}),(0,b.jsx)("span",{children:"/"}),N&&(0,b.jsxs)(d.default,{href:`/phases/${N.slug}`,children:[N.code,": ",N.title]})]}),(0,b.jsxs)("div",{className:"row",children:[(0,b.jsxs)("button",{type:"button",className:"btn btn-sm",onClick:async()=>{await t(D.slug,25,"lesson"),C("Đã ghi nhận +25 phút học vào lịch sử tiến độ!"),setTimeout(()=>C(null),2500)},children:[(0,b.jsx)(k.f,{size:14})," +25 phút học"]}),(0,b.jsxs)("select",{"aria-label":"Cập nhật trạng thái bài học",className:"select",style:{width:165},value:P,onChange:a=>void s(D.slug,a.target.value),children:[(0,b.jsx)("option",{value:"not_started",children:"Chưa học"}),(0,b.jsx)("option",{value:"learning",children:"Đang học"}),(0,b.jsx)("option",{value:"practicing",children:"Đang luyện tập"}),(0,b.jsx)("option",{value:"mastered",children:"Đã thành thạo"})]})]})]}),B&&(0,b.jsx)("div",{className:"callout",children:B}),O&&!O.unlocked&&(0,b.jsxs)("div",{className:"callout callout-warning stack-sm",children:[(0,b.jsxs)("div",{className:"row",style:{fontWeight:700,color:"var(--warning)"},children:[(0,b.jsx)(m.f,{size:16})," Cảnh báo Kiến thức Tiên quyết chưa hoàn tất"]}),(0,b.jsx)("p",{style:{fontSize:13.5},children:"Để không bị hổng nền tảng (nguyên tắc không nhảy cóc), hệ thống khuyên bạn hoàn thành các chủ đề tiên quyết sau trước khi học sâu bài này:"}),(0,b.jsx)("div",{className:"row",style:{gap:6},children:O.missingPrerequisites.map(a=>(0,b.jsxs)(d.default,{href:`/lessons/${a.slug}`,className:"badge badge-warning",children:[a.title," →"]},a.id))})]}),(0,b.jsx)("div",{className:"page-header",children:(0,b.jsxs)("div",{children:[(0,b.jsxs)("div",{className:"row",style:{marginBottom:8},children:[(0,b.jsx)("span",{className:"badge badge-accent mono",children:N?.code}),(0,b.jsx)("span",{className:"badge",children:"foundation"===D.tier?"Kiến thức Cơ bản":"advanced"===D.tier?"Kiến thức Nâng cao":"Chuyên sâu Olympic"}),(0,b.jsx)("span",{className:"badge badge-info",children:"Chuẩn cấu trúc 7 phần A–G"}),(0,b.jsxs)("span",{className:"badge",children:["~",D.estimatedHours," giờ"]})]}),(0,b.jsx)("h1",{className:"page-title",children:D.title}),(0,b.jsx)("p",{className:"page-subtitle",children:D.subtitle})]})}),(0,b.jsxs)("div",{className:"tabs-bar",children:[(0,b.jsx)("button",{type:"button",className:`tab-btn ${"ALL"===u?"active":""}`,onClick:()=>v("ALL"),children:"Toàn bộ bài giảng (A–G)"}),K.map(a=>(0,b.jsx)("button",{type:"button",className:`tab-btn ${u===a.id?"active":""}`,onClick:()=>v(a.id),children:a.label},a.id))]}),Q("A")&&(0,b.jsxs)("section",{id:"section-A",className:"surface stack-md",children:[(0,b.jsx)("h2",{className:"section-title",children:"A. Giới thiệu & Bản chất bài toán"}),(0,b.jsxs)("div",{className:"grid-2",children:[(0,b.jsxs)("div",{className:"surface-subtle stack-sm",children:[(0,b.jsx)("div",{style:{fontWeight:700,fontSize:14},children:"Giải quyết vấn đề gì?"}),(0,b.jsx)(x.f,{text:L.intro.problemSolved})]}),(0,b.jsxs)("div",{className:"surface-subtle stack-sm",children:[(0,b.jsx)("div",{style:{fontWeight:700,fontSize:14},children:"Tại sao cần học nó cho HSGQG?"}),(0,b.jsx)(x.f,{text:L.intro.whyLearn})]})]}),(0,b.jsxs)("div",{className:"grid-2",children:[(0,b.jsxs)("div",{className:"stack-sm",children:[(0,b.jsx)("div",{style:{fontWeight:700,fontSize:14},children:"Khi nào nên sử dụng?"}),(0,b.jsx)("ul",{style:{paddingLeft:20,fontSize:14},children:L.intro.whenToUse.map((a,c)=>(0,b.jsx)("li",{style:{marginBottom:6},children:(0,b.jsx)(x.f,{text:a})},c))})]}),(0,b.jsxs)("div",{className:"stack-sm",children:[(0,b.jsx)("div",{style:{fontWeight:700,fontSize:14},children:"Những dạng bài giải quyết được"}),(0,b.jsx)("ul",{style:{paddingLeft:20,fontSize:14},children:L.intro.problemPatterns.map((a,c)=>(0,b.jsx)("li",{style:{marginBottom:6},children:(0,b.jsx)(x.f,{text:a})},c))})]})]})]}),Q("B")&&(0,b.jsxs)("section",{id:"section-B",className:"surface stack-md",children:[(0,b.jsx)("h2",{className:"section-title",children:"B. Lý thuyết chuyên sâu (Từ bản chất đến công thức)"}),(0,b.jsxs)("div",{className:"stack-sm",children:[(0,b.jsx)("div",{style:{fontWeight:700,fontSize:14},children:"Định nghĩa thuật ngữ chuyên môn (không giả định đã biết trước)"}),(0,b.jsx)("div",{className:"grid-2",children:L.theory.glossary.map((a,c)=>(0,b.jsxs)("div",{className:"surface-subtle stack-sm",children:[(0,b.jsx)("div",{style:{fontWeight:700,color:"var(--accent-text)",fontSize:14},children:(0,b.jsx)(x.f,{text:a.term})}),(0,b.jsx)("div",{style:{fontSize:13.5},children:(0,b.jsx)(x.f,{text:a.definition})}),a.example&&(0,b.jsxs)("div",{className:"mono",style:{fontSize:12.5,color:"var(--text-muted)"},children:["Ví dụ: ",(0,b.jsx)(x.f,{inline:!0,text:a.example})]})]},c))})]}),(0,b.jsxs)("div",{className:"callout stack-sm",children:[(0,b.jsx)("div",{style:{fontWeight:750,fontSize:14.5},children:"Giải thích bản chất trực quan trước khi đưa ra công thức"}),(0,b.jsx)(x.f,{text:L.theory.intuitionFirst})]}),(0,b.jsx)("div",{className:"stack-md",children:L.theory.stepByStepIdea.map((a,c)=>(0,b.jsxs)("div",{style:{padding:"16px 18px",border:"1px solid var(--border-subtle)",borderRadius:"var(--radius-sm)"},className:"stack-sm",children:[(0,b.jsxs)("div",{className:"row-between",children:[(0,b.jsx)("h3",{style:{fontSize:15.5,fontWeight:700},children:(0,b.jsx)(x.f,{inline:!0,text:a.heading})}),(0,b.jsx)("span",{className:`badge ${"olympiad"===a.tier?"badge-warning":"advanced"===a.tier?"badge-info":"badge-success"}`,children:"foundation"===a.tier?"Cơ bản":"advanced"===a.tier?"Nâng cao":"Chuyên sâu Olympic"})]}),(0,b.jsx)(x.f,{text:a.content})]},c))}),(0,b.jsxs)("div",{className:"surface-subtle stack-sm",children:[(0,b.jsx)("div",{style:{fontWeight:750,fontSize:14.5},children:"Ví dụ minh họa bằng dữ liệu cụ thể"}),(0,b.jsx)("div",{style:{fontSize:13.5,fontWeight:600},children:(0,b.jsx)(x.f,{text:L.theory.concreteWorkedExample.inputDescription})}),(0,b.jsx)(x.f,{text:L.theory.concreteWorkedExample.walkthrough}),(0,b.jsxs)("div",{style:{fontWeight:700,color:"var(--success)",fontSize:14},children:["Kết quả: ",(0,b.jsx)(x.f,{inline:!0,text:L.theory.concreteWorkedExample.finalResult})]})]})]}),Q("C")&&(0,b.jsxs)("section",{id:"section-C",className:"stack-sm",children:[(0,b.jsx)("h2",{className:"section-title",children:"C. Mô phỏng thuật toán từng bước (Interactive Visualizer)"}),(0,b.jsx)(y,{simulation:L.simulation})]}),Q("D")&&(0,b.jsxs)("section",{id:"section-D",className:"surface stack-md",children:[(0,b.jsxs)("div",{className:"row-between",children:[(0,b.jsx)("h2",{className:"section-title",style:{marginBottom:0},children:"D. Mã nguồn chuẩn C++17, Phân tích & Lỗi thường gặp"}),L.codeVariants.length>1&&(0,b.jsx)("div",{className:"row",style:{gap:6},children:L.codeVariants.map((a,c)=>(0,b.jsxs)("button",{type:"button",className:`btn btn-sm ${Math.min(w,L.codeVariants.length-1)===c?"btn-primary":""}`,onClick:()=>A(c),children:["Phiên bản ",c+1]},a.id))})]}),(a=Math.min(w,Math.max(0,L.codeVariants.length-1)),(p=L.codeVariants[a])?(0,b.jsxs)("div",{className:"stack-md",children:[(0,b.jsxs)("div",{children:[(0,b.jsx)("div",{style:{fontWeight:700,fontSize:15},children:(0,b.jsx)(x.f,{inline:!0,text:p.label})}),(0,b.jsx)("div",{style:{fontSize:13.5,color:"var(--text-secondary)"},children:(0,b.jsx)(x.f,{inline:!0,text:p.description})})]}),(0,b.jsx)(z.f,{code:p.cpp17Code,title:`${p.id}.cpp`,annotations:p.lineAnnotations}),p.keyVariables.length>0&&(0,b.jsx)("div",{className:"table-wrap",children:(0,b.jsxs)("table",{className:"data-table",children:[(0,b.jsx)("thead",{children:(0,b.jsxs)("tr",{children:[(0,b.jsx)("th",{children:"Biến quan trọng"}),(0,b.jsx)("th",{children:"Vai trò trong thuật toán"})]})}),(0,b.jsx)("tbody",{children:p.keyVariables.map(a=>(0,b.jsxs)("tr",{children:[(0,b.jsx)("td",{className:"mono",style:{fontWeight:700},children:a.name}),(0,b.jsx)("td",{children:(0,b.jsx)(x.f,{inline:!0,text:a.role})})]},a.name))})]})}),p.commonPitfalls.length>0&&(0,b.jsxs)("div",{className:"stack-sm",children:[(0,b.jsx)("div",{style:{fontWeight:700,fontSize:14,color:"var(--danger)"},children:"Các lỗi thường gặp cần tránh tuyệt đối"}),p.commonPitfalls.map((a,c)=>(0,b.jsxs)("div",{className:"callout callout-danger stack-sm",children:[(0,b.jsxs)("div",{style:{fontWeight:700,fontSize:13.5},children:[(0,b.jsx)(f.f,{size:14,style:{display:"inline",marginRight:6}}),"Lỗi: ",(0,b.jsx)(x.f,{inline:!0,text:a.bug})]}),(0,b.jsxs)("div",{style:{fontSize:13.5},children:[(0,b.jsx)("strong",{children:"Vì sao sai:"})," ",(0,b.jsx)(x.f,{inline:!0,text:a.whyWrong})]}),(0,b.jsxs)("div",{style:{fontSize:13.5,color:"var(--success)",fontWeight:600},children:[(0,b.jsx)("strong",{children:"Cách sửa đúng:"})," ",(0,b.jsx)(x.f,{inline:!0,text:a.fix})]})]},c))]})]}):null)]}),Q("E")&&(0,b.jsxs)("section",{id:"section-E",className:"surface stack-md",children:[(0,b.jsx)("h2",{className:"section-title",children:"E. Phân tích Độ phức tạp & Chứng minh tính đúng đắn"}),(0,b.jsxs)("div",{className:"grid-2",children:[(0,b.jsxs)("div",{className:"surface-subtle stack-sm",children:[(0,b.jsx)("div",{style:{fontSize:12,fontWeight:700,color:"var(--text-muted)",textTransform:"uppercase"},children:"Time Complexity"}),(0,b.jsx)("div",{className:"mono",style:{fontWeight:750,fontSize:15,color:"var(--accent-text)"},children:(0,b.jsx)(x.f,{inline:!0,text:L.analysis.timeComplexity})}),(0,b.jsx)("div",{style:{fontSize:13.5},children:(0,b.jsx)(x.f,{text:L.analysis.timeDerivation})})]}),(0,b.jsxs)("div",{className:"surface-subtle stack-sm",children:[(0,b.jsx)("div",{style:{fontSize:12,fontWeight:700,color:"var(--text-muted)",textTransform:"uppercase"},children:"Space Complexity"}),(0,b.jsx)("div",{className:"mono",style:{fontWeight:750,fontSize:15,color:"var(--accent-text)"},children:(0,b.jsx)(x.f,{inline:!0,text:L.analysis.spaceComplexity})}),(0,b.jsx)("div",{style:{fontSize:13.5},children:(0,b.jsx)(x.f,{text:L.analysis.spaceDerivation})})]})]}),(0,b.jsxs)("div",{className:"callout stack-sm",children:[(0,b.jsx)("div",{style:{fontWeight:700,fontSize:14.5},children:"Chứng minh tính đúng đắn"}),(0,b.jsx)(x.f,{text:L.analysis.correctnessProof})]}),(0,b.jsxs)("div",{className:"grid-2",children:[(0,b.jsxs)("div",{className:"stack-sm",children:[(0,b.jsx)("div",{style:{fontWeight:700,fontSize:14},children:"Điều kiện áp dụng"}),(0,b.jsx)("ul",{style:{paddingLeft:20,fontSize:13.5},children:L.analysis.applicabilityConditions.map((a,c)=>(0,b.jsx)("li",{style:{marginBottom:4},children:(0,b.jsx)(x.f,{inline:!0,text:a})},c))})]}),(0,b.jsxs)("div",{className:"stack-sm",children:[(0,b.jsx)("div",{style:{fontWeight:700,fontSize:14,color:"var(--warning)"},children:"Giới hạn & Trường hợp thuật toán KHÔNG phù hợp"}),(0,b.jsx)("ul",{style:{paddingLeft:20,fontSize:13.5},children:L.analysis.limitationsAndCounterexamples.map((a,c)=>(0,b.jsx)("li",{style:{marginBottom:4},children:(0,b.jsx)(x.f,{inline:!0,text:a})},c))})]})]})]}),Q("F")&&(0,b.jsxs)("section",{id:"section-F",className:"surface stack-md",children:[(0,b.jsx)("h2",{className:"section-title",children:"F. So sánh các Thuật toán giải cùng lớp bài toán"}),(0,b.jsx)("div",{className:"table-wrap",children:(0,b.jsxs)("table",{className:"data-table",children:[(0,b.jsx)("thead",{children:(0,b.jsxs)("tr",{children:[(0,b.jsx)("th",{children:"Thuật toán"}),(0,b.jsx)("th",{children:"Ý tưởng cốt lõi"}),(0,b.jsx)("th",{children:"Thời gian"}),(0,b.jsx)("th",{children:"Bộ nhớ"}),(0,b.jsx)("th",{children:"Ưu điểm"}),(0,b.jsx)("th",{children:"Nhược điểm"}),(0,b.jsx)("th",{children:"Khi nào dùng"})]})}),(0,b.jsx)("tbody",{children:L.comparison.map(a=>(0,b.jsxs)("tr",{children:[(0,b.jsx)("td",{style:{fontWeight:700},children:a.algorithm}),(0,b.jsx)("td",{children:(0,b.jsx)(x.f,{inline:!0,text:a.coreIdea})}),(0,b.jsx)("td",{className:"mono",children:(0,b.jsx)(x.f,{inline:!0,text:a.timeComplexity})}),(0,b.jsx)("td",{className:"mono",children:(0,b.jsx)(x.f,{inline:!0,text:a.spaceComplexity})}),(0,b.jsx)("td",{children:(0,b.jsx)(x.f,{inline:!0,text:a.pros})}),(0,b.jsx)("td",{children:(0,b.jsx)(x.f,{inline:!0,text:a.cons})}),(0,b.jsx)("td",{style:{fontWeight:600,color:"var(--accent-text)"},children:(0,b.jsx)(x.f,{inline:!0,text:a.whenToUse})})]},a.algorithm))})]})})]}),Q("G")&&(0,b.jsxs)("section",{id:"section-G",className:"surface stack-md",children:[(0,b.jsxs)("div",{className:"row-between",children:[(0,b.jsxs)("div",{children:[(0,b.jsxs)("h2",{className:"section-title",style:{marginBottom:2},children:["G. Hệ thống Bài tập Thực hành (",M.length," bài — Level 1 đến Level 5)"]}),(0,b.jsx)("p",{style:{fontSize:13.5,color:"var(--text-secondary)"},children:"Lời giải luôn được ẩn mặc định trong Không gian Luyện tập — hãy tự tư duy, cài đặt C++17 và chỉ mở gợi ý từng cấp khi cần."})]}),(0,b.jsx)(d.default,{href:"/problems",className:"btn btn-sm",children:"Mở toàn bộ Thư viện bài tập"})]}),(0,b.jsx)("div",{className:"table-wrap",children:(0,b.jsxs)("table",{className:"data-table",children:[(0,b.jsx)("thead",{children:(0,b.jsxs)("tr",{children:[(0,b.jsx)("th",{children:"#"}),(0,b.jsx)("th",{children:"Bài tập"}),(0,b.jsx)("th",{children:"Mức độ (Level 1–5)"}),(0,b.jsx)("th",{children:"Nguồn"}),(0,b.jsx)("th",{children:"Trạng thái"}),(0,b.jsx)("th",{children:"Hành động"})]})}),(0,b.jsx)("tbody",{children:M.map((a,c)=>{let e=r?.problemLogs[a.slug];return(0,b.jsxs)("tr",{children:[(0,b.jsx)("td",{className:"mono",children:c+1}),(0,b.jsxs)("td",{children:[(0,b.jsxs)("div",{className:"row",style:{gap:8,alignItems:"center"},children:[(0,b.jsx)("span",{style:{fontWeight:650},children:a.title}),a.isBugHunt&&(0,b.jsxs)("span",{className:"badge badge-danger",style:{flexShrink:0},children:[(0,b.jsx)(i.f,{size:11})," Tìm lỗi sai"]})]}),(0,b.jsx)("div",{style:{fontSize:12.5,color:"var(--text-secondary)",marginTop:2},children:(0,b.jsx)(x.f,{inline:!0,text:a.skillGoal})})]}),(0,b.jsx)("td",{children:(0,b.jsx)("span",{className:`badge ${a.level>=5?"badge-danger":a.level>=4?"badge-warning":a.level>=3?"badge-info":"badge-success"}`,children:a.levelLabel})}),(0,b.jsx)("td",{children:"verified_oj"===a.sourceType&&a.sourceUrl?(0,b.jsxs)("a",{href:a.sourceUrl,target:"_blank",rel:"noreferrer",className:"row",style:{gap:4,color:"var(--accent-text)",fontWeight:600,fontSize:13},children:[a.sourceName," ",(0,b.jsx)(l.f,{size:12})]}):(0,b.jsx)("span",{style:{fontSize:12.5,color:"var(--text-secondary)"},children:"Tự biên soạn"})}),(0,b.jsx)("td",{children:e?.status==="solved"?(0,b.jsxs)("span",{className:"badge badge-success",children:[(0,b.jsx)(j.f,{size:12})," Đã AC"]}):e?.status==="attempted"?(0,b.jsx)("span",{className:"badge badge-warning",children:"Đang thử"}):(0,b.jsx)("span",{className:"badge",children:"Chưa làm"})}),(0,b.jsx)("td",{children:(0,b.jsxs)(d.default,{href:`/practice/${a.slug}`,className:"btn btn-sm btn-primary",children:["Luyện tập ",(0,b.jsx)(h.f,{size:13})]})})]},a.slug)})})]})})]}),D.relatedTopicIds.length>0&&(0,b.jsx)("section",{className:"surface-subtle row-between",children:(0,b.jsxs)("div",{className:"row",style:{gap:8},children:[(0,b.jsx)(n.f,{size:15,color:"var(--accent)"}),(0,b.jsx)("span",{style:{fontWeight:700,fontSize:13.5},children:"Chủ đề liên kết tiếp theo:"}),D.relatedTopicIds.map(a=>{let c=F.e[a];return c?(0,b.jsxs)(d.default,{href:`/lessons/${c.slug}`,className:"badge badge-accent",children:[c.title," →"]},a):null})]})})]})}],75972)}]);