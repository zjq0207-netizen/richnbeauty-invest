import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "🐽🐽跑步向💰进",
  description: "个人投资仪表盘"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
