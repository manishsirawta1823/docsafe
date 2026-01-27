'use client';

import React, { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

/* ========================
   DOCSAFE BUTTON COMPONENT
   Premium, Clean, Accessible
   ======================== */

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?:
    | 'primary'
    | 'secondary'
    | 'outline'
    | 'ghost'
    | 'danger'
    | 'gradient'
    | 'success';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  isLoading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  fullWidth?: boolean;
  rounded?: 'default' | 'full' | 'none';
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      variant = 'primary',
      size = 'md',
      isLoading = false,
      leftIcon,
      rightIcon,
      fullWidth = false,
      rounded = 'default',
      className,
      disabled,
      ...props
    },
    ref,
  ) => {
    const baseStyles = `
      relative inline-flex items-center justify-center
      font-semibold
      transition-all duration-300 ease-out
      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-(--background)
      disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none
      active:scale-[0.97]
      select-none
    `;

    const variants = {
      primary: `
        bg-(--primary) text-white
        hover:bg-(--primary-hover)
        focus-visible:ring-(--primary)
        shadow-md shadow-emerald-500/20 hover:shadow-lg hover:shadow-emerald-500/30
      `,
      gradient: `
        bg-linear-to-r from-emerald-500 via-emerald-500 to-teal-500 text-white
        hover:from-emerald-600 hover:via-emerald-600 hover:to-teal-600
        focus-visible:ring-emerald-500
        shadow-lg shadow-emerald-500/25 hover:shadow-xl hover:shadow-emerald-500/35
        before:absolute before:inset-0 before:rounded-[inherit] before:bg-linear-to-r before:from-white/0 before:via-white/25 before:to-white/0
        before:translate-x-[-100%] hover:before:translate-x-[100%] before:transition-transform before:duration-700
        overflow-hidden
      `,
      secondary: `
        bg-(--surface-subtle) text-(--text-primary)
        hover:bg-(--surface-muted)
        focus-visible:ring-(--primary)
        border border-(--border) hover:border-(--primary)/30
        shadow-sm hover:shadow-md
      `,
      outline: `
        bg-transparent text-(--primary)
        border-2 border-(--primary) hover:border-(--primary-hover)
        hover:bg-(--primary-light)
        focus-visible:ring-(--primary)
      `,
      ghost: `
        bg-transparent text-(--text-secondary)
        hover:bg-(--surface-subtle) hover:text-(--text-primary)
        focus-visible:ring-(--primary)
      `,
      danger: `
        bg-linear-to-r from-red-500 to-rose-500 text-white
        hover:from-red-600 hover:to-rose-600
        focus-visible:ring-red-500
        shadow-md shadow-red-500/20 hover:shadow-lg hover:shadow-red-500/30
      `,
      success: `
        bg-linear-to-r from-emerald-500 to-green-500 text-white
        hover:from-emerald-600 hover:to-green-600
        focus-visible:ring-emerald-500
        shadow-md shadow-emerald-500/20 hover:shadow-lg hover:shadow-emerald-500/30
      `,
    };

    const sizes = {
      xs: 'h-7 px-2.5 text-xs gap-1',
      sm: 'h-9 px-4 text-sm gap-1.5',
      md: 'h-11 px-5 text-sm gap-2',
      lg: 'h-12 px-6 text-base gap-2.5',
      xl: 'h-14 px-8 text-base gap-3',
    };

    const roundedStyles = {
      default: 'rounded-xl',
      full: 'rounded-full',
      none: 'rounded-none',
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(
          baseStyles,
          variants[variant],
          sizes[size],
          roundedStyles[rounded],
          fullWidth && 'w-full',
          className,
        )}
        {...props}
      >
        {/* Loading Spinner */}
        {isLoading && (
          <svg
            className="w-4 h-4 animate-spin"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="3"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        )}

        {/* Left Icon */}
        {!isLoading && leftIcon && (
          <span className="flex-shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5">
            {leftIcon}
          </span>
        )}

        {/* Button Text */}
        <span className="relative z-10">{children}</span>

        {/* Right Icon */}
        {!isLoading && rightIcon && (
          <span className="flex-shrink-0 transition-transform duration-200 group-hover:translate-x-0.5">
            {rightIcon}
          </span>
        )}
      </button>
    );
  },
);

Button.displayName = 'Button';

/* ========================
   ICON BUTTON
   ======================== */

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'gradient';
  size?: 'xs' | 'sm' | 'md' | 'lg';
  'aria-label': string;
}

export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ icon, variant = 'ghost', size = 'md', className, ...props }, ref) => {
    const variants = {
      primary: `
        bg-(--primary) text-white
        hover:bg-(--primary-hover)
        focus-visible:ring-(--primary)
        shadow-md shadow-emerald-500/20 hover:shadow-lg hover:shadow-emerald-500/30
      `,
      gradient: `
        bg-linear-to-r from-emerald-500 to-teal-500 text-white
        hover:from-emerald-600 hover:to-teal-600
        focus-visible:ring-emerald-500
        shadow-md shadow-emerald-500/25 hover:shadow-lg hover:shadow-emerald-500/35
      `,
      secondary: `
        bg-(--surface-subtle) text-(--text-primary)
        hover:bg-(--surface-muted)
        focus-visible:ring-(--primary)
        border border-(--border) hover:border-(--primary)/30
        shadow-sm hover:shadow-md
      `,
      ghost: `
        bg-transparent text-(--text-secondary)
        hover:bg-(--surface-subtle) hover:text-(--primary)
        focus-visible:ring-(--primary)
      `,
      danger: `
        bg-transparent text-(--error)
        hover:bg-red-50 dark:hover:bg-red-500/10
        focus-visible:ring-red-500
      `,
    };

    const sizes = {
      xs: 'w-7 h-7',
      sm: 'w-8 h-8',
      md: 'w-10 h-10',
      lg: 'w-12 h-12',
    };

    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center rounded-xl',
          'transition-all duration-300 ease-out',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-(--background)',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          'active:scale-95',
          variants[variant],
          sizes[size],
          className,
        )}
        {...props}
      >
        {icon}
      </button>
    );
  },
);

IconButton.displayName = 'IconButton';

/* ========================
   BUTTON GROUP
   ======================== */

interface ButtonGroupProps {
  children: ReactNode;
  className?: string;
  attached?: boolean;
}

export const ButtonGroup: React.FC<ButtonGroupProps> = ({
  children,
  className,
  attached = true,
}) => {
  return (
    <div
      className={cn(
        'inline-flex',
        attached && [
          'rounded-xl overflow-hidden',
          'border border-(--border)',
          '[&>button]:rounded-none [&>button]:border-0 [&>button]:shadow-none',
          '[&>button:not(:last-child)]:border-r [&>button:not(:last-child)]:border-(--border)',
          '[&>button:first-child]:rounded-l-xl [&>button:last-child]:rounded-r-xl',
        ],
        !attached && 'gap-2',
        className,
      )}
    >
      {children}
    </div>
  );
};

/* ========================
   LINK BUTTON
   ======================== */

interface LinkButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'muted';
  size?: 'sm' | 'md' | 'lg';
  underline?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

export const LinkButton = React.forwardRef<HTMLButtonElement, LinkButtonProps>(
  (
    {
      children,
      variant = 'primary',
      size = 'md',
      underline = false,
      leftIcon,
      rightIcon,
      className,
      ...props
    },
    ref,
  ) => {
    const variants = {
      primary: 'text-(--primary) hover:text-(--primary-hover)',
      secondary: 'text-(--text-primary) hover:text-(--primary)',
      muted: 'text-(--text-muted) hover:text-(--text-primary)',
    };

    const sizes = {
      sm: 'text-xs gap-1',
      md: 'text-sm gap-1.5',
      lg: 'text-base gap-2',
    };

    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center font-medium',
          'transition-all duration-200',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--primary) focus-visible:ring-offset-2',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          underline && 'underline underline-offset-4 hover:underline-offset-2',
          !underline && 'hover:underline',
          variants[variant],
          sizes[size],
          className,
        )}
        {...props}
      >
        {leftIcon && <span className="flex-shrink-0">{leftIcon}</span>}
        <span>{children}</span>
        {rightIcon && (
          <span className="flex-shrink-0 transition-transform duration-200 group-hover:translate-x-1">
            {rightIcon}
          </span>
        )}
      </button>
    );
  },
);

LinkButton.displayName = 'LinkButton';

/* ========================
   FLOATING ACTION BUTTON
   ======================== */

interface FABProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: ReactNode;
  variant?: 'primary' | 'gradient';
  size?: 'sm' | 'md' | 'lg';
  'aria-label': string;
  pulse?: boolean;
}

export const FAB = React.forwardRef<HTMLButtonElement, FABProps>(
  (
    {
      icon,
      variant = 'gradient',
      size = 'md',
      pulse = false,
      className,
      ...props
    },
    ref,
  ) => {
    const variants = {
      primary: `
        bg-(--primary) text-white
        hover:bg-(--primary-hover)
        focus-visible:ring-(--primary)
        shadow-lg shadow-emerald-500/30 hover:shadow-xl hover:shadow-emerald-500/40
      `,
      gradient: `
        bg-linear-to-r from-emerald-500 to-teal-500 text-white
        hover:from-emerald-600 hover:to-teal-600
        focus-visible:ring-emerald-500
        shadow-lg shadow-emerald-500/30 hover:shadow-xl hover:shadow-emerald-500/40
      `,
    };

    const sizes = {
      sm: 'w-12 h-12',
      md: 'w-14 h-14',
      lg: 'w-16 h-16',
    };

    return (
      <button
        ref={ref}
        className={cn(
          'relative inline-flex items-center justify-center rounded-full',
          'transition-all duration-300 ease-out',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-(--background)',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          'active:scale-95 hover:scale-105',
          variants[variant],
          sizes[size],
          className,
        )}
        {...props}
      >
        {/* Pulse Animation Ring */}
        {pulse && (
          <span className="absolute inset-0 rounded-full bg-inherit opacity-30 animate-ping" />
        )}
        <span className="relative z-10">{icon}</span>
      </button>
    );
  },
);

FAB.displayName = 'FAB';

/* ========================
   SPLIT BUTTON
   ======================== */

interface SplitButtonProps {
  children: ReactNode;
  onMainClick?: () => void;
  onDropdownClick?: () => void;
  variant?: 'primary' | 'secondary' | 'gradient';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  className?: string;
}

export const SplitButton: React.FC<SplitButtonProps> = ({
  children,
  onMainClick,
  onDropdownClick,
  variant = 'primary',
  size = 'md',
  disabled = false,
  className,
}) => {
  const variantStyles = {
    primary: {
      main: 'bg-(--primary) text-white hover:bg-(--primary-hover) shadow-md shadow-emerald-500/20',
      divider: 'bg-white/20',
      dropdown:
        'bg-(--primary) text-white hover:bg-(--primary-hover)',
    },
    gradient: {
      main: 'bg-linear-to-r from-emerald-500 to-teal-500 text-white hover:from-emerald-600 hover:to-teal-600 shadow-lg shadow-emerald-500/25',
      divider: 'bg-white/20',
      dropdown:
        'bg-linear-to-r from-emerald-500 to-teal-500 text-white hover:from-emerald-600 hover:to-teal-600',
    },
    secondary: {
      main: 'bg-(--surface-subtle) text-(--text-primary) border border-(--border) hover:bg-(--surface-muted)',
      divider: 'bg-(--border)',
      dropdown:
        'bg-(--surface-subtle) text-(--text-primary) border-l-0 border border-(--border) hover:bg-(--surface-muted)',
    },
  };

  const sizeStyles = {
    sm: { main: 'h-9 px-4 text-sm', dropdown: 'h-9 w-9' },
    md: { main: 'h-11 px-5 text-sm', dropdown: 'h-11 w-11' },
    lg: { main: 'h-12 px-6 text-base', dropdown: 'h-12 w-12' },
  };

  return (
    <div className={cn('inline-flex', className)}>
      <button
        onClick={onMainClick}
        disabled={disabled}
        className={cn(
          'inline-flex items-center justify-center font-semibold rounded-l-xl',
          'transition-all duration-300',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--primary)',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          'active:scale-[0.98]',
          variantStyles[variant].main,
          sizeStyles[size].main,
        )}
      >
        {children}
      </button>
      <div className={cn('w-px', variantStyles[variant].divider)} />
      <button
        onClick={onDropdownClick}
        disabled={disabled}
        className={cn(
          'inline-flex items-center justify-center rounded-r-xl',
          'transition-all duration-300',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--primary)',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          'active:scale-[0.98]',
          variantStyles[variant].dropdown,
          sizeStyles[size].dropdown,
        )}
        aria-label="More options"
      >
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
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>
    </div>
  );
};
