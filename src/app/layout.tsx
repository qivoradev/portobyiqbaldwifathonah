import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { LanguageProvider } from "@/components/providers/LanguageProvider";
import { LenisProvider } from "@/components/providers/LenisProvider";
import { CursorProvider } from "@/components/providers/CursorProvider";
import { FloatingNavbar } from "@/components/ui/FloatingNavbar";
import { CustomCursor } from "@/components/ui/CustomCursor";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "iqbaldf. — Iqbal Dwi Fathonah | Fresh Graduate Data Analyst",
  description:
    "Portofolio editorial Iqbal Dwi Fathonah (iqbaldf.): studi kasus SQL, Microsoft Excel, dan Google Looker Studio untuk analisis bisnis & operasional.",
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('iqbaldf-theme');
    var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (stored === 'dark' || (!stored && prefersDark)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning className={dmSans.variable}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="bg-[var(--bg-canvas)] font-sans text-[var(--ink-primary)] antialiased transition-colors duration-500 selection:bg-[#D0FB6B] selection:text-[#0E0E0E]">
        <ThemeProvider>
          <LanguageProvider>
            <LenisProvider>
              <CursorProvider>
                <FloatingNavbar />
                <CustomCursor />
                {children}
              </CursorProvider>
            </LenisProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
