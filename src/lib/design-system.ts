/**
 * DocSafe Design System
 * 
 * Complete design tokens for consistent UI development
 * Font: Inter (400, 500, 600, 700)
 * Theme: Light + Dark
 */

export const designSystem = {
  /* ========================
     TYPOGRAPHY
     ======================== */
  typography: {
    fontFamily: {
      primary: 'var(--font-inter), system-ui, -apple-system, sans-serif',
    },
    fontSize: {
      h1: '2.25rem',      // 36px
      h2: '1.875rem',     // 30px
      h3: '1.5rem',       // 24px
      body: '1rem',       // 16px
      small: '0.875rem',  // 14px
      xs: '0.75rem',      // 12px
    },
    fontWeight: {
      regular: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
    },
    lineHeight: {
      tight: 1.2,
      normal: 1.5,
      relaxed: 1.6,
    },
  },

  /* ========================
     COLORS - LIGHT THEME
     ======================== */
  colors: {
    light: {
      background: {
        app: '#F8FAFC',
        surface: '#FFFFFF',
        subtle: '#F1F5F9',
      },
      text: {
        primary: '#0F172A',
        secondary: '#475569',
        muted: '#64748B',
      },
      border: {
        default: '#E2E8F0',
        hover: '#CBD5E1',
      },
      primary: {
        default: '#2563EB',
        hover: '#1D4ED8',
        focus: '#93C5FD',
      },
      status: {
        success: '#16A34A',
        warning: '#D97706',
        error: '#DC2626',
        info: '#0284C7',
      },
    },

    /* ========================
       COLORS - DARK THEME
       ======================== */
    dark: {
      background: {
        app: '#020617',
        surface: '#0F172A',
        subtle: '#1E293B',
      },
      text: {
        primary: '#F1F5F9',
        secondary: '#CBD5E1',
        muted: '#94A3B8',
      },
      border: {
        default: '#334155',
        hover: '#475569',
      },
      primary: {
        default: '#3B82F6',
        hover: '#2563EB',
        focus: '#60A5FA',
      },
      status: {
        success: '#22C55E',
        warning: '#F59E0B',
        error: '#EF4444',
        info: '#38BDF8',
      },
    },
  },

  /* ========================
     SPACING
     ======================== */
  spacing: {
    xs: '0.25rem',   // 4px
    sm: '0.5rem',    // 8px
    md: '1rem',      // 16px
    lg: '1.5rem',    // 24px
    xl: '2rem',      // 32px
    '2xl': '3rem',   // 48px
    '3xl': '4rem',   // 64px
  },

  /* ========================
     BORDER RADIUS
     ======================== */
  borderRadius: {
    sm: '0.25rem',   // 4px
    md: '0.375rem',  // 6px
    lg: '0.5rem',    // 8px
    xl: '0.75rem',   // 12px
    full: '9999px',
  },

  /* ========================
     SHADOWS
     ======================== */
  shadows: {
    sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
    md: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
    lg: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
  },

  /* ========================
     TRANSITIONS
     ======================== */
  transitions: {
    fast: '150ms ease-in-out',
    normal: '200ms ease-in-out',
    slow: '300ms ease-in-out',
  },
} as const;

/* ========================
   CSS VARIABLE USAGE
   ======================== */
export const cssVariables = {
  // Background
  background: 'var(--background)',
  surface: 'var(--surface)',
  surfaceSubtle: 'var(--surface-subtle)',

  // Text
  textPrimary: 'var(--text-primary)',
  textSecondary: 'var(--text-secondary)',
  textMuted: 'var(--text-muted)',

  // Border
  border: 'var(--border)',
  borderHover: 'var(--border-hover)',

  // Primary
  primary: 'var(--primary)',
  primaryHover: 'var(--primary-hover)',
  primaryFocus: 'var(--primary-focus)',

  // Status
  success: 'var(--success)',
  warning: 'var(--warning)',
  error: 'var(--error)',
  info: 'var(--info)',
} as const;

export type DesignSystem = typeof designSystem;
export type CSSVariables = typeof cssVariables;
