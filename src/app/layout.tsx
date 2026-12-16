import type { Metadata } from "next";
import {
  Instrument_Serif,
  Plus_Jakarta_Sans,
  IBM_Plex_Mono,
} from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-ibm-plex-mono",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mahendra Devid Putra Anwar — Editorial Portfolio",
  description:
    "Editorial portfolio of Mahendra Devid Putra Anwar — Computer Science Student at UPI, Software Developer, Data Analyst, & UI/UX Designer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${instrumentSerif.variable} ${plusJakartaSans.variable} ${ibmPlexMono.variable}`}
    >
      <body className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] antialiased relative transition-colors duration-300">
        <ThemeProvider>
          {/* Ambient multi-stop mesh gradients for both Light & Dark modes */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed -top-40 -right-24 z-0 h-[560px] w-[560px] rounded-full blur-[130px] transition-colors duration-500"
            style={{
              background:
                "radial-gradient(circle, var(--bg-grad-a) 0%, var(--bg-grad-b) 50%, transparent 75%)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none fixed bottom-[-140px] -left-24 z-0 h-[520px] w-[520px] rounded-full blur-[140px] transition-colors duration-500"
            style={{
              background:
                "radial-gradient(circle, var(--bg-grad-b) 0%, var(--bg-grad-c) 50%, transparent 75%)",
            }}
          />
          {/* Subtle dot grid texture */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-0 bg-editorial-dots opacity-70"
          />
          {/* Subtle organic grain */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-0 bg-grain-overlay"
          />
          <div className="relative z-10">{children}</div>
        </ThemeProvider>
      </body>
    </html>
  );
}
