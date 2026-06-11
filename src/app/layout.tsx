import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["vietnamese", "latin"],
});

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["vietnamese", "latin"],
});

export const metadata: Metadata = {
  title: "LingChan Beauty - Spa & Thẩm Mỹ Cao Cấp",
  description: "Trải nghiệm không gian thẩm mỹ cao cấp với các dịch vụ chuyên sâu: phun xăm, filler, botox và chăm sóc da chuẩn y khoa.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="flex min-h-screen flex-col bg-transparent font-sans text-[var(--foreground)]">
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
