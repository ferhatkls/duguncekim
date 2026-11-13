import { CONTACT_INFO } from '@/config/routes';

export const contactContent = {
  hero: {
    eyebrow: 'İLETİŞİM & REZERVASYON',
    title: 'Bu günü unutulmaz kılalım.',
    description: 'Bize biraz kendinizden ve hayal ettiğiniz o özel günden bahsedin.',
  },
  sidebar: {
    title: 'Her güzel hikâye bir merhaba ile başlar.',
    location: 'SAMSUN, TÜRKİYE & DÜNYA GENELİNDE',
    phone: CONTACT_INFO.phone,
    phoneHref: CONTACT_INFO.phoneHref,
    whatsappUrl: CONTACT_INFO.whatsappUrl,
    whatsappButtonText: "WHATSAPP'TA KONUŞALIM",
    instagramHandle: CONTACT_INFO.instagramHandle,
    image: '/images/veil-embrace.jpg',
    imageAlt: 'Gün batımında duvak altında çift',
  },
  form: {
    labels: {
      names: 'İSİMLERİNİZ',
      email: 'E-POSTA ADRESİNİZ',
      phone: 'TELEFON NUMARANIZ',
      date: 'DÜĞÜN / ETKİNLİK TARİHİ',
      location: 'MEKÂN VEYA ŞEHİR',
      story: 'HİKÂYENİZ & DETAYLAR',
      submit: 'TALEBİNİZİ GÖNDERİN',
      submitting: 'GÖNDERİLİYOR...',
    },
    placeholders: {
      names: 'Gelin & Damat isimleri',
      email: 'ornek@eposta.com',
      phone: '05XX XXX XX XX',
      location: 'Mekân, şehir ya da dünyanın herhangi bir köşesi',
      story: 'Hayal ettiğiniz günü, çekim detaylarını ve aklınızdakileri bizimle paylaşın...',
    },
    directNotice: 'Doğrudan iletişimi mi tercih edersiniz? Bizi dilediğiniz zaman arayabilir veya WhatsApp üzerinden hemen mesaj gönderebilirsiniz.',
    successMessage: {
      title: 'Talebiniz Alındı',
      description: 'Mesajınız için teşekkür ederiz. En kısa sürede tarihinizi ve detayları konuşmak üzere sizinle iletişime geçeceğiz.',
    },
  },
};
