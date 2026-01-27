'use client';

import { motion } from 'framer-motion';

/**
 * Enhanced static SVG fallback for mobile/low-power devices
 * Modern animated document illustration with glassmorphism
 */
export function Hero3DFallback() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="relative w-full h-full flex items-center justify-center bg-gradient-to-br from-emerald-500/5 via-transparent to-cyan-500/5"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute top-1/4 left-1/4 w-64 h-64 bg-emerald-500/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 1,
          }}
          className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-cyan-500/20 rounded-full blur-3xl"
        />
      </div>

      <svg
        viewBox="0 0 500 500"
        className="w-full h-full max-w-lg relative z-10"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Modern gradients */}
          <linearGradient id="doc1-modern" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#059669" stopOpacity="0.3" />
          </linearGradient>
          <linearGradient id="doc2-modern" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#14b8a6" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#0d9488" stopOpacity="0.3" />
          </linearGradient>
          <linearGradient id="doc3-modern" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#0891b2" stopOpacity="0.3" />
          </linearGradient>

          {/* Enhanced shadow */}
          <filter
            id="shadow-modern"
            x="-50%"
            y="-50%"
            width="200%"
            height="200%"
          >
            <feGaussianBlur in="SourceAlpha" stdDeviation="8" />
            <feOffset dx="0" dy="4" result="offsetblur" />
            <feComponentTransfer>
              <feFuncA type="linear" slope="0.4" />
            </feComponentTransfer>
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Glow filter */}
          <filter id="glow">
            <feGaussianBlur stdDeviation="4" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Background circles */}
        <circle
          cx="250"
          cy="250"
          r="150"
          fill="url(#doc1-modern)"
          opacity="0.1"
          filter="blur(60px)"
        />

        {/* Document Stack - 3D perspective */}

        {/* Document 1 - Back (furthest) */}
        <motion.g
          initial={{ y: 200, opacity: 0, scale: 0.8 }}
          animate={{
            y: [180, 175, 180],
            opacity: 1,
            scale: 1,
            rotateY: [-5, -3, -5],
          }}
          transition={{
            y: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
            opacity: { duration: 0.6 },
            scale: { duration: 0.6 },
          }}
        >
          <rect
            x="140"
            y="175"
            width="180"
            height="220"
            rx="12"
            fill="url(#doc1-modern)"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="2"
            filter="url(#shadow-modern)"
            transform="rotate(-5 230 285)"
          />
          {/* Document lines */}
          <rect
            x="160"
            y="210"
            width="100"
            height="4"
            rx="2"
            fill="rgba(255,255,255,0.2)"
            transform="rotate(-5 230 285)"
          />
          <rect
            x="160"
            y="225"
            width="140"
            height="4"
            rx="2"
            fill="rgba(255,255,255,0.15)"
            transform="rotate(-5 230 285)"
          />
          <rect
            x="160"
            y="240"
            width="120"
            height="4"
            rx="2"
            fill="rgba(255,255,255,0.15)"
            transform="rotate(-5 230 285)"
          />
        </motion.g>

        {/* Document 2 - Middle */}
        <motion.g
          initial={{ y: 210, opacity: 0, scale: 0.8 }}
          animate={{
            y: [170, 165, 170],
            opacity: 1,
            scale: 1,
          }}
          transition={{
            y: { duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.3 },
            opacity: { duration: 0.6, delay: 0.2 },
            scale: { duration: 0.6, delay: 0.2 },
          }}
        >
          <rect
            x="160"
            y="165"
            width="180"
            height="220"
            rx="12"
            fill="url(#doc2-modern)"
            stroke="rgba(255,255,255,0.25)"
            strokeWidth="2"
            filter="url(#shadow-modern)"
            transform="rotate(2 250 275)"
          />
          <rect
            x="180"
            y="200"
            width="100"
            height="4"
            rx="2"
            fill="rgba(255,255,255,0.25)"
            transform="rotate(2 250 275)"
          />
          <rect
            x="180"
            y="215"
            width="140"
            height="4"
            rx="2"
            fill="rgba(255,255,255,0.2)"
            transform="rotate(2 250 275)"
          />
          <rect
            x="180"
            y="230"
            width="120"
            height="4"
            rx="2"
            fill="rgba(255,255,255,0.2)"
            transform="rotate(2 250 275)"
          />
        </motion.g>

        {/* Document 3 - Front (closest) */}
        <motion.g
          initial={{ y: 220, opacity: 0, scale: 0.8 }}
          animate={{
            y: [155, 150, 155],
            opacity: 1,
            scale: 1,
          }}
          transition={{
            y: { duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.6 },
            opacity: { duration: 0.6, delay: 0.4 },
            scale: { duration: 0.6, delay: 0.4 },
          }}
        >
          <rect
            x="180"
            y="150"
            width="180"
            height="220"
            rx="12"
            fill="url(#doc3-modern)"
            stroke="rgba(255,255,255,0.3)"
            strokeWidth="2.5"
            filter="url(#shadow-modern)"
            transform="rotate(3 270 260)"
          />
          <rect
            x="200"
            y="190"
            width="100"
            height="5"
            rx="2.5"
            fill="rgba(255,255,255,0.3)"
            transform="rotate(3 270 260)"
          />
          <rect
            x="200"
            y="208"
            width="140"
            height="5"
            rx="2.5"
            fill="rgba(255,255,255,0.25)"
            transform="rotate(3 270 260)"
          />
          <rect
            x="200"
            y="226"
            width="120"
            height="5"
            rx="2.5"
            fill="rgba(255,255,255,0.25)"
            transform="rotate(3 270 260)"
          />
          <rect
            x="200"
            y="244"
            width="100"
            height="5"
            rx="2.5"
            fill="rgba(255,255,255,0.2)"
            transform="rotate(3 270 260)"
          />
        </motion.g>

        {/* Shield icon with glow - security symbol */}
        <motion.g
          initial={{ scale: 0, opacity: 0 }}
          animate={{
            scale: [0.9, 1, 0.9],
            opacity: [0.8, 1, 0.8],
          }}
          transition={{
            scale: {
              duration: 3,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 0.8,
            },
            opacity: {
              duration: 3,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 0.8,
            },
          }}
          filter="url(#glow)"
        >
          <path
            d="M 250 220 L 270 213 L 270 245 Q 270 265 250 272 Q 230 265 230 245 L 230 213 Z"
            fill="rgba(16, 185, 129, 0.8)"
            stroke="#10b981"
            strokeWidth="3"
          />

          {/* Checkmark */}
          <motion.path
            d="M 242 245 L 247 252 L 258 235"
            stroke="#ffffff"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{
              duration: 0.8,
              delay: 1.2,
              ease: 'easeOut',
            }}
          />
        </motion.g>
      </svg>
    </motion.div>
  );
}
