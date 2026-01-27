'use client';

import Link from 'next/link';
import { useTheme } from './ThemeProvider';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';

const navLinks = [
  { href: '/tools', label: 'All Tools' },
  { href: '/tools/pdf-compress', label: 'Compress' },
  { href: '/tools/pdf-merge', label: 'Merge' },
  { href: '/tools/pdf-split', label: 'Split' },
  { href: '/about', label: 'About' },
];

export function Header() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isHome = pathname === '/';

  // Handle scroll for sticky header effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    if (mobileMenuOpen) setMobileMenuOpen(false);
  }, [pathname]);

  const toggleTheme = () => {
    if (theme === 'system') {
      setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
    } else {
      setTheme(theme === 'dark' ? 'light' : 'dark');
    }
  };

  const isActive = (path: string) => pathname === path;

  // Header styles based on state
  const headerBg = scrolled
    ? 'bg-background/80 backdrop-blur-xl shadow-lg border-b border-border'
    : isHome
      ? 'bg-transparent border-b border-transparent'
      : 'bg-background border-b border-transparent';

  const textColor =
    isHome && !scrolled
      ? 'text-white hover:text-emerald-400'
      : 'text-text-secondary hover:text-text-primary';

  const logoText = isHome && !scrolled ? 'text-white' : 'text-text-primary';

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${headerBg}`}
        role="banner"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-18">
            {/* Logo */}
            <Link
              href="/"
              className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-xl -ml-2 pl-2 pr-3 py-1.5"
              aria-label="DocSafe - Home"
            >
              {/* Logo Icon */}
              <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-linear-to-br from-emerald-500 via-emerald-500 to-teal-500 shadow-lg shadow-emerald-500/25 group-hover:shadow-emerald-500/40 group-hover:scale-105 transition-all duration-300">
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </div>
              <div className="flex flex-col">
                <span
                  className={`text-xl font-bold tracking-tight transition-colors duration-200 ${logoText}`}
                >
                  DocSafe
                </span>
                <span
                  className={`text-[11px] font-medium -mt-0.5 hidden sm:block tracking-wide ${isHome && !scrolled ? 'text-white/70' : 'text-(--text-muted)'}`}
                >
                  Privacy-First PDF Tools
                </span>
              </div>
            </Link>

            {/* Desktop Navigation - Centered */}
            <nav
              className="hidden lg:flex items-center"
              aria-label="Main navigation"
            >
              <div
                className={`flex items-center gap-1 px-2 py-1.5 rounded-full border ${
                  isHome && !scrolled
                    ? 'bg-white/5 border-white/10 backdrop-blur-md'
                    : 'bg-(--surface)/50 border-border'
                }`}
              >
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`
                      relative px-4 py-2 text-sm font-medium rounded-full
                      transition-all duration-200
                      focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2
                      ${
                        isActive(link.href)
                          ? isHome && !scrolled
                            ? 'bg-white text-emerald-950 font-bold'
                            : 'bg-primary text-white font-bold shadow-md shadow-emerald-500/20'
                          : textColor
                      }
                    `}
                    aria-current={isActive(link.href) ? 'page' : undefined}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className={`relative p-2.5 rounded-xl border border-transparent 
                  transition-all duration-200 
                  focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2
                  active:scale-95
                  ${textColor} hover:bg-(--surface-hover)/10
                `}
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
                type="button"
              >
                {/* Sun Icon */}
                <svg
                  className={`w-5 h-5 transition-all duration-300 ${resolvedTheme === 'dark' ? 'hidden' : 'block'}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                  />
                </svg>

                {/* Moon Icon */}
                <svg
                  className={`w-5 h-5 transition-all duration-300 ${resolvedTheme === 'dark' ? 'block' : 'hidden'}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                  />
                </svg>
              </button>

              {/* Auth Buttons - Desktop */}
              <div className="hidden sm:flex items-center gap-2">
                <Link
                  href="/login"
                  className={`px-4 py-2 text-sm font-medium rounded-xl border border-transparent transition-all duration-200 
                    ${textColor} hover:bg-(--surface-hover)/10
                  `}
                >
                  Sign In
                </Link>

                <Link
                  href="/signup"
                  className="group relative inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white 
                    bg-linear-to-r from-emerald-500 to-teal-500 
                    hover:from-emerald-600 hover:to-teal-600
                    rounded-xl shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40
                    transition-all duration-300 
                    focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2
                    active:scale-[0.98]"
                >
                  <span>Start Free Trial</span>
                  <svg
                    className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13 7l5 5m0 0l-5 5m5-5H6"
                    />
                  </svg>
                </Link>
              </div>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`lg:hidden p-2.5 rounded-xl border border-transparent transition-all duration-200 
                  ${textColor} hover:bg-(--surface-hover)/10
                `}
                aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileMenuOpen}
              >
                <svg
                  className={`w-5 h-5 transition-transform duration-300 ${mobileMenuOpen ? 'rotate-90' : 'rotate-0'}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  {mobileMenuOpen ? (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  ) : (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Overlay */}
      <div
        className={`lg:hidden fixed inset-0 z-40 transition-all duration-300 ${
          mobileMenuOpen
            ? 'opacity-100 visible'
            : 'opacity-0 invisible pointer-events-none'
        }`}
      >
        <div
          className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${
            mobileMenuOpen ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setMobileMenuOpen(false)}
        />

        <div
          className={`absolute top-16 left-0 right-0 bg-background border-b border-border shadow-xl transition-all duration-300 ${
            mobileMenuOpen
              ? 'translate-y-0 opacity-100'
              : '-translate-y-4 opacity-0'
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
            <nav className="space-y-1" aria-label="Mobile navigation">
              {navLinks.map((link, index) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`
                    flex items-center gap-3 px-4 py-3.5 text-base font-medium rounded-xl
                    transition-all duration-200
                    ${
                      isActive(link.href)
                        ? 'bg-primary/10 text-primary'
                        : 'text-text-secondary hover:text-text-primary hover:bg-(--surface-hover)'
                    }
                  `}
                  style={{
                    transitionDelay: mobileMenuOpen ? `${index * 50}ms` : '0ms',
                  }}
                  aria-current={isActive(link.href) ? 'page' : undefined}
                >
                  <span
                    className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-semibold ${
                      isActive(link.href)
                        ? 'bg-primary text-white'
                        : 'bg-(--surface-subtle) text-(--text-muted)'
                    }`}
                  >
                    {link.label.charAt(0)}
                  </span>
                  {link.label}
                </Link>
              ))}

              <div className="my-3 border-t border-border" />

              <div className="space-y-2 pt-2">
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 w-full px-4 py-3 text-base font-medium 
                    text-text-primary bg-(--surface-subtle) hover:bg-surface 
                    border border-border rounded-xl transition-all duration-200"
                >
                  Sign In
                </Link>

                <Link
                  href="/signup"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 w-full px-4 py-3.5 text-base font-semibold 
                    text-white bg-linear-to-r from-emerald-500 to-teal-500 
                    hover:from-emerald-600 hover:to-teal-600
                    rounded-xl shadow-lg shadow-emerald-500/25 transition-all duration-200"
                >
                  Start Free Trial
                </Link>
              </div>
            </nav>
          </div>
        </div>
      </div>
    </>
  );
}
