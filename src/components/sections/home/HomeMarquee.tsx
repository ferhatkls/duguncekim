import { siteConfig } from '@/content/site';

export function HomeMarquee() {
  const repeatedItems = [
    ...siteConfig.marquee,
    ...siteConfig.marquee,
    ...siteConfig.marquee,
    ...siteConfig.marquee,
  ];

  return (
    <div className="bg-coral py-3.5 sm:py-4 overflow-hidden border-y border-coral-hover/40 select-none">
      <div className="animate-marquee whitespace-nowrap flex items-center">
        {repeatedItems.map((item, index) => (
          <div key={index} className="inline-flex items-center">
            <span className="text-forest text-[11px] sm:text-[12px] font-semibold tracking-[0.16em] uppercase mx-6 sm:mx-8">
              {item}
            </span>
            <span className="text-forest/60 text-[10px]">✦</span>
          </div>
        ))}
      </div>
    </div>
  );
}
