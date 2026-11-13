import { Film } from '@/types';

export const filmsData: Film[] = [
  {
    id: 'film-1',
    title: 'Gelip geçen bir an',
    category: 'teasers',
    categoryLabel: 'TEASER',
    duration: '1 DAKİKA',
    badge: 'YAKINDA',
    image: '/images/couple-hills.jpg',
    alt: 'Düğün teaser film karesi',
    description: 'Düğün gününün en çarpıcı, en kıpır kıpır anlarının yoğun bir ritimle bir araya geldiği sinematik ön bakış.',
  },
  {
    id: 'film-2',
    title: 'O gün, hatırlandığı gibi',
    category: 'highlights',
    categoryLabel: 'HIGHLIGHT KLİP',
    duration: '4-6 DAKİKA',
    badge: 'YAKINDA',
    image: '/images/veil-embrace.jpg',
    alt: 'Düğün highlight film karesi',
    description: 'Yeminleriniz, sevdiklerinizin sesleri ve günün doğal akışını kusursuz bir kurguyla ölümsüzleştiren klip.',
  },
  {
    id: 'film-3',
    title: 'Hikâyenin tamamı',
    category: 'feature',
    categoryLabel: 'UZUN METRAJ BELGESEL',
    duration: '15-20 DAKİKA',
    badge: 'YAKINDA',
    image: '/images/sunset-coast.jpg',
    alt: 'Uzun metraj düğün filmi karesi',
    description: 'Hazırlık anından son dansa kadar hiçbir ayrıntıyı kaçırmayan, zamansız bir sinema filmi deneyimi.',
  },
];
