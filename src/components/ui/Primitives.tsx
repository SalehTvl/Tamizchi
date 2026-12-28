import React from 'react';
import { Link } from 'react-router-dom';

/* Bespoke Architectural Woven-Knot Brand Mark (inspired by Persian rug warp & weft — zero generic icons) */
export function BrandMark({ className = 'size-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} shrink-0`}
      aria-hidden="true"
    >
      <rect x="1" y="1" width="30" height="30" rx="8" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M9 12.5H23M9 19.5H23M12.5 9V23M19.5 9V23"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="16" cy="16" r="2" fill="currentColor" />
    </svg>
  );
}

type ButtonVariant = 'primary' | 'outline' | 'ghost' | 'subtle' | 'light';
type ButtonSize = 'sm' | 'md' | 'lg' | 'icon';

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-[var(--primary)] text-[var(--primary-foreground)] border-transparent hover:bg-[var(--primary-hover)]',
  outline:
    'bg-[var(--card)] text-[var(--foreground)] border-[var(--border)] hover:border-[var(--foreground)]/40 hover:bg-[var(--muted)]/50',
  subtle:
    'bg-[var(--muted)] text-[var(--foreground)] border-transparent hover:bg-[var(--border)]/60',
  ghost:
    'bg-transparent text-[var(--muted-foreground)] border-transparent hover:bg-[var(--muted)] hover:text-[var(--foreground)]',
  light:
    'bg-[var(--card)] text-[var(--foreground)] border-transparent hover:opacity-92 shadow-sm',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-8 px-3.5 text-xs gap-1.5 rounded-full',
  md: 'h-10 px-5 text-[13px] gap-2 rounded-full',
  lg: 'h-12 px-7 text-sm gap-2.5 rounded-full',
  icon: 'size-9 rounded-full p-0',
};

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex shrink-0 items-center justify-center border font-medium whitespace-nowrap leading-none select-none transition-colors cursor-pointer disabled:opacity-45 disabled:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

interface ButtonLinkProps {
  to: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
}

export function ButtonLink({
  to,
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  onClick,
}: ButtonLinkProps) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className={`inline-flex shrink-0 items-center justify-center border font-medium whitespace-nowrap leading-none select-none transition-colors [&_svg]:size-4 [&_svg]:shrink-0 ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
    >
      {children}
    </Link>
  );
}

export function Kicker({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--brass)]">
      <span className="h-px w-6 bg-[var(--brass)]/60" />
      <span>{children}</span>
    </div>
  );
}
