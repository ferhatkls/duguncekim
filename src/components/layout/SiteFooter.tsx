import { Container } from '@/components/ui/Container';
import { siteConfig } from '@/content/site';

export function SiteFooter() {
  return (
    <footer className="bg-forest-deep py-10 sm:py-12 border-t border-forest-border/30">
      <Container>
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-[11px] font-medium tracking-[0.12em] uppercase text-sage">
          <p>{siteConfig.footer.location}</p>
          <p className="text-sage/80">{siteConfig.footer.copyright}</p>
        </div>
      </Container>
    </footer>
  );
}
