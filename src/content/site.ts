import { NavItem } from '@/types';
import { ROUTES, CONTACT_INFO } from '@/config/routes';

export const siteConfig = {
  brand: 'bora film',
  tagline: 'Düğün Fotoğrafçılığı ve Sinematik Filmler',
  subTagline: 'Samsun merkezli. Sevginin götürdüğü her yerde.',
  navItems: [
    { label: 'ANA SAYFA', href: ROUTES.home },
    { label: 'PORTFOLYO', href: ROUTES.portfolio },
    { label: 'FİLMLER', href: ROUTES.films },
    { label: 'PAKETLER', href: ROUTES.packages },
    { label: 'HİKÂYEMİZ', href: ROUTES.about },
  ] as NavItem[],
  headerCta: {
    label: 'ANILAR BİRİKTİRELİM',
    href: ROUTES.contact,
  },
  marquee: [
    '01 / DOĞAL. TUTKULU. İÇTEN.',
    'GERÇEK BAĞLAR',
    'SAMİMİ DUYGULAR',
    'SİNEMATİK BİR RUH',
    'SAMSUN & TÜM DÜNYA',
  ],
  globalCta: {
    title: 'Sizin hikâyeniz. Bizim bir sonraki serüvenimiz.',
    buttonText: 'BİZE HİKÂYENİZİ ANLATIN',
    buttonHref: ROUTES.contactForm,
    phoneText: CONTACT_INFO.phone,
    phoneHref: CONTACT_INFO.phoneHref,
    instagramHandle: CONTACT_INFO.instagramHandle,
  },
  footer: {
    location: CONTACT_INFO.location,
    copyright: CONTACT_INFO.copyright,
  },
};
