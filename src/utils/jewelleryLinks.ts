export const BRAND_NAME = 'MAHENDRA JEWELLERS';
export const BRAND_TAGLINE = 'Timeless Elegance. Beautiful Memories.';
export const WHATSAPP_NUMBER_DISPLAY = '+91 8866247430';
export const WHATSAPP_NUMBER_E164 = '918866247430';
export const DEFAULT_WHATSAPP_MESSAGE =
  'Hello Mahendra Jewellers! I visited your website and would like to know more about your jewellery collections.';
export const STORE_MAPS_URL = 'https://maps.app.goo.gl/aJYVBQcEbfBY5rFk8?g_st=ac';

export interface NavLinkItem {
  id: string;
  label: string;
  href: `#${string}`;
}

export const NAV_LINKS: readonly NavLinkItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About Us', href: '#about' },
  { id: 'collections', label: 'Collections', href: '#collections' },
  { id: 'why-choose-us', label: 'Why Choose Us', href: '#why-choose-us' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const FOOTER_QUICK_LINKS: readonly NavLinkItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About Us', href: '#about' },
  { id: 'collections', label: 'Collections', href: '#collections' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export type CollectionGroup = 'all' | 'heritage' | 'forms';

export type ArtworkKind = 'necklaces' | 'rings' | 'earrings' | 'bangles';

export interface JewelleryCategory {
  id: string;
  title: string;
  group: Exclude<CollectionGroup, 'all'>;
  subtitle: string;
  description: string;
  occasions: string;
  imageSrc?: string;
  imageAlt?: string;
  artworkKind?: ArtworkKind;
}

export const JEWELLERY_CATEGORIES: readonly JewelleryCategory[] = [
  {
    id: 'gold-jewellery',
    title: 'Gold Jewellery',
    group: 'heritage',
    subtitle: 'Sculpted Fine Gold',
    description:
      'From delicate daily-wear silhouettes to statement festive chokers and cuffs, discover fine gold creations shaped with enduring poise.',
    occasions: 'Daily Grace · Festive Gatherings · Family Milestones',
    imageSrc: '/src/assets/images/cat_gold_jewellery_1796448317334.jpg',
    imageAlt: 'Handcrafted yellow gold choker necklace and textured gold cuff on an ivory marble pedestal',
  },
  {
    id: 'diamond-jewellery',
    title: 'Diamond Jewellery',
    group: 'heritage',
    subtitle: 'Faceted Brilliance',
    description:
      'Refined diamond necklaces, solitaires, and contemporary accents designed to capture light effortlessly from every angle.',
    occasions: 'Engagements · Anniversaries · Evening Soirées',
    imageSrc: '/src/assets/images/cat_diamond_jewellery_1796448318279.jpg',
    imageAlt: 'Brilliant-cut diamond tennis necklace and solitaire ring resting on dark velvet',
  },
  {
    id: 'bridal-jewellery',
    title: 'Bridal Jewellery',
    group: 'heritage',
    subtitle: 'Wedding Heirlooms',
    description:
      'Regal multi-layered bridal sets, luminous chokers, and matching ensembles crafted to honour the splendour of wedding traditions.',
    occasions: 'Weddings · Receptions · Trousseau Curation',
    imageSrc: '/src/assets/images/cat_bridal_jewellery_1796448319132.jpg',
    imageAlt: 'Royal Indian bridal polki necklace set and matching jhumka earrings displayed on silk',
  },
  {
    id: 'traditional-jewellery',
    title: 'Traditional Jewellery',
    group: 'heritage',
    subtitle: 'Timeless Heritage',
    description:
      'Classic temple motifs, antique finishes, and sacred artistry rooted in generations of cultural warmth and reverence.',
    occasions: 'Festivals · Ceremonies · Heritage Celebrations',
    imageSrc: '/src/assets/images/cat_traditional_jewellery_1796448319047.jpg',
    imageAlt: 'Traditional Indian temple gold haar necklace and antique gold kadas on bronze stone',
  },
  {
    id: 'necklaces',
    title: 'Necklaces',
    group: 'forms',
    subtitle: 'Chokers & Haars',
    description:
      'Graceful collar necklaces, layered haars, and subtle pendant chains tailored to frame every neckline with quiet sophistication.',
    occasions: 'Layered Styling · Bridal · Everyday Elegance',
    artworkKind: 'necklaces',
  },
  {
    id: 'rings',
    title: 'Rings',
    group: 'forms',
    subtitle: 'Solitaires & Bands',
    description:
      'Poised solitaire rings, timeless bands, and statement cocktail designs meant to mark life’s most cherished promises.',
    occasions: 'Proposals · Milestones · Signature Wear',
    artworkKind: 'rings',
  },
  {
    id: 'earrings',
    title: 'Earrings',
    group: 'forms',
    subtitle: 'Jhumkas & Studs',
    description:
      'From ornate chandbalis and delicate jhumkas to minimalist diamond studs that bring warmth and luminosity to every expression.',
    occasions: 'Celebrations · Workwear · Evening Wear',
    artworkKind: 'earrings',
  },
  {
    id: 'bangles',
    title: 'Bangles',
    group: 'forms',
    subtitle: 'Kadas & Stacks',
    description:
      'Artfully textured kadas, slender everyday bangles, and bridal sets crafted for graceful movement and enduring charm.',
    occasions: 'Bridal Stacks · Festive Wear · Gifting',
    artworkKind: 'bangles',
  },
];

export interface WhyChooseFeature {
  id: string;
  title: string;
  description: string;
  iconName: 'crown' | 'heart' | 'gem' | 'shield';
}

export const WHY_CHOOSE_FEATURES: readonly WhyChooseFeature[] = [
  {
    id: 'timeless-designs',
    title: 'Timeless Designs',
    description: 'Jewellery that celebrates elegance and tradition.',
    iconName: 'crown',
  },
  {
    id: 'customer-satisfaction',
    title: 'Customer Satisfaction',
    description: 'We value every customer and every relationship.',
    iconName: 'heart',
  },
  {
    id: 'elegant-collections',
    title: 'Elegant Collections',
    description: 'Discover jewellery for everyday elegance and special occasions.',
    iconName: 'gem',
  },
  {
    id: 'trusted-experience',
    title: 'Trusted Experience',
    description: 'A welcoming jewellery-shopping experience.',
    iconName: 'shield',
  },
];

export function buildWhatsAppUrl(message: string = DEFAULT_WHATSAPP_MESSAGE): string {
  const trimmed = message.trim() || DEFAULT_WHATSAPP_MESSAGE;
  return `https://wa.me/${WHATSAPP_NUMBER_E164}?text=${encodeURIComponent(trimmed)}`;
}

export function buildCategoryWhatsAppUrl(categoryTitle: string): string {
  const cleanTitle = categoryTitle.trim();
  if (!cleanTitle) {
    return buildWhatsAppUrl();
  }
  return buildWhatsAppUrl(
    `Hello Mahendra Jewellers! I visited your website and would like to know more about your ${cleanTitle} collection.`
  );
}

export function filterCategories(
  categories: readonly JewelleryCategory[],
  group: CollectionGroup
): JewelleryCategory[] {
  if (group === 'all') {
    return [...categories];
  }
  return categories.filter((category) => category.group === group);
}

export function shouldSkipIntroLoader(search: string, prefersReducedMotion: boolean): boolean {
  if (prefersReducedMotion) {
    return true;
  }
  const params = new URLSearchParams(search);
  return params.get('autostart') === '1';
}
