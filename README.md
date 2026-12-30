# HSG INFORMATICS ACADEMY

Nền tảng học thuật đào tạo Tin học Thi đấu & Học sinh giỏi Quốc gia (HSGQG — C++17, Tiếng Việt) dành cho học sinh THCS/THPT Việt Nam.

## Tính năng cốt lõi
- **Lộ trình 8 giai đoạn (Phase 0 → Phase 7) • 71 chủ đề** sắp xếp theo đồ thị quan hệ tiên quyết thực tế (DAG) + **5 Chặng luyện thi HSGQG**.
- **Bài giảng chuẩn 7 phần A–G**: Giới thiệu, Lý thuyết kèm từ điển thuật ngữ & ví dụ cụ thể, Mô phỏng thuật toán tương tác từng bước (Mảng, Prefix Sum, Đồ thị SVG, Bảng DP 2D, Bảng biến), Mã nguồn chuẩn **C++17** đã kiểm biên dịch bằng `g++ -std=c++17 -O2 -Wall -Wextra`, Phân tích & Chứng minh, So sánh thuật toán và Hệ thống $\ge 10$ bài tập Level 1–5.
- **Kho 196 bài tập thực chiến**: 73 bài tập OJ nguồn xác thực (CSES, AtCoder Educational DP, Codeforces), 17 thử thách **Tìm & Sửa lỗi C++17 (Bug-Hunt)** và 106 bài tập tự biên soạn — mặc định ẩn gợi ý (3 cấp) và lời giải.
- **Đánh giá năng lực & Spaced Repetition SM-2**: Bài kiểm tra đầu vào phân 5 cấp độ (`Beginner` → `Olympiad Level`), kiểm tra cuối chương, phát hiện kiến thức yếu và lập lịch ôn tập ngắt quãng SM-2.
- **Phòng thi thử HSGQG 180 phút (Mock Contest)**: Đồng hồ đếm ngược, bảng tự chấm điểm theo Subtask (Partial Scoring) và sổ hậu kiểm Post-mortem.

## Chạy cục bộ (Đầy đủ SQLite + Trình biên dịch `g++ -std=c++17` thật)
```bash
npm install
node scripts/verify-cpp17.mjs   # Kiểm biên dịch toàn bộ 233 đoạn code C++17
npm run dev
```

## Đóng gói bản tĩnh cho GitHub Pages
```bash
node scripts/build-pages.mjs
```
*(Bản tĩnh trên GitHub Pages tự động lưu toàn bộ tiến độ, điểm đánh giá, SM-2 và Mock Contest trên `localStorage`, đồng thời cung cấp nút chép mã C++17 và nộp trực tiếp sang OJ ngoài.)*
