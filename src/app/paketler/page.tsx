import type { Metadata } from 'next';
import { PageHero } from '@/components/layout/PageHero';
import { PackagesGrid } from '@/components/sections/packages/PackagesGrid';
import { getPackageTiers, getProcessSteps } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Paketler & Yatırım | Bora Film',
  description:
    'Düğün fotoğrafçılığı ve sinematik video koleksiyonları. İhtiyaçlarınıza ve hayallerinize göre baştan şekillendirilen çekim paketleri.',
};

export default async function PackagesPage() {
  const packages = await getPackageTiers();
  const processSteps = await getProcessSteps();

  return (
    <>
      <PageHero
        eyebrow="PAKETLER & YATIRIM"
        title="Hikâyenizin etrafında şekillenen."
        description="Hiçbir kutlama birbirinin aynısı değildir. Bir koleksiyonla başlayalım, sonra onu tamamen size özel kılalım. Her teklif tarihinize, konumunuza ve planlarınıza göre kişiselleştirilir."
      />
      <PackagesGrid packages={packages} processSteps={processSteps} />
    </>
  );
}
