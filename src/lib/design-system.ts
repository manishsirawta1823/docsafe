/**
 * DocSafe Design System
 *
 * Premium, Privacy-First Document Tools Platform
 *
 * Design Philosophy:
 * - Safe, Calm, In Control, Confident
 * - Modern card-based layout
 * - Soft shadows, rounded corners
 * - Calm green-based accent system
 * - Light & Dark mode support
 *
 * Typography:
 * - Primary: Geist (Body/Paragraphs)
 * - Secondary: Cal Sans (Headings)
 * - Accent: Space Grotesk (Logo/Special)
 */

export const designSystem = {
  /* ========================
     TYPOGRAPHY
     ======================== */
  typography: {
    fontFamily: {
      primary: 'var(--font-primary)', // Geist - Body text
      secondary: 'var(--font-secondary)', // Cal Sans - Headings
      accent: 'var(--font-accent)', // Space Grotesk - Logo/Special
    },
    fontSize: {
      // Display
      display: '4rem', // 64px
      h1: '2.5rem', // 40px
      h2: '2rem', // 32px
      h3: '1.5rem', // 24px
      h4: '1.25rem', // 20px
      // Body
      bodyLg: '1.125rem', // 18px
      body: '1rem', // 16px
      bodySm: '0.875rem', // 14px
      caption: '0.75rem', // 12px
    },
    fontWeight: {
      regular: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
    },
    lineHeight: {
      tight: 1.2,
      snug: 1.35,
      normal: 1.5,
      relaxed: 1.65,
    },
  },

  /* ========================
     COLORS - LIGHT THEME
     Calm Green-Based Accent System
     ======================== */
  colors: {
    light: {
      // Backgrounds (60%)
      background: {
        app: '#FAFBFC', // Main app background
        surface: '#FFFFFF', // Cards & containers
        surfaceHover: '#F8FAFB', // Card hover
        subtle: '#F1F5F4', // Subtle backgrounds
        muted: '#E8EFED', // Muted backgrounds
      },
      // Primary - Calm Green (30%)
      primary: {
        50: '#ECFDF5',
        100: '#D1FAE5',
        200: '#A7F3D0',
        300: '#6EE7B7',
        400: '#34D399',
        500: '#10B981', // Main green
        600: '#059669', // Hover state
        700: '#047857',
        800: '#065F46',
        900: '#064E3B',
      },
      // Secondary - Teal (Supporting)
      secondary: {
        50: '#F0FDFA',
        100: '#CCFBF1',
        200: '#99F6E4',
        300: '#5EEAD4',
        400: '#2DD4BF',
        500: '#14B8A6',
        600: '#0D9488',
        700: '#0F766E',
        800: '#115E59',
        900: '#134E4A',
      },
      // Accent - Subtle Blue (10%)
      accent: {
        50: '#EFF6FF',
        100: '#DBEAFE',
        200: '#BFDBFE',
        300: '#93C5FD',
        400: '#60A5FA',
        500: '#3B82F6',
        600: '#2563EB',
        700: '#1D4ED8',
      },
      // Text
      text: {
        primary: '#0F172A', // Slate 900
        secondary: '#475569', // Slate 600
        muted: '#64748B', // Slate 500
        subtle: '#94A3B8', // Slate 400
      },
      // Borders
      border: {
        default: '#E2E8F0', // Slate 200
        subtle: '#F1F5F9', // Slate 100
        hover: '#CBD5E1', // Slate 300
        focus: '#10B981', // Green 500
      },
      // Status
      status: {
        success: '#10B981',
        successBg: '#ECFDF5',
        warning: '#F59E0B',
        warningBg: '#FFFBEB',
        error: '#EF4444',
        errorBg: '#FEF2F2',
        info: '#3B82F6',
        infoBg: '#EFF6FF',
      },
    },

    /* ========================
       COLORS - DARK THEME
       ======================== */
    dark: {
      // Backgrounds (60%)
      background: {
        app: '#0C1015', // Deep dark
        surface: '#151B23', // Cards
        surfaceHover: '#1C242E', // Card hover
        subtle: '#1E2730', // Subtle backgrounds
        muted: '#252F3A', // Muted backgrounds
      },
      // Primary - Bright Green (30%)
      primary: {
        50: '#064E3B',
        100: '#065F46',
        200: '#047857',
        300: '#059669',
        400: '#10B981',
        500: '#34D399', // Main green (brighter for dark)
        600: '#6EE7B7', // Hover state
        700: '#A7F3D0',
        800: '#D1FAE5',
        900: '#ECFDF5',
      },
      // Secondary - Teal
      secondary: {
        50: '#134E4A',
        100: '#115E59',
        200: '#0F766E',
        300: '#0D9488',
        400: '#14B8A6',
        500: '#2DD4BF',
        600: '#5EEAD4',
        700: '#99F6E4',
        800: '#CCFBF1',
        900: '#F0FDFA',
      },
      // Accent - Blue
      accent: {
        50: '#1E3A8A',
        100: '#1D4ED8',
        200: '#2563EB',
        300: '#3B82F6',
        400: '#60A5FA',
        500: '#93C5FD',
        600: '#BFDBFE',
        700: '#DBEAFE',
      },
      // Text
      text: {
        primary: '#F1F5F9', // Slate 100
        secondary: '#CBD5E1', // Slate 300
        muted: '#94A3B8', // Slate 400
        subtle: '#64748B', // Slate 500
      },
      // Borders
      border: {
        default: '#334155', // Slate 700
        subtle: '#1E293B', // Slate 800
        hover: '#475569', // Slate 600
        focus: '#34D399', // Green 400
      },
      // Status
      status: {
        success: '#34D399',
        successBg: '#064E3B',
        warning: '#FBBF24',
        warningBg: '#78350F',
        error: '#F87171',
        errorBg: '#7F1D1D',
        info: '#60A5FA',
        infoBg: '#1E3A8A',
      },
    },
  },

  /* ========================
     SPACING SYSTEM
     ======================== */
  spacing: {
    px: '1px',
    0: '0',
    0.5: '0.125rem', // 2px
    1: '0.25rem', // 4px
    1.5: '0.375rem', // 6px
    2: '0.5rem', // 8px
    2.5: '0.625rem', // 10px
    3: '0.75rem', // 12px
    3.5: '0.875rem', // 14px
    4: '1rem', // 16px
    5: '1.25rem', // 20px
    6: '1.5rem', // 24px
    7: '1.75rem', // 28px
    8: '2rem', // 32px
    9: '2.25rem', // 36px
    10: '2.5rem', // 40px
    11: '2.75rem', // 44px
    12: '3rem', // 48px
    14: '3.5rem', // 56px
    16: '4rem', // 64px
    20: '5rem', // 80px
    24: '6rem', // 96px
    28: '7rem', // 112px
    32: '8rem', // 128px
  },

  /* ========================
     BORDER RADIUS
     ======================== */
  borderRadius: {
    none: '0',
    sm: '0.25rem', // 4px
    default: '0.375rem', // 6px
    md: '0.5rem', // 8px
    lg: '0.75rem', // 12px
    xl: '1rem', // 16px
    '2xl': '1.25rem', // 20px
    '3xl': '1.5rem', // 24px
    full: '9999px',
  },

  /* ========================
     SHADOWS (Soft & Subtle)
     ======================== */
  shadows: {
    sm: '0 1px 2px 0 rgb(0 0 0 / 0.03)',
    default: '0 1px 3px 0 rgb(0 0 0 / 0.05), 0 1px 2px -1px rgb(0 0 0 / 0.05)',
    md: '0 4px 6px -1px rgb(0 0 0 / 0.05), 0 2px 4px -2px rgb(0 0 0 / 0.05)',
    lg: '0 10px 15px -3px rgb(0 0 0 / 0.05), 0 4px 6px -4px rgb(0 0 0 / 0.05)',
    xl: '0 20px 25px -5px rgb(0 0 0 / 0.05), 0 8px 10px -6px rgb(0 0 0 / 0.05)',
    '2xl': '0 25px 50px -12px rgb(0 0 0 / 0.15)',
    inner: 'inset 0 2px 4px 0 rgb(0 0 0 / 0.03)',
    // Card shadows
    card: '0 1px 3px 0 rgb(0 0 0 / 0.04), 0 1px 2px -1px rgb(0 0 0 / 0.04)',
    cardHover:
      '0 10px 20px -5px rgb(0 0 0 / 0.08), 0 4px 6px -4px rgb(0 0 0 / 0.04)',
    // Focus rings
    focus: '0 0 0 3px rgba(16, 185, 129, 0.15)',
    focusDark: '0 0 0 3px rgba(52, 211, 153, 0.2)',
  },

  /* ========================
     TRANSITIONS
     ======================== */
  transitions: {
    fast: '150ms cubic-bezier(0.4, 0, 0.2, 1)',
    default: '200ms cubic-bezier(0.4, 0, 0.2, 1)',
    slow: '300ms cubic-bezier(0.4, 0, 0.2, 1)',
    slower: '500ms cubic-bezier(0.4, 0, 0.2, 1)',
  },

  /* ========================
     Z-INDEX SCALE
     ======================== */
  zIndex: {
    base: 0,
    dropdown: 10,
    sticky: 20,
    fixed: 30,
    modalBackdrop: 40,
    modal: 50,
    popover: 60,
    tooltip: 70,
  },

  /* ========================
     BREAKPOINTS
     ======================== */
  breakpoints: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    '2xl': '1536px',
  },
} as const;

/* ========================
   CSS VARIABLES MAPPING
   ======================== */
export const cssVariables = {
  // Backgrounds
  background: 'var(--background)',
  surface: 'var(--surface)',
  surfaceHover: 'var(--surface-hover)',
  surfaceSubtle: 'var(--surface-subtle)',
  surfaceMuted: 'var(--surface-muted)',

  // Primary (Green)
  primary: 'var(--primary)',
  primaryHover: 'var(--primary-hover)',
  primaryLight: 'var(--primary-light)',
  primaryDark: 'var(--primary-dark)',

  // Secondary (Teal)
  secondary: 'var(--secondary)',
  secondaryHover: 'var(--secondary-hover)',

  // Accent (Blue)
  accent: 'var(--accent)',
  accentHover: 'var(--accent-hover)',

  // Text
  textPrimary: 'var(--text-primary)',
  textSecondary: 'var(--text-secondary)',
  textMuted: 'var(--text-muted)',
  textSubtle: 'var(--text-subtle)',

  // Borders
  border: 'var(--border)',
  borderSubtle: 'var(--border-subtle)',
  borderHover: 'var(--border-hover)',
  borderFocus: 'var(--border-focus)',

  // Status
  success: 'var(--success)',
  successBg: 'var(--success-bg)',
  warning: 'var(--warning)',
  warningBg: 'var(--warning-bg)',
  error: 'var(--error)',
  errorBg: 'var(--error-bg)',
  info: 'var(--info)',
  infoBg: 'var(--info-bg)',
} as const;

export type DesignSystem = typeof designSystem;
export type CSSVariables = typeof cssVariables;
