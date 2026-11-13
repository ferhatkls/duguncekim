'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

interface ImageRevealProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  delay?: number;
  once?: boolean;
  className?: string;
}

export function ImageReveal({
  children,
  delay = 0,
  once = false,
  className,
  ...props
}: ImageRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Reset state on route entry so image animations always replay
    setIsVisible(false);

    const node = ref.current;
    if (!node) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsVisible(true);
      return;
    }

    let observer: IntersectionObserver | null = null;

    const timeoutId = setTimeout(() => {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            if (once) {
              observer?.unobserve(node);
            }
          } else if (!once) {
            setIsVisible(false);
          }
        },
        {
          threshold: 0.15,
          rootMargin: '0px 0px -40px 0px',
        }
      );

      observer.observe(node);
    }, 50);

    return () => {
      clearTimeout(timeoutId);
      if (observer) {
        observer.disconnect();
      }
    };
  }, [pathname, once]);

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: isVisible ? `${delay}ms` : '0ms',
      }}
      className={cn(
        'relative overflow-hidden transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]',
        isVisible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-6',
        className
      )}
      {...props}
    >
      <div
        className={cn(
          'w-full h-full transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]',
          isVisible ? 'scale-100' : 'scale-105'
        )}
      >
        {children}
      </div>
    </div>
  );
}
