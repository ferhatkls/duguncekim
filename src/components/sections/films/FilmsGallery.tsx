'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { Film } from '@/types';
import { Play, Film as FilmIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FilmsGalleryProps {
  films: Film[];
}

type FilmFilter = 'all' | 'teasers' | 'highlights' | 'feature';

const filterTabs: { id: FilmFilter; label: string }[] = [
  { id: 'all', label: 'TÜMÜ' },
  { id: 'teasers', label: 'TEASER' },
  { id: 'highlights', label: 'HIGHLIGHT' },
  { id: 'feature', label: 'UZUN METRAJ' },
];

export function FilmsGallery({ films }: FilmsGalleryProps) {
  const [activeFilter, setActiveFilter] = useState<FilmFilter>('all');

  const filteredFilms =
    activeFilter === 'all'
      ? films
      : films.filter((film) => film.category === activeFilter);

  return (
    <div className="py-16 sm:py-24">
      <Container>
        {/* Filter Tabs with Reveal */}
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

        {/* Films Grid with Staggered Delays */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filteredFilms.map((film, index) => (
            <Reveal
              key={film.id}
              variant="fade-up"
              delay={index * 150}
              duration={850}
            >
              <div className="group flex flex-col bg-forest-deep border border-forest-border/40 overflow-hidden h-full">
                {/* Video Poster with Play Icon & Badge */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-forest flex items-center justify-center">
                  <Image
                    src={film.image}
                    alt={film.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-forest-deep/30 group-hover:bg-forest-deep/15 transition-colors" />

                  {/* Coming Soon Badge */}
                  <div className="absolute top-4 left-4 z-10">
                    <span className="bg-forest-deep/90 text-coral text-[9px] font-semibold tracking-[0.16em] uppercase px-3 py-1.5 border border-forest-border/50">
                      {film.badge}
                    </span>
                  </div>

                  {/* Centered Play Button Overlay */}
                  <div className="relative z-10 w-14 h-14 rounded-full bg-forest-deep/80 border border-coral/60 flex items-center justify-center group-hover:bg-coral group-hover:border-coral transition-all duration-300 group-hover:scale-110 shadow-lg">
                    <Play className="w-5 h-5 text-cream group-hover:text-forest fill-current transition-colors ml-0.5" />
                  </div>

                  {film.duration && (
                    <div className="absolute bottom-4 right-4 z-10">
                      <span className="bg-forest-deep/90 text-cream/90 text-[10px] font-medium tracking-wider uppercase px-2.5 py-1">
                        {film.duration}
                      </span>
                    </div>
                  )}
                </div>

                {/* Film Details */}
                <div className="p-6 sm:p-7 flex flex-col justify-between flex-1 bg-forest-deep">
                  <div>
                    <p className="text-coral text-[10px] sm:text-[11px] font-semibold tracking-[0.15em] uppercase mb-2">
                      {film.categoryLabel}
                    </p>
                    <h3 className="font-serif text-[22px] sm:text-[24px] font-normal text-cream leading-[1.2] mb-3">
                      {film.title}
                    </h3>
                    {film.description && (
                      <p className="text-sage text-[14px] leading-[1.6]">
                        {film.description}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Feature Teaser Banner */}
        <Reveal variant="fade-up" delay={200} duration={800}>
          <div className="mt-16 sm:mt-24 bg-forest p-8 sm:p-12 border border-forest-border/40 text-center">
            <FilmIcon className="w-8 h-8 text-coral mx-auto mb-4" />
            <h2 className="font-serif text-[28px] sm:text-[36px] font-normal text-cream mb-3">
              En yeni sinematik hikâyelerimiz yakında burada.
            </h2>
            <p className="text-sage text-[14px] sm:text-[15px] max-w-xl mx-auto">
              Teaser’lar, düğün klipleri ve belgesel tadında uzun metraj filmler
              için çalışmalarımız sürüyor. Bizi takip etmeye devam edin.
            </p>
          </div>
        </Reveal>
      </Container>
    </div>
  );
}
