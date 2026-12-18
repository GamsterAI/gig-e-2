import type { Metadata } from "next";
import { Noto_Sans_TC } from "next/font/google";
import { AppHeader } from "@/components/layout/AppHeader";
import { Providers } from "@/components/Providers";
import "./globals.css";

const notoSansTc = Noto_Sans_TC({
  variable: "--font-noto-sans-tc",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "零工站｜零工招聘平台",
  description: "行動裝置優先的香港零工招聘平台，瀏覽職缺、一鍵應徵、管理應徵者。",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="zh-HK" className={`${notoSansTc.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        <Providers>
          <AppHeader />
          <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-5">
            {children}
          </main>
        </Providers>
      </body>
    </html>
  );
}
