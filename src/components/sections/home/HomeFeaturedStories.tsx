'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Reveal } from '@/components/ui/Reveal';
import { featuredStories } from '@/content/stories';
import { ROUTES } from '@/config/routes';
import { ArrowRight } from 'lucide-react';

export function HomeFeaturedStories() {
  return (
    <section className="py-20 sm:py-28 lg:py-32 bg-forest border-t border-forest-border/30">
      <Container>
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 sm:mb-16 gap-4">
          <Reveal variant="fade-up" delay={100}>
            <div>
              <Eyebrow>ÖNE ÇIKAN ÇALIŞMALAR</Eyebrow>
              <h2 className="font-serif text-[36px] sm:text-[48px] lg:text-[56px] font-normal leading-[1.1] tracking-[-0.02em] text-cream">
                Her karede, aşk.
              </h2>
            </div>
          </Reveal>

          <Reveal variant="fade-up" delay={200}>
            <Link
              href={ROUTES.portfolio}
              className="inline-flex items-center space-x-2 text-[12px] font-semibold tracking-[0.14em] uppercase text-cream hover:text-coral transition-colors group select-none py-1"
            >
              <span>PORTFOLYOYA GÖZ ATIN</span>
              <ArrowRight className="w-4 h-4 text-coral transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>

        {/* 3-Card Grid with Staggered Delays */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {featuredStories.map((story, index) => (
            <Reveal
              key={story.id}
              variant="fade-up"
              delay={150 + index * 150}
              duration={850}
            >
              <Link
                href={ROUTES.portfolio}
                className="group flex flex-col bg-forest-deep border border-forest-border/40 overflow-hidden"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-forest">
                  <Image
                    src={story.image}
                    alt={story.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-forest-deep/15 group-hover:bg-forest-deep/5 transition-colors" />
                </div>

                <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between bg-forest-deep">
                  <div>
                    <p className="text-coral text-[10px] sm:text-[11px] font-semibold tracking-[0.15em] uppercase mb-2">
                      {story.categoryLabel}
                    </p>
                    <h3 className="font-serif text-[22px] sm:text-[26px] font-normal text-cream group-hover:text-coral transition-colors leading-[1.2]">
                      {story.title}
                    </h3>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
