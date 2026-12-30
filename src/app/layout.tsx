import type { Metadata } from "next";
import { AcademyProvider } from "@/components/AcademyProvider";
import { AppShell } from "@/components/AppShell";
import "./globals.css";

export const metadata: Metadata = {
  title: "HSG Informatics Academy — Lộ trình Đào tạo Tin học HSGQG (C++17)",
  description:
    "Nền tảng học thuật đào tạo chuyên sâu Tin học Thi đấu & Học sinh giỏi Quốc gia (HSGQG) dành cho học sinh Việt Nam: lộ trình 8 giai đoạn DAG, bài giảng chuẩn A–G, mô phỏng tương tác, C++17 và Spaced Repetition.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      data-theme="light"
      data-font-size="normal"
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <AcademyProvider>
          <AppShell>{children}</AppShell>
        </AcademyProvider>
      </body>
    </html>
  );
}
