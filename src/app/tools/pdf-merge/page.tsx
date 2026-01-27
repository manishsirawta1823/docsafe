'use client';

import { useState } from 'react';
import { motion, AnimatePresence, Reorder } from 'framer-motion';
import Link from 'next/link';

interface PDFFile {
  id: string;
  name: string;
  size: number;
  pages: number;
}

export default function PDFMergePage() {
  const [dragActive, setDragActive] = useState(false);
  const [files, setFiles] = useState<PDFFile[]>([]);
  const [processing, setProcessing] = useState(false);
  const [mergedFile, setMergedFile] = useState<{
    name: string;
    totalPages: number;
  } | null>(null);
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

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files.length > 0) {
      handleFiles(e.target.files);
    }
  };

  const handleFiles = (fileList: FileList) => {
    const newFiles: PDFFile[] = [];

    for (let i = 0; i < fileList.length; i++) {
      const file = fileList[i];
      if (file.type === 'application/pdf') {
        newFiles.push({
          id: Math.random().toString(36).substr(2, 9),
          name: file.name,
          size: file.size,
          pages: Math.floor(Math.random() * 20) + 5, // Simulated page count
        });
      }
    }

    setFiles([...files, ...newFiles]);
    setMergedFile(null);
  };

  const handleRemoveFile = (id: string) => {
    setFiles(files.filter((f) => f.id !== id));
    setMergedFile(null);
  };

  const handleClearAll = () => {
    setFiles([]);
    setMergedFile(null);
  };

  const handleMerge = () => {
    if (files.length < 2) return;

    setProcessing(true);

    // Simulate processing
    setTimeout(() => {
      const totalPages = files.reduce((sum, f) => sum + f.pages, 0);
      setMergedFile({
        name: 'merged_document.pdf',
        totalPages,
      });
      setProcessing(false);
    }, 2500);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  const totalPages = files.reduce((sum, f) => sum + f.pages, 0);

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
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-800">
              <svg
                className="w-4 h-4 text-purple-600 dark:text-purple-400"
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
              <span className="text-sm font-medium text-purple-700 dark:text-purple-300">
                PDF Merge Tool
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-bold text-(--text-primary) tracking-tight">
              Merge PDF Files
            </h1>
            <p className="text-lg text-(--text-secondary) leading-relaxed max-w-2xl">
              Combine multiple PDF files into a single organized document.
              Upload, reorder, and merge PDFs instantly.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="space-y-10">
          {/* Upload Area */}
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
                multiple
                onChange={handleChange}
              />
              <label
                htmlFor="file-upload"
                className="flex flex-col items-center justify-center px-8 py-20 sm:py-24 cursor-pointer group"
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="w-20 h-20 rounded-2xl bg-linear-to-br from-purple-50 to-purple-100 dark:from-purple-950/30 dark:to-purple-900/30 flex items-center justify-center mb-6 shadow-md group-hover:shadow-lg transition-shadow"
                >
                  <svg
                    className="w-10 h-10 text-purple-600 dark:text-purple-400"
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
                  Drop your PDFs here, or click to browse
                </p>
                <p className="text-sm text-(--text-muted) mb-4">
                  Select multiple PDF files to merge (up to 50MB each)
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

          {/* Files List with Reordering */}
          <AnimatePresence mode="popLayout">
            {files.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                {/* Header with Stats */}
                <div className="flex items-center justify-between gap-4 flex-wrap">
                  <div>
                    <h2 className="text-xl font-bold text-(--text-primary) mb-1">
                      Files to Merge ({files.length})
                    </h2>
                    <p className="text-sm text-(--text-secondary)">
                      Total: {totalPages} pages • Drag to reorder
                    </p>
                  </div>
                  <button
                    onClick={handleClearAll}
                    className="px-4 py-2 text-sm font-semibold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-lg transition-colors"
                  >
                    Clear All
                  </button>
                </div>

                {/* Reorderable File List */}
                <Reorder.Group
                  axis="y"
                  values={files}
                  onReorder={setFiles}
                  className="space-y-3"
                >
                  {files.map((file, index) => (
                    <Reorder.Item
                      key={file.id}
                      value={file}
                      className="rounded-2xl border border-(--border) bg-(--surface) p-5 shadow-sm hover:shadow-md transition-shadow cursor-move"
                    >
                      <div className="flex items-center gap-4">
                        {/* Drag Handle */}
                        <div className="flex flex-col gap-1 text-(--text-muted) hover:text-(--text-primary) transition-colors cursor-grab active:cursor-grabbing">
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
                              d="M4 8h16M4 16h16"
                            />
                          </svg>
                        </div>

                        {/* Order Number */}
                        <div className="w-8 h-8 rounded-lg bg-linear-to-br from-purple-500 to-pink-500 text-white font-bold flex items-center justify-center text-sm shadow-sm flex-shrink-0">
                          {index + 1}
                        </div>

                        {/* File Icon */}
                        <div className="w-12 h-12 rounded-xl bg-linear-to-br from-red-50 to-red-100 dark:from-red-950/30 dark:to-red-900/30 flex items-center justify-center flex-shrink-0 shadow-sm">
                          <svg
                            className="w-6 h-6 text-red-600 dark:text-red-400"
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

                        {/* File Info */}
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-(--text-primary) truncate mb-1">
                            {file.name}
                          </p>
                          <div className="flex items-center gap-3 text-xs text-(--text-secondary)">
                            <span>{file.pages} pages</span>
                            <span>•</span>
                            <span>{formatFileSize(file.size)}</span>
                          </div>
                        </div>

                        {/* Remove Button */}
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleRemoveFile(file.id)}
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
                    </Reorder.Item>
                  ))}
                </Reorder.Group>

                {/* Merge Button */}
                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={handleMerge}
                  disabled={files.length < 2 || processing}
                  className="w-full px-8 py-4 bg-linear-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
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
                      Merging PDFs...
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
                          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                        />
                      </svg>
                      Merge {files.length} PDFs
                    </>
                  )}
                </motion.button>

                {files.length === 1 && (
                  <p className="text-center text-sm text-(--text-muted)">
                    Add at least one more PDF file to merge
                  </p>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Merged Result */}
          <AnimatePresence>
            {mergedFile && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="rounded-2xl border border-green-200 dark:border-green-800/50 bg-linear-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 p-6 sm:p-7 shadow-md"
              >
                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 rounded-xl bg-linear-to-br from-green-500 to-emerald-600 flex items-center justify-center flex-shrink-0 shadow-md">
                    <svg
                      className="w-7 h-7 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg text-green-900 dark:text-green-100 mb-3">
                      Merge Complete!
                    </h3>
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-4 flex-wrap">
                        <div>
                          <p className="font-semibold text-green-900 dark:text-green-100 mb-1">
                            {mergedFile.name}
                          </p>
                          <p className="text-sm text-green-800 dark:text-green-200">
                            {mergedFile.totalPages} pages • {files.length} files
                            merged
                          </p>
                        </div>
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="px-6 py-2.5 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-xl shadow-md hover:shadow-lg transition-all"
                        >
                          Download PDF
                        </motion.button>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-green-800 dark:text-green-200">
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
                        <span>
                          File will be deleted automatically in 10 minutes
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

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
                Simple, fast, and secure PDF merging in 4 steps
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {[
                {
                  step: '1',
                  title: 'Upload PDFs',
                  desc: 'Select or drag multiple PDF files',
                  icon: 'M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12',
                },
                {
                  step: '2',
                  title: 'Reorder Files',
                  desc: 'Drag and drop to arrange in desired order',
                  icon: 'M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4',
                },
                {
                  step: '3',
                  title: 'Merge Documents',
                  desc: 'Combine all PDFs into one file',
                  icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
                },
                {
                  step: '4',
                  title: 'Download & Cleanup',
                  desc: 'Get merged PDF, files auto-deleted in 10 min',
                  icon: 'M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4',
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
                    <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-linear-to-br from-purple-500 to-pink-500 text-white font-bold flex items-center justify-center text-lg shadow-md">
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
                Common questions about PDF merging
              </p>
            </div>
            <div className="space-y-3">
              {[
                {
                  q: 'How many PDFs can I merge at once?',
                  a: 'You can merge unlimited PDF files in a single operation. However, each individual file must be under 50MB, and we recommend merging no more than 20 files at once for optimal performance.',
                },
                {
                  q: 'Can I change the order of PDFs?',
                  a: 'Yes! Simply drag and drop the files in your desired order before merging. The merged PDF will contain pages in the exact order you arrange them.',
                },
                {
                  q: 'Will my PDFs maintain their quality?',
                  a: 'Absolutely. The merging process preserves the original quality of all PDFs. No compression or quality loss occurs during the merge operation.',
                },
                {
                  q: 'Can I merge password-protected PDFs?',
                  a: 'Currently, password-protected PDFs need to be unlocked before merging. Please remove the password protection first, then upload the files for merging.',
                },
                {
                  q: 'What happens to my files after merging?',
                  a: 'All uploaded and merged files are permanently deleted from our servers after 10 minutes. We never store your documents long-term.',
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
                  name: 'Split PDF',
                  href: '/tools/pdf-split',
                  icon: 'M8 7h12M8 12h12m-12 5h12M4 7h.01M4 12h.01M4 17h.01',
                  color: 'text-orange-600 dark:text-orange-400',
                  bg: 'bg-orange-50 dark:bg-orange-950/30',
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
