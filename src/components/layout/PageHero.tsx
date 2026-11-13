'use client';

import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Reveal } from '@/components/ui/Reveal';
import { ArrowDown } from 'lucide-react';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description?: string;
  centered?: boolean;
}

export function PageHero({
  eyebrow,
  title,
  description,
  centered = false,
}: PageHeroProps) {
  return (
    <section className="relative min-h-[75vh] sm:min-h-[82vh] flex flex-col justify-between pt-16 sm:pt-24 pb-10 sm:pb-14 border-b border-forest-border/30 overflow-hidden">
      {/* Background ambient gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/60 via-forest to-forest pointer-events-none" />

      {/* Main Intro Content */}
      <div className="relative z-10 flex-1 flex flex-col justify-center">
        <Container className={centered ? 'text-center' : ''}>
          <Reveal variant="fade-up" delay={100} duration={700}>
            <Eyebrow color="coral" className="mb-4 sm:mb-6">
              {eyebrow}
            </Eyebrow>
          </Reveal>

          <Reveal variant="fade-up" delay={250} duration={900}>
            <h1 className="font-serif text-[48px] sm:text-[72px] lg:text-[96px] font-normal leading-[1.03] tracking-[-0.03em] text-cream max-w-4xl mb-6 sm:mb-8">
              {title}
            </h1>
          </Reveal>

          {description && (
            <Reveal variant="fade-up" delay={450} duration={800}>
              <p
                className={`text-sage text-[16px] sm:text-[18px] leading-[1.7] max-w-2xl font-normal ${
                  centered ? 'mx-auto' : ''
                }`}
              >
                {description}
              </p>
            </Reveal>
          )}
        </Container>
      </div>

      {/* Subtle Scroll Cue at the bottom */}
      <div className="relative z-10 pt-8">
        <Container className={centered ? 'text-center' : ''}>
          <Reveal variant="fade-in" delay={700} duration={1000}>
            <div className="inline-flex items-center space-x-2 text-[10px] font-semibold tracking-[0.2em] uppercase text-sage/70 select-none">
              <span>KEŞFETMEK İÇİN KAYDIRIN</span>
              <ArrowDown className="w-3.5 h-3.5 text-coral animate-bounce" />
            </div>
          </Reveal>
        </Container>
      </div>
    </section>
  );
}
