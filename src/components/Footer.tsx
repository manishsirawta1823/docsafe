'use client';

import Link from 'next/link';
import { useState } from 'react';
import { motion } from 'framer-motion';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const toolLinks = [
    { href: '/tools/pdf-compress', label: 'Compress PDF', icon: 'compress' },
    { href: '/tools/pdf-merge', label: 'Merge PDF', icon: 'merge' },
    { href: '/tools/pdf-split', label: 'Split PDF', icon: 'split' },
    { href: '/tools/pdf-convert', label: 'Convert PDF', icon: 'convert' },
  ];

  const companyLinks = [
    { href: '/about', label: 'About Us' },
    { href: '/faq', label: 'FAQ' },
    { href: '/privacy', label: 'Privacy Policy' },
    { href: '/terms', label: 'Terms of Service' },
  ];

  const resourceLinks = [
    { href: '/tools', label: 'All Tools' },
    { href: '/login', label: 'Sign In' },
    { href: '/signup', label: 'Get Started Free' },
  ];

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="relative mt-auto overflow-hidden" role="contentinfo">
      {/* Gradient Top Border */}
      <div className="h-1 bg-linear-to-r from-transparent via-emerald-500/50 to-transparent" />

      {/* Background with subtle pattern */}
      <div className="relative bg-linear-to-b from-(--surface) via-(--surface-subtle) to-(--background)">
        {/* Enhanced Decorative Elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {/* Animated gradient orbs */}
          <motion.div
            className="absolute top-0 left-1/4 w-150 h-150 bg-linear-to-br from-emerald-500/10 via-teal-500/8 to-transparent rounded-full blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
          <motion.div
            className="absolute bottom-0 right-1/4 w-125 h-125 bg-linear-to-tr from-cyan-500/8 via-blue-500/6 to-transparent rounded-full blur-3xl"
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.4, 0.6, 0.4],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />

          {/* Grid pattern */}
          <div
            className="absolute inset-0 opacity-[0.015] dark:opacity-[0.02]"
            style={{
              backgroundImage:
                'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(to right, var(--border) 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
          />

          {/* Floating decorative elements */}
          <motion.div
            className="absolute top-32 right-[10%] w-20 h-20 rounded-2xl bg-linear-to-br from-emerald-400/20 to-teal-400/20 backdrop-blur-sm"
            animate={{
              y: [0, -20, 0],
              rotate: [0, 10, 0],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
          <motion.div
            className="absolute bottom-40 left-[15%] w-16 h-16 rounded-full bg-linear-to-br from-cyan-400/15 to-blue-400/15 backdrop-blur-sm"
            animate={{
              y: [0, 15, 0],
              x: [0, 10, 0],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Main Footer Content */}
          <div className="py-12 lg:py-16 border-t border-(--border)">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
              {/* Brand Column */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="lg:col-span-4 space-y-6"
              >
                <Link href="/" className="group inline-flex items-center gap-3">
                  <div className="relative">
                    <div className="absolute inset-0 bg-linear-to-br from-emerald-400 to-teal-500 rounded-xl blur-lg opacity-40 group-hover:opacity-60 transition-opacity" />
                    <div className="relative flex items-center justify-center w-12 h-12 rounded-xl bg-linear-to-br from-emerald-500 to-teal-500 shadow-lg group-hover:scale-110 transition-transform duration-300">
                      <svg
                        className="w-6 h-6 text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                        />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <span className="block text-xl font-bold text-(--text-primary) group-hover:text-(--primary) transition-colors">
                      DocSafe
                    </span>
                    <span className="block text-xs text-(--text-muted) font-medium">
                      Privacy-First PDF Tools
                    </span>
                  </div>
                </Link>

                <p className="text-sm text-(--text-secondary) leading-relaxed max-w-sm">
                  Powerful document processing with complete privacy. Your files
                  are processed locally and never stored on our servers.
                </p>

                {/* Newsletter Signup */}
                <div className="pt-2">
                  <p className="text-sm font-semibold text-(--text-primary) mb-3 flex items-center gap-2">
                    <svg
                      className="w-4 h-4 text-(--primary)"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                    Get product updates
                  </p>
                  {isSubscribed ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex items-center gap-2 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20"
                    >
                      <svg
                        className="w-5 h-5 text-emerald-600 dark:text-emerald-400"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      <span className="text-sm font-medium text-emerald-600 dark:text-emerald-400">
                        Thanks for subscribing!
                      </span>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubscribe} className="flex gap-2">
                      <div className="relative flex-1">
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="Enter your email"
                          className="w-full h-11 px-4 text-sm rounded-xl 
                            bg-(--background) border border-(--border)
                            text-(--text-primary) placeholder:text-(--text-muted)
                            focus:outline-none focus:ring-2 focus:ring-(--primary)/20 focus:border-(--primary)
                            hover:border-(--primary)/30
                            transition-all duration-200"
                          required
                        />
                      </div>
                      <button
                        type="submit"
                        className="group h-11 px-5 text-sm font-semibold text-white 
                          bg-linear-to-r from-emerald-500 to-teal-500 
                          hover:from-emerald-600 hover:to-teal-600
                          rounded-xl shadow-md shadow-emerald-500/20 hover:shadow-lg hover:shadow-emerald-500/40
                          transition-all duration-300 hover:scale-105
                          flex items-center justify-center"
                      >
                        <svg
                          className="w-5 h-5 group-hover:translate-x-0.5 transition-transform"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M13 7l5 5m0 0l-5 5m5-5H6"
                          />
                        </svg>
                      </button>
                    </form>
                  )}
                </div>

                {/* Social Links */}
                <div className="flex items-center gap-2 pt-2">
                  {[
                    {
                      name: 'Twitter',
                      icon: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z',
                    },
                    {
                      name: 'GitHub',
                      icon: 'M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z',
                    },
                    {
                      name: 'LinkedIn',
                      icon: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
                    },
                    {
                      name: 'YouTube',
                      icon: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z',
                    },
                  ].map((social) => (
                    <a
                      key={social.name}
                      href="#"
                      className="group w-10 h-10 flex items-center justify-center rounded-xl 
                        text-(--text-muted) hover:text-white
                        bg-(--background) hover:bg-linear-to-br hover:from-emerald-500 hover:to-teal-500
                        border border-(--border) hover:border-transparent
                        shadow-sm hover:shadow-lg hover:shadow-emerald-500/30
                        transition-all duration-300 hover:scale-110"
                      aria-label={social.name}
                    >
                      <svg
                        className="w-4 h-4"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d={social.icon} />
                      </svg>
                    </a>
                  ))}
                </div>
              </motion.div>

              {/* Tools Column */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="lg:col-span-2"
              >
                <h3 className="text-sm font-bold text-(--text-primary) mb-5 flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-linear-to-br from-emerald-500/10 to-teal-500/10 flex items-center justify-center">
                    <svg
                      className="w-4 h-4 text-(--primary)"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                  </div>
                  PDF Tools
                </h3>
                <ul className="space-y-3">
                  {toolLinks.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="group flex items-center gap-3 text-sm text-(--text-muted) hover:text-(--text-primary) transition-all duration-200"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-(--border) group-hover:bg-(--primary) group-hover:scale-150 transition-all duration-200" />
                        <span className="group-hover:translate-x-1 transition-transform duration-200">
                          {link.label}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Company Column */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="lg:col-span-2"
              >
                <h3 className="text-sm font-bold text-(--text-primary) mb-5 flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-linear-to-br from-emerald-500/10 to-teal-500/10 flex items-center justify-center">
                    <svg
                      className="w-4 h-4 text-(--primary)"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                      />
                    </svg>
                  </div>
                  Company
                </h3>
                <ul className="space-y-3">
                  {companyLinks.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="group flex items-center gap-3 text-sm text-(--text-muted) hover:text-(--text-primary) transition-all duration-200"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-(--border) group-hover:bg-(--primary) group-hover:scale-150 transition-all duration-200" />
                        <span className="group-hover:translate-x-1 transition-transform duration-200">
                          {link.label}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Resources Column */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="lg:col-span-2"
              >
                <h3 className="text-sm font-bold text-(--text-primary) mb-5 flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-linear-to-br from-emerald-500/10 to-teal-500/10 flex items-center justify-center">
                    <svg
                      className="w-4 h-4 text-(--primary)"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M13 10V3L4 14h7v7l9-11h-7z"
                      />
                    </svg>
                  </div>
                  Resources
                </h3>
                <ul className="space-y-3">
                  {resourceLinks.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="group flex items-center gap-3 text-sm text-(--text-muted) hover:text-(--text-primary) transition-all duration-200"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-(--border) group-hover:bg-(--primary) group-hover:scale-150 transition-all duration-200" />
                        <span className="group-hover:translate-x-1 transition-transform duration-200">
                          {link.label}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Security Badges */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="lg:col-span-2"
              >
                <h3 className="text-sm font-bold text-(--text-primary) mb-5 flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-linear-to-br from-emerald-500/10 to-teal-500/10 flex items-center justify-center">
                    <svg
                      className="w-4 h-4 text-(--primary)"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                      />
                    </svg>
                  </div>
                  Security
                </h3>
                <div className="space-y-3">
                  {[
                    { icon: 'shield', label: 'No storage', color: 'emerald' },
                    { icon: 'eye', label: 'No tracking', color: 'teal' },
                    { icon: 'clock', label: 'Auto-delete', color: 'cyan' },
                    { icon: 'lock', label: 'Encrypted', color: 'green' },
                  ].map((badge, i) => (
                    <div
                      key={i}
                      className="group flex items-center gap-3 p-2.5 rounded-xl 
                        bg-(--background) border border-(--border) 
                        hover:border-(--primary)/30 hover:shadow-md hover:shadow-emerald-500/5
                        transition-all duration-300"
                    >
                      <div className="w-7 h-7 rounded-lg bg-linear-to-br from-emerald-500/10 to-teal-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <svg
                          className="w-3.5 h-3.5 text-(--primary)"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          {badge.icon === 'shield' && (
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                            />
                          )}
                          {badge.icon === 'eye' && (
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                            />
                          )}
                          {badge.icon === 'clock' && (
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                          )}
                          {badge.icon === 'lock' && (
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                            />
                          )}
                        </svg>
                      </div>
                      <span className="text-xs font-medium text-(--text-muted) group-hover:text-(--text-primary) transition-colors">
                        {badge.label}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>

          {/* Bottom Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="relative py-8 border-t border-(--border)"
          >
            <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
              {/* Copyright & Links */}
              <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 text-xs">
                <span className="flex items-center gap-2 text-(--text-muted)">
                  © {currentYear}{' '}
                  <span className="font-semibold text-(--text-primary)">
                    DocSafe
                  </span>
                  <span className="hidden sm:inline">•</span>
                  <span className="hidden sm:inline">All rights reserved</span>
                </span>

                <div className="flex items-center gap-4">
                  <Link
                    href="/privacy"
                    className="group flex items-center gap-1.5 text-(--text-muted) hover:text-(--primary) transition-all duration-200"
                  >
                    <svg
                      className="w-3.5 h-3.5 group-hover:scale-110 transition-transform"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                      />
                    </svg>
                    <span className="font-medium">Privacy</span>
                  </Link>

                  <span className="text-(--border)">•</span>

                  <Link
                    href="/terms"
                    className="group flex items-center gap-1.5 text-(--text-muted) hover:text-(--primary) transition-all duration-200"
                  >
                    <svg
                      className="w-3.5 h-3.5 group-hover:scale-110 transition-transform"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                    <span className="font-medium">Terms</span>
                  </Link>
                </div>
              </div>

              {/* Status & Made with Love */}
              <div className="flex flex-wrap items-center justify-center gap-3">
                {/* System Status */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="group flex items-center gap-2.5 px-4 py-2 rounded-xl 
                    bg-emerald-500/5 border border-emerald-500/20 
                    hover:bg-emerald-500/10 hover:border-emerald-500/30
                    transition-all duration-300 cursor-pointer"
                >
                  <div className="relative">
                    <div className="w-2 h-2 rounded-full bg-emerald-500" />
                    <div className="absolute inset-0 w-2 h-2 rounded-full bg-emerald-500 animate-ping opacity-75" />
                  </div>
                  <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    All systems operational
                  </span>
                </motion.div>

                {/* Privacy Badge */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.45 }}
                  className="group flex items-center gap-2.5 px-4 py-2 rounded-xl 
                    bg-(--surface-subtle) border border-(--border) 
                    hover:border-(--primary)/30
                    transition-all duration-300 cursor-pointer"
                >
                  <svg
                    className="w-3.5 h-3.5 text-(--primary) group-hover:scale-110 transition-transform"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                  <span className="text-xs font-semibold text-(--text-muted) group-hover:text-(--text-primary) transition-colors">
                    Privacy First
                  </span>
                </motion.div>

                {/* Made with Love */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                  className="group flex items-center gap-2 px-4 py-2 rounded-xl 
                    bg-linear-to-r from-rose-500/5 to-pink-500/5 
                    border border-rose-500/20 
                    hover:from-rose-500/10 hover:to-pink-500/10 hover:border-rose-500/30
                    transition-all duration-300 cursor-pointer"
                >
                  <span className="text-xs font-medium text-(--text-muted) group-hover:text-(--text-primary) transition-colors">
                    Made with
                  </span>
                  <motion.svg
                    className="w-4 h-4 text-rose-500"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    animate={{
                      scale: [1, 1.2, 1],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  >
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                  </motion.svg>
                  <span className="text-xs font-medium text-(--text-muted) group-hover:text-(--text-primary) transition-colors">
                    worldwide
                  </span>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
