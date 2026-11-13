export interface NavItem {
  label: string;
  href: string;
}

export interface Story {
  id: string;
  title: string;
  category: 'weddings' | 'couples' | 'destinations';
  categoryLabel: string;
  image: string;
  alt: string;
  aspectRatio?: string;
}

export interface Film {
  id: string;
  title: string;
  category: 'teasers' | 'highlights' | 'feature';
  categoryLabel: string;
  duration?: string;
  badge: string;
  image: string;
  alt: string;
  description?: string;
}

export interface PackageFeature {
  text: string;
}

export interface PackageTier {
  id: string;
  number: string;
  tag: string;
  title: string;
  subtitle: string;
  price: string;
  isFeatured?: boolean;
  features: string[];
  buttonText: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface ContactFormData {
  names: string;
  email: string;
  phone: string;
  date: string;
  location: string;
  story: string;
}
