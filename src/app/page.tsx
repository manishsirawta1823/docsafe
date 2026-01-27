'use client';

import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText,
  Merge,
  Scissors,
  RefreshCw,
  Shield,
  Zap,
  Lock,
  Check,
  Upload,
  Download,
  Clock,
  ArrowRight,
  FileType,
  Edit3,
  Minimize2,
  FileImage,
  Image as ImageIcon,
  Sparkles,
  Eye,
  Trash2,
  Star,
  ChevronDown,
  Crown,
  Users,
  Infinity,
  HelpCircle,
  Quote,
  ArrowLeft,
} from 'lucide-react';

const fadeInUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
};

const fadeIn = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

const staggerContainer = {
  initial: {},
  whileInView: {
    transition: {
      staggerChildren: 0.08,
    },
  },
  viewport: { once: true },
};

export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-neutral-950">
      {/* Hero Section - Split Layout */}
      <section className="relative pt-32 pb-24 px-6 lg:px-8 overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-50/50 via-white to-white dark:from-emerald-950/20 dark:via-neutral-950 dark:to-neutral-950" />

        {/* Radial gradient accent */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-radial from-emerald-400/20 via-transparent to-transparent blur-3xl dark:from-emerald-500/20" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left: Content */}
            <motion.div {...fadeInUp}>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-100 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-900 rounded-full mb-6">
                <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span className="text-sm font-medium text-emerald-700 dark:text-emerald-300">
                  Trusted by 50,000+ users worldwide
                </span>
              </div>

              <h1 className="text-5xl lg:text-7xl font-bold text-neutral-900 dark:text-white mb-6 tracking-tight leading-[1.1]">
                Transform, Edit & <br />
                <span className="bg-gradient-to-r from-emerald-600 to-teal-600 dark:from-emerald-400 dark:to-teal-400 bg-clip-text text-transparent">
                  Secure Documents
                </span>
              </h1>

              <p className="text-xl text-neutral-600 dark:text-neutral-300 mb-10 leading-relaxed max-w-xl">
                Professional-grade document tools. Compress PDFs, convert files,
                merge documents—all processed securely in your browser with
                automatic deletion.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <a
                  href="#tools"
                  className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-semibold rounded-xl transition-all hover:shadow-xl hover:shadow-emerald-500/25 hover:scale-[1.02]"
                >
                  Get Started Free
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
                <a
                  href="#how-it-works"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-neutral-300 dark:border-neutral-700 text-neutral-900 dark:text-white font-semibold rounded-xl hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-all"
                >
                  See How It Works
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-6 text-sm">
                <div className="flex items-center gap-2 text-neutral-600 dark:text-neutral-400">
                  <div className="w-5 h-5 bg-emerald-100 dark:bg-emerald-950/50 rounded-full flex items-center justify-center">
                    <Check className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <span className="font-medium">No signup required</span>
                </div>
                <div className="flex items-center gap-2 text-neutral-600 dark:text-neutral-400">
                  <div className="w-5 h-5 bg-emerald-100 dark:bg-emerald-950/50 rounded-full flex items-center justify-center">
                    <Check className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <span className="font-medium">100% secure & private</span>
                </div>
                <div className="flex items-center gap-2 text-neutral-600 dark:text-neutral-400">
                  <div className="w-5 h-5 bg-emerald-100 dark:bg-emerald-950/50 rounded-full flex items-center justify-center">
                    <Check className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <span className="font-medium">Files auto-deleted</span>
                </div>
              </div>
            </motion.div>

            {/* Right: Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div className="relative aspect-square">
                {/* Glow effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-400/30 to-teal-400/30 dark:from-emerald-600/20 dark:to-teal-600/20 blur-3xl" />

                {/* Abstract document cards */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    animate={{ y: [0, -10, 0], rotate: [6, 8, 6] }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="absolute top-0 right-12 w-48 h-64 bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-900/40 dark:to-blue-800/40 rounded-2xl shadow-2xl backdrop-blur-sm border border-blue-200/50 dark:border-blue-700/50 transform rotate-6"
                  >
                    <div className="absolute inset-0 bg-grid-white/10 [mask-image:linear-gradient(0deg,transparent,black)]" />
                  </motion.div>
                  <motion.div
                    animate={{ y: [0, 10, 0], rotate: [-6, -8, -6] }}
                    transition={{
                      duration: 5,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="absolute top-12 left-8 w-48 h-64 bg-gradient-to-br from-purple-100 to-purple-200 dark:from-purple-900/40 dark:to-purple-800/40 rounded-2xl shadow-2xl backdrop-blur-sm border border-purple-200/50 dark:border-purple-700/50 transform -rotate-6"
                  >
                    <div className="absolute inset-0 bg-grid-white/10 [mask-image:linear-gradient(0deg,transparent,black)]" />
                  </motion.div>
                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{
                      duration: 4.5,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="relative z-10 w-56 h-72 bg-gradient-to-br from-emerald-500 to-teal-500 dark:from-emerald-600 dark:to-teal-600 rounded-2xl shadow-2xl flex items-center justify-center border border-emerald-400/50 dark:border-emerald-500/50"
                  >
                    <div className="absolute inset-0 bg-grid-white/20 [mask-image:linear-gradient(0deg,transparent,black)]" />
                    <FileText className="w-20 h-20 text-white drop-shadow-2xl relative z-10" />
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-6 lg:px-8 bg-white dark:bg-neutral-950 border-y border-neutral-200 dark:border-neutral-800">
        <div className="max-w-6xl mx-auto">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {[
              { value: '2M+', label: 'Files Processed', icon: FileText },
              { value: '50K+', label: 'Active Users', icon: Sparkles },
              { value: '100%', label: 'Secure & Private', icon: Shield },
              { value: '30min', label: 'Auto-Delete Time', icon: Clock },
            ].map((stat) => (
              <motion.div
                key={stat.label}
                variants={fadeInUp}
                className="text-center"
              >
                <stat.icon className="w-6 h-6 text-emerald-600 dark:text-emerald-400 mx-auto mb-3" />
                <div className="text-3xl lg:text-4xl font-bold text-neutral-900 dark:text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-neutral-600 dark:text-neutral-400">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Tool Categories */}
      <section className="py-24 px-6 lg:px-8 bg-white dark:bg-neutral-950">
        <div className="max-w-6xl mx-auto">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <div className="inline-block px-4 py-1.5 bg-emerald-100 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-900 rounded-full mb-4">
              <span className="text-sm font-semibold text-emerald-700 dark:text-emerald-300 uppercase tracking-wide">
                Tools
              </span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-neutral-900 dark:text-white mb-4">
              What would you like to do?
            </h2>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
              Choose from our most popular document operations—all free, fast,
              and secure
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            className="grid md:grid-cols-3 gap-6"
          >
            {[
              {
                icon: FileType,
                title: 'Convert PDF',
                description:
                  'Transform PDFs to Word, Excel, JPG and back. Lightning-fast conversion with perfect formatting.',
                gradient:
                  'from-blue-50 to-cyan-50 dark:from-blue-950/30 dark:to-cyan-950/30',
                iconColor: 'text-blue-600 dark:text-blue-400',
                tools: '8 tools',
              },
              {
                icon: Edit3,
                title: 'Edit & Organize',
                description:
                  'Merge multiple PDFs, split documents, rearrange pages, and remove unwanted content.',
                gradient:
                  'from-purple-50 to-pink-50 dark:from-purple-950/30 dark:to-pink-950/30',
                iconColor: 'text-purple-600 dark:text-purple-400',
                tools: '5 tools',
              },
              {
                icon: Minimize2,
                title: 'Compress & Optimize',
                description:
                  'Reduce file size by up to 90% without losing quality. Perfect for emails and uploads.',
                gradient:
                  'from-emerald-50 to-teal-50 dark:from-emerald-950/30 dark:to-teal-950/30',
                iconColor: 'text-emerald-600 dark:text-emerald-400',
                tools: '3 tools',
              },
            ].map((category, index) => (
              <motion.a
                key={category.title}
                href="#tools"
                variants={fadeInUp}
                className={`group relative p-8 bg-gradient-to-br ${category.gradient} rounded-2xl border border-neutral-200 dark:border-neutral-700 hover:shadow-2xl hover:scale-[1.02] transition-all cursor-pointer overflow-hidden`}
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white/50 to-transparent dark:from-white/5 rounded-full blur-2xl" />
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`p-3 bg-white dark:bg-neutral-900 rounded-xl shadow-sm ${category.iconColor}`}
                    >
                      <category.icon className="w-7 h-7" />
                    </div>
                    <span className="text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                      {category.tools}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-neutral-900 dark:text-white mb-3">
                    {category.title}
                  </h3>
                  <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4">
                    {category.description}
                  </p>
                  <div className="flex items-center gap-2 text-sm font-semibold text-neutral-900 dark:text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    Explore tools
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Popular Tools Grid */}
      <section
        id="tools"
        className="py-24 px-6 lg:px-8 bg-neutral-50 dark:bg-neutral-900"
      >
        <div className="max-w-6xl mx-auto">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <div className="inline-block px-4 py-1.5 bg-emerald-100 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-900 rounded-full mb-4">
              <span className="text-sm font-semibold text-emerald-700 dark:text-emerald-300 uppercase tracking-wide">
                Popular Tools
              </span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-neutral-900 dark:text-white mb-4">
              Most Used Tools
            </h2>
            <p className="text-lg text-neutral-600 dark:text-neutral-400">
              Tried and trusted by thousands of users every day
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {[
              {
                icon: Minimize2,
                title: 'Compress PDF',
                description: 'Reduce PDF size by up to 90%',
                color: 'text-blue-600 dark:text-blue-400',
                bgColor: 'bg-blue-100 dark:bg-blue-950/50',
                badge: 'Popular',
              },
              {
                icon: Merge,
                title: 'Merge PDF',
                description: 'Combine multiple PDFs into one',
                color: 'text-purple-600 dark:text-purple-400',
                bgColor: 'bg-purple-100 dark:bg-purple-950/50',
                badge: 'Hot',
              },
              {
                icon: Scissors,
                title: 'Split PDF',
                description: 'Extract pages from PDF',
                color: 'text-orange-600 dark:text-orange-400',
                bgColor: 'bg-orange-100 dark:bg-orange-950/50',
              },
              {
                icon: FileType,
                title: 'PDF to Word',
                description: 'Convert PDF to editable DOCX',
                color: 'text-emerald-600 dark:text-emerald-400',
                bgColor: 'bg-emerald-100 dark:bg-emerald-950/50',
                badge: 'New',
              },
              {
                icon: FileImage,
                title: 'JPG to PDF',
                description: 'Convert images to PDF format',
                color: 'text-pink-600 dark:text-pink-400',
                bgColor: 'bg-pink-100 dark:bg-pink-950/50',
              },
              {
                icon: ImageIcon,
                title: 'Compress JPG',
                description: 'Reduce image file size',
                color: 'text-cyan-600 dark:text-cyan-400',
                bgColor: 'bg-cyan-100 dark:bg-cyan-950/50',
              },
              {
                icon: RefreshCw,
                title: 'Rotate PDF',
                description: 'Rotate pages in any direction',
                color: 'text-indigo-600 dark:text-indigo-400',
                bgColor: 'bg-indigo-100 dark:bg-indigo-950/50',
              },
              {
                icon: Trash2,
                title: 'Remove PDF Pages',
                description: 'Delete unwanted pages',
                color: 'text-red-600 dark:text-red-400',
                bgColor: 'bg-red-100 dark:bg-red-950/50',
              },
              {
                icon: ImageIcon,
                title: 'PDF to JPG',
                description: 'Convert PDF pages to images',
                color: 'text-teal-600 dark:text-teal-400',
                bgColor: 'bg-teal-100 dark:bg-teal-950/50',
              },
            ].map((tool) => (
              <motion.a
                key={tool.title}
                href="#"
                variants={fadeInUp}
                className="group relative p-6 bg-white dark:bg-neutral-800 rounded-2xl border-2 border-neutral-200 dark:border-neutral-700 hover:border-emerald-500 dark:hover:border-emerald-500 hover:shadow-xl transition-all overflow-hidden"
              >
                {tool.badge && (
                  <div className="absolute top-3 right-3 px-2 py-1 bg-emerald-100 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-900 rounded-md">
                    <span className="text-xs font-bold text-emerald-700 dark:text-emerald-300">
                      {tool.badge}
                    </span>
                  </div>
                )}
                <div className="flex items-start justify-between mb-4">
                  <div
                    className={`p-3 ${tool.bgColor} rounded-xl ${tool.color} group-hover:scale-110 transition-transform`}
                  >
                    <tool.icon className="w-6 h-6" />
                  </div>
                  <ArrowRight className="w-5 h-5 text-neutral-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-2">
                  {tool.title}
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {tool.description}
                </p>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Trust & Security */}
      <section
        id="security"
        className="py-24 px-6 lg:px-8 bg-white dark:bg-neutral-950"
      >
        <div className="max-w-5xl mx-auto">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <div className="inline-block px-4 py-1.5 bg-emerald-100 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-900 rounded-full mb-4">
              <span className="text-sm font-semibold text-emerald-700 dark:text-emerald-300 uppercase tracking-wide">
                Security & Privacy
              </span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-neutral-900 dark:text-white mb-4">
              Your files are 100% secure
            </h2>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
              We take privacy seriously. Your documents are encrypted, processed
              instantly, and permanently deleted within 30 minutes.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            className="grid md:grid-cols-2 gap-6"
          >
            {[
              {
                icon: Lock,
                title: '256-bit SSL Encryption',
                description:
                  'All files are transmitted using bank-grade 256-bit SSL encryption. Your documents are protected during upload, processing, and download.',
              },
              {
                icon: Clock,
                title: 'Auto-Delete in 30 Minutes',
                description:
                  'Files are automatically and permanently deleted from our servers within 30 minutes of processing. No exceptions, no manual steps required.',
              },
              {
                icon: Trash2,
                title: 'Zero File Storage',
                description:
                  "We don't store your files. Everything is processed in real-time and immediately removed from our servers after processing.",
              },
              {
                icon: Eye,
                title: 'No Human Access',
                description:
                  'Your files are processed by automated systems only. No employee or third party will ever have access to your documents.',
              },
            ].map((item) => (
              <motion.div
                key={item.title}
                variants={fadeInUp}
                className="relative group p-8 bg-gradient-to-br from-neutral-50 to-white dark:from-neutral-900 dark:to-neutral-800 rounded-2xl border-2 border-neutral-200 dark:border-neutral-700 hover:border-emerald-500 dark:hover:border-emerald-500 transition-all hover:shadow-xl"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-emerald-500/10 to-transparent rounded-full blur-2xl" />
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-950/50 rounded-xl flex items-center justify-center mb-5">
                    <item.icon className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-3">
                    {item.title}
                  </h3>
                  <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section
        id="how-it-works"
        className="py-24 px-6 lg:px-8 bg-neutral-50 dark:bg-neutral-900"
      >
        <div className="max-w-5xl mx-auto">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <div className="inline-block px-4 py-1.5 bg-emerald-100 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-900 rounded-full mb-4">
              <span className="text-sm font-semibold text-emerald-700 dark:text-emerald-300 uppercase tracking-wide">
                Process
              </span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-neutral-900 dark:text-white mb-4">
              How it works
            </h2>
            <p className="text-lg text-neutral-600 dark:text-neutral-400">
              Simple, fast, and secure document processing in 4 easy steps
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            className="grid md:grid-cols-4 gap-8"
          >
            {[
              {
                step: '01',
                icon: Upload,
                title: 'Upload Document',
                description: 'Select or drag & drop your file',
              },
              {
                step: '02',
                icon: Sparkles,
                title: 'Choose Tool',
                description: 'Pick operation you need',
              },
              {
                step: '03',
                icon: Download,
                title: 'Download Result',
                description: 'Get your processed file instantly',
              },
              {
                step: '04',
                icon: Trash2,
                title: 'Auto-Delete',
                description: 'File removed within 30 min',
              },
            ].map((step, index) => (
              <motion.div
                key={step.step}
                variants={fadeInUp}
                className="relative text-center"
              >
                <div className="relative mb-6">
                  <div className="w-20 h-20 mx-auto bg-gradient-to-br from-emerald-600 to-teal-600 dark:from-emerald-500 dark:to-teal-500 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/25">
                    <step.icon className="w-9 h-9 text-white" />
                  </div>
                  {index < 3 && (
                    <div className="hidden md:block absolute top-10 left-[calc(50%+2.5rem)] w-[calc(100%-2.5rem)] h-0.5 bg-gradient-to-r from-emerald-200 to-emerald-100 dark:from-emerald-800 dark:to-emerald-900" />
                  )}
                </div>
                <div className="inline-block px-3 py-1 bg-emerald-100 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-900 rounded-full mb-3">
                  <span className="text-xs font-bold text-emerald-700 dark:text-emerald-300 uppercase tracking-wider">
                    Step {step.step}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="relative py-32 px-6 lg:px-8 bg-gradient-to-b from-white via-neutral-50 to-white dark:from-neutral-950 dark:via-neutral-900 dark:to-neutral-950 overflow-hidden">
        {/* Decorative dots pattern */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-40 left-20 w-2 h-2 bg-pink-400 rounded-full" />
          <div className="absolute top-52 left-32 w-2 h-2 bg-pink-300 rounded-full" />
          <div className="absolute top-48 left-44 w-2 h-2 bg-pink-200 rounded-full" />
          <div className="absolute bottom-40 right-24 w-2 h-2 bg-pink-400 rounded-full" />
          <div className="absolute bottom-52 right-36 w-2 h-2 bg-pink-300 rounded-full" />
          <div className="absolute bottom-48 right-48 w-2 h-2 bg-pink-200 rounded-full" />
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          {/* Header */}
          <motion.div {...fadeInUp} className="text-center mb-20">
            <h2 className="text-4xl lg:text-6xl font-bold text-neutral-900 dark:text-white mb-4">
              Trusted by Professionals
              <br />& Business Owners
            </h2>
          </motion.div>

          {/* Testimonial Carousel Container */}
          <div className="relative">
            {/* Floating Avatars */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="absolute top-0 left-0 w-20 h-20 lg:w-24 lg:h-24 rounded-full overflow-hidden shadow-xl border-4 border-white dark:border-neutral-800 bg-gradient-to-br from-blue-400 to-blue-600"
            >
              <div className="w-full h-full flex items-center justify-center text-white font-bold text-2xl">
                ET
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="absolute top-20 right-12 w-16 h-16 lg:w-20 lg:h-20 rounded-full overflow-hidden shadow-xl border-4 border-white dark:border-neutral-800 bg-gradient-to-br from-purple-400 to-purple-600"
            >
              <div className="w-full h-full flex items-center justify-center text-white font-bold text-lg">
                MR
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="absolute top-1/3 right-0 w-18 h-18 lg:w-22 lg:h-22 rounded-full overflow-hidden shadow-xl border-4 border-white dark:border-neutral-800 bg-gradient-to-br from-teal-400 to-teal-600"
            >
              <div className="w-full h-full flex items-center justify-center text-white font-bold text-lg">
                DK
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="absolute bottom-20 left-8 w-18 h-18 lg:w-22 lg:h-22 rounded-full overflow-hidden shadow-xl border-4 border-white dark:border-neutral-800 bg-gradient-to-br from-orange-400 to-orange-600"
            >
              <div className="w-full h-full flex items-center justify-center text-white font-bold text-lg">
                LA
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="absolute bottom-32 right-16 w-16 h-16 lg:w-20 lg:h-20 rounded-full overflow-hidden shadow-xl border-4 border-white dark:border-neutral-800 bg-gradient-to-br from-pink-400 to-pink-600"
            >
              <div className="w-full h-full flex items-center justify-center text-white font-bold text-lg">
                JW
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="absolute bottom-0 left-1/2 -translate-x-1/2 w-14 h-14 lg:w-16 lg:h-16 rounded-full overflow-hidden shadow-xl border-4 border-emerald-500 dark:border-emerald-600 bg-gradient-to-br from-emerald-400 to-emerald-600"
            >
              <div className="w-full h-full flex items-center justify-center text-white font-bold">
                SC
              </div>
            </motion.div>

            {/* Central Testimonial Card */}
            <motion.div
              {...fadeInUp}
              className="max-w-3xl mx-auto px-4 lg:px-20"
            >
              <div className="relative p-12 lg:p-16 bg-white dark:bg-neutral-900 rounded-3xl shadow-2xl border border-neutral-200 dark:border-neutral-800">
                {/* Quote Icon */}
                <div className="absolute -top-6 left-12 w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-full flex items-center justify-center shadow-lg">
                  <Quote className="w-6 h-6 text-white" />
                </div>

                {/* Testimonial Content */}
                <div className="text-center">
                  <blockquote className="text-xl lg:text-2xl text-neutral-700 dark:text-neutral-300 mb-8 leading-relaxed">
                    "No other document platform allows people to start for free
                    and process their files as their business grows. More
                    importantly, DocSafe doesn't charge you a portion of your
                    resources as your usage grows!"
                  </blockquote>

                  {/* Author */}
                  <div className="flex flex-col items-center">
                    <h4 className="text-lg font-bold text-neutral-900 dark:text-white">
                      - Sarah Chen
                    </h4>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400">
                      (CEO)
                    </p>
                  </div>
                </div>
              </div>

              {/* Navigation Arrows */}
              <div className="flex items-center justify-center gap-4 mt-8">
                <button className="w-12 h-12 bg-white dark:bg-neutral-800 border-2 border-neutral-300 dark:border-neutral-700 rounded-full flex items-center justify-center hover:border-emerald-500 dark:hover:border-emerald-500 transition-all hover:shadow-lg group">
                  <ArrowLeft className="w-5 h-5 text-neutral-600 dark:text-neutral-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors" />
                </button>
                <button className="w-12 h-12 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-full flex items-center justify-center hover:from-emerald-500 hover:to-teal-500 transition-all shadow-lg hover:shadow-xl group">
                  <ArrowRight className="w-5 h-5 text-white" />
                </button>
              </div>
            </motion.div>
          </div>

          {/* Trust Indicators */}
          <motion.div
            {...fadeInUp}
            className="mt-24 pt-16 border-t border-neutral-200 dark:border-neutral-800"
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[
                { value: '4.9/5', label: 'Average Rating' },
                { value: '50K+', label: 'Happy Users' },
                { value: '2M+', label: 'Files Processed' },
                { value: '99.9%', label: 'Uptime' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-neutral-600 dark:text-neutral-400">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-24 px-6 lg:px-8 bg-neutral-50 dark:bg-neutral-900">
        <div className="max-w-6xl mx-auto">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <div className="inline-block px-4 py-1.5 bg-emerald-100 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-900 rounded-full mb-4">
              <span className="text-sm font-semibold text-emerald-700 dark:text-emerald-300 uppercase tracking-wide">
                Pricing
              </span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-neutral-900 dark:text-white mb-4">
              Choose your plan
            </h2>
            <p className="text-lg text-neutral-600 dark:text-neutral-400">
              Free for everyone, premium for power users
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            className="grid md:grid-cols-3 gap-6"
          >
            {[
              {
                name: 'Free',
                price: '$0',
                period: 'forever',
                description: 'Perfect for occasional use',
                features: [
                  'All basic tools',
                  '10 files per day',
                  'Max 10MB file size',
                  'Standard processing speed',
                  'Auto-delete in 30 min',
                ],
                icon: Users,
                popular: false,
                cta: 'Get Started',
              },
              {
                name: 'Pro',
                price: '$9.99',
                period: 'per month',
                description: 'For professionals and teams',
                features: [
                  'All tools + advanced features',
                  'Unlimited files',
                  'Max 100MB file size',
                  'Priority processing',
                  'No ads',
                  'Batch processing',
                  'API access',
                ],
                icon: Crown,
                popular: true,
                cta: 'Start Free Trial',
              },
              {
                name: 'Enterprise',
                price: 'Custom',
                period: 'contact us',
                description: 'For large organizations',
                features: [
                  'Everything in Pro',
                  'Unlimited file size',
                  'Dedicated support',
                  'Custom integrations',
                  'SLA guarantee',
                  'Advanced security',
                  'Team management',
                ],
                icon: Infinity,
                popular: false,
                cta: 'Contact Sales',
              },
            ].map((plan) => (
              <motion.div
                key={plan.name}
                variants={fadeInUp}
                className={`relative p-8 bg-white dark:bg-neutral-800 rounded-2xl border-2 ${
                  plan.popular
                    ? 'border-emerald-500 dark:border-emerald-500 shadow-xl shadow-emerald-500/20'
                    : 'border-neutral-200 dark:border-neutral-700'
                } transition-all hover:shadow-xl`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-xs font-bold rounded-full">
                    MOST POPULAR
                  </div>
                )}
                <div className="text-center mb-6">
                  <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center">
                    <plan.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-neutral-900 dark:text-white mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-4">
                    {plan.description}
                  </p>
                  <div className="mb-2">
                    <span className="text-4xl font-bold text-neutral-900 dark:text-white">
                      {plan.price}
                    </span>
                  </div>
                  <p className="text-sm text-neutral-500 dark:text-neutral-500">
                    {plan.period}
                  </p>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm text-neutral-700 dark:text-neutral-300"
                    >
                      <Check className="w-5 h-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#"
                  className={`block text-center py-3 px-6 rounded-xl font-bold transition-all ${
                    plan.popular
                      ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white hover:from-emerald-500 hover:to-teal-500 shadow-lg shadow-emerald-500/25'
                      : 'bg-neutral-100 dark:bg-neutral-700 text-neutral-900 dark:text-white hover:bg-neutral-200 dark:hover:bg-neutral-600'
                  }`}
                >
                  {plan.cta}
                </a>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 px-6 lg:px-8 bg-neutral-50 dark:bg-neutral-900">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeInUp} className="text-center mb-20">
            <div className="inline-block px-4 py-1.5 bg-emerald-100 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-900 rounded-full mb-6">
              <span className="text-sm font-semibold text-emerald-700 dark:text-emerald-300 uppercase tracking-wide">
                FAQ
              </span>
            </div>
            <h2 className="text-4xl lg:text-6xl font-bold text-neutral-900 dark:text-white mb-6">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-neutral-600 dark:text-neutral-400 max-w-3xl mx-auto">
              Get answers to common questions about DocSafe and how it can help
              you process documents securely
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left Column - Have Questions */}
            <motion.div {...fadeInUp} className="lg:sticky lg:top-24">
              <div className="p-8 lg:p-12 bg-white dark:bg-neutral-800 rounded-3xl border border-neutral-200 dark:border-neutral-700">
                <div className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 mb-4 uppercase tracking-wider">
                  Need Help?
                </div>
                <h3 className="text-3xl lg:text-4xl font-bold text-neutral-900 dark:text-white mb-6">
                  Have Any Questions?
                </h3>
                <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed mb-8">
                  Can't find the answer you're looking for? Our friendly support
                  team is here to help. Reach out to us and we'll get back to
                  you as soon as possible.
                </p>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold rounded-xl hover:from-emerald-500 hover:to-teal-500 transition-all shadow-lg shadow-emerald-500/25 hover:shadow-xl hover:scale-[1.02]"
                >
                  Contact Us
                  <ArrowRight className="w-5 h-5" />
                </a>
              </div>
            </motion.div>

            {/* Right Column - FAQ Accordion */}
            <motion.div
              variants={staggerContainer}
              initial="initial"
              whileInView="whileInView"
              className="space-y-4"
            >
              {[
                {
                  question: 'Is DocSafe really free to use?',
                  answer:
                    'Yes! DocSafe is completely free for basic use. You can process up to 10 files per day with a maximum file size of 10MB. For unlimited access and advanced features, check out our Pro plan.',
                  defaultOpen: true,
                },
                {
                  question: 'How secure are my files?',
                  answer:
                    'Your files are transmitted using 256-bit SSL encryption and are automatically deleted from our servers within 30 minutes of processing. We never store your files and no human has access to them.',
                  defaultOpen: false,
                },
                {
                  question: 'What file formats do you support?',
                  answer:
                    'We support PDF, Word (DOC/DOCX), Excel, PowerPoint, JPG, PNG, GIF, and many other common document and image formats. New formats are added regularly based on user feedback.',
                  defaultOpen: false,
                },
                {
                  question: 'Do I need to create an account?',
                  answer:
                    'No account is required for basic use! Simply upload your file, process it, and download the result. However, creating a free account gives you access to file history and additional features.',
                  defaultOpen: false,
                },
                {
                  question: 'What happens to my files after processing?',
                  answer:
                    'All files are automatically and permanently deleted from our servers within 30 minutes of processing. You can also manually delete your files immediately after downloading if you prefer.',
                  defaultOpen: false,
                },
                {
                  question: 'Can I process multiple files at once?',
                  answer:
                    'Yes! Free users can process one file at a time, while Pro users have access to batch processing, allowing you to process multiple files simultaneously for increased productivity.',
                  defaultOpen: false,
                },
                {
                  question: 'Is there a file size limit?',
                  answer:
                    'Free users can process files up to 10MB in size. Pro users can handle files up to 100MB, and Enterprise users have no file size restrictions.',
                  defaultOpen: false,
                },
                {
                  question: 'Do you offer refunds?',
                  answer:
                    "Yes! We offer a 30-day money-back guarantee on all paid plans. If you're not satisfied with DocSafe, simply contact our support team for a full refund within 30 days of purchase.",
                  defaultOpen: false,
                },
              ].map((faq, index) => (
                <motion.details
                  key={index}
                  variants={fadeInUp}
                  className="group"
                  open={faq.defaultOpen}
                >
                  <summary className="flex items-center gap-4 p-6 bg-white dark:bg-neutral-800 rounded-2xl border-2 border-neutral-200 dark:border-neutral-700 hover:border-emerald-500 dark:hover:border-emerald-500 cursor-pointer list-none transition-all group-open:border-emerald-500 dark:group-open:border-emerald-500 hover:shadow-lg group-open:shadow-lg">
                    <div className="flex-shrink-0 w-10 h-10 bg-neutral-100 dark:bg-neutral-700 rounded-full flex items-center justify-center group-hover:bg-emerald-100 dark:group-hover:bg-emerald-950/50 group-hover:scale-110 transition-all">
                      <HelpCircle className="w-5 h-5 text-neutral-600 dark:text-neutral-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors" />
                    </div>
                    <span className="flex-1 font-bold text-base lg:text-lg text-neutral-900 dark:text-white">
                      {faq.question}
                    </span>
                    <div className="flex-shrink-0 w-8 h-8 bg-neutral-100 dark:bg-neutral-700 rounded-full flex items-center justify-center group-hover:bg-emerald-500 group-open:bg-emerald-500 transition-all group-hover:scale-110">
                      <ChevronDown className="w-5 h-5 text-neutral-600 dark:text-neutral-400 group-hover:text-white group-open:text-white group-open:rotate-180 transition-all duration-300" />
                    </div>
                  </summary>
                  <motion.div
                    initial={false}
                    animate={{
                      height: 'auto',
                      opacity: 1,
                      transition: {
                        duration: 0.4,
                        ease: [0.04, 0.62, 0.23, 0.98],
                      },
                    }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 pt-4 pl-20">
                      <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                </motion.details>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-6 lg:px-8 bg-white dark:bg-neutral-950">
        <motion.div
          {...fadeInUp}
          className="max-w-4xl mx-auto text-center relative overflow-hidden rounded-3xl"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-600 via-teal-600 to-emerald-700 dark:from-emerald-700 dark:via-teal-700 dark:to-emerald-800" />
          <div className="absolute inset-0 bg-grid-white/10" />
          <div className="relative z-10 p-12 lg:p-20">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full mb-6">
              <Sparkles className="w-4 h-4 text-white" />
              <span className="text-sm font-semibold text-white">
                Join 50,000+ happy users
              </span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
              Ready to transform your documents?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              No signup required. All tools are free and ready to use. Start
              processing your documents securely now.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#tools"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-emerald-600 font-bold rounded-xl hover:bg-neutral-50 transition-all hover:shadow-xl hover:scale-[1.02]"
              >
                Get Started Free
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-white/30 backdrop-blur-sm text-white font-bold rounded-xl hover:bg-white/10 transition-all"
              >
                Learn More
              </a>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
