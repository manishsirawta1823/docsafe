'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useState } from 'react';

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Questions', icon: '📚' },
    { id: 'general', label: 'General', icon: '💡' },
    { id: 'privacy', label: 'Privacy & Security', icon: '🔒' },
    { id: 'features', label: 'Features', icon: '⚡' },
    { id: 'pricing', label: 'Pricing', icon: '💰' },
    { id: 'technical', label: 'Technical', icon: '🔧' },
  ];

  const faqs = [
    {
      category: 'general',
      question: 'What is DocSafe and how does it work?',
      answer:
        'DocSafe is a free, privacy-first online platform for working with PDF and document files. Upload your files, select a tool (compress, convert, merge, split, etc.), and download the processed result. Your files are automatically deleted after processing — we never store anything.',
    },
    {
      category: 'general',
      question: 'Do I need to create an account to use DocSafe?',
      answer:
        'No! DocSafe works completely without signup. Simply visit the site, choose your tool, upload files, and download results. No email, password, or personal information required.',
    },
    {
      category: 'privacy',
      question: 'Are my files safe and private?',
      answer:
        'Absolutely. Your files are processed in memory only and automatically deleted within 1 hour maximum (usually immediately after processing). We use end-to-end HTTPS encryption for all transfers. We never store, log, or share your documents.',
    },
    {
      category: 'privacy',
      question: 'Do you store or track my documents?',
      answer:
        'No. We do not store your files on our servers, and we do not use any tracking, analytics, or cookies. Your documents exist in memory only during processing, then are permanently deleted. Zero logs, zero tracking.',
    },
    {
      category: 'privacy',
      question: 'What happens to my files after I download them?',
      answer:
        'Your files are automatically and permanently deleted from our system immediately after you download them or after 1 hour (whichever comes first). We use secure deletion methods to ensure files cannot be recovered.',
    },
    {
      category: 'features',
      question: 'What file formats do you support?',
      answer:
        'We support PDF, Word (DOC, DOCX), Excel (XLS, XLSX), PowerPoint (PPT, PPTX), images (JPG, PNG, GIF, BMP, TIFF), HTML, TXT, and many more. Each tool specifies its supported formats.',
    },
    {
      category: 'features',
      question: 'Is there a file size limit?',
      answer:
        'For optimal performance, we recommend files under 100MB. Larger files may work but could take longer to process. For very large files, consider using our batch processing or splitting them first.',
    },
    {
      category: 'features',
      question: 'Can I process multiple files at once?',
      answer:
        'Yes! Many of our tools support batch processing. You can upload multiple files simultaneously for tools like Compress PDF, Convert Images, and more. The interface will show progress for each file individually.',
    },
    {
      category: 'features',
      question: 'How fast is the processing?',
      answer:
        'Most files process in under 3 seconds. Processing time depends on file size, complexity, and current server load. We use optimized algorithms and powerful infrastructure for lightning-fast results.',
    },
    {
      category: 'pricing',
      question: 'Is DocSafe really free?',
      answer:
        'Yes! DocSafe is 100% free forever for personal use. All features, all tools, unlimited usage — completely free. No hidden fees, no premium tiers, no credit card required. We believe everyone deserves access to quality document tools.',
    },
    {
      category: 'pricing',
      question: 'Will you add paid features in the future?',
      answer:
        'The core tools will always remain free. We may introduce optional premium features for businesses (like API access or priority processing) in the future, but personal use will always be completely free.',
    },
    {
      category: 'pricing',
      question: 'How do you make money if everything is free?',
      answer:
        'DocSafe is supported by optional donations and may display ethical, non-tracking advertisements in the future. We will never compromise privacy or charge for basic features to monetize.',
    },
    {
      category: 'technical',
      question: 'What browsers are supported?',
      answer:
        'DocSafe works on all modern browsers including Chrome, Firefox, Safari, Edge, and Opera. For best performance, we recommend using the latest version of your browser. Mobile browsers are fully supported.',
    },
    {
      category: 'technical',
      question: 'Can I use DocSafe on mobile devices?',
      answer:
        'Yes! DocSafe is fully responsive and works perfectly on smartphones and tablets (iOS, Android). The interface adapts to your screen size for optimal usability on any device.',
    },
    {
      category: 'technical',
      question: 'Do you offer an API for developers?',
      answer:
        'We are currently developing a RESTful API for developers. It will offer programmatic access to all DocSafe tools with generous free tier limits. Join our mailing list to be notified when it launches.',
    },
    {
      category: 'technical',
      question: 'What if I encounter an error or bug?',
      answer:
        'If you experience any issues, please refresh the page and try again. If the problem persists, contact us with details about the error, browser version, and steps to reproduce. We actively monitor and fix bugs.',
    },
    {
      category: 'features',
      question: 'Can I edit PDFs directly on DocSafe?',
      answer:
        'Currently, we offer tools to compress, convert, merge, and split PDFs. Direct PDF editing (adding text, annotations, signatures) is coming soon! Sign up for updates to be notified when it launches.',
    },
    {
      category: 'privacy',
      question: 'Is my data encrypted during upload?',
      answer:
        'Yes. All file transfers use 256-bit SSL/TLS encryption (HTTPS). This means your files are encrypted in transit from your device to our servers, protecting them from interception.',
    },
  ];

  const filteredFAQs =
    activeCategory === 'all'
      ? faqs
      : faqs.filter((faq) => faq.category === activeCategory);

  return (
    <div className="min-h-screen bg-linear-to-b from-(--background) via-(--surface-subtle) to-(--background)">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-16 sm:pt-28 sm:pb-20 lg:pt-36 lg:pb-24">
        {/* Background Elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 size-150 bg-linear-to-br from-purple-500/10 via-fuchsia-500/5 to-transparent rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 size-125 bg-linear-to-tr from-blue-500/10 via-cyan-500/5 to-transparent rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-4xl mx-auto"
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-linear-to-r from-purple-50 to-fuchsia-50 dark:from-purple-500/10 dark:to-fuchsia-500/10 border border-purple-200/50 dark:border-purple-500/20 mb-6">
              <svg
                className="w-5 h-5 text-purple-600 dark:text-purple-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z"
                />
              </svg>
              <span className="text-sm font-semibold bg-linear-to-r from-purple-600 to-fuchsia-600 dark:from-purple-400 dark:to-fuchsia-400 bg-clip-text text-transparent">
                Help Center
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-(--text-primary) mb-6 tracking-tight">
              Frequently Asked{' '}
              <span className="bg-linear-to-r from-purple-600 via-fuchsia-600 to-pink-600 dark:from-purple-400 dark:via-fuchsia-400 dark:to-pink-400 bg-clip-text text-transparent">
                Questions
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-(--text-secondary) leading-relaxed mb-8">
              Everything you need to know about DocSafe, privacy, features, and
              more
            </p>

            {/* Quick Search */}
            <div className="relative max-w-2xl mx-auto">
              <div className="absolute inset-0 bg-linear-to-r from-purple-500/20 to-fuchsia-500/20 rounded-2xl blur-xl" />
              <div className="relative flex items-center gap-3 px-6 py-4 bg-(--surface) border-2 border-(--border) hover:border-(--primary) focus-within:border-(--primary) rounded-2xl shadow-lg transition-all">
                <svg
                  className="w-6 h-6 text-(--text-muted)"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                  />
                </svg>
                <input
                  type="text"
                  placeholder="Search for answers..."
                  className="flex-1 bg-transparent text-(--text-primary) placeholder:text-(--text-muted) outline-none text-lg"
                />
                <span className="px-3 py-1 rounded-lg bg-(--surface-subtle) text-xs font-semibold text-(--text-muted)">
                  ⌘K
                </span>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4 mt-12 max-w-2xl mx-auto">
              {[
                { value: '18+', label: 'Questions' },
                { value: '<1min', label: 'Avg. Read Time' },
                { value: '24/7', label: 'Support' },
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold bg-linear-to-r from-purple-600 to-fuchsia-600 dark:from-purple-400 dark:to-fuchsia-400 bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <div className="text-sm text-(--text-muted) mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="relative py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Sidebar - Categories */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-3"
            >
              <div className="lg:sticky lg:top-24 space-y-4">
                <h3 className="text-sm font-bold text-(--text-muted) uppercase tracking-wider mb-4 px-4">
                  Categories
                </h3>
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setActiveCategory(category.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left font-medium transition-all ${
                      activeCategory === category.id
                        ? 'bg-linear-to-r from-purple-500 to-fuchsia-500 text-white shadow-lg shadow-purple-500/30'
                        : 'bg-(--surface) hover:bg-(--surface-hover) text-(--text-secondary) hover:text-(--text-primary) border border-(--border)'
                    }`}
                  >
                    <span className="text-2xl">{category.icon}</span>
                    <span className="flex-1">{category.label}</span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                        activeCategory === category.id
                          ? 'bg-white/20'
                          : 'bg-(--surface-subtle) text-(--text-muted)'
                      }`}
                    >
                      {category.id === 'all'
                        ? faqs.length
                        : faqs.filter((faq) => faq.category === category.id)
                            .length}
                    </span>
                  </button>
                ))}

                {/* Help Card */}
                <div className="mt-8 p-6 rounded-2xl bg-linear-to-br from-emerald-500 via-teal-500 to-cyan-500 text-white shadow-xl">
                  <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-4">
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-lg font-bold mb-2">
                    Still have questions?
                  </h3>
                  <p className="text-sm text-white/90 mb-4">
                    Can't find what you're looking for? Contact our support
                    team.
                  </p>
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-lg font-semibold transition-all"
                  >
                    <span>Contact Us</span>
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
                        d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                      />
                    </svg>
                  </Link>
                </div>
              </div>
            </motion.div>

            {/* Main Content - FAQ Items */}
            <div className="lg:col-span-9">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="space-y-4"
              >
                <AnimatePresence mode="wait">
                  {filteredFAQs.map((faq, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className="group"
                    >
                      <div
                        className={`overflow-hidden rounded-2xl border-2 transition-all duration-300 ${
                          openIndex === index
                            ? 'border-(--primary) bg-linear-to-br from-(--surface) to-(--surface-subtle) shadow-xl shadow-(--primary)/10'
                            : 'border-(--border) bg-(--surface) hover:border-(--primary)/50 hover:shadow-lg'
                        }`}
                      >
                        {/* Question Button */}
                        <button
                          onClick={() =>
                            setOpenIndex(openIndex === index ? null : index)
                          }
                          className="w-full flex items-start gap-4 p-6 text-left"
                        >
                          {/* Icon */}
                          <div
                            className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 ${
                              openIndex === index
                                ? 'bg-linear-to-br from-purple-500 to-fuchsia-500 text-white shadow-lg shadow-purple-500/30'
                                : 'bg-(--surface-subtle) text-(--text-muted) group-hover:bg-(--primary)/10 group-hover:text-(--primary)'
                            }`}
                          >
                            <motion.svg
                              className="w-5 h-5"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                              strokeWidth={2.5}
                              animate={{
                                rotate: openIndex === index ? 180 : 0,
                              }}
                              transition={{ duration: 0.3 }}
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                              />
                            </motion.svg>
                          </div>

                          {/* Question Text */}
                          <div className="flex-1">
                            <h3
                              className={`text-lg font-bold transition-colors ${
                                openIndex === index
                                  ? 'text-(--primary)'
                                  : 'text-(--text-primary) group-hover:text-(--primary)'
                              }`}
                            >
                              {faq.question}
                            </h3>
                          </div>
                        </button>

                        {/* Answer */}
                        <AnimatePresence>
                          {openIndex === index && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3 }}
                              className="overflow-hidden"
                            >
                              <div className="px-6 pb-6 pl-20">
                                <div className="p-5 rounded-xl bg-(--surface-subtle) border border-(--border)">
                                  <p className="text-(--text-secondary) leading-relaxed">
                                    {faq.answer}
                                  </p>
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-16 sm:py-20 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-br from-purple-500/5 via-fuchsia-500/5 to-pink-500/5" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-(--text-primary) mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-lg text-(--text-secondary) mb-8 max-w-2xl mx-auto">
              Try DocSafe today — free, secure, and no signup required
            </p>
            <Link
              href="/tools"
              className="group inline-flex items-center gap-3 px-8 py-4 bg-linear-to-r from-purple-500 via-fuchsia-500 to-pink-500 hover:from-purple-600 hover:via-fuchsia-600 hover:to-pink-600 text-white font-bold rounded-xl shadow-lg shadow-purple-500/30 hover:shadow-2xl hover:shadow-purple-500/40 transition-all"
            >
              <span>Explore All Tools</span>
              <svg
                className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                />
              </svg>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
