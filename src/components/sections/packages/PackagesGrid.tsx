'use client';

import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';
import { PackageTier, ProcessStep } from '@/types';
import { ROUTES } from '@/config/routes';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PackagesGridProps {
  packages: PackageTier[];
  processSteps: ProcessStep[];
}

export function PackagesGrid({ packages, processSteps }: PackagesGridProps) {
  return (
    <div className="py-16 sm:py-24">
      <Container>
        {/* 3 Packages Cards with Staggered Entrance */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch mb-24 sm:mb-32">
          {packages.map((pkg, index) => {
            const isFeatured = pkg.isFeatured;

            return (
              <Reveal
                key={pkg.id}
                variant="fade-up"
                delay={index * 150}
                duration={850}
                className="h-full"
              >
                <div
                  className={cn(
                    'flex flex-col justify-between p-8 sm:p-10 border transition-transform duration-300 h-full',
                    isFeatured
                      ? 'bg-sand text-forest border-transparent lg:-translate-y-2 shadow-2xl'
                      : 'bg-forest-deep text-cream border-forest-border/40'
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.16em] uppercase text-coral">
                        {pkg.tag}
                      </span>
                      {isFeatured && (
                        <span className="text-[10px] font-semibold tracking-wider uppercase px-2.5 py-1 bg-forest text-cream">
                          ÖNERİLEN
                        </span>
                      )}
                    </div>

                    <h3
                      className={cn(
                        'font-serif text-[30px] sm:text-[36px] font-normal leading-[1.1] mb-2',
                        isFeatured ? 'text-forest' : 'text-cream'
                      )}
                    >
                      {pkg.title}
                    </h3>

                    <p
                      className={cn(
                        'text-[14px] leading-[1.6] mb-8',
                        isFeatured ? 'text-forest/80' : 'text-sage'
                      )}
                    >
                      {pkg.subtitle}
                    </p>

                    <div
                      className={cn(
                        'py-4 border-y mb-8',
                        isFeatured
                          ? 'border-forest/15'
                          : 'border-forest-border/40'
                      )}
                    >
                      <p
                        className={cn(
                          'text-[11px] font-medium tracking-[0.14em] uppercase mb-1',
                          isFeatured ? 'text-forest/70' : 'text-sage'
                        )}
                      >
                        FİYATLANDIRMA
                      </p>
                      <p
                        className={cn(
                          'font-serif text-[24px] sm:text-[28px]',
                          isFeatured ? 'text-forest' : 'text-cream'
                        )}
                      >
                        {pkg.price}
                      </p>
                    </div>

                    <ul className="space-y-4 mb-10 text-[13px] sm:text-[14px]">
                      {pkg.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start space-x-3">
                          <Check
                            className={cn(
                              'w-4 h-4 shrink-0 mt-0.5',
                              isFeatured ? 'text-forest' : 'text-coral'
                            )}
                          />
                          <span
                            className={
                              isFeatured ? 'text-forest/90' : 'text-cream/90'
                            }
                          >
                            {feat}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button
                    href={ROUTES.contactForm}
                    variant={isFeatured ? 'dark' : 'primary'}
                    className="w-full text-center"
                  >
                    {pkg.buttonText}
                  </Button>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Process Steps ("How It Works") */}
        <div className="border-t border-forest-border/40 pt-20 sm:pt-28">
          <Reveal variant="fade-up" delay={100}>
            <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
              <p className="text-coral text-[11px] font-semibold tracking-[0.16em] uppercase mb-3">
                ÇALIŞMA SÜRECİMİZ
              </p>
              <h2 className="font-serif text-[34px] sm:text-[46px] lg:text-[52px] font-normal leading-[1.1] tracking-[-0.02em] text-cream">
                Güzel bir başlangıca doğru sade adımlar.
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {processSteps.map((step, idx) => (
              <Reveal
                key={step.number}
                variant="fade-up"
                delay={150 + idx * 150}
                duration={850}
                className="h-full"
              >
                <div className="bg-forest-deep p-8 border border-forest-border/30 flex flex-col justify-between h-full">
                  <div>
                    <span className="font-serif text-[36px] text-coral/80 block mb-4">
                      {step.number}
                    </span>
                    <h3 className="font-serif text-[22px] sm:text-[24px] font-normal text-cream mb-3">
                      {step.title}
                    </h3>
                    <p className="text-sage text-[14px] sm:text-[15px] leading-[1.65]">
                      {step.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}
