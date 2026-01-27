'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

export default function RotatePDFPage() {
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState<{
    name: string;
    pages: number;
    rotations: Map<number, number>;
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
      const randomPages = Math.floor(Math.random() * 8) + 3;
      setFile({
        name: uploadedFile.name,
        pages: randomPages,
        rotations: new Map(),
      });
      setReady(false);
    }
  };

  const rotatePage = (pageNum: number, direction: 'left' | 'right') => {
    if (!file) return;
    const currentRotation = file.rotations.get(pageNum) || 0;
    const newRotation =
      direction === 'right'
        ? (currentRotation + 90) % 360
        : (currentRotation - 90 + 360) % 360;

    const newRotations = new Map(file.rotations);
    if (newRotation === 0) {
      newRotations.delete(pageNum);
    } else {
      newRotations.set(pageNum, newRotation);
    }
    setFile({ ...file, rotations: newRotations });
  };

  const rotateAll = (direction: 'left' | 'right') => {
    if (!file) return;
    const newRotations = new Map<number, number>();
    for (let i = 1; i <= file.pages; i++) {
      const currentRotation = file.rotations.get(i) || 0;
      const newRotation =
        direction === 'right'
          ? (currentRotation + 90) % 360
          : (currentRotation - 90 + 360) % 360;
      if (newRotation !== 0) {
        newRotations.set(i, newRotation);
      }
    }
    setFile({ ...file, rotations: newRotations });
  };

  const handleApply = () => {
    if (!file || file.rotations.size === 0) return;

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
        return prev + 16.7;
      });
    }, 300);
  };

  const handleDownload = () => {
    console.log('Download rotated PDF');
  };

  return (
    <div className="min-h-screen bg-(--background)">
      {/* Hero Section */}
      <section className="relative border-b border-(--border) overflow-hidden">
        <div className="absolute inset-0">
          <motion.div
            className="absolute -top-40 -right-40 w-96 h-96 bg-linear-to-br from-orange-400/20 to-amber-500/20 rounded-full blur-3xl"
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute -bottom-40 -left-40 w-96 h-96 bg-linear-to-tr from-yellow-400/20 to-orange-500/20 rounded-full blur-3xl"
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
              Rotate PDF
            </span>
          </motion.div>

          <div className="text-center max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-linear-to-br from-orange-500 to-amber-500 shadow-xl mb-6"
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
                  d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99"
                />
              </svg>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl sm:text-5xl font-bold text-(--text-primary) mb-4"
            >
              Rotate PDF Pages
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-lg text-(--text-secondary) mb-8"
            >
              Rotate PDF pages to the correct orientation with ease
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex flex-wrap items-center justify-center gap-4 text-sm"
            >
              {[
                { icon: '🔄', text: 'Rotate Individual' },
                { icon: '⚡', text: 'Rotate All' },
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
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-linear-to-br from-orange-500/10 to-amber-500/10 border border-orange-500/20 mb-4">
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
                  <div className="inline-flex items-center gap-2 px-6 py-3 bg-linear-to-r from-orange-500 to-amber-500 text-white font-semibold rounded-xl hover:from-orange-600 hover:to-amber-600 transition-all duration-300 hover:scale-105 shadow-lg">
                    Select PDF File
                  </div>
                </div>
              </label>

              <p className="text-sm text-(--text-muted) mt-4">
                Upload a PDF to rotate pages 90°, 180°, or 270°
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
              <div className="mb-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-(--text-primary)">
                      {file.name}
                    </h3>
                    <p className="text-sm text-(--text-muted)">
                      {file.pages} pages • {file.rotations.size} page
                      {file.rotations.size !== 1 ? 's' : ''} rotated
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => rotateAll('left')}
                      className="px-4 py-2 border border-(--border) rounded-lg hover:bg-(--surface) transition-colors text-sm font-medium text-(--text-primary)"
                    >
                      <svg
                        className="w-5 h-5 inline mr-1"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M9 15L3 9m0 0l6-6M3 9h12a6 6 0 010 12h-3"
                        />
                      </svg>
                      Rotate All Left
                    </button>
                    <button
                      onClick={() => rotateAll('right')}
                      className="px-4 py-2 border border-(--border) rounded-lg hover:bg-(--surface) transition-colors text-sm font-medium text-(--text-primary)"
                    >
                      Rotate All Right
                      <svg
                        className="w-5 h-5 inline ml-1"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M15 15l6-6m0 0l-6-6m6 6H9a6 6 0 000 12h3"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
                {!ready && !processing && (
                  <button
                    onClick={handleApply}
                    disabled={file.rotations.size === 0}
                    className="w-full px-6 py-3 bg-linear-to-r from-orange-500 to-amber-500 text-white font-semibold rounded-xl hover:from-orange-600 hover:to-amber-600 transition-all duration-300 hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Apply Rotations & Download
                  </button>
                )}
              </div>

              {/* Page Grid */}
              {!processing && !ready && (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 mb-6">
                  {Array.from({ length: file.pages }, (_, i) => i + 1).map(
                    (pageNum) => {
                      const rotation = file.rotations.get(pageNum) || 0;
                      return (
                        <motion.div
                          key={pageNum}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: pageNum * 0.03 }}
                          className="space-y-2"
                        >
                          <div className="aspect-[3/4] rounded-xl border-2 border-(--border) bg-(--surface) flex items-center justify-center overflow-hidden">
                            <motion.div
                              animate={{ rotate: rotation }}
                              transition={{ duration: 0.3 }}
                              className="flex flex-col items-center"
                            >
                              <svg
                                className="w-12 h-12 text-(--text-muted) mb-2"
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
                            </motion.div>
                          </div>
                          <div className="flex gap-2">
                            <button
                              onClick={() => rotatePage(pageNum, 'left')}
                              className="flex-1 p-2 border border-(--border) rounded-lg hover:bg-(--surface) transition-colors"
                              title="Rotate Left 90°"
                            >
                              <svg
                                className="w-5 h-5 mx-auto text-(--text-primary)"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  d="M9 15L3 9m0 0l6-6M3 9h12a6 6 0 010 12h-3"
                                />
                              </svg>
                            </button>
                            <button
                              onClick={() => rotatePage(pageNum, 'right')}
                              className="flex-1 p-2 border border-(--border) rounded-lg hover:bg-(--surface) transition-colors"
                              title="Rotate Right 90°"
                            >
                              <svg
                                className="w-5 h-5 mx-auto text-(--text-primary)"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  d="M15 15l6-6m0 0l-6-6m6 6H9a6 6 0 000 12h3"
                                />
                              </svg>
                            </button>
                          </div>
                          {rotation !== 0 && (
                            <p className="text-xs text-center text-(--primary) font-medium">
                              Rotated {rotation}°
                            </p>
                          )}
                        </motion.div>
                      );
                    },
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
                        Applying rotations...
                      </span>
                      <span className="font-semibold text-(--primary)">
                        {progress}%
                      </span>
                    </div>
                    <div className="h-2 bg-(--background) rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-linear-to-r from-orange-500 to-amber-500"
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
                      <div className="w-12 h-12 rounded-xl bg-linear-to-br from-orange-500/10 to-amber-500/10 border border-orange-500/20 flex items-center justify-center">
                        <svg
                          className="w-6 h-6 text-orange-600"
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
                          {file.rotations.size} page
                          {file.rotations.size !== 1 ? 's' : ''} rotated
                          successfully
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={handleDownload}
                      className="px-6 py-3 bg-linear-to-r from-orange-500 to-amber-500 text-white font-semibold rounded-xl hover:from-orange-600 hover:to-amber-600 transition-all duration-300 hover:scale-105 shadow-lg"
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
              Flexible PDF Rotation
            </h2>
            <p className="text-lg text-(--text-secondary)">
              Fix page orientation quickly and easily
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
                      d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99"
                    />
                  </svg>
                ),
                title: 'Rotate Individual Pages',
                description:
                  'Rotate specific pages left or right by 90° increments with a single click',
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
                      d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z"
                    />
                  </svg>
                ),
                title: 'Batch Rotation',
                description:
                  'Apply the same rotation to all pages at once for documents with consistent orientation',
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
                      d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                ),
                title: 'Live Preview',
                description:
                  'See rotation changes in real-time before applying them to your document',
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
                <div className="w-12 h-12 rounded-xl bg-linear-to-br from-orange-500/10 to-amber-500/10 border border-orange-500/20 flex items-center justify-center text-(--primary) mb-4">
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
