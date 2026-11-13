'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export function ScrollToTop() {
  const pathname = usePathname();

  useEffect(() => {
    // Disable browser default scroll restoration
    if (typeof window !== 'undefined' && 'scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  // Handle route changes and initial page loads
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const hash = window.location.hash;

    if (hash) {
      const targetId = hash.replace('#', '');
      
      const scrollToTarget = () => {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return true;
        }
        return false;
      };

      // First reset to top immediately so the transition starts from the top
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

      // After brief tick, smoothly scroll to target section
      const timer = setTimeout(() => {
        if (!scrollToTarget()) {
          // Retry once more if component needed an extra render tick
          setTimeout(scrollToTarget, 100);
        }
      }, 150);

      return () => clearTimeout(timer);
    } else {
      // Normal page navigation without hash: force instant scroll to top
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      const frameId = requestAnimationFrame(() => {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      });
      return () => cancelAnimationFrame(frameId);
    }
  }, [pathname]);

  // Handle in-page clicks and hashchange events (e.g. already on /iletisim and clicking a contact CTA)
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleLinkClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement)?.closest('a');
      if (!anchor) return;

      const href = anchor.getAttribute('href');
      if (href && href.includes('#iletisim-formu')) {
        const currentPath = window.location.pathname.replace(/\/$/, '');
        const isAlreadyOnContact = currentPath === '/iletisim';

        if (isAlreadyOnContact) {
          e.preventDefault();
          const formElement = document.getElementById('iletisim-formu');
          if (formElement) {
            formElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
            window.history.pushState(null, '', '/iletisim#iletisim-formu');
          }
        }
      }
    };

    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash) {
        const targetId = hash.replace('#', '');
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    };

    document.addEventListener('click', handleLinkClick);
    window.addEventListener('hashchange', handleHashChange);

    return () => {
      document.removeEventListener('click', handleLinkClick);
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  return null;
}
