'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Reveal } from '@/components/ui/Reveal';
import { ImageReveal } from '@/components/ui/ImageReveal';
import { ROUTES } from '@/config/routes';
import { ArrowRight } from 'lucide-react';

export function HomePhilosophy() {
  return (
    <section className="py-20 sm:py-28 lg:py-32 bg-forest overflow-hidden">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Text Column */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <Reveal variant="fade-up" delay={100}>
              <Eyebrow>YALNIZCA NASIL GÖRÜNDÜĞÜ DEĞİL. NASIL HİSSETTİRDİĞİ.</Eyebrow>
            </Reveal>

            <Reveal variant="fade-up" delay={200}>
              <h2 className="font-serif text-[36px] sm:text-[46px] lg:text-[56px] font-normal leading-[1.1] tracking-[-0.02em] text-cream mb-6">
                Kusursuzca kendiliğinden olanlar için.
              </h2>
            </Reveal>

            <Reveal variant="fade-up" delay={300}>
              <p className="text-sage text-[15px] sm:text-[16px] leading-[1.7] max-w-xl mb-8">
                Titreyen eller. Duvaktaki hafif rüzgâr. Asla bitmesini
                istemediğiniz o son dans. Biz, uçup giden hisleri tekrar tekrar
                dönebileceğiniz zamansız hikâyelere dönüştüren bir düğün
                fotoğrafçılığı ve sinema ekibiyiz.
              </p>
            </Reveal>

            <Reveal variant="fade-up" delay={400}>
              <div>
                <Link
                  href={ROUTES.about}
                  className="inline-flex items-center space-x-2 text-[12px] font-semibold tracking-[0.14em] uppercase text-cream hover:text-coral transition-colors py-2 group"
                >
                  <span>HİKÂYEMİZİ VE FELSEFEMİZİ OKUYUN</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 text-coral" />
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Right Image Column with ImageReveal */}
          <div className="lg:col-span-5">
            <ImageReveal delay={250}>
              <div className="relative aspect-[3/4] sm:aspect-[4/5] w-full overflow-hidden bg-forest-deep border border-forest-border/40 group">
                <Image
                  src="/images/holding-hands.jpg"
                  alt="Altın gün ışığında kenetlenen eller"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-forest-deep/10 pointer-events-none" />
              </div>
            </ImageReveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
