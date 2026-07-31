import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "勇气练习｜把人生还给自己",
  description: "每天一个微小而具体的勇气练习，在自我接纳、课题分离与真实行动中慢慢改变。",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
