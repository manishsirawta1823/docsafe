import type { Metadata } from 'next';
import { Geist, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

// Primary Font → Body Text & Paragraphs (Trending 2026)
const geist = Geist({
  variable: '--font-geist',
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  display: 'swap',
});

// Secondary Font → Headings (Via CDN - Cal Sans)
// Loaded in globals.css

// Accent Font → Logo & Special Sections
const spaceGrotesk = Space_Grotesk({
  variable: '--font-accent',
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'DocSafe - Secure Document Tools',
    template: '%s | DocSafe',
  },
  description:
    'Secure document tools for PDF compression, merging, splitting, and conversion. No storage, no tracking, full user control.',
  keywords: [
    'PDF compress',
    'PDF merge',
    'PDF split',
    'PDF convert',
    'document tools',
    'secure PDF',
    'privacy PDF tools',
  ],
  authors: [{ name: 'DocSafe' }],
  creator: 'DocSafe',
  publisher: 'DocSafe',
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'DocSafe',
    title: 'DocSafe - Secure Document Tools',
    description:
      'Secure document tools for PDF compression, merging, splitting, and conversion. No storage, no tracking, full user control.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DocSafe - Secure Document Tools',
    description:
      'Secure document tools for PDF compression, merging, splitting, and conversion. No storage, no tracking, full user control.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  const theme = localStorage.getItem('theme') || 'light';
                  const root = document.documentElement;
                  
                  if (theme === 'system') {
                    const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                    root.classList.add(isDark ? 'dark' : 'light');
                  } else {
                    root.classList.add(theme);
                  }
                } catch (e) {
                  document.documentElement.classList.add('light');
                }
              })();
            `,
          }}
        />
      </head>
      <body
        className={`${geist.variable} ${spaceGrotesk.variable} antialiased min-h-screen flex flex-col bg-white dark:bg-neutral-950 text-neutral-900 dark:text-white`}
      >
        <ThemeProvider>
          <Header />
          <main className="flex-1 bg-white dark:bg-neutral-950">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
