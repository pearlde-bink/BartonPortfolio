import type { Metadata } from "next";
import "@fontsource-variable/plus-jakarta-sans";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import { CopyEmailProvider } from "@/components/CopyEmail";
import { LanguageProvider } from "@/components/Language";

export const metadata: Metadata = {
  title: "Barton Nguyen (Nguyen Ngoc Tuan Binh) — Business & Technology Professional",
  description:
    "Barton Nguyen (Nguyen Ngoc Tuan Binh) — Business & Technology Professional with International Project and Client Management Experience.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth" data-scroll-behavior="smooth">
      <body className="bg-paper text-ink font-sans antialiased selection:bg-mist selection:text-ink">
        <LanguageProvider>
        <CopyEmailProvider>
          <ScrollProgress />
          <Header />
          {children}
          <Footer />
        </CopyEmailProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
