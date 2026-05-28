import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "프론트 공부 사이트 A",
  description: "스프링부트, Next.js 연동",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
       <body className="flex flex-col min-h-screen border-2 border-blue-500">
        {/* <header className="border-6 border-yellow-500"> */}
        <header>
            <nav className="flex">
              {/* <a href="/" className="p-2 rounded hover:bg-gray-100">
                메인
              </a>
              <a href="/posts" className="p-2 rounded hover:bg-gray-100">
                글 목록
              </a> */}
              <Link href="/" className="p-2 rounded hover:bg-gray-100">
              메인
              </Link>
              <Link href="/posts" className="p-2 rounded hover:bg-gray-100">글 목록</Link>
            </nav>
        </header>
        {/* <main className="flex-grow border-6 border-green-500 ">{children}</main> */}
        <main className="flex-grow">{children}</main>
        <footer className="border-6 border-red-500">푸터</footer>
      </body>
    </html>
  );
}
