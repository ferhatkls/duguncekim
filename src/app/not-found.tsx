import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { ROUTES } from '@/config/routes';

export default function NotFound() {
  return (
    <div className="py-32 sm:py-40 text-center">
      <Container>
        <p className="text-coral text-[11px] font-semibold tracking-[0.16em] uppercase mb-4">
          404 · SAYFA BULUNAMADI
        </p>
        <h1 className="font-serif text-[42px] sm:text-[60px] font-normal text-cream mb-6 leading-tight">
          Aradığınız sayfa kaybolmuş olabilir.
        </h1>
        <p className="text-sage text-[15px] sm:text-[16px] max-w-md mx-auto mb-10 leading-relaxed">
          Görüntülemek istediğiniz sayfa taşınmış veya silinmiş olabilir. Ana
          sayfaya dönerek hikâyeleri keşfetmeye devam edebilirsiniz.
        </p>
        <Button href={ROUTES.home} size="lg">
          ANA SAYFAYA DÖNÜN
        </Button>
      </Container>
    </div>
  );
}
