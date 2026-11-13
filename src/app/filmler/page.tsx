import type { Metadata } from 'next';
import { PageHero } from '@/components/layout/PageHero';
import { FilmsGallery } from '@/components/sections/films/FilmsGallery';
import { getFilms } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Sinematik Düğün Filmleri | Bora Film',
  description:
    'Seslerinizden, duygularınızdan ve günün gerçek ritminden örülen sinematik düğün hikâyeleri, teaser ve belgesel filmler.',
};

export default async function FilmsPage() {
  const films = await getFilms();

  return (
    <>
      <PageHero
        eyebrow="HAREKETLİ GÖRÜNTÜ"
        title="Aşk. Hareket hâlinde."
        description="Kelimeler, atmosfer ve bir fotoğraf karesinin tek başına sığdıramayacağı tüm o samimi duygular için."
      />
      <FilmsGallery films={films} />
    </>
  );
}
