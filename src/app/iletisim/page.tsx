import type { Metadata } from 'next';
import { PageHero } from '@/components/layout/PageHero';
import { ContactSection } from '@/components/sections/contact/ContactSection';

export const metadata: Metadata = {
  title: 'İletişim & Rezervasyon | Bora Film',
  description:
    'Bora Film ile iletişime geçin. Düğün tarihi, mekân ve hayal ettiğiniz çekim detayları için teklif ve rezervasyon formu.',
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="İLETİŞİM & REZERVASYON"
        title="Bu günü unutulmaz kılalım."
        description="Bize biraz kendinizden ve hayal ettiğiniz o özel günden bahsedin. Birlikte eşsiz bir hikâye yaratalım."
      />
      <ContactSection />
    </>
  );
}
