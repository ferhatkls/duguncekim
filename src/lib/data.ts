import { featuredStories, portfolioStories, instagramFeed } from '@/content/stories';
import { filmsData } from '@/content/films';
import { packageTiers, processSteps } from '@/content/packages';
import { aboutContent } from '@/content/about';
import { contactContent } from '@/content/contact';
import { siteConfig } from '@/content/site';

export async function getSiteConfig() {
  return siteConfig;
}

export async function getFeaturedStories() {
  return featuredStories;
}

export async function getPortfolioStories() {
  return portfolioStories;
}

export async function getInstagramFeed() {
  return instagramFeed;
}

export async function getFilms() {
  return filmsData;
}

export async function getPackageTiers() {
  return packageTiers;
}

export async function getProcessSteps() {
  return processSteps;
}

export async function getAboutContent() {
  return aboutContent;
}

export async function getContactContent() {
  return contactContent;
}
