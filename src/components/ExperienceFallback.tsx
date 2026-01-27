'use client';

import { useEffect, useRef } from 'react';

export default function ExperienceFallback() {
  const sectionsRef = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    // Simple fade-in animation for sections on scroll
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100');
            entry.target.classList.remove('opacity-0');
          }
        });
      },
      { threshold: 0.3 },
    );

    sectionsRef.current.forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="fixed inset-0 overflow-y-auto bg-gray-950">
      {/* Scene 1: Upload */}
      <section
        ref={(el) => {
          sectionsRef.current[0] = el;
        }}
        className="h-screen flex items-center justify-center opacity-0 transition-opacity duration-1000"
      >
        <div className="text-center space-y-8 px-6">
          <div className="relative mx-auto w-48 h-64">
            {/* Static document illustration */}
            <svg viewBox="0 0 200 280" className="w-full h-full">
              <defs>
                <linearGradient
                  id="doc-gradient"
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <stop
                    offset="0%"
                    style={{ stopColor: '#ffffff', stopOpacity: 1 }}
                  />
                  <stop
                    offset="100%"
                    style={{ stopColor: '#e0e0e0', stopOpacity: 1 }}
                  />
                </linearGradient>
              </defs>
              <rect
                x="20"
                y="20"
                width="160"
                height="240"
                rx="8"
                fill="url(#doc-gradient)"
                stroke="#3b82f6"
                strokeWidth="2"
              />
              <rect
                x="40"
                y="60"
                width="120"
                height="8"
                rx="4"
                fill="#3b82f6"
                opacity="0.6"
              />
              <rect
                x="40"
                y="90"
                width="120"
                height="8"
                rx="4"
                fill="#3b82f6"
                opacity="0.4"
              />
              <rect
                x="40"
                y="120"
                width="80"
                height="8"
                rx="4"
                fill="#3b82f6"
                opacity="0.4"
              />
            </svg>

            {/* Upload arrow */}
            <svg
              viewBox="0 0 24 24"
              className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-12 h-12 text-blue-500 animate-bounce"
            >
              <path fill="currentColor" d="M12 4l-8 8h5v8h6v-8h5z" />
            </svg>
          </div>

          <div>
            <h2 className="text-5xl md:text-7xl font-bold text-white mb-4">
              Upload
            </h2>
            <p className="text-xl md:text-2xl text-white/70 max-w-2xl mx-auto">
              Upload your document securely
            </p>
          </div>
        </div>
      </section>

      {/* Scene 2: Processing */}
      <section
        ref={(el) => {
          sectionsRef.current[1] = el;
        }}
        className="h-screen flex items-center justify-center opacity-0 transition-opacity duration-1000"
      >
        <div className="text-center space-y-8 px-6">
          <div className="relative mx-auto w-48 h-48">
            {/* Shield with lock */}
            <svg viewBox="0 0 200 200" className="w-full h-full">
              <defs>
                <linearGradient
                  id="shield-gradient"
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <stop
                    offset="0%"
                    style={{ stopColor: '#60a5fa', stopOpacity: 0.8 }}
                  />
                  <stop
                    offset="100%"
                    style={{ stopColor: '#3b82f6', stopOpacity: 0.6 }}
                  />
                </linearGradient>
              </defs>

              {/* Shield shape */}
              <path
                d="M100 20 L40 50 L40 110 Q40 160 100 180 Q160 160 160 110 L160 50 Z"
                fill="url(#shield-gradient)"
                stroke="#3b82f6"
                strokeWidth="3"
              />

              {/* Lock */}
              <rect
                x="80"
                y="100"
                width="40"
                height="35"
                rx="4"
                fill="#1e3a8a"
              />
              <path
                d="M75 100 L75 85 Q75 70 100 70 Q125 70 125 85 L125 100"
                fill="none"
                stroke="#1e3a8a"
                strokeWidth="8"
                strokeLinecap="round"
              />
              <circle cx="100" cy="118" r="6" fill="#60a5fa" />
            </svg>
          </div>

          <div>
            <h2 className="text-5xl md:text-7xl font-bold text-white mb-4">
              Processing
            </h2>
            <p className="text-xl md:text-2xl text-white/70 max-w-2xl mx-auto">
              Processed automatically. No human access.
            </p>
          </div>
        </div>
      </section>

      {/* Scene 3: Download */}
      <section
        ref={(el) => {
          sectionsRef.current[2] = el;
        }}
        className="h-screen flex items-center justify-center opacity-0 transition-opacity duration-1000"
      >
        <div className="text-center space-y-8 px-6">
          <div className="relative mx-auto w-48 h-48">
            {/* Download arrow */}
            <svg viewBox="0 0 200 200" className="w-full h-full">
              <defs>
                <linearGradient
                  id="download-gradient"
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <stop
                    offset="0%"
                    style={{ stopColor: '#10b981', stopOpacity: 1 }}
                  />
                  <stop
                    offset="100%"
                    style={{ stopColor: '#059669', stopOpacity: 1 }}
                  />
                </linearGradient>
              </defs>

              {/* Arrow shaft */}
              <rect
                x="90"
                y="30"
                width="20"
                height="100"
                rx="10"
                fill="url(#download-gradient)"
              />

              {/* Arrow head */}
              <path
                d="M100 150 L50 100 L75 100 L75 120 L125 120 L125 100 L150 100 Z"
                fill="url(#download-gradient)"
              />

              {/* Base line */}
              <rect
                x="40"
                y="170"
                width="120"
                height="8"
                rx="4"
                fill="#10b981"
                opacity="0.5"
              />
            </svg>
          </div>

          <div>
            <h2 className="text-5xl md:text-7xl font-bold text-white mb-4">
              Download
            </h2>
            <p className="text-xl md:text-2xl text-white/70 max-w-2xl mx-auto">
              Download your file once
            </p>
          </div>
        </div>
      </section>

      {/* Scene 4: Auto Delete */}
      <section
        ref={(el) => {
          sectionsRef.current[3] = el;
        }}
        className="h-screen flex items-center justify-center opacity-0 transition-opacity duration-1000"
      >
        <div className="text-center space-y-8 px-6">
          <div className="relative mx-auto w-48 h-48">
            {/* Timer/Clock */}
            <svg viewBox="0 0 200 200" className="w-full h-full">
              <defs>
                <linearGradient
                  id="timer-gradient"
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <stop
                    offset="0%"
                    style={{ stopColor: '#ef4444', stopOpacity: 1 }}
                  />
                  <stop
                    offset="100%"
                    style={{ stopColor: '#dc2626', stopOpacity: 0.8 }}
                  />
                </linearGradient>
              </defs>

              {/* Clock circle */}
              <circle
                cx="100"
                cy="100"
                r="70"
                fill="none"
                stroke="url(#timer-gradient)"
                strokeWidth="12"
                strokeDasharray="440"
                strokeDashoffset="110"
                strokeLinecap="round"
                transform="rotate(-90 100 100)"
              />

              {/* Clock hands */}
              <line
                x1="100"
                y1="100"
                x2="100"
                y2="50"
                stroke="#ef4444"
                strokeWidth="6"
                strokeLinecap="round"
              />
              <line
                x1="100"
                y1="100"
                x2="135"
                y2="100"
                stroke="#ef4444"
                strokeWidth="4"
                strokeLinecap="round"
              />

              {/* Center dot */}
              <circle cx="100" cy="100" r="8" fill="#ef4444" />

              {/* Dissolving particles */}
              <circle cx="40" cy="60" r="4" fill="#ef4444" opacity="0.4" />
              <circle cx="160" cy="80" r="3" fill="#ef4444" opacity="0.3" />
              <circle cx="50" cy="140" r="5" fill="#ef4444" opacity="0.5" />
              <circle cx="150" cy="150" r="4" fill="#ef4444" opacity="0.3" />
            </svg>
          </div>

          <div>
            <h2 className="text-5xl md:text-7xl font-bold text-white mb-4">
              Auto Delete
            </h2>
            <p className="text-xl md:text-2xl text-white/70 max-w-2xl mx-auto">
              Files are permanently deleted after minutes
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
