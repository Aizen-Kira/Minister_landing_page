import Link from 'next/link';
import { cn } from '@/lib/utils';

type ButtonProps = {
  href?: string;
  children: React.ReactNode;
  className?: string;
  variant?: 'primary' | 'accent' | 'ghost' | 'light';
  onClick?: () => void;
  type?: 'button' | 'submit';
  'aria-label'?: string;
};

const variants = {
  primary: 'bg-primary text-white hover:bg-primary-light',
  accent: 'bg-accent text-primary-dark hover:bg-accent-light',
  ghost: 'border border-white/50 text-white hover:bg-white/10',
  light: 'bg-white text-primary hover:bg-surface'
};

export function Button({ href, children, className, variant = 'primary', ...props }: ButtonProps) {
  const classes = cn('inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-bold transition focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2', variants[variant], className);

  if (href) {
    return (
      <Link href={href} className={classes} aria-label={props['aria-label']}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} type={props.type ?? 'button'} onClick={props.onClick} aria-label={props['aria-label']}>
      {children}
    </button>
  );
}
