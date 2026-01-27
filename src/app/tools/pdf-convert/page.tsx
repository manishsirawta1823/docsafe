'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

type ConversionType = 'to-pdf' | 'from-pdf';
type TargetFormat = 'word' | 'excel' | 'powerpoint' | 'image' | 'html' | 'text';
type SourceFormat = 'word' | 'excel' | 'powerpoint' | 'image' | 'html';

interface ConversionFile {
  id: string;
  name: string;
  size: number;
  status: 'uploaded' | 'processing' | 'ready' | 'deleted';
  progress?: number;
  outputName?: string;
}

export default function PDFConvertPage() {
  const [dragActive, setDragActive] = useState(false);
  const [conversionType, setConversionType] =
    useState<ConversionType>('from-pdf');
  const [targetFormat, setTargetFormat] = useState<TargetFormat>('word');
  const [sourceFormat, setSourceFormat] = useState<SourceFormat>('word');
  const [files, setFiles] = useState<ConversionFile[]>([]);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const formatOptions = {
    'from-pdf': [
      {
        value: 'word' as TargetFormat,
        label: 'Word Document',
        icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
        ext: '.docx',
      },
      {
        value: 'excel' as TargetFormat,
        label: 'Excel Spreadsheet',
        icon: 'M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z',
        ext: '.xlsx',
      },
      {
        value: 'powerpoint' as TargetFormat,
        label: 'PowerPoint',
        icon: 'M7 4v16M17 4v16M3 8h18M3 12h18M3 16h18',
        ext: '.pptx',
      },
      {
        value: 'image' as TargetFormat,
        label: 'Images (JPG/PNG)',
        icon: 'M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z',
        ext: '.jpg',
      },
      {
        value: 'html' as TargetFormat,
        label: 'HTML',
        icon: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4',
        ext: '.html',
      },
      {
        value: 'text' as TargetFormat,
        label: 'Plain Text',
        icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
        ext: '.txt',
      },
    ],
    'to-pdf': [
      {
        value: 'word' as SourceFormat,
        label: 'Word to PDF',
        icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
        accept: '.doc,.docx',
      },
      {
        value: 'excel' as SourceFormat,
        label: 'Excel to PDF',
        icon: 'M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z',
        accept: '.xls,.xlsx',
      },
      {
        value: 'powerpoint' as SourceFormat,
        label: 'PowerPoint to PDF',
        icon: 'M7 4v16M17 4v16M3 8h18M3 12h18M3 16h18',
        accept: '.ppt,.pptx',
      },
      {
        value: 'image' as SourceFormat,
        label: 'Image to PDF',
        icon: 'M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z',
        accept: '.jpg,.jpeg,.png',
      },
      {
        value: 'html' as SourceFormat,
        label: 'HTML to PDF',
        icon: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4',
        accept: '.html,.htm',
      },
    ],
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

  const handleFiles = (fileList: FileList) => {
    const newFiles: ConversionFile[] = [];

    for (let i = 0; i < fileList.length; i++) {
      const file = fileList[i];
      const newFile: ConversionFile = {
        id: Math.random().toString(36).substr(2, 9),
        name: file.name,
        size: file.size,
        status: 'uploaded',
        progress: 0,
      };
      newFiles.push(newFile);

      // Simulate processing
      setTimeout(() => {
        setFiles((prev) =>
          prev.map((f) =>
            f.id === newFile.id
              ? { ...f, status: 'processing', progress: 50 }
              : f,
          ),
        );
      }, 1000);

      setTimeout(() => {
        const outputExt =
          conversionType === 'from-pdf'
            ? formatOptions['from-pdf'].find((f) => f.value === targetFormat)
                ?.ext || '.docx'
            : '.pdf';
        const outputName = file.name.replace(/\.[^/.]+$/, '') + outputExt;

        setFiles((prev) =>
          prev.map((f) =>
            f.id === newFile.id
              ? { ...f, status: 'ready', progress: 100, outputName }
              : f,
          ),
        );
      }, 3000);
    }

    setFiles([...files, ...newFiles]);
  };

  const handleDelete = (id: string) => {
    setFiles((prev) =>
      prev.map((f) => (f.id === id ? { ...f, status: 'deleted' } : f)),
    );
    setTimeout(() => {
      setFiles((prev) => prev.filter((f) => f.id !== id));
    }, 500);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  const getAcceptedFormats = () => {
    if (conversionType === 'from-pdf') {
      return '.pdf';
    } else {
      return (
        formatOptions['to-pdf'].find((f) => f.value === sourceFormat)?.accept ||
        '*'
      );
    }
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
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800">
              <svg
                className="w-4 h-4 text-green-600 dark:text-green-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                />
              </svg>
              <span className="text-sm font-medium text-green-700 dark:text-green-300">
                PDF Conversion Tool
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-bold text-(--text-primary) tracking-tight">
              Convert PDF Files
            </h1>
            <p className="text-lg text-(--text-secondary) leading-relaxed max-w-2xl">
              Convert PDFs to different formats or create PDFs from other
              document types. High-quality conversion with preserved formatting.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="space-y-10">
          {/* Conversion Type Toggle */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-4"
          >
            <h2 className="text-xl font-bold text-(--text-primary)">
              Conversion Direction
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                onClick={() => setConversionType('from-pdf')}
                className={`p-6 rounded-2xl border-2 transition-all text-left ${
                  conversionType === 'from-pdf'
                    ? 'border-(--primary) bg-(--primary)/5 shadow-md'
                    : 'border-(--border) bg-(--surface) hover:border-(--primary)/50'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                      conversionType === 'from-pdf'
                        ? 'bg-(--primary) text-white'
                        : 'bg-(--surface-subtle) text-(--text-muted)'
                    }`}
                  >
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
                        d="M13 7l5 5m0 0l-5 5m5-5H6"
                      />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3
                      className={`font-bold text-lg mb-2 ${
                        conversionType === 'from-pdf'
                          ? 'text-(--primary)'
                          : 'text-(--text-primary)'
                      }`}
                    >
                      From PDF
                    </h3>
                    <p className="text-sm text-(--text-secondary)">
                      Convert PDF to Word, Excel, Images, and more
                    </p>
                  </div>
                </div>
              </button>

              <button
                onClick={() => setConversionType('to-pdf')}
                className={`p-6 rounded-2xl border-2 transition-all text-left ${
                  conversionType === 'to-pdf'
                    ? 'border-(--primary) bg-(--primary)/5 shadow-md'
                    : 'border-(--border) bg-(--surface) hover:border-(--primary)/50'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                      conversionType === 'to-pdf'
                        ? 'bg-(--primary) text-white'
                        : 'bg-(--surface-subtle) text-(--text-muted)'
                    }`}
                  >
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
                        d="M11 17l-5-5m0 0l5-5m-5 5h12"
                      />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3
                      className={`font-bold text-lg mb-2 ${
                        conversionType === 'to-pdf'
                          ? 'text-(--primary)'
                          : 'text-(--text-primary)'
                      }`}
                    >
                      To PDF
                    </h3>
                    <p className="text-sm text-(--text-secondary)">
                      Convert Word, Excel, Images, and more to PDF
                    </p>
                  </div>
                </div>
              </button>
            </div>
          </motion.div>

          {/* Format Selection */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-4"
          >
            <h2 className="text-xl font-bold text-(--text-primary)">
              {conversionType === 'from-pdf' ? 'Convert To' : 'Convert From'}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {conversionType === 'from-pdf'
                ? formatOptions['from-pdf'].map((format) => (
                    <button
                      key={format.value}
                      onClick={() => setTargetFormat(format.value)}
                      className={`p-4 rounded-xl border-2 transition-all ${
                        targetFormat === format.value
                          ? 'border-(--primary) bg-(--primary)/5 shadow-md'
                          : 'border-(--border) bg-(--surface) hover:border-(--primary)/50'
                      }`}
                    >
                      <div className="flex flex-col items-center gap-2 text-center">
                        <div
                          className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                            targetFormat === format.value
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
                              d={format.icon}
                            />
                          </svg>
                        </div>
                        <span
                          className={`text-sm font-semibold ${
                            targetFormat === format.value
                              ? 'text-(--primary)'
                              : 'text-(--text-primary)'
                          }`}
                        >
                          {format.label}
                        </span>
                      </div>
                    </button>
                  ))
                : formatOptions['to-pdf'].map((format) => (
                    <button
                      key={format.value}
                      onClick={() => setSourceFormat(format.value)}
                      className={`p-4 rounded-xl border-2 transition-all ${
                        sourceFormat === format.value
                          ? 'border-(--primary) bg-(--primary)/5 shadow-md'
                          : 'border-(--border) bg-(--surface) hover:border-(--primary)/50'
                      }`}
                    >
                      <div className="flex flex-col items-center gap-2 text-center">
                        <div
                          className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                            sourceFormat === format.value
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
                              d={format.icon}
                            />
                          </svg>
                        </div>
                        <span
                          className={`text-sm font-semibold ${
                            sourceFormat === format.value
                              ? 'text-(--primary)'
                              : 'text-(--text-primary)'
                          }`}
                        >
                          {format.label}
                        </span>
                      </div>
                    </button>
                  ))}
            </div>
          </motion.div>

          {/* Upload Area */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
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
                accept={getAcceptedFormats()}
                multiple
                onChange={handleChange}
              />
              <label
                htmlFor="file-upload"
                className="flex flex-col items-center justify-center px-8 py-20 sm:py-24 cursor-pointer group"
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="w-20 h-20 rounded-2xl bg-linear-to-br from-green-50 to-green-100 dark:from-green-950/30 dark:to-green-900/30 flex items-center justify-center mb-6 shadow-md group-hover:shadow-lg transition-shadow"
                >
                  <svg
                    className="w-10 h-10 text-green-600 dark:text-green-400"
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
                  Drop your {conversionType === 'from-pdf' ? 'PDF' : 'files'}{' '}
                  here, or click to browse
                </p>
                <p className="text-sm text-(--text-muted) mb-4">
                  Supports files up to 50MB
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

          {/* File Cards */}
          <AnimatePresence mode="popLayout">
            {files.map((file) => (
              <motion.div
                key={file.id}
                initial={{ opacity: 0, scale: 0.96, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: -10 }}
                transition={{ duration: 0.3 }}
                className="rounded-2xl border border-(--border) bg-(--surface) p-6 sm:p-7 shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start justify-between gap-6">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 rounded-xl bg-linear-to-br from-green-50 to-green-100 dark:from-green-950/30 dark:to-green-900/30 flex items-center justify-center flex-shrink-0 shadow-sm">
                        <svg
                          className="w-6 h-6 text-green-600 dark:text-green-400"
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
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-(--text-primary) truncate mb-1.5">
                          {file.name}
                        </p>
                        <div className="flex items-center gap-3 flex-wrap">
                          <span
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold shadow-sm ${
                              file.status === 'uploaded'
                                ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300'
                                : file.status === 'processing'
                                  ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300'
                                  : file.status === 'ready'
                                    ? 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300'
                                    : 'bg-gray-100 text-gray-700 dark:bg-gray-900/40 dark:text-gray-300'
                            }`}
                          >
                            {file.status === 'uploaded' && (
                              <>
                                <svg
                                  className="w-3.5 h-3.5"
                                  fill="currentColor"
                                  viewBox="0 0 20 20"
                                >
                                  <path
                                    fillRule="evenodd"
                                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                    clipRule="evenodd"
                                  />
                                </svg>
                                Uploaded
                              </>
                            )}
                            {file.status === 'processing' && (
                              <>
                                <svg
                                  className="w-3.5 h-3.5 animate-spin"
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
                                Converting
                              </>
                            )}
                            {file.status === 'ready' && (
                              <>
                                <svg
                                  className="w-3.5 h-3.5"
                                  fill="currentColor"
                                  viewBox="0 0 20 20"
                                >
                                  <path
                                    fillRule="evenodd"
                                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                    clipRule="evenodd"
                                  />
                                </svg>
                                Ready
                              </>
                            )}
                          </span>
                          <span className="text-xs text-(--text-muted)">
                            {formatFileSize(file.size)}
                          </span>
                        </div>
                        {file.outputName && file.status === 'ready' && (
                          <p className="text-xs text-(--text-secondary) mt-2">
                            → {file.outputName}
                          </p>
                        )}
                      </div>
                    </div>

                    {file.status === 'processing' &&
                      file.progress !== undefined && (
                        <div className="w-full h-2 bg-(--surface-subtle) rounded-full overflow-hidden shadow-inner">
                          <motion.div
                            className="h-full bg-linear-to-r from-green-500 to-emerald-500 rounded-full"
                            initial={{ width: 0 }}
                            animate={{ width: `${file.progress}%` }}
                            transition={{ duration: 0.4, ease: 'easeOut' }}
                          />
                        </div>
                      )}
                  </div>

                  <div className="flex items-center gap-2">
                    {file.status === 'ready' && (
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="px-5 py-2.5 rounded-xl bg-(--primary) text-white font-semibold hover:bg-(--primary-hover) shadow-md hover:shadow-lg transition-all text-sm"
                      >
                        Download
                      </motion.button>
                    )}
                    {file.status !== 'deleted' && (
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleDelete(file.id)}
                        className="p-2.5 rounded-xl hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
                        aria-label="Delete file"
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
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                          />
                        </svg>
                      </motion.button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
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
                Simple, fast, and secure PDF conversion in 4 steps
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {[
                {
                  step: '1',
                  title: 'Choose Direction',
                  desc: 'Select whether to convert from or to PDF',
                  icon: 'M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4',
                },
                {
                  step: '2',
                  title: 'Select Format',
                  desc: 'Pick your desired output format',
                  icon: 'M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4',
                },
                {
                  step: '3',
                  title: 'Upload & Convert',
                  desc: 'Upload files and automatic conversion begins',
                  icon: 'M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15',
                },
                {
                  step: '4',
                  title: 'Download Result',
                  desc: 'Get converted files, auto-deleted in 10 min',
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
                    <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-linear-to-br from-green-500 to-emerald-600 text-white font-bold flex items-center justify-center text-lg shadow-md">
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
                Common questions about PDF conversion
              </p>
            </div>
            <div className="space-y-3">
              {[
                {
                  q: 'What formats can I convert to/from PDF?',
                  a: 'You can convert PDFs to Word (DOCX), Excel (XLSX), PowerPoint (PPTX), Images (JPG/PNG), HTML, and plain text. You can also create PDFs from these same formats.',
                },
                {
                  q: 'Will my document formatting be preserved?',
                  a: 'We use advanced conversion algorithms to maintain formatting, fonts, images, and layout as closely as possible. However, complex formatting may have minor variations depending on the target format.',
                },
                {
                  q: 'Can I convert multiple files at once?',
                  a: 'Yes! You can upload and convert multiple files simultaneously. Each file is processed independently for faster results.',
                },
                {
                  q: 'What is the file size limit?',
                  a: 'Each file can be up to 50MB. For larger files, we recommend splitting them first or using our compression tool before conversion.',
                },
                {
                  q: 'How long does conversion take?',
                  a: 'Most conversions complete within 10-30 seconds depending on file size and complexity. Larger files or complex documents may take a bit longer.',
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
                  name: 'Split PDF',
                  href: '/tools/pdf-split',
                  icon: 'M8 7h12M8 12h12m-12 5h12M4 7h.01M4 12h.01M4 17h.01',
                  color: 'text-orange-600 dark:text-orange-400',
                  bg: 'bg-orange-50 dark:bg-orange-950/30',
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
