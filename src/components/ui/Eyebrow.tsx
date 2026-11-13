import { cn } from '@/lib/utils';

interface EyebrowProps extends React.HTMLAttributes<HTMLParagraphElement> {
  children: React.ReactNode;
  color?: 'coral' | 'cream' | 'sage';
}

export function Eyebrow({
  children,
  className,
  color = 'coral',
  ...props
}: EyebrowProps) {
  const colorMap = {
    coral: 'text-coral',
    cream: 'text-cream',
    sage: 'text-sage',
  };

  return (
    <p
      className={cn(
        'text-[11px] font-semibold uppercase tracking-[0.14em] leading-tight mb-3 sm:mb-4',
        colorMap[color],
        className
      )}
      {...props}
    >
      {children}
    </p>
  );
}
