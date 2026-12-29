import React from 'react';
import { Link } from 'react-router-dom';

/* Minimal Geometric Double-Slash Brand Mark (crisp, directional, modern) */
export function BrandMark({ className = 'size-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} shrink-0`}
      aria-hidden="true"
    >
      <path d="M12 2H26L21.5 8H7.5L12 2Z" fill="var(--primary)" />
      <path d="M6.5 12H20.5L16 18H2L6.5 12Z" fill="currentColor" />
    </svg>
  );
}

type ButtonVariant = 'primary' | 'ink' | 'outline' | 'ghost' | 'subtle' | 'light';
type ButtonSize = 'sm' | 'md' | 'lg' | 'icon';

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-[var(--primary)] text-[var(--primary-foreground)] border-[var(--primary)] hover:bg-[var(--primary-hover)] hover:border-[var(--primary-hover)]',
  ink:
    'bg-[var(--ink-action)] text-[var(--ink-action-foreground)] border-[var(--ink-action)] hover:bg-[var(--ink-action-hover)] hover:border-[var(--ink-action-hover)]',
  outline:
    'bg-transparent text-[var(--foreground)] border-[var(--border-strong)] hover:bg-[var(--foreground)] hover:text-[var(--background)]',
  subtle:
    'bg-[var(--surface)] text-[var(--foreground)] border-transparent hover:bg-[var(--border)]/70',
  ghost:
    'bg-transparent text-[var(--muted-foreground)] border-transparent hover:bg-[var(--surface)] hover:text-[var(--foreground)]',
  light:
    'bg-white text-[#111111] border-white hover:bg-[#f2f2f2]',
};

/* Strictly rectangular buttons (rounded-[4px] / rounded-[6px], never pill-shaped) */
const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-9 px-4 text-xs gap-1.5 rounded-[4px]',
  md: 'h-11 px-6 text-[13.5px] gap-2 rounded-[5px]',
  lg: 'h-12 px-7 text-[14.5px] gap-2.5 rounded-[5px]',
  icon: 'size-9 rounded-[4px] p-0',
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
      className={`inline-flex shrink-0 items-center justify-center border font-semibold whitespace-nowrap leading-none select-none transition-colors cursor-pointer disabled:opacity-45 disabled:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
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
      className={`inline-flex shrink-0 items-center justify-center border font-semibold whitespace-nowrap leading-none select-none transition-colors [&_svg]:size-4 [&_svg]:shrink-0 ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
    >
      {children}
    </Link>
  );
}

export function Kicker({ children }: { children: React.ReactNode }) {
  return (
    <div className="text-xs font-semibold text-[var(--muted-foreground)]">
      {children}
    </div>
  );
}
