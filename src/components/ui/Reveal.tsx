'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

interface RevealProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: 'fade-up' | 'fade-in' | 'slide-up' | 'scale-up';
  delay?: number; // in milliseconds
  duration?: number; // in milliseconds
  threshold?: number;
  once?: boolean; // false to re-trigger on every scroll into view
  className?: string;
}

export function Reveal({
  children,
  variant = 'fade-up',
  delay = 0,
  duration = 800,
  threshold = 0.15,
  once = false,
  className,
  ...props
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Reset state on every route change so animations always replay on page entry
    setIsVisible(false);

    const node = ref.current;
    if (!node) return;

    // Respect reduced motion preference
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsVisible(true);
      return;
    }

    let observer: IntersectionObserver | null = null;

    // Delay slightly to allow layout and scroll position reset (window.scrollTo 0,0)
    const timeoutId = setTimeout(() => {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            if (once) {
              observer?.unobserve(node);
            }
          } else if (!once) {
            // Re-arm animation when scrolled out of view
            setIsVisible(false);
          }
        },
        {
          threshold,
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
  }, [pathname, threshold, once]);

  const variantStyles = {
    'fade-up': isVisible
      ? 'opacity-100 translate-y-0'
      : 'opacity-0 translate-y-8',
    'fade-in': isVisible ? 'opacity-100' : 'opacity-0',
    'slide-up': isVisible
      ? 'opacity-100 translate-y-0'
      : 'opacity-0 translate-y-12',
    'scale-up': isVisible
      ? 'opacity-100 scale-100'
      : 'opacity-0 scale-95',
  };

  return (
    <div
      ref={ref}
      style={{
        transitionDuration: `${duration}ms`,
        transitionDelay: isVisible ? `${delay}ms` : '0ms',
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className={cn(
        'transition-all will-change-[opacity,transform]',
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
