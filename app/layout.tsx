import type { Metadata } from "next";
import { Tajawal } from "next/font/google";
import "./globals.css";
import AppShell from "@/components/AppShell";
const tajawal = Tajawal({ subsets: ["arabic"], weight: ["400", "500", "700", "800"], variable: "--font-tajawal" });
export const metadata: Metadata = { title: "مساعد المعلم", description: "منصة ذكية للمعلمين" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={tajawal.variable}>
      <body><AppShell>{children}</AppShell></body>
    </html>
  );
}
