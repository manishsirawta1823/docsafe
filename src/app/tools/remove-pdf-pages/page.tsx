'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

export default function RemovePDFPagesPage() {
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState<{
    name: string;
    pages: number;
    selectedPages: Set<number>;
  } | null>(null);
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFiles(e.target.files);
    }
  };

  const handleFiles = (fileList: FileList) => {
    const uploadedFile = fileList[0];
    if (uploadedFile && uploadedFile.type === 'application/pdf') {
      const randomPages = Math.floor(Math.random() * 15) + 5;
      setFile({
        name: uploadedFile.name,
        pages: randomPages,
        selectedPages: new Set(),
      });
      setReady(false);
    }
  };

  const togglePage = (pageNum: number) => {
    if (!file) return;
    const newSelected = new Set(file.selectedPages);
    if (newSelected.has(pageNum)) {
      newSelected.delete(pageNum);
    } else {
      newSelected.add(pageNum);
    }
    setFile({ ...file, selectedPages: newSelected });
  };

  const handleRemovePages = () => {
    if (!file || file.selectedPages.size === 0) return;

    setProcessing(true);
    setProgress(0);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setProcessing(false);
          setReady(true);
          return 100;
        }
        return prev + 12.5;
      });
    }, 250);
  };

  const handleDownload = () => {
    console.log('Download modified PDF');
  };

  return (
    <div className="min-h-screen bg-(--background)">
      {/* Hero Section */}
      <section className="relative border-b border-(--border) overflow-hidden">
        <div className="absolute inset-0">
          <motion.div
            className="absolute -top-40 -right-40 w-96 h-96 bg-linear-to-br from-rose-400/20 to-red-500/20 rounded-full blur-3xl"
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute -bottom-40 -left-40 w-96 h-96 bg-linear-to-tr from-pink-400/20 to-rose-500/20 rounded-full blur-3xl"
            animate={{ scale: [1.2, 1, 1.2], opacity: [0.3, 0.5, 0.3] }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 1,
            }}
          />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 text-sm mb-8"
          >
            <Link
              href="/"
              className="text-(--text-muted) hover:text-(--primary) transition-colors"
            >
              Home
            </Link>
            <span className="text-(--border)">/</span>
            <Link
              href="/tools"
              className="text-(--text-muted) hover:text-(--primary) transition-colors"
            >
              Tools
            </Link>
            <span className="text-(--border)">/</span>
            <span className="font-medium text-(--text-primary)">
              Remove PDF Pages
            </span>
          </motion.div>

          <div className="text-center max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-linear-to-br from-rose-500 to-red-500 shadow-xl mb-6"
            >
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
                  d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m6.75 12H9m1.5-12H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
                />
              </svg>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl sm:text-5xl font-bold text-(--text-primary) mb-4"
            >
              Remove PDF Pages
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-lg text-(--text-secondary) mb-8"
            >
              Delete unwanted pages from your PDF documents easily
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex flex-wrap items-center justify-center gap-4 text-sm"
            >
              {[
                { icon: '✂️', text: 'Select & Remove' },
                { icon: '⚡', text: 'Fast Processing' },
                { icon: '🔒', text: 'Secure' },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-(--surface) border border-(--border)"
                >
                  <span>{item.icon}</span>
                  <span className="font-medium text-(--text-primary)">
                    {item.text}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Upload Section */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {!file ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div
              className={`relative border-2 border-dashed rounded-3xl p-8 sm:p-12 text-center transition-all duration-300 ${
                dragActive
                  ? 'border-(--primary) bg-(--primary)/5'
                  : 'border-(--border) bg-(--surface)'
              }`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <input
                type="file"
                id="file-upload"
                className="hidden"
                accept=".pdf"
                onChange={handleChange}
              />

              <label htmlFor="file-upload" className="cursor-pointer">
                <div className="mb-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-linear-to-br from-rose-500/10 to-red-500/10 border border-rose-500/20 mb-4">
                    <svg
                      className="w-8 h-8 text-(--primary)"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
                      />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-(--text-primary) mb-2">
                    Drop your PDF file here
                  </h3>
                  <p className="text-(--text-secondary) mb-4">
                    or click to browse from your device
                  </p>
                  <div className="inline-flex items-center gap-2 px-6 py-3 bg-linear-to-r from-rose-500 to-red-500 text-white font-semibold rounded-xl hover:from-rose-600 hover:to-red-600 transition-all duration-300 hover:scale-105 shadow-lg">
                    Select PDF File
                  </div>
                </div>
              </label>

              <p className="text-sm text-(--text-muted) mt-4">
                Upload a PDF to select and remove unwanted pages
              </p>
            </div>
          </motion.div>
        ) : (
          <AnimatePresence>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-(--text-primary)">
                    {file.name}
                  </h3>
                  <p className="text-sm text-(--text-muted)">
                    {file.pages} pages • {file.selectedPages.size} selected for
                    removal
                  </p>
                </div>
                {!ready && !processing && (
                  <button
                    onClick={handleRemovePages}
                    disabled={file.selectedPages.size === 0}
                    className="px-6 py-3 bg-linear-to-r from-rose-500 to-red-500 text-white font-semibold rounded-xl hover:from-rose-600 hover:to-red-600 transition-all duration-300 hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Remove Selected Pages
                  </button>
                )}
              </div>

              {/* Page Grid */}
              {!processing && !ready && (
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-4 mb-6">
                  {Array.from({ length: file.pages }, (_, i) => i + 1).map(
                    (pageNum) => (
                      <motion.button
                        key={pageNum}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: pageNum * 0.02 }}
                        onClick={() => togglePage(pageNum)}
                        className={`aspect-[3/4] rounded-xl border-2 transition-all duration-200 ${
                          file.selectedPages.has(pageNum)
                            ? 'border-rose-500 bg-rose-500/10'
                            : 'border-(--border) bg-(--surface) hover:border-(--primary)/50'
                        }`}
                      >
                        <div className="flex flex-col items-center justify-center h-full">
                          <svg
                            className="w-8 h-8 text-(--text-muted) mb-2"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
                            />
                          </svg>
                          <span className="text-sm font-semibold text-(--text-primary)">
                            Page {pageNum}
                          </span>
                          {file.selectedPages.has(pageNum) && (
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              className="absolute top-2 right-2 w-6 h-6 rounded-full bg-rose-500 text-white flex items-center justify-center"
                            >
                              <svg
                                className="w-4 h-4"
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
                            </motion.div>
                          )}
                        </div>
                      </motion.button>
                    ),
                  )}
                </div>
              )}

              {/* Processing */}
              {processing && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="p-6 rounded-2xl border border-(--border) bg-(--surface)"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-(--text-secondary)">
                        Removing pages...
                      </span>
                      <span className="font-semibold text-(--primary)">
                        {progress}%
                      </span>
                    </div>
                    <div className="h-2 bg-(--background) rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-linear-to-r from-rose-500 to-red-500"
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 0.3 }}
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Ready */}
              {ready && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-6 rounded-2xl border border-(--border) bg-(--surface)"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-linear-to-br from-rose-500/10 to-red-500/10 border border-rose-500/20 flex items-center justify-center">
                        <svg
                          className="w-6 h-6 text-rose-600"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                      </div>
                      <div>
                        <p className="font-semibold text-(--text-primary)">
                          {file.name}
                        </p>
                        <p className="text-sm text-(--text-muted)">
                          {file.selectedPages.size} page
                          {file.selectedPages.size !== 1 ? 's' : ''} removed •{' '}
                          {file.pages - file.selectedPages.size} page
                          {file.pages - file.selectedPages.size !== 1
                            ? 's'
                            : ''}{' '}
                          remaining
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={handleDownload}
                      className="px-6 py-3 bg-linear-to-r from-rose-500 to-red-500 text-white font-semibold rounded-xl hover:from-rose-600 hover:to-red-600 transition-all duration-300 hover:scale-105 shadow-lg"
                    >
                      Download PDF
                    </button>
                  </div>
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>
        )}
      </section>

      {/* Features Section */}
      <section className="border-t border-(--border) bg-(--surface-subtle)">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-(--text-primary) mb-4">
              Easy PDF Page Removal
            </h2>
            <p className="text-lg text-(--text-secondary)">
              Clean up your PDFs by removing unwanted pages
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: (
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
                      d="M15.042 21.672L13.684 16.6m0 0l-2.51 2.225.569-9.47 5.227 7.917-3.286-.672zM12 2.25V4.5m5.834.166l-1.591 1.591M20.25 10.5H18M7.757 14.743l-1.59 1.59M6 10.5H3.75m4.007-4.243l-1.59-1.59"
                    />
                  </svg>
                ),
                title: 'Visual Selection',
                description:
                  'See all pages at a glance and select the ones you want to remove',
              },
              {
                icon: (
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
                      d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
                    />
                  </svg>
                ),
                title: 'Fast Processing',
                description:
                  'Remove selected pages instantly without compromising quality',
              },
              {
                icon: (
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
                      d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z"
                    />
                  </svg>
                ),
                title: 'Secure & Private',
                description:
                  'Your documents are processed securely and deleted after download',
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-(--surface) border border-(--border) hover:border-(--primary)/30 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-linear-to-br from-rose-500/10 to-red-500/10 border border-rose-500/20 flex items-center justify-center text-(--primary) mb-4">
                  {feature.icon}
                </div>
                <h3 className="font-bold text-lg text-(--text-primary) mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-(--text-secondary) leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
