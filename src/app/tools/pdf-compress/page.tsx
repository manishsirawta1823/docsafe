'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

/* ========================
   DOCSAFE PDF COMPRESS PAGE
   2026 Modern UI/UX Design
   
   UPDATED for Tailwind v4
   ======================== */

type CompressionLevel = 'low' | 'medium' | 'high' | 'extreme';

interface FileItem {
  id: string;
  name: string;
  originalSize: number;
  compressedSize?: number;
  size: string;
  status: 'uploaded' | 'processing' | 'ready' | 'deleted';
  progress?: number;
  reduction?: string;
}

export default function PDFCompressPage() {
  const [dragActive, setDragActive] = useState(false);
  const [compressionLevel, setCompressionLevel] =
    useState<CompressionLevel>('high');
  const [files, setFiles] = useState<FileItem[]>([]);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const compressionLevels = {
    low: { reduction: 30, quality: '95%', speed: 'Fast', desc: 'Best Quality' },
    medium: {
      reduction: 50,
      quality: '85%',
      speed: 'Balanced',
      desc: 'Balanced',
    },
    high: {
      reduction: 70,
      quality: '75%',
      speed: 'Optimal',
      desc: 'Recommended',
    },
    extreme: {
      reduction: 85,
      quality: '60%',
      speed: 'Maximum',
      desc: 'Smallest Size',
    },
  };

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

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getReductionForLevel = (level: CompressionLevel) => {
    const baseReduction = compressionLevels[level].reduction;
    const variance = Math.floor(Math.random() * 10) - 5;
    return Math.max(20, Math.min(90, baseReduction + variance));
  };

  const handleFiles = (fileList: FileList) => {
    const file = fileList[0];
    if (file && file.type === 'application/pdf') {
      const reduction = getReductionForLevel(compressionLevel);
      const compressedSize = Math.floor(file.size * (1 - reduction / 100));

      const newFile: FileItem = {
        id: Math.random().toString(36).substr(2, 9),
        name: file.name,
        originalSize: file.size,
        compressedSize,
        size: formatFileSize(file.size),
        status: 'uploaded',
        progress: 0,
      };
      setFiles((prev) => [...prev, newFile]);

      // Realistic compression animation timeline
      setTimeout(() => {
        setFiles((prev) =>
          prev.map((f) =>
            f.id === newFile.id
              ? { ...f, status: 'processing', progress: 30 }
              : f,
          ),
        );
      }, 300);

      setTimeout(() => {
        setFiles((prev) =>
          prev.map((f) => (f.id === newFile.id ? { ...f, progress: 65 } : f)),
        );
      }, 1000);

      setTimeout(() => {
        setFiles((prev) =>
          prev.map((f) => (f.id === newFile.id ? { ...f, progress: 90 } : f)),
        );
      }, 1800);

      setTimeout(() => {
        setFiles((prev) =>
          prev.map((f) =>
            f.id === newFile.id
              ? {
                  ...f,
                  status: 'ready',
                  progress: 100,
                  reduction: `${reduction}%`,
                }
              : f,
          ),
        );
      }, 2400);
    }
  };

  const handleDelete = (id: string) => {
    setFiles((prev) =>
      prev.map((f) => (f.id === id ? { ...f, status: 'deleted' as const } : f)),
    );
    setTimeout(() => {
      setFiles((prev) => prev.filter((f) => f.id !== id));
    }, 400);
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Subtle Background Elements - More minimal */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-40">
        <motion.div
          className="absolute top-0 right-0 w-125 h-125 bg-linear-to-br from-emerald-500/10 to-transparent rounded-full blur-3xl"
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      {/* ========================
          SIMPLIFIED HERO - Focused Design
          ======================== */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 pt-24 pb-12"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4">
            {/* Simple Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-text-primary tracking-tight"
            >
              Compress PDF
            </motion.h1>

            {/* Simple Description */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-lg text-text-secondary max-w-2xl mx-auto"
            >
              Reduce file size by up to 85% while maintaining quality.
            </motion.p>
          </div>
        </div>
      </motion.section>

      {/* ========================
          MAIN CONTENT - Focused & Clean
          ======================== */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="space-y-6">
          {/* Compression Level Selector - Compact Tabs */}
          {files.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex justify-center"
            >
              <div className="inline-flex items-center gap-2 p-1 rounded-xl bg-(--surface) border border-border shadow-sm">
                {(Object.keys(compressionLevels) as CompressionLevel[]).map(
                  (level) => {
                    const isActive = compressionLevel === level;

                    return (
                      <button
                        key={level}
                        onClick={() => setCompressionLevel(level)}
                        className={`relative px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                          isActive
                            ? 'bg-primary text-white shadow-md'
                            : 'text-text-secondary hover:text-text-primary hover:bg-(--surface-subtle)'
                        }`}
                      >
                        <span className="capitalize">{level}</span>
                      </button>
                    );
                  },
                )}
              </div>
            </motion.div>
          )}

          {/* Simplified Upload Box - Main Focus */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className={`relative rounded-2xl border-2 border-dashed transition-all duration-300 ${
              dragActive
                ? 'border-primary bg-linear-to-br from-emerald-500/10 to-teal-500/10 shadow-2xl'
                : 'border-border bg-(--surface) hover:border-primary/60 hover:shadow-lg'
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
              className="relative flex flex-col items-center justify-center px-6 py-20 cursor-pointer"
            >
              {/* Icon */}
              <motion.div whileHover={{ scale: 1.05 }} className="mb-6">
                <div className="w-20 h-20 rounded-2xl bg-linear-to-br from-emerald-500 to-teal-500 text-white flex items-center justify-center shadow-xl">
                  <motion.svg
                    className="w-10 h-10"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                    animate={{ y: [0, -5, 0] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
                    />
                  </motion.svg>
                </div>
              </motion.div>

              <div className="text-center space-y-3">
                <h3 className="text-2xl font-bold text-text-primary">
                  Select PDF file
                </h3>
                <p className="text-(--text-muted)">or drop PDF here</p>
              </div>
            </label>
          </motion.div>

          {/* Simple feature line - Only show when no files */}
          {files.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap items-center justify-center gap-6 text-sm text-(--text-muted)"
            >
              <div className="flex items-center gap-2">
                <svg
                  className="w-4 h-4 text-primary"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                Free & Secure
              </div>
              <div className="flex items-center gap-2">
                <svg
                  className="w-4 h-4 text-primary"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                No Signup Required
              </div>
              <div className="flex items-center gap-2">
                <svg
                  className="w-4 h-4 text-primary"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                Auto-delete in 10 min
              </div>
            </motion.div>
          )}

          {/* File Cards - Simplified Design */}
          <AnimatePresence mode="popLayout">
            {files.map((file) => (
              <motion.div
                key={file.id}
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -20 }}
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                className="group relative rounded-3xl border-2 border-border bg-linear-to-br from-(--surface) to-(--surface-subtle) p-6 sm:p-8 shadow-xl hover:shadow-2xl hover:border-primary/40 transition-all duration-300"
              >
                {/* Gradient Overlay */}
                <div className="absolute inset-0 rounded-3xl bg-linear-to-br from-emerald-500/0 via-teal-500/0 to-cyan-500/0 group-hover:from-emerald-500/5 group-hover:via-teal-500/5 group-hover:to-cyan-500/5 transition-all duration-500 pointer-events-none" />

                <div className="relative space-y-6">
                  {/* Header */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4 flex-1 min-w-0">
                      {/* PDF Icon */}
                      <motion.div
                        className="relative w-16 h-16 rounded-2xl bg-linear-to-br from-red-500/10 to-rose-500/10 flex items-center justify-center flex-shrink-0 ring-2 ring-red-500/20"
                        whileHover={{ scale: 1.1, rotate: 5 }}
                      >
                        <svg
                          className="w-8 h-8 text-red-600 dark:text-red-400"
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
                        {file.status === 'ready' && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-linear-to-br from-emerald-500 to-teal-500 flex items-center justify-center shadow-lg"
                          >
                            <svg
                              className="w-3.5 h-3.5 text-white"
                              fill="currentColor"
                              viewBox="0 0 20 20"
                            >
                              <path
                                fillRule="evenodd"
                                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                clipRule="evenodd"
                              />
                            </svg>
                          </motion.div>
                        )}
                      </motion.div>

                      {/* File Info */}
                      <div className="flex-1 min-w-0 space-y-4">
                        <div>
                          <h3 className="text-lg font-bold text-text-primary truncate mb-2 group-hover:text-primary transition-colors">
                            {file.name}
                          </h3>

                          {/* Status Badge */}
                          <motion.div
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold shadow-lg ${
                              file.status === 'uploaded'
                                ? 'bg-blue-500/10 text-blue-600 dark:text-blue-400 ring-2 ring-blue-500/20'
                                : file.status === 'processing'
                                  ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 ring-2 ring-amber-500/20'
                                  : file.status === 'ready'
                                    ? 'bg-linear-to-r from-emerald-500/10 to-teal-500/10 text-emerald-600 dark:text-emerald-400 ring-2 ring-emerald-500/20'
                                    : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
                            }`}
                          >
                            {file.status === 'processing' && (
                              <motion.svg
                                className="w-4 h-4"
                                animate={{ rotate: 360 }}
                                transition={{
                                  duration: 1,
                                  repeat: Infinity,
                                  ease: 'linear',
                                }}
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
                                />
                                <path
                                  className="opacity-75"
                                  fill="currentColor"
                                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                />
                              </motion.svg>
                            )}
                            {file.status === 'ready' && (
                              <svg
                                className="w-4 h-4"
                                fill="currentColor"
                                viewBox="0 0 20 20"
                              >
                                <path
                                  fillRule="evenodd"
                                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                  clipRule="evenodd"
                                />
                              </svg>
                            )}
                            {file.status === 'uploaded' && 'Uploaded'}
                            {file.status === 'processing' &&
                              `Compressing ${file.progress}%`}
                            {file.status === 'ready' && 'Ready to Download'}
                          </motion.div>
                        </div>

                        {/* Size Comparison */}
                        {file.status === 'ready' && file.compressedSize && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="grid grid-cols-2 gap-4 p-5 rounded-2xl bg-background border border-border"
                          >
                            <div className="space-y-2">
                              <div className="text-xs text-(--text-muted) font-medium uppercase tracking-wide">
                                Original
                              </div>
                              <div className="text-2xl font-bold text-text-primary">
                                {formatFileSize(file.originalSize)}
                              </div>
                            </div>
                            <div className="space-y-2 border-l-2 border-primary/20 pl-4">
                              <div className="text-xs text-primary font-medium uppercase tracking-wide">
                                Compressed
                              </div>
                              <div className="flex items-baseline gap-2">
                                <span className="text-2xl font-bold text-primary">
                                  {formatFileSize(file.compressedSize)}
                                </span>
                                <motion.span
                                  initial={{ scale: 0 }}
                                  animate={{ scale: 1 }}
                                  className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-linear-to-r from-emerald-500 to-teal-500 text-white text-xs font-bold shadow-lg"
                                >
                                  <svg
                                    className="w-3 h-3"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                    strokeWidth={3}
                                  >
                                    <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3"
                                    />
                                  </svg>
                                  {file.reduction}
                                </motion.span>
                              </div>
                            </div>
                            <div className="col-span-2 pt-4 border-t border-border">
                              <div className="flex items-center justify-between text-sm">
                                <span className="text-(--text-muted) font-medium">
                                  Space saved:
                                </span>
                                <span className="text-primary font-bold">
                                  {formatFileSize(
                                    file.originalSize - file.compressedSize,
                                  )}
                                </span>
                              </div>
                            </div>
                          </motion.div>
                        )}

                        {/* Progress Bar */}
                        {file.status === 'processing' && (
                          <div className="space-y-3">
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-(--text-muted) font-medium">
                                Compressing...
                              </span>
                              <span className="text-primary font-bold">
                                {file.progress}%
                              </span>
                            </div>
                            <div className="relative w-full h-3 bg-(--surface-subtle) rounded-full overflow-hidden shadow-inner">
                              <motion.div
                                className="absolute inset-y-0 left-0 bg-linear-to-r from-emerald-500 via-teal-500 to-cyan-500 rounded-full shadow-lg"
                                initial={{ width: 0 }}
                                animate={{ width: `${file.progress}%` }}
                                transition={{ duration: 0.5, ease: 'easeOut' }}
                              />
                              <motion.div
                                className="absolute inset-0 bg-linear-to-r from-transparent via-white/30 to-transparent"
                                animate={{ x: ['-100%', '200%'] }}
                                transition={{
                                  duration: 1.5,
                                  repeat: Infinity,
                                  ease: 'linear',
                                }}
                              />
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col gap-2">
                      {file.status === 'ready' && (
                        <motion.button
                          whileHover={{ scale: 1.05, y: -2 }}
                          whileTap={{ scale: 0.95 }}
                          className="px-6 py-3 rounded-xl bg-linear-to-r from-emerald-500 to-teal-500 text-white font-bold hover:from-emerald-600 hover:to-teal-600 transition-all shadow-lg hover:shadow-2xl hover:shadow-emerald-500/50 flex items-center gap-2"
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
                              d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3"
                            />
                          </svg>
                          Download
                        </motion.button>
                      )}
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => handleDelete(file.id)}
                        className="p-3 rounded-xl hover:bg-red-500/10 text-(--text-muted) hover:text-red-500 transition-all border border-transparent hover:border-red-500/20"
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
                            d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"
                          />
                        </svg>
                      </motion.button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Show additional sections only when no files - Below the fold */}
          {files.length === 0 && (
            <div className="mt-20 space-y-16">
              {/* Privacy Notice - Minimal */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="text-center"
              >
                <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-(--surface) border border-border text-sm text-(--text-muted) shadow-sm">
                  <svg
                    className="w-4 h-4 text-primary"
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
                  <span>
                    Secure processing • Files auto-deleted after 10 minutes
                  </span>
                </div>
              </motion.div>

              {/* FAQ Section - Minimal */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="space-y-4 pt-8"
              >
                <h2 className="text-xl font-semibold text-text-primary text-center">
                  FAQ
                </h2>

                <div className="max-w-2xl mx-auto space-y-3">
                  {[
                    {
                      q: 'How much can I reduce file size?',
                      a: 'Typically 40-85% reduction depending on content. Images compress more than text.',
                    },
                    {
                      q: 'Will quality be affected?',
                      a: 'Minimal impact with smart compression. Choose your preferred quality level.',
                    },
                    {
                      q: 'Are my files secure?',
                      a: 'Yes, files are auto-deleted after 10 minutes. All transfers are encrypted.',
                    },
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 }}
                      className={`rounded-xl border overflow-hidden transition-all ${
                        expandedFaq === index
                          ? 'border-primary bg-primary/5'
                          : 'border-border bg-(--surface)'
                      }`}
                    >
                      <button
                        onClick={() =>
                          setExpandedFaq(expandedFaq === index ? null : index)
                        }
                        className="w-full p-4 text-left flex items-center justify-between gap-4 hover:bg-(--surface-subtle)/50 transition-colors"
                      >
                        <span className="font-medium text-text-primary">
                          {item.q}
                        </span>
                        <motion.svg
                          animate={{ rotate: expandedFaq === index ? 180 : 0 }}
                          transition={{ duration: 0.2 }}
                          className="w-5 h-5 text-text-secondary flex-shrink-0"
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
                            <div className="px-4 pb-4 text-sm text-text-secondary">
                              {item.a}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          )}

          {/* Related Tools - Show after upload */}
          {files.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="pt-8 space-y-4"
            >
              <h2 className="text-lg font-semibold text-text-primary text-center">
                More Tools
              </h2>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-2xl mx-auto">
                {[
                  { name: 'Merge', href: '/tools/pdf-merge' },
                  { name: 'Split', href: '/tools/pdf-split' },
                  { name: 'To Word', href: '/tools/pdf-to-word' },
                ].map((tool, idx) => (
                  <Link key={idx} href={tool.href}>
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="p-3 rounded-lg border border-border bg-(--surface) hover:border-primary hover:bg-primary/5 transition-all text-center"
                    >
                      <span className="text-sm font-medium text-text-primary">
                        {tool.name}
                      </span>
                    </motion.div>
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
