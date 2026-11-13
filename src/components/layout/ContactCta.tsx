'use client';

import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';
import { siteConfig } from '@/content/site';
import { Phone } from 'lucide-react';
import { InstagramIcon } from '@/components/ui/Icons';

export function ContactCta() {
  return (
    <section className="py-24 sm:py-28 lg:py-32 bg-forest border-t border-forest-border/40">
      <Container className="text-center">
        <Reveal variant="fade-up" delay={100}>
          <h2 className="font-serif text-[38px] sm:text-[50px] lg:text-[60px] font-normal leading-[1.1] tracking-[-0.02em] text-cream max-w-3xl mx-auto mb-10 sm:mb-12">
            {siteConfig.globalCta.title}
          </h2>
        </Reveal>

        <Reveal variant="fade-up" delay={250}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-8">
            <Button href={siteConfig.globalCta.buttonHref} size="lg">
              {siteConfig.globalCta.buttonText}
            </Button>

            <div className="flex items-center space-x-6 pt-2 sm:pt-0">
              <a
                href={siteConfig.globalCta.phoneHref}
                className="inline-flex items-center space-x-2 text-[12px] font-semibold tracking-[0.14em] uppercase text-cream hover:text-coral transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-coral" />
                <span>{siteConfig.globalCta.phoneText}</span>
              </a>

              <div className="inline-flex items-center space-x-2 text-[12px] font-semibold tracking-[0.14em] uppercase text-sage select-none cursor-default">
                <InstagramIcon className="w-3.5 h-3.5 text-coral/80" />
                <span>{siteConfig.globalCta.instagramHandle}</span>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
