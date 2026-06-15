import "~/styles/globals.css";

import { type Metadata } from "next";

export const metadata: Metadata = {
  title: "医保数据清洗台",
  description: "逐列检测、确认并修复 CSV 异常值",
  icons: [{ rel: "icon", url: "/favicon.ico" }],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
