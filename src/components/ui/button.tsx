import { Link } from '@/i18n/navigation';
import { cn } from '@/lib/utils';

type ButtonProps = {
  href?: string;
  children: React.ReactNode;
  className?: string;
  variant?: 'primary' | 'accent' | 'ghost' | 'light';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  onClick?: () => void;
  type?: 'button' | 'submit';
  'aria-label'?: string;
};

const variants = {
  primary: 'bg-primary text-white hover:bg-primary-light hover:shadow-md active:scale-[0.98] transform transition-all duration-300 ease-out',
  accent: 'bg-accent text-neutral-900 hover:bg-accent-light active:bg-accent-dark shadow-[0_4px_14px_rgba(245,197,24,0.3)] hover:shadow-[0_6px_20px_rgba(245,197,24,0.45)] hover:scale-[1.03] active:scale-[0.98] transform transition-all duration-300 ease-out',
  ghost: 'border border-white/50 text-white hover:bg-white/10 active:scale-[0.98] transform transition-all duration-300 ease-out',
  light: 'bg-white text-primary hover:bg-surface active:scale-[0.98] transform transition-all duration-300 ease-out'
};

const sizes = {
  sm: 'min-h-11 px-4 py-2 text-sm',
  md: 'min-h-11 px-5 py-3 text-sm',
  lg: 'min-h-12 px-7 py-4 text-base'
};

export function Button({ href, children, className, variant = 'primary', size = 'md', disabled, loading, ...props }: ButtonProps) {
  const classes = cn(
    'inline-flex items-center justify-center gap-2 rounded-md font-bold transition focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
    variants[variant],
    sizes[size],
    className
  );

  if (href && !disabled) {
    return (
      <Link href={href} className={classes} aria-label={props['aria-label']}>
        {loading ? 'Loading...' : children}
      </Link>
    );
  }

  return (
    <button className={classes} type={props.type ?? 'button'} onClick={props.onClick} aria-label={props['aria-label']} disabled={disabled || loading}>
      {loading ? 'Loading...' : children}
    </button>
  );
}
