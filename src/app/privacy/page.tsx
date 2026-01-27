'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-(--background)">
      {/* Hero Section */}
      <section className="bg-(--background) border-b border-(--border)">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-center space-y-6"
          >
            {/* Breadcrumb */}
            <div className="flex items-center justify-center gap-2 text-sm text-(--text-muted)">
              <Link
                href="/"
                className="hover:text-(--primary) transition-colors"
              >
                Home
              </Link>
              <span>/</span>
              <span className="text-(--text-secondary)">
                Privacy Policy
              </span>
            </div>

            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-(--primary-light) border border-(--primary)/20">
              <svg
                className="w-5 h-5 text-(--primary)"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
                />
              </svg>
              <span className="text-sm font-semibold text-(--primary)">
                Privacy-First Platform
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-(--text-primary) tracking-tight">
              Privacy Policy
            </h1>
            <p className="text-lg sm:text-xl text-(--text-secondary) leading-relaxed max-w-2xl mx-auto">
              Your trust matters. Learn how we protect your documents with
              zero-storage architecture and automated processing.
            </p>
            <div className="inline-flex items-center gap-2 text-sm text-(--text-muted)">
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span>Last updated: January 12, 2026</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="space-y-12">
          {/* Introduction */}
          <motion.section
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <div className="p-6 sm:p-8 rounded-2xl bg-(--surface) border border-(--border)">
              <div className="flex items-start gap-4 mb-5">
                <div className="w-12 h-12 rounded-xl bg-(--primary) flex items-center justify-center flex-shrink-0">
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
                      d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
                    />
                  </svg>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-(--text-primary) mb-2">
                    Our Commitment to Privacy
                  </h2>
                  <p className="text-(--text-secondary) leading-relaxed">
                    DocSafe is built with privacy at its core. We process your
                    PDF files entirely on our secure servers with automated
                    systems, and no human ever has access to your documents.
                  </p>
                </div>
              </div>
              <div className="p-4 rounded-xl bg-(--primary-light) border border-(--primary)/20">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-(--primary) flex items-center justify-center flex-shrink-0">
                    <svg
                      className="w-4 h-4 text-white"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-(--primary) mb-1">
                      Core Principle
                    </p>
                    <p className="text-sm text-(--text-secondary)">
                      We never store, share, or access your documents. Your
                      files exist on our servers only during processing and are
                      immediately deleted afterward.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.section>

          {/* File Processing */}
          <motion.section
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <h2 className="text-2xl font-bold text-(--text-primary) mb-3">
              How We Handle Your Files
            </h2>
            <p className="text-(--text-secondary) mb-6">
              Complete transparency in our file processing workflow
            </p>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-5 rounded-xl bg-(--surface) border border-(--border)">
                <div className="w-10 h-10 rounded-xl bg-(--primary-light) text-(--primary) flex items-center justify-center mb-4">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-(--text-primary) mb-3">
                  File Upload & Processing
                </h3>
                <ul className="space-y-2 text-sm text-(--text-secondary)">
                  {[
                    'Files uploaded through encrypted HTTPS',
                    'Processing is fully automated',
                    'Documents stored temporarily in memory',
                    'No content analysis beyond tool function',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <svg
                        className="w-4 h-4 text-(--primary) flex-shrink-0 mt-0.5"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-5 rounded-xl bg-(--surface) border border-(--border)">
                <div className="w-10 h-10 rounded-xl bg-(--error-bg) text-(--error) flex items-center justify-center mb-4">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-(--text-primary) mb-3">
                  Automatic Deletion
                </h3>
                <ul className="space-y-2 text-sm text-(--text-secondary)">
                  {[
                    'Deleted within 10 minutes of upload',
                    'Permanently erased from servers',
                    'No backups or copies retained',
                    'Deletion is irreversible and complete',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <svg
                        className="w-4 h-4 text-(--primary) flex-shrink-0 mt-0.5"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.section>

          {/* Data Collection */}
          <motion.section
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <h2 className="text-2xl font-bold text-(--text-primary) mb-3">
              Information We Collect
            </h2>
            <p className="text-(--text-secondary) mb-6">
              Transparency about what we do and don&apos;t collect
            </p>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-5 rounded-xl bg-(--surface) border border-(--border)">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-(--error-bg) text-(--error) flex items-center justify-center">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-(--text-primary)">
                    We DO NOT Collect
                  </h3>
                </div>
                <ul className="space-y-2 text-sm text-(--text-secondary)">
                  {[
                    'Document contents or file names',
                    'Personal information from files',
                    'Email addresses or credentials',
                    'Tracking cookies or behavioral data',
                    'IP addresses or device identifiers',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <svg
                        className="w-4 h-4 text-(--error) flex-shrink-0 mt-0.5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2.5}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-5 rounded-xl bg-(--surface) border border-(--border)">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-(--primary-light) text-(--primary) flex items-center justify-center">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-(--text-primary)">
                    Technical Data Only
                  </h3>
                </div>
                <p className="text-sm text-(--text-muted) mb-3">
                  Minimal anonymous data for service quality:
                </p>
                <ul className="space-y-2 text-sm text-(--text-secondary)">
                  {[
                    'File size and type (for optimization)',
                    'Processing time and success rates',
                    'General usage statistics',
                    'Error logs (without file contents)',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <svg
                        className="w-4 h-4 text-(--primary) flex-shrink-0 mt-0.5"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.section>

          {/* Security */}
          <motion.section
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <h2 className="text-2xl font-bold text-(--text-primary) mb-3">
              Security Measures
            </h2>
            <p className="text-(--text-secondary) mb-6">
              Industry-standard security practices to protect your files
            </p>

            <div className="grid sm:grid-cols-3 gap-4">
              {[
                {
                  icon: (
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                      />
                    </svg>
                  ),
                  title: 'Encryption',
                  desc: 'TLS 1.3 encryption for all uploads and downloads. Files encrypted at rest during processing.',
                },
                {
                  icon: (
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
                      />
                    </svg>
                  ),
                  title: 'Isolated Processing',
                  desc: 'Each file processed in an isolated environment with no cross-contamination between users.',
                },
                {
                  icon: (
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                      />
                    </svg>
                  ),
                  title: 'Secure Deletion',
                  desc: 'Files securely wiped using industry-standard methods, making recovery impossible.',
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="p-5 rounded-xl bg-(--surface) border border-(--border)"
                >
                  <div className="w-12 h-12 rounded-xl bg-(--primary-light) text-(--primary) flex items-center justify-center mb-4">
                    {item.icon}
                  </div>
                  <h3 className="font-semibold text-(--text-primary) mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-(--text-secondary)">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </motion.section>

          {/* Third Parties & Cookies */}
          <motion.section
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-5 rounded-xl bg-(--surface) border border-(--border)">
                <div className="w-10 h-10 rounded-xl bg-(--primary-light) text-(--primary) flex items-center justify-center mb-4">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-(--text-primary) mb-3">
                  Third-Party Services
                </h3>
                <p className="text-sm text-(--text-secondary) leading-relaxed">
                  DocSafe does not use third-party analytics, advertising
                  networks, or tracking services. We don&apos;t share your data
                  with anyone because we don&apos;t collect it. Our
                  infrastructure providers have access only to encrypted network
                  traffic.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-(--surface) border border-(--border)">
                <div className="w-10 h-10 rounded-xl bg-(--warning-bg) text-(--warning) flex items-center justify-center mb-4">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-(--text-primary) mb-3">
                  Cookies & Tracking
                </h3>
                <p className="text-sm text-(--text-secondary) leading-relaxed mb-3">
                  DocSafe does not use cookies for tracking. We may use
                  essential technical cookies for session management only.
                </p>
                <p className="text-sm font-medium text-(--text-primary) mb-2">
                  We do not use:
                </p>
                <ul className="space-y-1 text-sm text-(--text-secondary)">
                  {[
                    'Advertising cookies',
                    'Third-party tracking pixels',
                    'Social media scripts',
                    'Analytics services',
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <svg
                        className="w-3 h-3 text-(--error)"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={3}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.section>

          {/* Your Rights */}
          <motion.section
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <div className="p-6 rounded-2xl bg-(--surface) border border-(--border)">
              <div className="flex items-start gap-4 mb-5">
                <div className="w-10 h-10 rounded-xl bg-(--primary-light) text-(--primary) flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-5 h-5"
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
                </div>
                <div>
                  <h2 className="text-xl font-bold text-(--text-primary) mb-2">
                    Your Rights
                  </h2>
                  <p className="text-sm text-(--text-secondary)">
                    Since we don&apos;t collect or store personal data, most
                    data rights don&apos;t apply. However, you have:
                  </p>
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                {[
                  {
                    title: 'Right to Privacy',
                    desc: 'Your documents are never accessed by humans',
                  },
                  {
                    title: 'Right to Deletion',
                    desc: 'Files automatically deleted within 10 minutes',
                  },
                  {
                    title: 'Right to Transparency',
                    desc: 'This policy explains exactly what happens',
                  },
                  {
                    title: 'Right to Security',
                    desc: 'Files protected with encryption and isolation',
                  },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="p-4 rounded-xl bg-(--background) border border-(--border)"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <svg
                        className="w-4 h-4 text-(--primary)"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <h3 className="font-semibold text-(--text-primary) text-sm">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-xs text-(--text-muted)">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.section>

          {/* Additional Info */}
          <motion.section
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-5 rounded-xl bg-(--surface) border border-(--border)">
                <h3 className="font-semibold text-(--text-primary) mb-2">
                  Children&apos;s Privacy
                </h3>
                <p className="text-sm text-(--text-secondary)">
                  DocSafe does not knowingly collect any information from
                  children under 13. Our service is privacy-friendly for users
                  of all ages since we don&apos;t collect personal information
                  from anyone.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-(--surface) border border-(--border)">
                <h3 className="font-semibold text-(--text-primary) mb-2">
                  International Users
                </h3>
                <p className="text-sm text-(--text-secondary)">
                  DocSafe is accessible worldwide. The same privacy protections
                  apply regardless of location — we don&apos;t store files or
                  collect personal information. Complies with GDPR, CCPA, and
                  major privacy regulations by design.
                </p>
              </div>
            </div>
          </motion.section>

          {/* Changes to Policy */}
          <motion.section
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <div className="p-5 rounded-xl bg-(--surface) border border-(--border)">
              <h3 className="font-semibold text-(--text-primary) mb-2">
                Changes to This Policy
              </h3>
              <p className="text-sm text-(--text-secondary) mb-3">
                We may update this Privacy Policy from time to time. Any changes
                will be posted on this page with an updated &quot;Last
                updated&quot; date.
              </p>
              <div className="p-3 rounded-lg bg-(--warning-bg) border border-(--warning)/20">
                <p className="text-sm text-(--warning)">
                  <strong>Note:</strong> Material changes that reduce your
                  privacy protections will be prominently announced before
                  taking effect.
                </p>
              </div>
            </div>
          </motion.section>

          {/* Contact */}
          <motion.section
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <div className="p-6 sm:p-8 rounded-2xl bg-(--primary) text-white">
              <div className="flex items-start gap-4 mb-5">
                <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center flex-shrink-0">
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
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">
                    Contact Us
                  </h3>
                  <p className="text-white/90 text-sm">
                    Questions about this Privacy Policy or our privacy
                    practices?
                  </p>
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                <a
                  href="mailto:privacy@docsafe.com"
                  className="flex items-center gap-3 p-4 rounded-xl bg-white/10 hover:bg-white/20 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center">
                    <svg
                      className="w-5 h-5 text-white"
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
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white/70 uppercase tracking-wide">
                      Email
                    </p>
                    <p className="text-sm font-semibold text-white">
                      privacy@docsafe.com
                    </p>
                  </div>
                </a>
                <Link
                  href="/about"
                  className="flex items-center gap-3 p-4 rounded-xl bg-white/10 hover:bg-white/20 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center">
                    <svg
                      className="w-5 h-5 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white/70 uppercase tracking-wide">
                      General Inquiries
                    </p>
                    <p className="text-sm font-semibold text-white">
                      Visit our About page
                    </p>
                  </div>
                </Link>
              </div>
            </div>
          </motion.section>

          {/* Summary */}
          <motion.section
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <div className="p-6 rounded-2xl bg-(--surface) border border-(--border)">
              <div className="flex items-start gap-4 mb-5">
                <div className="w-12 h-12 rounded-xl bg-(--primary) flex items-center justify-center flex-shrink-0">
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
                      d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-(--text-primary) mb-1">
                    Privacy in a Nutshell
                  </h3>
                  <p className="text-sm text-(--text-secondary)">
                    Your trust is our foundation
                  </p>
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                {[
                  'Files automatically deleted within 10 minutes',
                  'No one can access your documents — 100% automated',
                  "We don't collect personal info, cookies, or tracking data",
                  'All uploads and downloads encrypted with TLS 1.3',
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-4 rounded-xl bg-(--background) border border-(--border)"
                  >
                    <svg
                      className="w-5 h-5 text-(--primary) flex-shrink-0 mt-0.5"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <p className="text-sm text-(--text-secondary)">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.section>
        </div>
      </div>
    </div>
  );
}
