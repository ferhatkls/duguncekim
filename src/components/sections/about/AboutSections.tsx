'use client';

import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';
import { ImageReveal } from '@/components/ui/ImageReveal';
import { aboutContent } from '@/content/about';
import { ROUTES } from '@/config/routes';
import { InstagramIcon } from '@/components/ui/Icons';

export function AboutSections() {
  const { philosophy, rooted } = aboutContent;

  return (
    <div className="py-16 sm:py-24 space-y-24 sm:space-y-32">
      {/* Editorial Philosophy Section */}
      <section>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Image with ImageReveal */}
            <div className="lg:col-span-5 order-2 lg:order-1">
              <ImageReveal delay={150}>
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-forest-deep border border-forest-border/40 group">
                  <Image
                    src={philosophy.image}
                    alt={philosophy.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
              </ImageReveal>
            </div>

            {/* Right Text Column with Staggered Reveal */}
            <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col justify-center">
              <Reveal variant="fade-up" delay={100}>
                <Eyebrow>{philosophy.eyebrow}</Eyebrow>
              </Reveal>

              <Reveal variant="fade-up" delay={200}>
                <h2 className="font-serif text-[34px] sm:text-[46px] lg:text-[54px] font-normal leading-[1.1] tracking-[-0.02em] text-cream mb-6">
                  {philosophy.title}
                </h2>
              </Reveal>

              <Reveal variant="fade-up" delay={300}>
                <p className="text-sage text-[15px] sm:text-[16px] leading-[1.7] mb-6">
                  {philosophy.paragraph1}
                </p>
              </Reveal>

              <Reveal variant="fade-up" delay={400}>
                <p className="text-sage text-[15px] sm:text-[16px] leading-[1.7] mb-8">
                  {philosophy.paragraph2}
                </p>
              </Reveal>

              <Reveal variant="fade-up" delay={500}>
                <div>
                  <Button href={ROUTES.contactForm} size="lg">
                    {philosophy.buttonText}
                  </Button>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* Rooted in Samsun Section */}
      <section className="border-t border-forest-border/30 pt-20 sm:pt-28">
        <Container>
          <Reveal variant="fade-up" delay={100}>
            <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
              <h2 className="font-serif text-[34px] sm:text-[46px] lg:text-[54px] font-normal leading-[1.1] tracking-[-0.02em] text-cream mb-5">
                {rooted.title}
              </h2>
              <p className="text-sage text-[15px] sm:text-[17px] leading-[1.7]">
                {rooted.description}
              </p>
            </div>
          </Reveal>

          <ImageReveal delay={250}>
            <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden bg-forest-deep border border-forest-border/40 group">
              <Image
                src={rooted.image}
                alt={rooted.imageAlt}
                fill
                sizes="100vw"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-forest-deep/15 pointer-events-none" />
            </div>
          </ImageReveal>

          <Reveal variant="fade-in" delay={400}>
            <div className="text-center mt-6">
              <div className="inline-flex items-center space-x-2 text-[11px] font-semibold tracking-[0.16em] uppercase text-sage select-none cursor-default">
                <InstagramIcon className="w-3.5 h-3.5 text-coral" />
                <span>{rooted.captionText}</span>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </div>
  );
}
