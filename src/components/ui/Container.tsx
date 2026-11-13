import { cn } from '@/lib/utils';

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function Container({ children, className, ...props }: ContainerProps) {
  return (
    <div
      className={cn('max-w-[1104px] mx-auto px-5 sm:px-8 lg:px-12 w-full', className)}
      {...props}
    >
      {children}
    </div>
  );
}
