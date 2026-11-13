import { cn } from '@/lib/utils';

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  as?: 'section' | 'div';
}

export function Section({
  children,
  className,
  as: Component = 'section',
  ...props
}: SectionProps) {
  return (
    <Component
      className={cn('py-20 sm:py-24 lg:py-28 relative', className)}
      {...props}
    >
      {children}
    </Component>
  );
}
