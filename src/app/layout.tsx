import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "DocSafe - Secure Document Tools",
    template: "%s | DocSafe",
  },
  description:
    "Secure document tools for PDF compression, merging, splitting, and conversion. No storage, no tracking, full user control.",
  keywords: [
    "PDF compress",
    "PDF merge",
    "PDF split",
    "PDF convert",
    "document tools",
    "secure PDF",
    "privacy PDF tools",
  ],
  authors: [{ name: "DocSafe" }],
  creator: "DocSafe",
  publisher: "DocSafe",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "DocSafe",
    title: "DocSafe - Secure Document Tools",
    description:
      "Secure document tools for PDF compression, merging, splitting, and conversion. No storage, no tracking, full user control.",
  },
  twitter: {
    card: "summary_large_image",
    title: "DocSafe - Secure Document Tools",
    description:
      "Secure document tools for PDF compression, merging, splitting, and conversion. No storage, no tracking, full user control.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} antialiased min-h-screen flex flex-col`}
      >
        <ThemeProvider>
          <Header />
          <main className="flex-1 bg-[var(--background)]">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
