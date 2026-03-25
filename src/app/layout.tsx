import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const sora = Sora({
  variable: "--font-heading",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AI Health Analyzer",
  description: "Genetic Risk & Lifestyle Predictor",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${sora.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col font-sans bg-background text-foreground bg-[radial-gradient(ellipse_60%_40%_at_0%_0%,rgba(255,106,42,0.06)_0%,transparent_55%),radial-gradient(ellipse_50%_50%_at_100%_100%,rgba(162,45,2,0.05)_0%,transparent_55%)]">
        <div className="fixed inset-0 pointer-events-none z-0 before:absolute before:inset-0 before:bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(255,181,154,0.015)_2px,rgba(255,181,154,0.015)_4px)]" />
        <main className="flex-1 relative z-10">
          {children}
        </main>
      </body>
    </html>
  );
}
