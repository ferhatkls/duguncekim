'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { Story } from '@/types';
import { cn } from '@/lib/utils';

interface PortfolioGalleryProps {
  stories: Story[];
}

type CategoryFilter = 'all' | 'weddings' | 'couples' | 'destinations';

const filterTabs: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: 'TÜMÜ' },
  { id: 'weddings', label: 'DÜĞÜNLER' },
  { id: 'couples', label: 'ÇİFTLER' },
  { id: 'destinations', label: 'DESTİNASYON' },
];

export function PortfolioGallery({ stories }: PortfolioGalleryProps) {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('all');

  const filteredStories =
    activeFilter === 'all'
      ? stories
      : stories.filter((story) => story.category === activeFilter);

  return (
    <div className="py-16 sm:py-24">
      <Container>
        {/* Filter Pills with Reveal */}
        <Reveal variant="fade-up" delay={100} duration={700}>
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-14 sm:mb-20">
            {filterTabs.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveFilter(tab.id)}
                  className={cn(
                    'text-[11px] font-semibold tracking-[0.14em] uppercase px-5 py-2.5 transition-all duration-300 rounded-none cursor-pointer',
                    isActive
                      ? 'bg-forest-deep text-cream border border-coral'
                      : 'bg-transparent text-sage border border-forest-border/60 hover:text-cream hover:border-cream/50'
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* 8-Card Grid with Staggered Scroll Reveal */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredStories.map((story, index) => (
            <Reveal
              key={story.id}
              variant="fade-up"
              delay={(index % 3) * 120}
              duration={850}
            >
              <div className="group flex flex-col bg-forest-deep border border-forest-border/40 overflow-hidden h-full">
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-forest">
                  <Image
                    src={story.image}
                    alt={story.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-forest-deep/15 group-hover:bg-forest-deep/5 transition-colors" />
                </div>

                <div className="p-6 sm:p-7 flex flex-col justify-between flex-1 bg-forest-deep">
                  <p className="text-coral text-[10px] sm:text-[11px] font-semibold tracking-[0.15em] uppercase mb-2">
                    {story.categoryLabel}
                  </p>
                  <h3 className="font-serif text-[22px] sm:text-[24px] font-normal text-cream group-hover:text-coral transition-colors leading-[1.2]">
                    {story.title}
                  </h3>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </div>
  );
}
