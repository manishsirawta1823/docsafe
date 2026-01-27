'use client';

import { motion } from 'framer-motion';

/* ========================
   DOCSAFE ABOUT PAGE
   Modern, Bold Design
   Inspired by Helium's aesthetic
   ======================== */

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-(--background)">
      {/* ========================
          HERO SECTION
          Dark, bold, modern
          ======================== */}
      <section className="relative bg-gradient-to-b from-black via-zinc-950 to-(--background) overflow-hidden">
        {/* Background glow effects */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-(--primary)/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-(--primary)/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pt-16 pb-24 sm:pt-20 sm:pb-32 lg:pt-24 lg:pb-40">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl"
          >
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white tracking-tight leading-[1.05]">
              About Us
            </h1>
            <p className="mt-6 sm:mt-8 text-lg sm:text-xl md:text-2xl text-zinc-400 leading-relaxed max-w-2xl">
              Privacy meets simplicity. We build document tools that respect
              your data — not the other way around.
            </p>
          </motion.div>

          {/* Visual stat cards */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-12 sm:mt-16 lg:mt-20 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4"
          >
            {[
              { value: '100%', label: 'Privacy Focused' },
              { value: '0', label: 'Files Stored' },
              { value: '15min', label: 'Auto Delete' },
              { value: '∞', label: 'Trust Built' },
            ].map((stat, index) => (
              <div
                key={index}
                className="relative group p-5 sm:p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 hover:border-(--primary)/30 transition-all duration-300"
              >
                <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm sm:text-base text-zinc-500">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ========================
          OUR STORY SECTION
          ======================== */}
      <section className="py-20 sm:py-28 lg:py-36">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start"
          >
            {/* Left column - Title */}
            <motion.div variants={fadeInUp} transition={{ duration: 0.6 }}>
              <span className="inline-block px-4 py-1.5 rounded-full bg-(--primary)/10 text-(--primary) text-sm font-medium mb-6">
                Our Background
              </span>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-(--text-primary) leading-tight">
                Our Story
              </h2>

              {/* Decorative element */}
              <div className="mt-10 hidden lg:block">
                <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden bg-gradient-to-br from-(--primary)/20 via-(--surface) to-(--primary)/5 border border-(--border)">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <svg
                      className="w-32 h-32 text-(--primary)/30"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={0.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
                      />
                    </svg>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-(--surface) to-transparent" />
                </div>
              </div>
            </motion.div>

            {/* Right column - Content */}
            <motion.div
              variants={fadeInUp}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-6"
            >
              <p className="text-lg sm:text-xl text-(--text-secondary) leading-relaxed">
                Teams were spending more time managing tools than doing the work
                they loved. Endless spreadsheets, manual reporting, repetitive
                tasks that drained energy but didn&apos;t move the needle.
              </p>
              <p className="text-lg sm:text-xl text-(--text-secondary) leading-relaxed">
                So we asked: What if working with documents could feel better?
                What if a tool could quietly handle the background work —
                without storing your files or selling your data?
              </p>
              <p className="text-lg sm:text-xl text-(--text-secondary) leading-relaxed">
                That&apos;s how DocSafe started. Not as a flashy product, but as
                a quiet force behind privacy-conscious users who want to work
                faster, with more clarity and less chaos.
              </p>
              <p className="text-lg sm:text-xl text-(--text-primary) font-medium leading-relaxed">
                We&apos;re here for users who want to spend less time worrying
                about privacy — and more time building what matters.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ========================
          WHAT WE BELIEVE
          ======================== */}
      <section className="py-20 sm:py-28 lg:py-36 bg-(--surface)">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
          >
            <motion.div
              variants={fadeInUp}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-(--primary)/10 text-(--primary) text-sm font-medium mb-6">
                Our Values
              </span>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-(--text-primary)">
                What We Believe
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {[
                {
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
                        d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z"
                      />
                    </svg>
                  ),
                  title: 'Simple > Complex',
                  desc: 'We simplify what matters. Every decision aims for clarity and efficiency.',
                },
                {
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
                        d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
                      />
                    </svg>
                  ),
                  title: 'Privacy by Default',
                  desc: "You don't need more data collection. You need tools that work — and then forget.",
                },
                {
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
                        d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
                      />
                    </svg>
                  ),
                  title: 'Build for Impact',
                  desc: 'We design for outcomes — not engagement metrics or time-on-site numbers.',
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group relative p-8 sm:p-10 rounded-3xl bg-(--background) border border-(--border) hover:border-(--primary)/30 transition-all duration-300"
                >
                  <div className="w-16 h-16 rounded-2xl bg-(--primary)/10 text-(--primary) flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    {item.icon}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-(--text-primary) mb-3">
                    {item.title}
                  </h3>
                  <p className="text-(--text-secondary) leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ========================
          HOW WE HANDLE FILES
          ======================== */}
      <section className="py-20 sm:py-28 lg:py-36">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
          >
            <motion.div
              variants={fadeInUp}
              transition={{ duration: 0.6 }}
              className="max-w-3xl mb-16"
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-(--primary)/10 text-(--primary) text-sm font-medium mb-6">
                Our Process
              </span>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-(--text-primary) mb-6">
                How We Handle Your Files
              </h2>
              <p className="text-lg sm:text-xl text-(--text-secondary) leading-relaxed">
                This is the most important thing to understand about DocSafe.
                Your privacy isn&apos;t a feature — it&apos;s the foundation.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {[
                {
                  num: '01',
                  title: 'Upload Temporarily',
                  desc: 'Your document is transferred securely. It exists only as long as needed for processing.',
                },
                {
                  num: '02',
                  title: 'Process Automatically',
                  desc: 'Our systems handle everything without any human involvement or access.',
                },
                {
                  num: '03',
                  title: 'Download Once',
                  desc: 'Get a temporary link to your processed file. It expires automatically.',
                },
                {
                  num: '04',
                  title: 'Delete Forever',
                  desc: 'Files are permanently deleted within 10-15 minutes. No backups, no archives.',
                },
                {
                  num: '05',
                  title: 'No Human Access',
                  desc: 'Your documents are never reviewed, analyzed, or seen by any person.',
                },
                {
                  num: '06',
                  title: 'Zero Tracking',
                  desc: "We don't analyze content, build profiles, or monitor your document activity.",
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className="group p-6 sm:p-8 rounded-2xl bg-(--surface) border border-(--border) hover:border-(--primary)/30 hover:shadow-lg hover:shadow-(--primary)/5 transition-all duration-300"
                >
                  <span className="text-4xl sm:text-5xl font-bold text-(--primary)/20 group-hover:text-(--primary)/40 transition-colors">
                    {item.num}
                  </span>
                  <h3 className="mt-4 text-lg sm:text-xl font-bold text-(--text-primary)">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-(--text-secondary) leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ========================
          WHAT WE DON'T BELIEVE IN
          ======================== */}
      <section className="py-20 sm:py-28 lg:py-36 bg-(--surface)">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
          >
            <motion.div
              variants={fadeInUp}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-red-500/10 text-red-500 text-sm font-medium mb-6">
                Anti-Beliefs
              </span>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-(--text-primary)">
                What We Don&apos;t Believe In
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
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
                  title: 'More data = more value',
                  desc: "We believe more data means more responsibility. That's why we delete everything.",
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
                        d="M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  ),
                  title: 'Every problem = new product',
                  desc: 'Often, one existing tool is enough — it just needs to actually respect your privacy.',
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
                        d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  ),
                  title: 'Busy = Productive',
                  desc: 'We optimize to remove work, not add dashboards to monitor it.',
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="p-8 sm:p-10 rounded-3xl bg-(--background) border border-(--border)"
                >
                  <div className="w-14 h-14 rounded-xl bg-red-500/10 text-red-500 flex items-center justify-center mb-6">
                    {item.icon}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-(--text-primary) mb-3">
                    {item.title}
                  </h3>
                  <p className="text-(--text-secondary) leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ========================
          TESTIMONIAL / QUOTE
          ======================== */}
      <section className="py-20 sm:py-28 lg:py-36 relative overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-(--background) via-(--primary)/5 to-(--background)" />

        <div className="relative max-w-5xl mx-auto px-6 sm:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-(--primary)/10 text-(--primary) mb-8">
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
            </div>
            <blockquote className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-(--text-primary) leading-tight">
              DocSafe does exactly what it says — handles files and then forgets
              them. Super sharp and refreshing to work with.
            </blockquote>
            <div className="mt-10">
              <p className="text-lg font-semibold text-(--text-primary)">
                Privacy-Focused User
              </p>
              <p className="text-(--text-secondary)">
                Someone who actually read our privacy policy
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ========================
          WHO WE'RE FOR
          ======================== */}
      <section className="py-20 sm:py-28 lg:py-36 bg-(--surface)">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
          >
            <motion.div
              variants={fadeInUp}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-(--primary)/10 text-(--primary) text-sm font-medium mb-6">
                Our Users
              </span>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-(--text-primary)">
                Who DocSafe is For
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {[
                {
                  emoji: '🎓',
                  title: 'Students',
                  desc: 'Managing assignments and research papers safely.',
                },
                {
                  emoji: '💼',
                  title: 'Professionals',
                  desc: 'Handling contracts and business files securely.',
                },
                {
                  emoji: '🏢',
                  title: 'Businesses',
                  desc: 'Processing documents with client confidentiality.',
                },
                {
                  emoji: '🔒',
                  title: 'Privacy Advocates',
                  desc: 'Anyone who values control over their data.',
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="text-center p-8 rounded-2xl bg-(--background) border border-(--border) hover:border-(--primary)/30 transition-colors"
                >
                  <span className="text-4xl sm:text-5xl">{item.emoji}</span>
                  <h3 className="mt-4 text-xl font-bold text-(--text-primary)">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-(--text-secondary)">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ========================
          CLOSING CTA
          ======================== */}
      <section className="relative py-24 sm:py-32 lg:py-40 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-(--background) via-black to-black" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-(--primary)/20 rounded-full blur-[150px] pointer-events-none" />

        <div className="relative max-w-5xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
              Your Privacy is
              <br />
              <span className="text-(--primary)">Non-Negotiable</span>
            </h2>
            <p className="mt-6 sm:mt-8 text-lg sm:text-xl text-zinc-400 max-w-2xl mx-auto">
              DocSafe is built to give users control, clarity, and confidence
              when working with documents. No hidden agendas. Just tools that
              work.
            </p>
            <div className="mt-10 sm:mt-12 flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/tools"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-(--primary) hover:bg-(--primary-hover) text-white font-semibold rounded-xl transition-colors"
              >
                Explore Tools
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
                    d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                  />
                </svg>
              </a>
              <a
                href="/privacy"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl border border-white/10 transition-colors"
              >
                Read Privacy Policy
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
