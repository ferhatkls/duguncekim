import { HomeHero } from '@/components/sections/home/HomeHero';
import { HomeMarquee } from '@/components/sections/home/HomeMarquee';
import { HomePhilosophy } from '@/components/sections/home/HomePhilosophy';
import { HomeFeaturedStories } from '@/components/sections/home/HomeFeaturedStories';
import { HomeTwoWays } from '@/components/sections/home/HomeTwoWays';
import { HomeReferences } from '@/components/sections/home/HomeReferences';
import { HomeInstagram } from '@/components/sections/home/HomeInstagram';

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeMarquee />
      <HomePhilosophy />
      <HomeFeaturedStories />
      <HomeTwoWays />
      <HomeReferences />
      <HomeInstagram />
    </>
  );
}
