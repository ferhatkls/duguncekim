import type { Metadata } from 'next';
import { PageHero } from '@/components/layout/PageHero';
import { PortfolioGallery } from '@/components/sections/portfolio/PortfolioGallery';
import { getPortfolioStories } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Portfolyo | Düğün ve Çift Fotoğrafçılığı',
  description:
    'Işığın, hareketin ve samimi duyguların editoryal bir gözle yakalandığı düğün ve çift fotoğrafçılığı galerisi.',
};

export default async function PortfolioPage() {
  const stories = await getPortfolioStories();

  return (
    <>
      <PageHero
        eyebrow="FOTOĞRAF KOLEKSİYONU"
        title="Her karede, bir duygu."
        description="Işığın, hareketin ve bir günü unutulmaz kılan insanların görsel bir incelemesi. Editoryal bakış açımızı ve gerçek hikâyeleri keşfedin."
      />
      <PortfolioGallery stories={stories} />
    </>
  );
}
