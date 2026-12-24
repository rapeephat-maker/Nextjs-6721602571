import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ร้านค้าของฉัน",
  description: "เว็บแสดงรายการสินค้าของร้านค้าของฉัน",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="th"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/* เมนูนำทาง แสดงทุกหน้า (เรียงแนวนอนด้วย Flexbox) */}
        <nav className="flex flex-row">
          <Link href="/">หน้าแรก</Link>
          <Link href="/products">สินค้า</Link>
          <Link href="/about">เกี่ยวกับเรา</Link>
          <Link href="/contact">ติดต่อ</Link>
        </nav>

        <div className="flex-1">{children}</div>

        {/* Footer แสดงทุกหน้า */}
        <footer className="footer">
          <p>© 2026 ร้านค้าของฉัน</p>
          <p>Rapeephat Phetthong 6721602571</p>
        </footer>
      </body>
    </html>
  );
}
