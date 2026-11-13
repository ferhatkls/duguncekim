'use client';

import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';
import { ROUTES } from '@/config/routes';
import { Camera, Film as FilmIcon, Check } from 'lucide-react';

export function HomeTwoWays() {
  return (
    <section className="py-20 sm:py-28 lg:py-32 bg-forest-deep border-t border-forest-border/30">
      <Container>
        <Reveal variant="fade-up" delay={100}>
          <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
            <Eyebrow>HATIRLAMANIN İKİ YOLU. TEK BİR GÜZEL HİKÂYE.</Eyebrow>
            <h2 className="font-serif text-[36px] sm:text-[46px] lg:text-[54px] font-normal leading-[1.1] tracking-[-0.02em] text-cream">
              Fotoğraf ve Hareket.
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {/* Photography Block */}
          <Reveal variant="fade-up" delay={200} duration={850}>
            <div className="bg-forest p-8 sm:p-10 lg:p-12 border border-forest-border/40 flex flex-col justify-between h-full">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-coral text-[11px] font-semibold tracking-[0.16em] uppercase">
                    01 / FOTOĞRAF
                  </span>
                  <Camera className="w-5 h-5 text-coral/80" />
                </div>

                <h3 className="font-serif text-[28px] sm:text-[34px] font-normal text-cream leading-[1.2] mb-4">
                  Durağan, ama asla sessiz değil.
                </h3>

                <p className="text-sage text-[15px] leading-[1.65] mb-8">
                  Beklenmeyeni yakalama tutkusuyla editoryal düğün fotoğrafçılığı.
                  Sanatsal portreler, doğal anlar ve aradaki tüm o değerli
                  ayrıntılar.
                </p>

                <ul className="space-y-3 mb-10 text-[13px] text-cream/90">
                  <li className="flex items-center space-x-3">
                    <Check className="w-4 h-4 text-coral shrink-0" />
                    <span>Doğal ışık odaklı editoryal bakış</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <Check className="w-4 h-4 text-coral shrink-0" />
                    <span>Özenle düzenlenmiş yüksek çözünürlüklü galeri</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <Check className="w-4 h-4 text-coral shrink-0" />
                    <span>Kişiye özel çevrimiçi dijital teslimat</span>
                  </li>
                </ul>
              </div>

              <Button href={ROUTES.portfolio} variant="primary" className="w-full">
                FOTOĞRAFLARI KEŞFEDİN
              </Button>
            </div>
          </Reveal>

          {/* Videography Block */}
          <Reveal variant="fade-up" delay={350} duration={850}>
            <div className="bg-forest p-8 sm:p-10 lg:p-12 border border-forest-border/40 flex flex-col justify-between h-full">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-coral text-[11px] font-semibold tracking-[0.16em] uppercase">
                    02 / VİDEO PRODÜKSİYON
                  </span>
                  <FilmIcon className="w-5 h-5 text-coral/80" />
                </div>

                <h3 className="font-serif text-[28px] sm:text-[34px] font-normal text-cream leading-[1.2] mb-4">
                  Hepsini, yeniden hissedin.
                </h3>

                <p className="text-sage text-[15px] leading-[1.65] mb-8">
                  Seslerinizden, günün ritminden ve en içten duygularınızdan örülen
                  sinematik düğün filmleri.
                </p>

                <ul className="space-y-3 mb-10 text-[13px] text-cream/90">
                  <li className="flex items-center space-x-3">
                    <Check className="w-4 h-4 text-coral shrink-0" />
                    <span>Sinematik highlight klip & belgesel film</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <Check className="w-4 h-4 text-coral shrink-0" />
                    <span>Özel ses kayıtları ve ritmik müzik kurgusu</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <Check className="w-4 h-4 text-coral shrink-0" />
                    <span>Sosyal medya için dikey teaser seçenekleri</span>
                  </li>
                </ul>
              </div>

              <Button href={ROUTES.films} variant="primary" className="w-full">
                FİLMLERİ KEŞFEDİN
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
