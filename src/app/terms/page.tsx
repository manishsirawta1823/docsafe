'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function TermsPage() {
  const lastUpdated = 'January 17, 2026';

  return (
    <div className="min-h-screen bg-(--background)">
      {/* Hero Section */}
      <section className="bg-(--background) border-b border-(--border)">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-center space-y-6"
          >
            {/* Breadcrumb */}
            <div className="flex items-center justify-center gap-2 text-sm text-(--text-muted)">
              <Link
                href="/"
                className="hover:text-(--primary) transition-colors"
              >
                Home
              </Link>
              <span>/</span>
              <span className="text-(--text-secondary)">
                Terms of Service
              </span>
            </div>

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-(--primary-light) border border-(--primary)/20">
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
              <span className="text-sm font-medium text-(--primary)">
                Legal
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-(--text-primary) tracking-tight">
              Terms of Service
            </h1>

            <p className="text-lg text-(--text-secondary) max-w-2xl mx-auto">
              Last updated: {lastUpdated}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="prose prose-slate dark:prose-invert max-w-none">
          {/* Introduction */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-12 p-6 rounded-xl bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800"
          >
            <h2 className="text-2xl font-bold text-(--text-primary) mb-4 mt-0">
              Welcome to DocSafe
            </h2>
            <p className="text-(--text-secondary) leading-relaxed mb-0">
              These Terms of Service ("Terms") govern your access to and use of
              DocSafe's website and services. By accessing or using our
              services, you agree to be bound by these Terms. If you do not
              agree with these Terms, please do not use our services.
            </p>
          </motion.section>

          {/* Section 1 */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mb-10"
          >
            <h2 className="text-2xl font-bold text-(--text-primary) mb-4 flex items-center gap-3">
              <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-(--primary) text-white text-sm font-bold">
                1
              </span>
              Acceptance of Terms
            </h2>
            <div className="space-y-4 text-(--text-secondary) leading-relaxed ml-11">
              <p>
                By using DocSafe, you acknowledge that you have read,
                understood, and agree to be bound by these Terms and our Privacy
                Policy. These Terms apply to all visitors, users, and others who
                access or use our services.
              </p>
              <p>
                We reserve the right to modify these Terms at any time. We will
                notify users of any material changes by updating the "Last
                updated" date at the top of this page. Your continued use of our
                services after such changes constitutes acceptance of the
                modified Terms.
              </p>
            </div>
          </motion.section>

          {/* Section 2 */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mb-10"
          >
            <h2 className="text-2xl font-bold text-(--text-primary) mb-4 flex items-center gap-3">
              <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-(--primary) text-white text-sm font-bold">
                2
              </span>
              Description of Service
            </h2>
            <div className="space-y-4 text-(--text-secondary) leading-relaxed ml-11">
              <p>
                DocSafe provides web-based document processing tools, including
                but not limited to:
              </p>
              <ul className="space-y-2 ml-6">
                <li className="flex items-start gap-2">
                  <span className="text-(--primary) mt-1">•</span>
                  <span>PDF compression</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-(--primary) mt-1">•</span>
                  <span>PDF merging and combining</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-(--primary) mt-1">•</span>
                  <span>PDF splitting and extraction</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-(--primary) mt-1">•</span>
                  <span>PDF format conversion</span>
                </li>
              </ul>
              <p>
                Our services are provided "as is" and are subject to
                availability. We strive to maintain 99.9% uptime but do not
                guarantee uninterrupted access to our services.
              </p>
            </div>
          </motion.section>

          {/* Section 3 */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mb-10"
          >
            <h2 className="text-2xl font-bold text-(--text-primary) mb-4 flex items-center gap-3">
              <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-(--primary) text-white text-sm font-bold">
                3
              </span>
              User Responsibilities
            </h2>
            <div className="space-y-4 text-(--text-secondary) leading-relaxed ml-11">
              <p>
                <strong className="text-(--text-primary)">
                  Eligible Use:
                </strong>{' '}
                You must be at least 13 years old to use our services. If you
                are between 13 and 18 years old, you confirm that you have your
                parent or guardian's permission to use DocSafe.
              </p>
              <p>
                <strong className="text-(--text-primary)">
                  Prohibited Activities:
                </strong>{' '}
                You agree not to:
              </p>
              <ul className="space-y-2 ml-6">
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-1">✗</span>
                  <span>
                    Upload files containing illegal, harmful, or offensive
                    content
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-1">✗</span>
                  <span>
                    Attempt to gain unauthorized access to our systems or
                    networks
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-1">✗</span>
                  <span>
                    Use our services to distribute malware, viruses, or other
                    malicious code
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-1">✗</span>
                  <span>
                    Abuse, harass, threaten, or intimidate other users
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-1">✗</span>
                  <span>Violate any applicable laws or regulations</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-1">✗</span>
                  <span>
                    Reverse engineer, decompile, or attempt to extract source
                    code from our services
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-1">✗</span>
                  <span>
                    Use automated systems (bots, scrapers) to access our
                    services without permission
                  </span>
                </li>
              </ul>
            </div>
          </motion.section>

          {/* Section 4 */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mb-10"
          >
            <h2 className="text-2xl font-bold text-(--text-primary) mb-4 flex items-center gap-3">
              <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-(--primary) text-white text-sm font-bold">
                4
              </span>
              File Handling and Privacy
            </h2>
            <div className="space-y-4 text-(--text-secondary) leading-relaxed ml-11">
              <p>
                <strong className="text-(--text-primary)">
                  Your Content:
                </strong>{' '}
                You retain all rights to the files you upload to DocSafe. We do
                not claim ownership of your content.
              </p>
              <p>
                <strong className="text-(--text-primary)">
                  Processing and Storage:
                </strong>{' '}
                Files uploaded to DocSafe are:
              </p>
              <ul className="space-y-2 ml-6">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Processed automatically using software algorithms</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Temporarily stored only during processing</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Automatically deleted after 10-15 minutes</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Never accessed by human employees</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Never shared with third parties</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Never analyzed for marketing or data collection</span>
                </li>
              </ul>
              <p>
                For complete details on how we handle your data, please review
                our{' '}
                <Link
                  href="/privacy"
                  className="text-(--primary) hover:underline font-medium"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </div>
          </motion.section>

          {/* Section 5 */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="mb-10"
          >
            <h2 className="text-2xl font-bold text-(--text-primary) mb-4 flex items-center gap-3">
              <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-(--primary) text-white text-sm font-bold">
                5
              </span>
              File Size and Usage Limits
            </h2>
            <div className="space-y-4 text-(--text-secondary) leading-relaxed ml-11">
              <p>
                To ensure optimal service quality for all users, we impose the
                following limits:
              </p>
              <ul className="space-y-2 ml-6">
                <li className="flex items-start gap-2">
                  <span className="text-(--primary) mt-1">•</span>
                  <span>
                    <strong className="text-(--text-primary)">
                      Maximum file size:
                    </strong>{' '}
                    50 MB per file
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-(--primary) mt-1">•</span>
                  <span>
                    <strong className="text-(--text-primary)">
                      Processing time:
                    </strong>{' '}
                    Files must complete processing within 5 minutes
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-(--primary) mt-1">•</span>
                  <span>
                    <strong className="text-(--text-primary)">
                      Rate limiting:
                    </strong>{' '}
                    Reasonable use policy applies (no excessive automated
                    requests)
                  </span>
                </li>
              </ul>
              <p>
                We reserve the right to modify these limits or implement
                additional restrictions to maintain service quality.
              </p>
            </div>
          </motion.section>

          {/* Section 6 */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="mb-10"
          >
            <h2 className="text-2xl font-bold text-(--text-primary) mb-4 flex items-center gap-3">
              <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-(--primary) text-white text-sm font-bold">
                6
              </span>
              Intellectual Property
            </h2>
            <div className="space-y-4 text-(--text-secondary) leading-relaxed ml-11">
              <p>
                <strong className="text-(--text-primary)">
                  Our Content:
                </strong>{' '}
                The DocSafe website, including its design, layout, graphics,
                text, and code, is protected by copyright, trademark, and other
                intellectual property laws. You may not copy, modify,
                distribute, or create derivative works from our content without
                express written permission.
              </p>
              <p>
                <strong className="text-(--text-primary)">
                  Your Content:
                </strong>{' '}
                As stated previously, you retain all rights to files you upload.
                By using our services, you grant us a limited, temporary license
                to process your files solely for the purpose of providing our
                services.
              </p>
              <p>
                <strong className="text-(--text-primary)">
                  Trademarks:
                </strong>{' '}
                "DocSafe" and related logos are trademarks of our service. You
                may not use these marks without prior written consent.
              </p>
            </div>
          </motion.section>

          {/* Section 7 */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="mb-10"
          >
            <h2 className="text-2xl font-bold text-(--text-primary) mb-4 flex items-center gap-3">
              <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-(--primary) text-white text-sm font-bold">
                7
              </span>
              Disclaimer of Warranties
            </h2>
            <div className="space-y-4 text-(--text-secondary) leading-relaxed ml-11">
              <p>
                <strong className="text-(--text-primary)">
                  AS IS" BASIS:
                </strong>{' '}
                DocSafe is provided "as is" and "as available" without
                warranties of any kind, either express or implied, including but
                not limited to:
              </p>
              <ul className="space-y-2 ml-6">
                <li className="flex items-start gap-2">
                  <span className="text-(--text-muted) mt-1">○</span>
                  <span>
                    Warranties of merchantability or fitness for a particular
                    purpose
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-(--text-muted) mt-1">○</span>
                  <span>
                    Warranties that our services will be uninterrupted,
                    error-free, or virus-free
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-(--text-muted) mt-1">○</span>
                  <span>
                    Warranties regarding the accuracy or reliability of results
                  </span>
                </li>
              </ul>
              <p>
                While we strive to provide high-quality, reliable services, we
                cannot guarantee perfect results in all cases. Document
                conversion and processing may have variations depending on file
                complexity.
              </p>
            </div>
          </motion.section>

          {/* Section 8 */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.9 }}
            className="mb-10"
          >
            <h2 className="text-2xl font-bold text-(--text-primary) mb-4 flex items-center gap-3">
              <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-(--primary) text-white text-sm font-bold">
                8
              </span>
              Limitation of Liability
            </h2>
            <div className="space-y-4 text-(--text-secondary) leading-relaxed ml-11">
              <p>
                To the maximum extent permitted by applicable law, DocSafe and
                its affiliates, officers, employees, and agents shall not be
                liable for:
              </p>
              <ul className="space-y-2 ml-6">
                <li className="flex items-start gap-2">
                  <span className="text-(--text-muted) mt-1">○</span>
                  <span>
                    Any indirect, incidental, special, consequential, or
                    punitive damages
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-(--text-muted) mt-1">○</span>
                  <span>
                    Loss of profits, data, use, goodwill, or other intangible
                    losses
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-(--text-muted) mt-1">○</span>
                  <span>
                    Damages resulting from unauthorized access to your files or
                    data
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-(--text-muted) mt-1">○</span>
                  <span>
                    Damages resulting from errors, bugs, or service
                    interruptions
                  </span>
                </li>
              </ul>
              <p>
                <strong className="text-(--text-primary)">
                  Important:
                </strong>{' '}
                You are solely responsible for maintaining backups of your
                original files. DocSafe is not responsible for lost or corrupted
                files.
              </p>
            </div>
          </motion.section>

          {/* Section 9 */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.0 }}
            className="mb-10"
          >
            <h2 className="text-2xl font-bold text-(--text-primary) mb-4 flex items-center gap-3">
              <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-(--primary) text-white text-sm font-bold">
                9
              </span>
              Indemnification
            </h2>
            <div className="space-y-4 text-(--text-secondary) leading-relaxed ml-11">
              <p>
                You agree to indemnify, defend, and hold harmless DocSafe and
                its affiliates, officers, employees, and agents from any claims,
                damages, losses, liabilities, and expenses (including reasonable
                attorney fees) arising from:
              </p>
              <ul className="space-y-2 ml-6">
                <li className="flex items-start gap-2">
                  <span className="text-(--primary) mt-1">•</span>
                  <span>Your use or misuse of our services</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-(--primary) mt-1">•</span>
                  <span>Your violation of these Terms</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-(--primary) mt-1">•</span>
                  <span>Your violation of any law or third-party rights</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-(--primary) mt-1">•</span>
                  <span>Content you upload to our services</span>
                </li>
              </ul>
            </div>
          </motion.section>

          {/* Section 10 */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.1 }}
            className="mb-10"
          >
            <h2 className="text-2xl font-bold text-(--text-primary) mb-4 flex items-center gap-3">
              <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-(--primary) text-white text-sm font-bold">
                10
              </span>
              Termination
            </h2>
            <div className="space-y-4 text-(--text-secondary) leading-relaxed ml-11">
              <p>
                <strong className="text-(--text-primary)">
                  Termination by You:
                </strong>{' '}
                You may stop using our services at any time. Since we don't
                require account creation, simply discontinue use.
              </p>
              <p>
                <strong className="text-(--text-primary)">
                  Termination by Us:
                </strong>{' '}
                We reserve the right to suspend or terminate your access to our
                services at any time, with or without notice, for violations of
                these Terms or for any other reason we deem necessary.
              </p>
              <p>
                <strong className="text-(--text-primary)">
                  Effect of Termination:
                </strong>{' '}
                Upon termination, your right to use our services will
                immediately cease. All provisions of these Terms that should
                survive termination (including disclaimers, limitations of
                liability, and indemnification) will remain in effect.
              </p>
            </div>
          </motion.section>

          {/* Section 11 */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.2 }}
            className="mb-10"
          >
            <h2 className="text-2xl font-bold text-(--text-primary) mb-4 flex items-center gap-3">
              <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-(--primary) text-white text-sm font-bold">
                11
              </span>
              Third-Party Links and Services
            </h2>
            <div className="space-y-4 text-(--text-secondary) leading-relaxed ml-11">
              <p>
                Our services may contain links to third-party websites or
                services that are not owned or controlled by DocSafe. We have no
                control over, and assume no responsibility for, the content,
                privacy policies, or practices of any third-party websites or
                services.
              </p>
              <p>
                You acknowledge and agree that DocSafe shall not be responsible
                or liable, directly or indirectly, for any damage or loss caused
                by or in connection with the use of any such third-party
                content, goods, or services.
              </p>
            </div>
          </motion.section>

          {/* Section 12 */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.3 }}
            className="mb-10"
          >
            <h2 className="text-2xl font-bold text-(--text-primary) mb-4 flex items-center gap-3">
              <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-(--primary) text-white text-sm font-bold">
                12
              </span>
              Governing Law and Dispute Resolution
            </h2>
            <div className="space-y-4 text-(--text-secondary) leading-relaxed ml-11">
              <p>
                These Terms shall be governed by and construed in accordance
                with the laws of the jurisdiction in which DocSafe operates,
                without regard to its conflict of law provisions.
              </p>
              <p>
                Any disputes arising from these Terms or your use of our
                services shall be resolved through binding arbitration, except
                where prohibited by law. You agree to waive your right to a jury
                trial or to participate in a class action lawsuit.
              </p>
            </div>
          </motion.section>

          {/* Section 13 */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.4 }}
            className="mb-10"
          >
            <h2 className="text-2xl font-bold text-(--text-primary) mb-4 flex items-center gap-3">
              <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-(--primary) text-white text-sm font-bold">
                13
              </span>
              Changes to Services
            </h2>
            <div className="space-y-4 text-(--text-secondary) leading-relaxed ml-11">
              <p>
                We reserve the right to modify, suspend, or discontinue any
                aspect of our services at any time, with or without notice. We
                may also impose limits on certain features or restrict access to
                parts or all of our services.
              </p>
              <p>
                DocSafe shall not be liable to you or any third party for any
                modification, suspension, or discontinuation of our services.
              </p>
            </div>
          </motion.section>

          {/* Section 14 */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.5 }}
            className="mb-10"
          >
            <h2 className="text-2xl font-bold text-(--text-primary) mb-4 flex items-center gap-3">
              <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-(--primary) text-white text-sm font-bold">
                14
              </span>
              Severability
            </h2>
            <div className="space-y-4 text-(--text-secondary) leading-relaxed ml-11">
              <p>
                If any provision of these Terms is found to be invalid or
                unenforceable by a court of law, the remaining provisions will
                continue in full force and effect. The invalid or unenforceable
                provision will be replaced with a valid provision that most
                closely reflects the intent of the original provision.
              </p>
            </div>
          </motion.section>

          {/* Section 15 */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.6 }}
            className="mb-10"
          >
            <h2 className="text-2xl font-bold text-(--text-primary) mb-4 flex items-center gap-3">
              <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-(--primary) text-white text-sm font-bold">
                15
              </span>
              Entire Agreement
            </h2>
            <div className="space-y-4 text-(--text-secondary) leading-relaxed ml-11">
              <p>
                These Terms, together with our Privacy Policy, constitute the
                entire agreement between you and DocSafe regarding your use of
                our services and supersede any prior agreements or
                understandings.
              </p>
            </div>
          </motion.section>

          {/* Contact Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.7 }}
            className="mt-12 p-6 sm:p-8 rounded-2xl bg-linear-to-br from-(--primary) to-(--primary-hover) text-white"
          >
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold mb-3">
                  Questions About These Terms?
                </h3>
                <p className="text-white/90 leading-relaxed mb-4">
                  If you have any questions about these Terms of Service, please
                  contact us. We're here to help clarify any concerns you may
                  have.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-lg font-medium transition-all"
                  >
                    About DocSafe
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
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </Link>
                  <Link
                    href="/privacy"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-lg font-medium transition-all"
                  >
                    Privacy Policy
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
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          </motion.section>
        </div>
      </div>
    </div>
  );
}
