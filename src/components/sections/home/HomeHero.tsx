'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Reveal } from '@/components/ui/Reveal';
import { ROUTES } from '@/config/routes';

export function HomeHero() {
  return (
    <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden">
      {/* Background Hero Image with subtle scale */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/couple-hills.jpg"
          alt="Bora Film Düğün Fotoğrafçılığı — Dağlarda gün batımı çift çekimi"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center scale-105 transition-transform duration-1000 ease-out"
        />
        {/* Dark Vignette Overlay for readability */}
        <div className="absolute inset-0 bg-forest-deep/60 sm:bg-forest-deep/55 backdrop-brightness-90" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest via-transparent to-forest-deep/70" />
      </div>

      {/* Hero Content with Staggered Entrance */}
      <div className="relative z-10 max-w-[1104px] mx-auto px-5 sm:px-8 lg:px-12 py-24 sm:py-32 text-center flex flex-col items-center">
        <Reveal variant="fade-up" delay={100} duration={800}>
          <Eyebrow color="coral" className="mb-4 sm:mb-6">
            DÜĞÜN FOTOĞRAFÇILIĞI & SİNEMATİK FİLMLER
          </Eyebrow>
        </Reveal>

        <Reveal variant="fade-up" delay={250} duration={900}>
          <h1 className="font-serif text-[44px] sm:text-[68px] lg:text-[88px] font-normal leading-[1.05] tracking-[-0.02em] text-cream max-w-4xl mb-4 sm:mb-6">
            Bazı günler{' '}
            <span className="font-serif italic text-coral block mt-1 sm:mt-2">
              sonsuza dek yaşamayı hak eder.
            </span>
          </h1>
        </Reveal>

        <Reveal variant="fade-up" delay={400} duration={800}>
          <p className="text-cream/90 text-[15px] sm:text-[17px] font-normal tracking-wide max-w-xl mb-8 sm:mb-10">
            Samsun merkezli. Sevginin götürdüğü her yerde.
          </p>
        </Reveal>

        <Reveal variant="fade-up" delay={550} duration={800}>
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 w-full sm:w-auto">
            <Button href={ROUTES.portfolio} size="lg" className="w-full sm:w-auto">
              HİKÂYELERİ KEŞFEDİN
            </Button>
            <Button
              href={ROUTES.films}
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto"
            >
              FİLMLERİ KEŞFEDİN
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
