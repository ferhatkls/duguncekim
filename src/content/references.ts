export interface Testimonial {
  id: string;
  names: string;
  location: string;
  year: string;
  collection: string;
  quote: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  styleClass: string;
}

export const referencesContent = {
  eyebrow: 'GÜVEN & DENEYİM',
  title: 'Hikâyelerine tanıklık ettiğimiz çiftler.',
  description:
    'Samsun’dan dünyanın dört bir yanına; doğal ışığın, samimi duyguların ve unutulmaz anların izinde birlikte yürüdüğümüz çiftlerimizin deneyimleri.',

  testimonials: [
    {
      id: 't-1',
      names: 'Elif & Kerem',
      location: 'Samsun, Kıyı Düğünü',
      year: '2025',
      collection: 'The Signature · Fotoğraf & Film',
      quote:
        'Bora Film, günümüzün tüm telaşını unutturup sadece birbirimize odaklandığımız o en saf anları yakaladı. Kurgu değil, tamamen gerçeğin kendisiydi. Filmi ve fotoğrafları her açtığımızda aynı heyecanı yeniden yaşıyoruz.',
    },
    {
      id: 't-2',
      names: 'Melis & Kaan',
      location: 'Kapadokya, Gün Batımı Çekimi',
      year: '2024',
      collection: 'The Destination · Destinasyon',
      quote:
        'Kameranın varlığını tamamen unuttuk. Doğal ışık kullanımı, editoryal renk tonları ve yakalanan beklenmedik anlar tek kelimeyle birer sanat eseri gibi. Tüm detayları bu kadar incelikle koruyan bir ekiple çalışmak büyük şanstı.',
    },
    {
      id: 't-3',
      names: 'Zeynep & Sinan',
      location: 'İstanbul & Karadeniz',
      year: '2024',
      collection: 'The Essential · Fotoğraf',
      quote:
        'Fotoğraflardaki sinematik hava ve albümün zarif editoryal dokusu hayal ettiğimizin çok ötesindeydi. Sadece bir albüm değil, ömür boyu saklayacağımız ve çocuklarımıza bırakacağımız bir aile yadigârı teslim aldık.',
    },
  ] as Testimonial[],

  partnersTitle: 'BİRLİKTE ÇALIŞTIĞIMIZ SEÇKİN MEKÂNLAR & İŞ ORTAKLARI',
  partners: [
    { id: 'p-1', name: 'ÇIRAĞAN PALACE', styleClass: 'font-serif tracking-[0.25em]' },
    { id: 'p-2', name: 'Six Senses Koçataş', styleClass: 'font-sans font-medium' },
    { id: 'p-3', name: 'MUSEUM HOTEL', styleClass: 'font-serif italic' },
    { id: 'p-4', name: 'D-Hotel Maris', styleClass: 'font-sans font-semibold' },
    { id: 'p-5', name: 'VILLA BOSPHORUS', styleClass: 'font-serif tracking-[0.2em]' },
    { id: 'p-6', name: 'Sheraton Grand Samsun', styleClass: 'font-sans font-medium' },
    { id: 'p-7', name: 'SWISSÔTEL THE BOSPHORUS', styleClass: 'font-serif tracking-[0.18em]' },
    { id: 'p-8', name: 'Kapadokya Cave Resort', styleClass: 'font-sans font-semibold' },
    { id: 'p-9', name: 'Radisson Collection', styleClass: 'font-serif italic' },
    { id: 'p-10', name: 'Anemon Samsun', styleClass: 'font-sans font-medium' },
  ] as PartnerBrand[],
};
