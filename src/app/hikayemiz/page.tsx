import type { Metadata } from 'next';
import { PageHero } from '@/components/layout/PageHero';
import { AboutSections } from '@/components/sections/about/AboutSections';

export const metadata: Metadata = {
  title: 'Hikâyemiz & Felsefemiz | Bora Film',
  description:
    'Samsun merkezli düğün fotoğrafçılığı ve sinema ekibi Bora Film. Editoryal estetik ve belgesel içgüdüsüyle kurgusuz anları yakalayan yaklaşımımız.',
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="KADRAJIN ARKASINDAKİLER"
        title="Biraz içgüdü. Bolca tutku."
        description="Biz Bora Film’iz. Samsun merkezli, sevginin götürdüğü her yere seyahat eden bir düğün fotoğrafçılığı ve sinema ekibiyiz."
      />
      <AboutSections />
    </>
  );
}
