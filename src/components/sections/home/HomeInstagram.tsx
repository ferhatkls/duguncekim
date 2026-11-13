'use client';

import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Reveal } from '@/components/ui/Reveal';
import { instagramFeed } from '@/content/stories';
import { InstagramIcon } from '@/components/ui/Icons';

export function HomeInstagram() {
  return (
    <section className="py-20 sm:py-28 lg:py-32 bg-forest border-t border-forest-border/30">
      <Container>
        <Reveal variant="fade-up" delay={100}>
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
            <Eyebrow>ANA BİRAZ DAHA YAKINDAN</Eyebrow>
            <h2 className="font-serif text-[36px] sm:text-[46px] lg:text-[54px] font-normal leading-[1.1] tracking-[-0.02em] text-cream">
              Objektifin ardındaki hayat.
            </h2>
          </div>
        </Reveal>

        {/* 4-Image Grid with Staggered Entrance */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-10 sm:mb-12">
          {instagramFeed.map((item, index) => (
            <Reveal
              key={item.id}
              variant="fade-up"
              delay={150 + index * 100}
              duration={800}
            >
              <div className="relative aspect-square overflow-hidden bg-forest-deep border border-forest-border/30 group">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-forest-deep/20 group-hover:bg-transparent transition-colors" />
              </div>
            </Reveal>
          ))}
        </div>

        {/* Visual Brand Badge (Non-redirecting as specified) */}
        <Reveal variant="fade-in" delay={400}>
          <div className="text-center">
            <div className="inline-flex items-center space-x-2.5 text-[11px] sm:text-[12px] font-semibold tracking-[0.15em] uppercase text-cream/90 bg-forest-deep py-3.5 px-7 border border-forest-border/50 select-none cursor-default">
              <InstagramIcon className="w-4 h-4 text-coral" />
              <span>HİKÂYELERİ TAKİP EDİN · @BORAFILLM</span>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
