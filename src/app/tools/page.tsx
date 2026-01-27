'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  useCardGridReveal,
  useSectionReveal,
  useHeadingReveal,
} from '@/hooks/useScrollReveal';

/* ========================
   DOCSAFE TOOLS PAGE
   All PDF Tools Overview
   ======================== */

export default function ToolsPage() {
  // All available tools with detailed information
  const allTools = [
    // PDF CONVERT TOOLS (HIGH DEMAND)
    {
      name: 'PDF to Word',
      shortName: 'PDF to Word',
      description:
        'Convert PDF documents to editable Word files (DOCX) with accurate formatting. Perfect for editing PDFs in Microsoft Word.',
      href: '/tools/pdf-to-word',
      category: 'Convert',
      color: 'blue',
      features: ['Preserves formatting', 'Editable output', 'Fast conversion'],
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
          />
        </svg>
      ),
      stats: { time: '< 8 sec', format: 'DOCX', quality: 'High' },
    },
    {
      name: 'Word to PDF',
      shortName: 'Word to PDF',
      description:
        'Create professional PDF files from Word documents (DOC, DOCX). Maintain perfect formatting and layout in the conversion.',
      href: '/tools/word-to-pdf',
      category: 'Convert',
      color: 'indigo',
      features: ['Perfect layout', 'All Word formats', 'Print-ready PDFs'],
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m6.75 12l-3-3m0 0l-3 3m3-3v6"
          />
        </svg>
      ),
      stats: { time: '< 5 sec', format: 'PDF', quality: 'HD' },
    },
    {
      name: 'PDF to JPG',
      shortName: 'PDF to JPG',
      description:
        'Extract images from PDF or convert PDF pages to high-quality JPG images. Perfect for creating thumbnails or image galleries.',
      href: '/tools/pdf-to-jpg',
      category: 'Convert',
      color: 'purple',
      features: ['High resolution', 'All pages', 'Custom DPI'],
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
          />
        </svg>
      ),
      stats: { time: '< 6 sec', format: 'JPG', resolution: '300 DPI' },
    },
    {
      name: 'JPG to PDF',
      shortName: 'JPG to PDF',
      description:
        'Convert JPG images to PDF documents. Combine multiple images into a single PDF or create individual PDFs for each image.',
      href: '/tools/jpg-to-pdf',
      category: 'Convert',
      color: 'pink',
      features: ['Multiple images', 'Custom page size', 'Auto orientation'],
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
          />
        </svg>
      ),
      stats: { time: '< 4 sec', format: 'PDF', pages: 'Unlimited' },
    },

    // PDF EDIT/ORGANIZE TOOLS (CORE UTILITIES)
    {
      name: 'Merge PDF',
      shortName: 'Merge',
      description:
        'Combine multiple PDF files into a single organized document. Rearrange pages and create unified documents instantly.',
      href: '/tools/pdf-merge',
      category: 'Organize',
      color: 'teal',
      features: ['Unlimited files', 'Drag & drop reorder', 'Instant preview'],
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m6.75 12H9m1.5-12H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
          />
        </svg>
      ),
      stats: { time: '< 3 sec', files: 'Unlimited', maxSize: '200 MB' },
    },
    {
      name: 'Split PDF',
      shortName: 'Split',
      description:
        'Extract specific pages or split large PDFs into smaller, manageable files. Perfect for sharing individual sections.',
      href: '/tools/pdf-split',
      category: 'Organize',
      color: 'cyan',
      features: ['Extract pages', 'Split by range', 'Multiple outputs'],
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25"
          />
        </svg>
      ),
      stats: { time: '< 2 sec', precision: 'Page-level', maxSize: '150 MB' },
    },
    {
      name: 'Remove PDF Pages',
      shortName: 'Remove Pages',
      description:
        'Delete unwanted pages from your PDF documents. Select and remove multiple pages at once with preview.',
      href: '/tools/remove-pdf-pages',
      category: 'Organize',
      color: 'red',
      features: ['Multi-select', 'Live preview', 'Undo support'],
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15 12H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
      stats: { time: '< 3 sec', pages: 'Any', maxSize: '100 MB' },
    },
    {
      name: 'Rotate PDF',
      shortName: 'Rotate',
      description:
        'Rotate PDF pages to the correct orientation. Fix sideways or upside-down pages with one click.',
      href: '/tools/rotate-pdf',
      category: 'Organize',
      color: 'orange',
      features: ['90° rotation', 'Select pages', 'Batch rotate'],
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99"
          />
        </svg>
      ),
      stats: { time: '< 2 sec', angles: '90°/180°/270°', pages: 'All' },
    },

    // COMPRESS & OPTIMIZE TOOLS (HERO CATEGORY)
    {
      name: 'Compress PDF',
      shortName: 'Compress',
      description:
        'Reduce PDF file size while maintaining visual quality. Perfect for email attachments, web uploads, and saving storage space.',
      href: '/tools/pdf-compress',
      category: 'Optimize',
      color: 'emerald',
      features: [
        'Up to 90% size reduction',
        'Quality preserved',
        'Batch processing',
      ],
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
          />
        </svg>
      ),
      stats: { time: '< 5 sec', quality: '99%', maxSize: '100 MB' },
    },
    {
      name: 'Compress JPG',
      shortName: 'Compress JPG',
      description:
        'Reduce JPG image file size without losing quality. Optimize images for web, email, and faster loading times.',
      href: '/tools/compress-jpg',
      category: 'Optimize',
      color: 'green',
      features: ['Up to 80% smaller', 'Quality control', 'Bulk compression'],
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
          />
        </svg>
      ),
      stats: { time: '< 3 sec', quality: '95%', maxSize: '50 MB' },
    },
    {
      name: 'Compress PNG',
      shortName: 'Compress PNG',
      description:
        'Optimize PNG images with smart compression. Reduce file size while keeping transparency and image quality intact.',
      href: '/tools/compress-png',
      category: 'Optimize',
      color: 'lime',
      features: ['Lossless option', 'Alpha preserved', 'Multiple files'],
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
          />
        </svg>
      ),
      stats: { time: '< 3 sec', quality: '98%', maxSize: '50 MB' },
    },
  ];

  // Feature highlights
  const features = [
    {
      title: 'Lightning Fast',
      description:
        'Optimized processing algorithms ensure quick turnaround times for all document operations.',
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
            d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
          />
        </svg>
      ),
    },
    {
      title: 'No Registration',
      description:
        'Start using any tool immediately without creating an account or providing personal information.',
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
            d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
          />
        </svg>
      ),
    },
    {
      title: 'Secure Encryption',
      description:
        'All file transfers are protected with HTTPS/TLS encryption to keep your documents safe.',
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
            d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z"
          />
        </svg>
      ),
    },
    {
      title: 'Automatic Cleanup',
      description:
        'Files are permanently deleted after processing, with no backups or long-term retention.',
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
            d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"
          />
        </svg>
      ),
    },
    {
      title: 'High Quality Output',
      description:
        'Advanced algorithms maintain document fidelity while performing file operations.',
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
            d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z"
          />
        </svg>
      ),
    },
    {
      title: 'Works Everywhere',
      description:
        'Fully responsive design works seamlessly on desktop, tablet, and mobile devices.',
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
            d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3"
          />
        </svg>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-(--background)">
      {/* ========================
          HERO SECTION
          ======================== */}
      <section className="relative bg-(--background) border-b border-(--border) overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Gradient Orbs */}
          <motion.div
            className="absolute -top-40 -right-40 w-96 h-96 bg-linear-to-br from-emerald-400/20 to-teal-500/20 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
          <motion.div
            className="absolute -bottom-40 -left-40 w-96 h-96 bg-linear-to-tr from-cyan-400/20 to-emerald-500/20 rounded-full blur-3xl"
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 1,
            }}
          />
          {/* Grid Pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)] opacity-20" />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl"
          >
            {/* Breadcrumb */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex items-center gap-2 text-sm mb-8"
            >
              <Link
                href="/"
                className="group flex items-center gap-1.5 text-(--text-muted) hover:text-(--primary) transition-colors"
              >
                <svg
                  className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M10 19l-7-7m0 0l7-7m-7 7h18"
                  />
                </svg>
                Home
              </Link>
              <span className="text-(--border)">/</span>
              <span className="font-medium text-(--text-primary)">
                All Tools
              </span>
            </motion.div>

            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full 
                bg-linear-to-r from-emerald-500/10 to-teal-500/10 
                border border-emerald-500/20 mb-6"
            >
              <div className="relative">
                <div className="w-2 h-2 rounded-full bg-emerald-500" />
                <div className="absolute inset-0 w-2 h-2 rounded-full bg-emerald-500 animate-ping opacity-75" />
              </div>
              <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                {allTools.length} Professional Tools Available
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-(--text-primary) tracking-tight mb-6"
            >
              <span className="inline-block bg-linear-to-r from-emerald-600 via-teal-600 to-cyan-600 dark:from-emerald-400 dark:via-teal-400 dark:to-cyan-400 bg-clip-text text-transparent">
                PDF Tools
              </span>
              <br />
              for Every Need
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-lg sm:text-xl text-(--text-secondary) leading-relaxed mb-8"
            >
              Professional document tools with privacy built-in. Process your
              PDFs securely — files are never stored and automatically deleted
              after processing.
            </motion.p>

            {/* Quick Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex flex-wrap items-center gap-6 text-sm"
            >
              {[
                { icon: '🔒', label: 'Zero Storage', value: '100% Private' },
                { icon: '⚡', label: 'Fast Processing', value: '<10 seconds' },
                {
                  icon: '✨',
                  label: 'High Quality',
                  value: 'No Compression Loss',
                },
              ].map((stat, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="text-xl">{stat.icon}</span>
                  <div>
                    <p className="font-semibold text-(--text-primary)">
                      {stat.value}
                    </p>
                    <p className="text-xs text-(--text-muted)">{stat.label}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ========================
          ALL TOOLS SHOWCASE
          ======================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 sm:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-linear-to-r from-emerald-500/10 to-teal-500/10 border border-emerald-500/20 mb-6">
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
            <span className="text-sm font-semibold text-(--text-primary)">
              Complete Toolkit
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-(--text-primary) mb-4">
            All PDF Tools
          </h2>
          <p className="text-lg text-(--text-secondary) max-w-2xl mx-auto">
            Choose from our comprehensive suite of professional PDF tools
          </p>
        </motion.div>

        {/* Tools Grid - Expanded View */}
        <div
          ref={useCardGridReveal<HTMLDivElement>(0.06)}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8"
        >
          {allTools.map((tool, index) => (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <Link href={tool.href} className="group relative block h-full">
                {/* Main Card */}
                <div className="relative h-full p-8 sm:p-10 rounded-3xl border-2 border-(--border) bg-(--surface) hover:border-(--primary)/50 transition-all duration-300 overflow-hidden">
                  {/* Animated Background Gradient */}
                  <div className="absolute inset-0 bg-linear-to-br from-emerald-500/5 via-teal-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Floating Orb Effect */}
                  <motion.div
                    className="absolute -top-20 -right-20 w-40 h-40 bg-linear-to-br from-emerald-400/20 to-teal-500/20 rounded-full blur-3xl"
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.3, 0.6, 0.3],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />

                  <div className="relative">
                    {/* Header Section */}
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex-1">
                        {/* Category Badge */}
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-linear-to-r from-emerald-500/10 to-teal-500/10 border border-emerald-500/20 mb-4">
                          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                          <span className="text-xs font-semibold text-(--text-muted)">
                            {tool.category}
                          </span>
                        </div>

                        {/* Tool Name */}
                        <h3 className="text-2xl sm:text-3xl font-bold text-(--text-primary) mb-3 group-hover:text-(--primary) transition-colors duration-300">
                          {tool.name}
                        </h3>
                      </div>

                      {/* Icon */}
                      <div className="relative flex-shrink-0 ml-4">
                        <div className="absolute inset-0 bg-linear-to-br from-emerald-400 to-teal-500 rounded-2xl blur-xl opacity-0 group-hover:opacity-60 transition-opacity duration-300" />
                        <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-linear-to-br from-emerald-500/10 to-teal-500/10 border-2 border-emerald-500/20 flex items-center justify-center text-(--primary) group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                          {tool.icon}
                        </div>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-base text-(--text-secondary) leading-relaxed mb-6">
                      {tool.description}
                    </p>

                    {/* Features List */}
                    <div className="space-y-2.5 mb-6">
                      {tool.features.map((feature, i) => (
                        <div
                          key={i}
                          className="flex items-center gap-3 text-sm"
                        >
                          <div className="flex-shrink-0 w-5 h-5 rounded-full bg-linear-to-br from-emerald-500/20 to-teal-500/20 flex items-center justify-center">
                            <svg
                              className="w-3 h-3 text-emerald-600 dark:text-emerald-400"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                              strokeWidth={3}
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M5 13l4 4L19 7"
                              />
                            </svg>
                          </div>
                          <span className="text-(--text-secondary) font-medium">
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Stats Bar */}
                    <div className="grid grid-cols-3 gap-3 p-4 rounded-xl bg-(--background) border border-(--border) mb-6">
                      {Object.entries(tool.stats).map(([key, value], i) => (
                        <div key={i} className="text-center">
                          <p className="text-lg font-bold text-(--primary) mb-0.5">
                            {value}
                          </p>
                          <p className="text-xs text-(--text-muted) capitalize">
                            {key}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* CTA Button */}
                    <div className="flex items-center justify-between pt-4 border-t border-(--border) group-hover:border-(--primary)/30 transition-colors duration-300">
                      <span className="text-base font-bold text-(--primary) group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                        Use {tool.shortName} Tool
                      </span>
                      <div className="flex items-center gap-2">
                        <svg
                          className="w-5 h-5 text-(--primary) group-hover:translate-x-1 transition-transform duration-300"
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
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Bottom Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-linear-to-r from-emerald-500/10 to-teal-500/10 border border-emerald-500/20">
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
                d="M13 10V3L4 14h7v7l9-11h-7z"
              />
            </svg>
            <span className="text-sm font-semibold text-(--text-primary)">
              More tools coming soon!
            </span>
          </div>
        </motion.div>
      </section>

      {/* ========================
          PRIVACY PROMISE SECTION
          ======================== */}
      <section className="relative bg-(--surface-subtle) border-y border-(--border) overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-linear-to-br from-emerald-400/10 to-teal-500/10 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
          <div className="max-w-4xl mx-auto text-center">
            {/* Icon */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative inline-flex mb-8"
            >
              <div className="absolute inset-0 bg-linear-to-br from-emerald-400 to-teal-500 rounded-2xl blur-2xl opacity-40 animate-pulse" />
              <div className="relative w-20 h-20 rounded-2xl bg-linear-to-br from-emerald-500 to-teal-500 flex items-center justify-center shadow-xl">
                <svg
                  className="w-10 h-10 text-white"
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
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-(--text-primary) mb-6">
                Privacy-First Document Processing
              </h2>
              <p className="text-lg sm:text-xl text-(--text-secondary) leading-relaxed mb-12 max-w-2xl mx-auto">
                Every tool is designed with your privacy as the top priority.
                Files are processed securely in memory, never stored
                permanently, and automatically deleted after you download.
              </p>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-5"
            >
              {[
                {
                  icon: (
                    <svg
                      className="w-7 h-7"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75m16.5 0c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125"
                      />
                    </svg>
                  ),
                  title: 'No Storage',
                  description: 'Files processed in memory only',
                  color: 'emerald',
                },
                {
                  icon: (
                    <svg
                      className="w-7 h-7"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88"
                      />
                    </svg>
                  ),
                  title: 'No Tracking',
                  description: 'Zero analytics or cookies',
                  color: 'teal',
                },
                {
                  icon: (
                    <svg
                      className="w-7 h-7"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"
                      />
                    </svg>
                  ),
                  title: 'Auto Delete',
                  description: 'Permanent deletion after 1 hour',
                  color: 'cyan',
                },
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: 0.3 + i * 0.1 }}
                  className="group relative p-8 rounded-2xl bg-(--surface) border border-(--border) hover:border-(--primary)/50 hover:shadow-xl hover:shadow-emerald-500/10 transition-all duration-300"
                >
                  {/* Hover gradient */}
                  <div className="absolute inset-0 bg-linear-to-br from-emerald-500/5 to-teal-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div className="relative">
                    <div className="w-14 h-14 rounded-xl bg-linear-to-br from-emerald-500/10 to-teal-500/10 border border-emerald-500/20 flex items-center justify-center mb-5 mx-auto text-(--primary) group-hover:scale-110 transition-transform duration-300">
                      {item.icon}
                    </div>
                    <h3 className="font-bold text-lg text-(--text-primary) mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-(--text-secondary)">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ========================
          FEATURES SECTION
          ======================== */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-(--text-primary) mb-4">
            Why Choose DocSafe?
          </h2>
          <p className="text-lg text-(--text-secondary)] max-w-2xl mx-auto">
            Professional-grade tools with privacy and security built into every
            feature
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="group p-7 rounded-2xl border border-(--border) bg-(--surface) hover:border-(--primary)/30 hover:shadow-xl hover:shadow-emerald-500/5 transition-all duration-300"
            >
              <div className="relative inline-flex mb-5">
                <div className="absolute inset-0 bg-linear-to-br from-emerald-400 to-teal-500 rounded-xl blur-lg opacity-0 group-hover:opacity-40 transition-opacity duration-300" />
                <div className="relative w-12 h-12 rounded-xl bg-linear-to-br from-emerald-500/10 to-teal-500/10 border border-emerald-500/20 text-(--primary) flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                  {feature.icon}
                </div>
              </div>
              <h3 className="font-bold text-lg text-(--text-primary) mb-3 group-hover:text-(--primary) transition-colors duration-300">
                {feature.title}
              </h3>
              <p className="text-sm text-(--text-secondary) leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ========================
          CTA SECTION
          ======================== */}
      <section className="relative bg-linear-to-br from-emerald-600 via-teal-600 to-cyan-600 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <motion.div
            className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"
            animate={{
              x: [0, 100, 0],
              y: [0, 50, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
          <motion.div
            className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"
            animate={{
              x: [0, -100, 0],
              y: [0, -50, 0],
              scale: [1.2, 1, 1.2],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </div>

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm border border-white/30"
            >
              <svg
                className="w-4 h-4 text-white"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="text-sm font-semibold text-white">
                No Registration Required
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white"
            >
              Ready to get started?
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-lg sm:text-xl text-white/90 max-w-2xl mx-auto leading-relaxed"
            >
              Select any tool above and start processing your documents
              securely. No signup required, no credit card needed.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
            >
              <Link
                href="/tools/pdf-compress"
                className="group inline-flex items-center gap-2 px-8 py-4 bg-white hover:bg-gray-50 text-emerald-600 font-bold rounded-xl shadow-2xl shadow-black/20 hover:shadow-black/30 hover:scale-105 transition-all duration-300"
              >
                Try PDF Compress
                <svg
                  className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300"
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

              <Link
                href="/"
                className="group inline-flex items-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl backdrop-blur-sm border border-white/30 hover:border-white/50 transition-all duration-300"
              >
                <svg
                  className="w-5 h-5 group-hover:-translate-x-1 transition-transform duration-300"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M10 19l-7-7m0 0l7-7m-7 7h18"
                  />
                </svg>
                Back to Home
              </Link>
            </motion.div>

            {/* Trust indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex flex-wrap items-center justify-center gap-6 pt-8 text-white/80 text-sm"
            >
              {[
                { icon: '✓', label: 'Free Forever' },
                { icon: '⚡', label: 'Instant Processing' },
                { icon: '🔒', label: '100% Secure' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="text-lg">{item.icon}</span>
                  <span className="font-medium">{item.label}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
