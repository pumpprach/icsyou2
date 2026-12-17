import type { Metadata } from "next";
import "./globals.css";
import "./mystery.css";

export const metadata: Metadata = {
  title: "i cs you | ห้องแลปแห่งความฝัน",
  description: "มาค้นหาความฝันของตัวเองผ่านโลกวิทยาการคอมพิวเตอร์ที่ค่าย i cs you เปิดรับสมัคร 3–24 มกราคม 2570",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="th"><body>{children}</body></html>;
}
