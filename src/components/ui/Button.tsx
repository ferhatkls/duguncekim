import Link from 'next/link';
import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'dark' | 'outline';
  size?: 'default' | 'sm' | 'lg';
  href?: string;
  external?: boolean;
}

export function Button({
  children,
  className,
  variant = 'primary',
  size = 'default',
  href,
  external,
  ...props
}: ButtonProps) {
  const baseStyles =
    'inline-flex items-center justify-center text-[12px] font-semibold tracking-[0.12em] uppercase transition-all duration-300 rounded-none cursor-pointer select-none text-center';

  const variantStyles = {
    primary:
      'bg-coral text-forest hover:bg-coral-hover active:opacity-95 shadow-sm',
    secondary:
      'bg-transparent text-cream border border-cream/30 hover:border-cream hover:bg-cream/5 active:bg-cream/10',
    dark:
      'bg-forest text-cream hover:bg-forest-deep active:opacity-95',
    outline:
      'bg-transparent text-cream border border-forest-border hover:border-cream hover:text-cream',
  };

  const sizeStyles = {
    sm: 'py-2.5 px-5 text-[11px]',
    default: 'py-3.5 px-7',
    lg: 'py-4 px-9 text-[13px]',
  };

  const combinedClasses = cn(
    baseStyles,
    variantStyles[variant],
    sizeStyles[size],
    className
  );

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={combinedClasses}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={combinedClasses}>
        {children}
      </Link>
    );
  }

  return (
    <button className={combinedClasses} {...props}>
      {children}
    </button>
  );
}
