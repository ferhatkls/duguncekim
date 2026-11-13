import { PackageTier, ProcessStep } from '@/types';

export const packageTiers: PackageTier[] = [
  {
    id: 'essential',
    number: '01',
    tag: '01 / FOTOĞRAF',
    title: 'The Essential',
    subtitle: 'Samimi kutlamalar, en doğal haliyle.',
    price: 'Özel Teklif',
    features: [
      '6 saate kadar çekim süresi',
      '1 profesyonel fotoğrafçı',
      'Özenle düzenlenen yüksek çözünürlüklü galeri',
      'Kişiye özel çevrimiçi dijital teslimat',
    ],
    buttonText: 'BU PAKETİ TALEP EDİN',
  },
  {
    id: 'signature',
    number: '02',
    tag: '02 / FOTOĞRAF + FİLM',
    title: 'The Signature',
    subtitle: 'Fotoğraf ve sinemanın birleştiği eksiksiz duygu.',
    price: 'Özel Teklif',
    isFeatured: true,
    features: [
      '10 saate kadar kesintisiz çekim',
      'Fotoğraf ve sinema prodüksiyon ekibi',
      'Sinematik highlight klip ve sosyal medya teaserı',
      'Yüksek çözünürlüklü çevrimiçi fotoğraf ve film galerisi',
    ],
    buttonText: 'BU PAKETİ TALEP EDİN',
  },
  {
    id: 'destination',
    number: '03',
    tag: '03 / SINIRSIZ BİR HİKÂYE',
    title: 'The Destination',
    subtitle: 'Aşkınız sizi nereye götürüyorsa.',
    price: 'Özel Teklif',
    features: [
      'Çok günlük çekim ve etkinlik kapsamı',
      'Tam donanımlı fotoğraf ve video ekibi',
      'Teaser, highlight ve uzun metraj film seçenekleri',
      'Hikâyenize göre baştan planlanan seyahat programı',
    ],
    buttonText: 'BU PAKETİ TALEP EDİN',
  },
];

export const processSteps: ProcessStep[] = [
  {
    number: '01',
    title: '01 / Merhaba deyin',
    description: 'Tarihinizi, kutlama yerinizi ve hayal ettiğiniz günü bize aktarın.',
  },
  {
    number: '02',
    title: '02 / Size özel kılalım',
    description: 'Koleksiyonu birlikte şekillendirelim ve tüm detayları konuşalım.',
  },
  {
    number: '03',
    title: '03 / Anı doyasıya yaşayın',
    description: 'Siz o eşsiz anı yaşayın; anıları ölümsüzleştirmeyi bize bırakın.',
  },
];
