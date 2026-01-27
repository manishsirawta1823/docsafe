'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

export default function CompressPNGPage() {
  const [dragActive, setDragActive] = useState(false);
  const [files, setFiles] = useState<
    Array<{
      id: string;
      name: string;
      originalSize: string;
      compressedSize: string;
      reduction: number;
      status: 'uploaded' | 'processing' | 'ready';
      progress?: number;
    }>
  >([]);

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

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const handleFiles = (fileList: FileList) => {
    const newFiles = Array.from(fileList)
      .filter((file) => file.type === 'image/png')
      .map((file) => {
        const reduction = Math.floor(Math.random() * 40) + 40; // 40-80% reduction
        const compressedSize = Math.floor(
          file.size * ((100 - reduction) / 100),
        );
        return {
          id: Math.random().toString(36).substr(2, 9),
          name: file.name,
          originalSize: formatFileSize(file.size),
          compressedSize: formatFileSize(compressedSize),
          reduction,
          status: 'uploaded' as const,
          progress: 0,
        };
      });

    setFiles([...files, ...newFiles]);

    // Simulate compression for each file
    newFiles.forEach((newFile, index) => {
      setTimeout(
        () => {
          setFiles((prev) =>
            prev.map((f) =>
              f.id === newFile.id
                ? { ...f, status: 'processing', progress: 35 }
                : f,
            ),
          );
        },
        400 + index * 100,
      );

      setTimeout(
        () => {
          setFiles((prev) =>
            prev.map((f) => (f.id === newFile.id ? { ...f, progress: 75 } : f)),
          );
        },
        1400 + index * 100,
      );

      setTimeout(
        () => {
          setFiles((prev) =>
            prev.map((f) =>
              f.id === newFile.id
                ? { ...f, status: 'ready', progress: 100 }
                : f,
            ),
          );
        },
        2200 + index * 100,
      );
    });
  };

  const handleDownload = (fileId: string) => {
    console.log('Download file:', fileId);
  };

  const handleDelete = (fileId: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== fileId));
  };

  const handleDownloadAll = () => {
    console.log('Download all files');
  };

  return (
    <div className="min-h-screen bg-(--background)">
      {/* Hero Section */}
      <section className="relative border-b border-(--border) overflow-hidden">
        <div className="absolute inset-0">
          <motion.div
            className="absolute -top-40 -right-40 w-96 h-96 bg-linear-to-br from-teal-400/20 to-cyan-500/20 rounded-full blur-3xl"
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute -bottom-40 -left-40 w-96 h-96 bg-linear-to-tr from-sky-400/20 to-teal-500/20 rounded-full blur-3xl"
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
              Compress PNG
            </span>
          </motion.div>

          <div className="text-center max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-linear-to-br from-teal-500 to-cyan-500 shadow-xl mb-6"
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
                  d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
                />
              </svg>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl sm:text-5xl font-bold text-(--text-primary) mb-4"
            >
              Compress PNG Images
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-lg text-(--text-secondary) mb-8"
            >
              Reduce PNG file size while preserving transparency and quality
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex flex-wrap items-center justify-center gap-4 text-sm"
            >
              {[
                { icon: '🗜️', text: '40-80% Smaller' },
                { icon: '⚡', text: 'Fast Compression' },
                { icon: '✨', text: 'Keeps Transparency' },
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
              accept="image/png"
              multiple
              onChange={handleChange}
            />

            <label htmlFor="file-upload" className="cursor-pointer">
              <div className="mb-6">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-linear-to-br from-teal-500/10 to-cyan-500/10 border border-teal-500/20 mb-4">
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
                  Drop your PNG images here
                </h3>
                <p className="text-(--text-secondary) mb-4">
                  or click to browse and select multiple images
                </p>
                <div className="inline-flex items-center gap-2 px-6 py-3 bg-linear-to-r from-teal-500 to-cyan-500 text-white font-semibold rounded-xl hover:from-teal-600 hover:to-cyan-600 transition-all duration-300 hover:scale-105 shadow-lg">
                  Select PNG Images
                </div>
              </div>
            </label>

            <p className="text-sm text-(--text-muted) mt-4">
              Upload multiple PNG images to compress them all at once
            </p>
          </div>

          {/* File List */}
          <AnimatePresence>
            {files.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="mt-8 space-y-4"
              >
                {files.filter((f) => f.status === 'ready').length > 0 && (
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-(--text-primary)">
                      {files.filter((f) => f.status === 'ready').length} image
                      {files.filter((f) => f.status === 'ready').length !== 1
                        ? 's'
                        : ''}{' '}
                      compressed
                    </h3>
                    <button
                      onClick={handleDownloadAll}
                      className="px-6 py-3 bg-linear-to-r from-teal-500 to-cyan-500 text-white font-semibold rounded-xl hover:from-teal-600 hover:to-cyan-600 transition-all duration-300 hover:scale-105 shadow-lg"
                    >
                      Download All
                    </button>
                  </div>
                )}

                {files.map((file) => (
                  <motion.div
                    key={file.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="p-6 rounded-2xl border border-(--border) bg-(--surface)"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-linear-to-br from-teal-500/10 to-cyan-500/10 border border-teal-500/20 flex items-center justify-center">
                          <svg
                            className="w-6 h-6 text-teal-600"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
                            />
                          </svg>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-(--text-primary) truncate">
                            {file.name}
                          </p>
                          <p className="text-sm text-(--text-muted)">
                            {file.originalSize} → {file.compressedSize}
                            {file.status === 'ready' && (
                              <span className="ml-2 text-teal-600 font-semibold">
                                ({file.reduction}% smaller)
                              </span>
                            )}
                          </p>
                        </div>
                      </div>

                      {file.status === 'ready' && (
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleDownload(file.id)}
                            className="px-4 py-2 bg-linear-to-r from-teal-500 to-cyan-500 text-white font-semibold rounded-lg hover:from-teal-600 hover:to-cyan-600 transition-all duration-300"
                          >
                            Download
                          </button>
                          <button
                            onClick={() => handleDelete(file.id)}
                            className="p-2 text-(--text-muted) hover:text-red-500 transition-colors"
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
                                d="M6 18L18 6M6 6l12 12"
                              />
                            </svg>
                          </button>
                        </div>
                      )}
                    </div>

                    {file.status !== 'ready' && (
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-(--text-secondary)">
                            {file.status === 'processing'
                              ? 'Compressing...'
                              : 'Uploading...'}
                          </span>
                          <span className="font-semibold text-(--primary)">
                            {file.progress}%
                          </span>
                        </div>
                        <div className="h-2 bg-(--background) rounded-full overflow-hidden">
                          <motion.div
                            className="h-full bg-linear-to-r from-teal-500 to-cyan-500"
                            initial={{ width: 0 }}
                            animate={{ width: `${file.progress}%` }}
                            transition={{ duration: 0.3 }}
                          />
                        </div>
                      </div>
                    )}
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="border-t border-(--border) bg-(--surface-subtle)">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-(--text-primary) mb-4">
              Advanced PNG Compression
            </h2>
            <p className="text-lg text-(--text-secondary)">
              Optimize PNG images without compromising quality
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
                      d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z"
                    />
                  </svg>
                ),
                title: 'Transparency Preserved',
                description:
                  'Maintains alpha channel transparency perfectly during compression',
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
                      d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z"
                    />
                  </svg>
                ),
                title: 'Massive Size Reduction',
                description:
                  'Achieve up to 80% file size reduction with our optimized compression',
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
                title: 'Batch Processing',
                description:
                  'Process multiple PNG files at once for maximum efficiency',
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
                <div className="w-12 h-12 rounded-xl bg-linear-to-br from-teal-500/10 to-cyan-500/10 border border-teal-500/20 flex items-center justify-center text-(--primary) mb-4">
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
