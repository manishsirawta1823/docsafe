import type { Metadata } from 'next';
import Link from 'next/link';
import ExperienceScene from '@/components/ExperienceScene';

export const metadata: Metadata = {
  title: 'Experience DocSafe | Privacy-First Document Processing',
  description:
    'Discover how DocSafe protects your documents through our secure, automated workflow.',
  robots: 'noindex, nofollow',
};

export default function ExperiencePage() {
  return (
    <main className="relative w-full h-screen overflow-x-hidden bg-gray-950">
      {/* Navigation hint */}
      <div className="fixed top-8 left-1/2 -translate-x-1/2 z-50 pointer-events-none">
        <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-6 py-3">
          <p className="text-sm text-white/70 font-medium">Scroll to explore</p>
        </div>
      </div>

      {/* Back button */}
      <Link
        href="/"
        className="fixed top-8 left-8 z-50 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-6 py-3 hover:bg-white/20 transition-colors"
      >
        <span className="text-sm text-white font-medium">← Home</span>
      </Link>

      {/* 3D Scene Container */}
      <ExperienceScene />

      {/* Scroll Sections with Text Overlays */}
      <div className="relative z-10 pointer-events-none">
        {/* Scene 1: Upload */}
        <section
          id="scene-upload"
          className="h-screen flex items-center justify-center"
        >
          <div className="text-center space-y-4 px-6">
            <h2 className="text-5xl md:text-7xl font-bold text-white">
              Upload
            </h2>
            <p className="text-xl md:text-2xl text-white/70 max-w-2xl mx-auto">
              Upload your document securely
            </p>
          </div>
        </section>

        {/* Scene 2: Processing */}
        <section
          id="scene-processing"
          className="h-screen flex items-center justify-center"
        >
          <div className="text-center space-y-4 px-6">
            <h2 className="text-5xl md:text-7xl font-bold text-white">
              Processing
            </h2>
            <p className="text-xl md:text-2xl text-white/70 max-w-2xl mx-auto">
              Processed automatically. No human access.
            </p>
          </div>
        </section>

        {/* Scene 3: Download */}
        <section
          id="scene-download"
          className="h-screen flex items-center justify-center"
        >
          <div className="text-center space-y-4 px-6">
            <h2 className="text-5xl md:text-7xl font-bold text-white">
              Download
            </h2>
            <p className="text-xl md:text-2xl text-white/70 max-w-2xl mx-auto">
              Download your file once
            </p>
          </div>
        </section>

        {/* Scene 4: Auto Delete */}
        <section
          id="scene-delete"
          className="h-screen flex items-center justify-center"
        >
          <div className="text-center space-y-4 px-6">
            <h2 className="text-5xl md:text-7xl font-bold text-white">
              Auto Delete
            </h2>
            <p className="text-xl md:text-2xl text-white/70 max-w-2xl mx-auto">
              Files are permanently deleted after minutes
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
