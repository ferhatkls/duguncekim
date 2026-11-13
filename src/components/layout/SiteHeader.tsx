'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { siteConfig } from '@/content/site';
import { ROUTES, CONTACT_INFO } from '@/config/routes';
import { Button } from '@/components/ui/Button';
import { Menu, X, Phone, MessageCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Prevent scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  const isAlreadyOnContact = pathname === ROUTES.contact;

  const handleHeaderCtaClick = (e: React.MouseEvent) => {
    // When already on /iletisim, smoothly scroll to the contact form
    if (isAlreadyOnContact) {
      e.preventDefault();
      setMobileMenuOpen(false);
      const formEl = document.getElementById('iletisim-formu');
      if (formEl) {
        formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        window.history.pushState(null, '', ROUTES.contactForm);
      }
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-forest-deep/95 backdrop-blur-md border-b border-forest-border/40 transition-colors">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link
          href={ROUTES.home}
          className="font-serif text-[28px] sm:text-[32px] tracking-[-0.04em] text-cream hover:text-coral transition-colors duration-300 select-none lowercase"
        >
          {siteConfig.brand}
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center space-x-7 lg:space-x-9">
          {siteConfig.navItems.map((item) => {
            const isActive =
              item.href === ROUTES.home
                ? pathname === ROUTES.home
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'text-[11px] lg:text-[12px] font-semibold tracking-[0.14em] uppercase transition-colors duration-300 py-2',
                  isActive
                    ? 'text-coral'
                    : 'text-cream/90 hover:text-coral'
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Header CTA */}
        <div className="hidden md:flex items-center">
          <Button
            href={siteConfig.headerCta.href}
            size="sm"
            onClick={handleHeaderCtaClick}
          >
            {siteConfig.headerCta.label}
          </Button>
        </div>

        {/* Mobile Actions: WhatsApp Icon + Hamburger Menu */}
        <div className="flex md:hidden items-center space-x-2">
          <a
            href={CONTACT_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="p-2 text-coral hover:text-coral-hover transition-colors"
          >
            <MessageCircle className="w-5 h-5" />
          </a>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 text-cream hover:text-coral transition-colors focus:outline-none"
            aria-label={mobileMenuOpen ? 'Menüyü Kapat' : 'Menüyü Aç'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 top-20 z-40 bg-forest-deep flex flex-col justify-between px-6 py-8 overflow-y-auto border-t border-forest-border/40 md:hidden animate-in fade-in duration-200">
          <nav className="flex flex-col space-y-4 pt-2">
            {siteConfig.navItems.map((item) => {
              const isActive =
                item.href === ROUTES.home
                  ? pathname === ROUTES.home
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    'text-[18px] sm:text-[20px] font-serif tracking-[0.02em] transition-colors py-2 border-b border-forest-border/20',
                    isActive ? 'text-coral' : 'text-cream hover:text-coral'
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex flex-col space-y-4 pt-8">
            <Button
              href={siteConfig.headerCta.href}
              className="w-full text-center py-4"
              onClick={(e) => {
                if (isAlreadyOnContact) {
                  handleHeaderCtaClick(e);
                } else {
                  setMobileMenuOpen(false);
                }
              }}
            >
              {siteConfig.headerCta.label}
            </Button>

            <div className="pt-4 border-t border-forest-border/30 flex flex-col space-y-2 text-[12px] tracking-wider text-sage uppercase">
              <a
                href={CONTACT_INFO.phoneHref}
                className="flex items-center space-x-2 text-cream hover:text-coral py-1"
              >
                <Phone className="w-4 h-4 text-coral" />
                <span>{CONTACT_INFO.phone}</span>
              </a>
              <p className="text-[11px] text-sage/70 pt-2">
                {CONTACT_INFO.location}
              </p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
