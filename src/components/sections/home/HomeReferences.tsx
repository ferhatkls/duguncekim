'use client';

import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Reveal } from '@/components/ui/Reveal';
import { referencesContent } from '@/content/references';
import { Star, Quote } from 'lucide-react';
import { cn } from '@/lib/utils';

export function HomeReferences() {
  const { eyebrow, title, description, testimonials, partnersTitle, partners } =
    referencesContent;

  const repeatedPartners = [
    ...partners,
    ...partners,
    ...partners,
    ...partners,
  ];

  return (
    <section className="py-24 sm:py-32 bg-forest-deep border-t border-forest-border/30 overflow-hidden">
      <Container>
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <Reveal variant="fade-up" delay={100}>
            <Eyebrow color="coral">{eyebrow}</Eyebrow>
          </Reveal>

          <Reveal variant="fade-up" delay={200}>
            <h2 className="font-serif text-[36px] sm:text-[48px] lg:text-[56px] font-normal leading-[1.1] tracking-[-0.02em] text-cream mb-5">
              {title}
            </h2>
          </Reveal>

          <Reveal variant="fade-up" delay={300}>
            <p className="text-sage text-[15px] sm:text-[16px] leading-[1.7] max-w-2xl mx-auto">
              {description}
            </p>
          </Reveal>
        </div>

        {/* 3 Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-20 sm:mb-24">
          {testimonials.map((item, index) => (
            <Reveal
              key={item.id}
              variant="fade-up"
              delay={150 + index * 120}
              duration={850}
              className="h-full"
            >
              <div className="bg-forest p-8 sm:p-10 border border-forest-border/40 flex flex-col justify-between h-full group hover:border-coral/60 transition-colors duration-500 relative">
                <div>
                  {/* Top Quote Icon & Stars */}
                  <div className="flex items-center justify-between mb-6">
                    <Quote className="w-8 h-8 text-coral/40 group-hover:text-coral transition-colors" />
                    <div className="flex items-center space-x-1 text-coral">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                  </div>

                  {/* Quote Body */}
                  <p className="text-cream/90 text-[14px] sm:text-[15px] leading-[1.75] font-light mb-8 italic">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                {/* Author Info */}
                <div className="pt-6 border-t border-forest-border/30">
                  <h4 className="font-serif text-[20px] font-normal text-cream group-hover:text-coral transition-colors mb-1">
                    {item.names}
                  </h4>
                  <p className="text-[12px] text-sage tracking-wider uppercase mb-1">
                    {item.location} · {item.year}
                  </p>
                  <p className="text-[11px] text-coral/80 font-medium tracking-wide">
                    {item.collection}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>

      {/* Prestigious Venues & Partners Marquee Ribbon */}
      <div className="border-t border-forest-border/30 pt-12 sm:pt-14">
        <Container className="text-center mb-6">
          <Reveal variant="fade-in" delay={100}>
            <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-sage/70">
              {partnersTitle}
            </p>
          </Reveal>
        </Container>

        <div className="py-4 bg-forest/40 border-y border-forest-border/20 overflow-hidden select-none">
          <div className="flex w-max animate-marquee space-x-12 sm:space-x-16 items-center">
            {repeatedPartners.map((partner, idx) => (
              <div key={`${partner.id}-${idx}`} className="inline-flex items-center space-x-12 sm:space-x-16">
                <span
                  className={cn(
                    'text-[15px] sm:text-[17px] text-cream/70 hover:text-coral transition-colors duration-300 whitespace-nowrap cursor-default',
                    partner.styleClass
                  )}
                >
                  {partner.name}
                </span>
                <span className="text-coral/50 text-[10px]">✦</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
