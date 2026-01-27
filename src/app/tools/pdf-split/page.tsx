'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

type SplitMode = 'pages' | 'range' | 'every';

export default function PDFSplitPage() {
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState<{
    id: string;
    name: string;
    totalPages: number;
  } | null>(null);
  const [splitMode, setSplitMode] = useState<SplitMode>('pages');
  const [selectedPages, setSelectedPages] = useState<string>('1-3, 5, 7-9');
  const [splitEvery, setSplitEvery] = useState<number>(2);
  const [processing, setProcessing] = useState(false);
  const [results, setResults] = useState<
    Array<{ id: string; name: string; pages: string }>
  >([]);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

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
      setFile({
        id: Math.random().toString(36).substr(2, 9),
        name: uploadedFile.name,
        totalPages: Math.floor(Math.random() * 20) + 10, // Simulated page count
      });
      setResults([]);
    }
  };

  const handleSplit = () => {
    if (!file) return;

    setProcessing(true);

    // Simulate processing
    setTimeout(() => {
      let resultFiles: Array<{ id: string; name: string; pages: string }> = [];

      if (splitMode === 'pages') {
        // Parse pages like "1-3, 5, 7-9"
        resultFiles = [
          {
            id: '1',
            name: `${file.name.replace('.pdf', '')}_pages_1-3.pdf`,
            pages: '1-3',
          },
          {
            id: '2',
            name: `${file.name.replace('.pdf', '')}_page_5.pdf`,
            pages: '5',
          },
          {
            id: '3',
            name: `${file.name.replace('.pdf', '')}_pages_7-9.pdf`,
            pages: '7-9',
          },
        ];
      } else if (splitMode === 'range') {
        resultFiles = [
          {
            id: '1',
            name: `${file.name.replace('.pdf', '')}_part_1.pdf`,
            pages: '1-5',
          },
          {
            id: '2',
            name: `${file.name.replace('.pdf', '')}_part_2.pdf`,
            pages: '6-10',
          },
        ];
      } else if (splitMode === 'every') {
        const numParts = Math.ceil(file.totalPages / splitEvery);
        resultFiles = Array.from({ length: numParts }, (_, i) => ({
          id: String(i + 1),
          name: `${file.name.replace('.pdf', '')}_part_${i + 1}.pdf`,
          pages: `${i * splitEvery + 1}-${Math.min((i + 1) * splitEvery, file.totalPages)}`,
        }));
      }

      setResults(resultFiles);
      setProcessing(false);
    }, 2000);
  };

  const handleRemoveFile = () => {
    setFile(null);
    setResults([]);
    setProcessing(false);
  };

  return (
    <div className="min-h-screen bg-(--background)">
      {/* Hero Section */}
      <section className="border-b border-(--border)">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-50 dark:bg-orange-950/30 border border-orange-200 dark:border-orange-800">
              <svg
                className="w-4 h-4 text-orange-600 dark:text-orange-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M8 7h12M8 12h12m-12 5h12M4 7h.01M4 12h.01M4 17h.01"
                />
              </svg>
              <span className="text-sm font-medium text-orange-700 dark:text-orange-300">
                PDF Split Tool
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-bold text-(--text-primary) tracking-tight">
              Split PDF Files
            </h1>
            <p className="text-lg text-(--text-secondary) leading-relaxed max-w-2xl">
              Extract specific pages or split large PDFs into smaller,
              manageable files. Choose from multiple splitting options.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="space-y-10">
          {/* Upload Area */}
          {!file ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div
                className={`relative rounded-2xl border-2 border-dashed transition-all duration-300 shadow-sm ${
                  dragActive
                    ? 'border-(--primary) bg-(--primary)/5 shadow-lg scale-[1.01]'
                    : 'border-(--border) bg-(--surface) hover:border-(--primary)/50'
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
                <label
                  htmlFor="file-upload"
                  className="flex flex-col items-center justify-center px-8 py-20 sm:py-24 cursor-pointer group"
                >
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="w-20 h-20 rounded-2xl bg-linear-to-br from-orange-50 to-orange-100 dark:from-orange-950/30 dark:to-orange-900/30 flex items-center justify-center mb-6 shadow-md group-hover:shadow-lg transition-shadow"
                  >
                    <svg
                      className="w-10 h-10 text-orange-600 dark:text-orange-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                      />
                    </svg>
                  </motion.div>
                  <p className="text-lg font-semibold text-(--text-primary) mb-2">
                    Drop your PDF here, or click to browse
                  </p>
                  <p className="text-sm text-(--text-muted) mb-4">
                    Supports PDF files up to 50MB
                  </p>
                  <div className="flex items-center gap-2 text-xs text-(--text-muted)">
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
                        d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                      />
                    </svg>
                    <span>Encrypted upload • Auto-delete after 10 minutes</span>
                  </div>
                </label>
              </div>
            </motion.div>
          ) : (
            <>
              {/* File Info Card */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="rounded-2xl border border-(--border) bg-(--surface) p-6 shadow-md"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4 flex-1">
                    <div className="w-14 h-14 rounded-xl bg-linear-to-br from-red-50 to-red-100 dark:from-red-950/30 dark:to-red-900/30 flex items-center justify-center flex-shrink-0 shadow-sm">
                      <svg
                        className="w-7 h-7 text-red-600 dark:text-red-400"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                        />
                      </svg>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-(--text-primary) truncate mb-1">
                        {file.name}
                      </p>
                      <p className="text-sm text-(--text-secondary)">
                        {file.totalPages} pages
                      </p>
                    </div>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleRemoveFile}
                    className="p-2.5 rounded-xl hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
                    aria-label="Remove file"
                  >
                    <svg
                      className="w-5 h-5 text-red-500"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </motion.button>
                </div>
              </motion.div>

              {/* Split Options */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.1 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-xl font-bold text-(--text-primary) mb-4">
                    Split Options
                  </h2>

                  {/* Mode Selector */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                    {[
                      {
                        value: 'pages' as SplitMode,
                        label: 'Specific Pages',
                        desc: 'Extract selected pages',
                        icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
                      },
                      {
                        value: 'range' as SplitMode,
                        label: 'Page Range',
                        desc: 'Split by range',
                        icon: 'M4 6h16M4 12h16M4 18h16',
                      },
                      {
                        value: 'every' as SplitMode,
                        label: 'Split Every',
                        desc: 'Split at intervals',
                        icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2',
                      },
                    ].map((mode) => (
                      <button
                        key={mode.value}
                        onClick={() => setSplitMode(mode.value)}
                        className={`p-4 rounded-xl border-2 transition-all text-left ${
                          splitMode === mode.value
                            ? 'border-(--primary) bg-(--primary)/5 shadow-md'
                            : 'border-(--border) bg-(--surface) hover:border-(--primary)/50'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div
                            className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                              splitMode === mode.value
                                ? 'bg-(--primary) text-white'
                                : 'bg-(--surface-subtle) text-(--text-muted)'
                            }`}
                          >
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
                                d={mode.icon}
                              />
                            </svg>
                          </div>
                          <div className="flex-1 min-w-0">
                            <p
                              className={`font-semibold mb-1 ${
                                splitMode === mode.value
                                  ? 'text-(--primary)'
                                  : 'text-(--text-primary)'
                              }`}
                            >
                              {mode.label}
                            </p>
                            <p className="text-xs text-(--text-secondary)">
                              {mode.desc}
                            </p>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>

                  {/* Configuration based on mode */}
                  <div className="rounded-xl border border-(--border) bg-(--surface) p-6 shadow-sm">
                    {splitMode === 'pages' && (
                      <div className="space-y-3">
                        <label className="block">
                          <span className="text-sm font-semibold text-(--text-primary) mb-2 block">
                            Enter page numbers or ranges
                          </span>
                          <input
                            type="text"
                            value={selectedPages}
                            onChange={(e) => setSelectedPages(e.target.value)}
                            placeholder="e.g., 1-3, 5, 7-9"
                            className="w-full px-4 py-3 rounded-lg border border-(--border) bg-(--background) text-(--text-primary) placeholder:text-(--text-muted) focus:outline-none focus:ring-2 focus:ring-(--primary) transition-all"
                          />
                        </label>
                        <p className="text-xs text-(--text-muted)">
                          Use commas to separate pages and hyphens for ranges
                          (e.g., 1-3, 5, 7-9)
                        </p>
                      </div>
                    )}

                    {splitMode === 'range' && (
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <label className="block">
                            <span className="text-sm font-semibold text-(--text-primary) mb-2 block">
                              From page
                            </span>
                            <input
                              type="number"
                              min="1"
                              max={file.totalPages}
                              defaultValue="1"
                              className="w-full px-4 py-3 rounded-lg border border-(--border) bg-(--background) text-(--text-primary) focus:outline-none focus:ring-2 focus:ring-(--primary) transition-all"
                            />
                          </label>
                          <label className="block">
                            <span className="text-sm font-semibold text-(--text-primary) mb-2 block">
                              To page
                            </span>
                            <input
                              type="number"
                              min="1"
                              max={file.totalPages}
                              defaultValue={Math.floor(file.totalPages / 2)}
                              className="w-full px-4 py-3 rounded-lg border border-(--border) bg-(--background) text-(--text-primary) focus:outline-none focus:ring-2 focus:ring-(--primary) transition-all"
                            />
                          </label>
                        </div>
                        <p className="text-xs text-(--text-muted)">
                          Split the PDF into two files at the specified page
                          range
                        </p>
                      </div>
                    )}

                    {splitMode === 'every' && (
                      <div className="space-y-3">
                        <label className="block">
                          <span className="text-sm font-semibold text-(--text-primary) mb-2 block">
                            Split every N pages
                          </span>
                          <input
                            type="number"
                            min="1"
                            max={file.totalPages}
                            value={splitEvery}
                            onChange={(e) =>
                              setSplitEvery(parseInt(e.target.value) || 1)
                            }
                            className="w-full px-4 py-3 rounded-lg border border-(--border) bg-(--background) text-(--text-primary) focus:outline-none focus:ring-2 focus:ring-(--primary) transition-all"
                          />
                        </label>
                        <p className="text-xs text-(--text-muted)">
                          This will create approximately{' '}
                          {Math.ceil(file.totalPages / splitEvery)} files
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Split Button */}
                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={handleSplit}
                  disabled={processing}
                  className="w-full px-8 py-4 bg-linear-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {processing ? (
                    <>
                      <svg
                        className="w-5 h-5 animate-spin"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      Processing...
                    </>
                  ) : (
                    <>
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
                          d="M8 7h12M8 12h12m-12 5h12M4 7h.01M4 12h.01M4 17h.01"
                        />
                      </svg>
                      Split PDF
                    </>
                  )}
                </motion.button>
              </motion.div>

              {/* Results */}
              <AnimatePresence>
                {results.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-bold text-(--text-primary)">
                        Split Results ({results.length} files)
                      </h3>
                      <button className="px-4 py-2 text-sm font-semibold text-(--primary) hover:bg-(--surface-subtle) rounded-lg transition-colors">
                        Download All
                      </button>
                    </div>

                    <div className="space-y-3">
                      {results.map((result, index) => (
                        <motion.div
                          key={result.id}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.2, delay: index * 0.05 }}
                          className="rounded-xl border border-(--border) bg-(--surface) p-5 shadow-sm hover:shadow-md transition-all group"
                        >
                          <div className="flex items-center justify-between gap-4">
                            <div className="flex items-center gap-4 flex-1 min-w-0">
                              <div className="w-10 h-10 rounded-lg bg-linear-to-br from-orange-50 to-orange-100 dark:from-orange-950/30 dark:to-orange-900/30 flex items-center justify-center flex-shrink-0">
                                <svg
                                  className="w-5 h-5 text-orange-600 dark:text-orange-400"
                                  fill="none"
                                  viewBox="0 0 24 24"
                                  stroke="currentColor"
                                  strokeWidth={2}
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                                  />
                                </svg>
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="font-medium text-(--text-primary) truncate mb-0.5">
                                  {result.name}
                                </p>
                                <p className="text-sm text-(--text-secondary)">
                                  Pages: {result.pages}
                                </p>
                              </div>
                            </div>
                            <motion.button
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              className="px-4 py-2 bg-(--primary) hover:bg-(--primary-hover) text-white font-semibold rounded-lg shadow-sm hover:shadow-md transition-all text-sm"
                            >
                              Download
                            </motion.button>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </>
          )}

          {/* Trust Section */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="rounded-2xl border border-green-200 dark:border-green-800/50 bg-linear-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 p-6 sm:p-7 shadow-sm"
          >
            <div className="flex items-start gap-5">
              <div className="w-12 h-12 rounded-xl bg-linear-to-br from-green-500 to-emerald-600 flex items-center justify-center flex-shrink-0 shadow-md">
                <svg
                  className="w-6 h-6 text-white"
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
              <div className="flex-1">
                <h3 className="font-bold text-lg text-green-900 dark:text-green-100 mb-3">
                  Privacy-First Processing
                </h3>
                <ul className="space-y-2.5 text-sm text-green-800 dark:text-green-200">
                  <li className="flex items-start gap-3">
                    <svg
                      className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span>Automated processing with zero human access</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg
                      className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span>Files permanently deleted after processing</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg
                      className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span>Encrypted upload and download connections</span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>

          {/* How It Works */}
          <div className="space-y-7">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-(--text-primary) mb-2">
                How It Works
              </h2>
              <p className="text-(--text-secondary)">
                Simple, fast, and secure PDF splitting in 4 steps
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {[
                {
                  step: '1',
                  title: 'Upload Your PDF',
                  desc: 'Drag and drop or select your PDF file',
                  icon: 'M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12',
                },
                {
                  step: '2',
                  title: 'Choose Split Method',
                  desc: 'Select pages, ranges, or split intervals',
                  icon: 'M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4',
                },
                {
                  step: '3',
                  title: 'Download Files',
                  desc: 'Get your split PDFs instantly',
                  icon: 'M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4',
                },
                {
                  step: '4',
                  title: 'Automatic Cleanup',
                  desc: 'Files permanently deleted after 10 minutes',
                  icon: 'M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16',
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.08 }}
                  className="relative p-6 rounded-2xl bg-(--surface) border border-(--border) shadow-sm hover:shadow-md transition-shadow group"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-linear-to-br from-orange-500 to-red-500 text-white font-bold flex items-center justify-center text-lg shadow-md">
                      {item.step}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-(--text-primary) mb-2 group-hover:text-(--primary) transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-sm text-(--text-secondary) leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                  <div className="absolute top-6 right-6 w-10 h-10 rounded-lg bg-(--surface-subtle) flex items-center justify-center opacity-50 group-hover:opacity-100 transition-opacity">
                    <svg
                      className="w-5 h-5 text-(--text-muted)"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d={item.icon}
                      />
                    </svg>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* FAQ Section */}
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-(--text-primary) mb-2">
                Frequently Asked Questions
              </h2>
              <p className="text-(--text-secondary)">
                Common questions about PDF splitting
              </p>
            </div>
            <div className="space-y-3">
              {[
                {
                  q: 'What split options are available?',
                  a: 'You can extract specific pages, split by page ranges, or split at regular intervals. Each option gives you full control over how your PDF is divided.',
                },
                {
                  q: 'Can I split password-protected PDFs?',
                  a: 'Currently, password-protected PDFs need to be unlocked before splitting. We recommend removing the password first, then splitting the file.',
                },
                {
                  q: 'Is there a limit on file size?',
                  a: 'Yes, the maximum file size is 50MB per PDF. This ensures fast processing and reliable splitting operations.',
                },
                {
                  q: 'What happens to my original file?',
                  a: 'Your original file and all split files are permanently deleted after 10 minutes. We never store files long-term.',
                },
                {
                  q: 'Can I split multiple PDFs at once?',
                  a: 'Currently, you can split one PDF at a time. For batch processing, you can upload files sequentially.',
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="rounded-xl border border-(--border) bg-(--surface) overflow-hidden shadow-sm"
                >
                  <button
                    onClick={() =>
                      setExpandedFaq(expandedFaq === index ? null : index)
                    }
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-(--surface-subtle) transition-colors"
                  >
                    <span className="font-semibold text-(--text-primary)">
                      {item.q}
                    </span>
                    <motion.svg
                      animate={{ rotate: expandedFaq === index ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                      className="w-5 h-5 text-(--text-muted) flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19 9l-7 7-7-7"
                      />
                    </motion.svg>
                  </button>
                  <AnimatePresence>
                    {expandedFaq === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-4 text-sm text-(--text-secondary) leading-relaxed">
                          {item.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>

          {/* Related Tools */}
          <div className="pt-10 border-t border-(--border)">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-(--text-primary) mb-2">
                More PDF Tools
              </h2>
              <p className="text-(--text-secondary)">
                Explore other document processing tools
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                {
                  name: 'Compress PDF',
                  href: '/tools/pdf-compress',
                  icon: 'M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4',
                  color: 'text-blue-600 dark:text-blue-400',
                  bg: 'bg-blue-50 dark:bg-blue-950/30',
                },
                {
                  name: 'Merge PDF',
                  href: '/tools/pdf-merge',
                  icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
                  color: 'text-purple-600 dark:text-purple-400',
                  bg: 'bg-purple-50 dark:bg-purple-950/30',
                },
                {
                  name: 'Convert PDF',
                  href: '/tools/pdf-convert',
                  icon: 'M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15',
                  color: 'text-green-600 dark:text-green-400',
                  bg: 'bg-green-50 dark:bg-green-950/30',
                },
              ].map((tool, index) => (
                <motion.div
                  key={tool.name}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.08 }}
                >
                  <Link
                    href={tool.href}
                    className="block p-5 rounded-xl border border-(--border) bg-(--surface) hover:border-(--primary) hover:shadow-md transition-all group"
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-12 h-12 rounded-xl ${tool.bg} flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm`}
                      >
                        <svg
                          className={`w-6 h-6 ${tool.color}`}
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d={tool.icon}
                          />
                        </svg>
                      </div>
                      <div className="flex-1">
                        <span className="font-semibold text-(--text-primary) group-hover:text-(--primary) transition-colors">
                          {tool.name}
                        </span>
                      </div>
                      <svg
                        className="w-5 h-5 text-(--text-muted) group-hover:text-(--primary) group-hover:translate-x-1 transition-all"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
