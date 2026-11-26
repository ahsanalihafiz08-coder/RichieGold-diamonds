import { MEDIA_PLACEHOLDERS } from '../config/siteConfig';
import { resolveAsset } from '../utils/assetResolver';

export type OriginType = 'Natural' | 'Lab Grown';

export type CategorySlug =
  | 'all'
  | 'ready-to-ship'
  | 'engagement-rings'
  | 'natural-jewellery'
  | 'lab-grown-jewellery'
  | 'rings'
  | 'wedding-eternity-rings'
  | 'pendants'
  | 'earrings'
  | 'bracelets'
  | 'gemstone-rings'
  | 'flower-rings'
  | 'invisible-diamond-rings';

export type EngagementStyle =
  | 'Solitaire Rings'
  | 'Halo Rings'
  | 'Side-Stone Rings'
  | 'Trilogy Rings'
  | 'Under-Halo Rings'
  | 'Toi et Moi Rings'
  | 'Gemstone Rings'
  | 'Eternity Rings';

export type DiamondShape =
  | 'Round'
  | 'Oval'
  | 'Emerald'
  | 'Pear'
  | 'Radiant'
  | 'Princess'
  | 'Marquise'
  | 'Heart'
  | 'Cushion';

export interface CollectionMeta {
  slug: CategorySlug;
  title: string;
  description: string;
  bannerImage: string;
  filterCategory?: string;
  filterOrigin?: OriginType;
  filterReadyToShip?: boolean;
}

export const COLLECTION_METADATA: Record<CategorySlug, CollectionMeta> = {
  all: {
    slug: 'all',
    title: 'All Fine Jewellery',
    description:
      'Explore the complete RichieGold&Diamonds curation of natural and lab-grown diamond creations crafted with enduring balance.',
    bannerImage: MEDIA_PLACEHOLDERS.HERO_IMAGE_PLACEHOLDER,
  },
  'ready-to-ship': {
    slug: 'ready-to-ship',
    title: 'Ready to Ship',
    description:
      'Selected signature pieces prepared for insured UAE dispatch in 1–3 business days, subject to final boutique verification.',
    bannerImage: MEDIA_PLACEHOLDERS.LAB_GROWN_IMAGE_PLACEHOLDER,
    filterReadyToShip: true,
  },
  'engagement-rings': {
    slug: 'engagement-rings',
    title: 'Engagement Rings',
    description:
      'Timeless solitaires, radiant halos, architectural trilogies, and modern silhouettes designed to honour life’s defining promise.',
    bannerImage: MEDIA_PLACEHOLDERS.PRODUCT_IMAGE_PLACEHOLDER.solitaire,
    filterCategory: 'Engagement Rings',
  },
  'natural-jewellery': {
    slug: 'natural-jewellery',
    title: 'Natural Diamond Jewellery',
    description:
      'Earth-formed diamonds chosen for brilliance, proportion, and enduring rarity across rings, pendants, earrings, and bracelets.',
    bannerImage: MEDIA_PLACEHOLDERS.CRAFTSMANSHIP_IMAGE_PLACEHOLDER,
    filterOrigin: 'Natural',
  },
  'lab-grown-jewellery': {
    slug: 'lab-grown-jewellery',
    title: 'Lab-Grown Diamond Jewellery',
    description:
      'Modern laboratory-grown diamonds offering remarkable optical fire and versatile carat possibilities across classic and contemporary settings.',
    bannerImage: MEDIA_PLACEHOLDERS.LAB_GROWN_IMAGE_PLACEHOLDER,
    filterOrigin: 'Lab Grown',
  },
  rings: {
    slug: 'rings',
    title: 'Fine Rings',
    description:
      'Sculptural dress rings, diamond bands, and heirloom silhouettes crafted in 18k gold and platinum.',
    bannerImage: MEDIA_PLACEHOLDERS.PRODUCT_IMAGE_PLACEHOLDER.eternityToiMoi,
    filterCategory: 'Rings',
  },
  'wedding-eternity-rings': {
    slug: 'wedding-eternity-rings',
    title: 'Wedding & Eternity Rings',
    description:
      'Continuous pavé bands, channel-set eternity rings, and refined wedding silhouettes tailored to sit seamlessly beside your engagement ring.',
    bannerImage: MEDIA_PLACEHOLDERS.PRODUCT_IMAGE_PLACEHOLDER.eternityToiMoi,
    filterCategory: 'Wedding & Eternity Rings',
  },
  pendants: {
    slug: 'pendants',
    title: 'Diamond Pendants',
    description:
      'Delicate solitaire drops, pear silhouettes, and fine gold chains designed to rest effortlessly close to the heart.',
    bannerImage: MEDIA_PLACEHOLDERS.PRODUCT_IMAGE_PLACEHOLDER.pendant,
    filterCategory: 'Pendants',
  },
  earrings: {
    slug: 'earrings',
    title: 'Diamond Earrings',
    description:
      'Matched round studs, architectural drops, and luminous everyday diamond earrings.',
    bannerImage: MEDIA_PLACEHOLDERS.PRODUCT_IMAGE_PLACEHOLDER.braceletEarrings,
    filterCategory: 'Earrings',
  },
  bracelets: {
    slug: 'bracelets',
    title: 'Diamond Bracelets',
    description:
      'Fluid tennis bracelets and sculpted diamond links articulated for comfort and radiant movement.',
    bannerImage: MEDIA_PLACEHOLDERS.PRODUCT_IMAGE_PLACEHOLDER.braceletEarrings,
    filterCategory: 'Bracelets',
  },
  'gemstone-rings': {
    slug: 'gemstone-rings',
    title: 'Gemstone Rings',
    description:
      'Vibrant precious gemstones paired with brilliant diamond accents in refined 18k gold and platinum settings.',
    bannerImage: MEDIA_PLACEHOLDERS.PRODUCT_IMAGE_PLACEHOLDER.trilogy,
    filterCategory: 'Gemstone Rings',
  },
  'flower-rings': {
    slug: 'flower-rings',
    title: 'Flower Rings',
    description:
      'Botanical diamond clusters arranged to capture light from every petal and angle.',
    bannerImage: MEDIA_PLACEHOLDERS.PRODUCT_IMAGE_PLACEHOLDER.flowerInvisible,
    filterCategory: 'Flower Rings',
  },
  'invisible-diamond-rings': {
    slug: 'invisible-diamond-rings',
    title: 'Invisible Diamond Rings',
    description:
      'Precision-calibrated princess and baguette diamonds set seamlessly side by side for an unbroken surface of light.',
    bannerImage: MEDIA_PLACEHOLDERS.PRODUCT_IMAGE_PLACEHOLDER.flowerInvisible,
    filterCategory: 'Invisible Diamond Rings',
  },
};

export interface EngagementStyleCardItem {
  label: string;
  name: EngagementStyle;
  subtitle: string;
  image: string;
  queryStyle: string;
}

export const ENGAGEMENT_STYLES: EngagementStyleCardItem[] = [
  {
    label: 'Solitaire',
    name: 'Solitaire Rings',
    subtitle: 'Pure focus on a single center diamond',
    image: resolveAsset('LdkZ5QmV-Emerald-cut-ring-on-limestone-su-7e6c4a83.jpg'),
    queryStyle: 'Solitaire Rings',
  },
  {
    label: 'Halo',
    name: 'Halo Rings',
    subtitle: 'Framed by a delicate circle of pavé brilliance',
    image: resolveAsset('1FdBP66-Diamond-halo-ring-on-pedestal-b9c464b8.jpg'),
    queryStyle: 'Halo Rings',
  },
  {
    label: 'Side Stone',
    name: 'Side-Stone Rings',
    subtitle: 'Accent diamonds along a sculpted shoulder',
    image: resolveAsset('mrQPfKQ1-Gold-diamond-ring-on-block-37bbd0ed.jpg'),
    queryStyle: 'Side-Stone Rings',
  },
  {
    label: 'Trilogy',
    name: 'Trilogy Rings',
    subtitle: 'Three stones symbolising past, present, and future',
    image: resolveAsset('hJdtmDSw-Three-stone-diamond-engagement-ring-64ee822e.jpg'),
    queryStyle: 'Trilogy Rings',
  },
  {
    label: 'Under Halo',
    name: 'Under-Halo Rings',
    subtitle: 'A discreet collar of diamonds beneath the crown',
    image: resolveAsset('Hfnr6bgS-Diamond-ring-on-pedestal-150e41f3.jpg'),
    queryStyle: 'Under-Halo Rings',
  },
  {
    label: 'Toi-et-Moi',
    name: 'Toi et Moi Rings',
    subtitle: 'Two complementary cuts united in one setting',
    image: resolveAsset('qLKrxnGJ-Platinum-Toi-et-Moi-ring-cf3852d7.jpg'),
    queryStyle: 'Toi et Moi Rings',
  },
  {
    label: 'Gemstone',
    name: 'Gemstone Rings',
    subtitle: 'Rich precious colour balanced with diamond fire',
    image: resolveAsset('G4JGcmxJ-Sapphire-engagement-ring-on-block-85294aa4.jpg'),
    queryStyle: 'Gemstone Rings',
  },
];

export interface ShopCategoryItem {
  slug: CategorySlug;
  title: string;
  subtitle: string;
  image: string;
}

export const SHOP_BY_CATEGORY_ITEMS: ShopCategoryItem[] = [
  {
    slug: 'rings',
    title: 'Rings',
    subtitle: 'Solitaires, eternity bands, and sculptural gold rings',
    image: resolveAsset('gZ64dknD-Diamond-eternity-bands-on-pedestal-976f3307.jpg'),
  },
  {
    slug: 'pendants',
    title: 'Pendants',
    subtitle: 'Luminous solitaire drops and fine 18k gold chains',
    image: resolveAsset('GQFJccLf-Heart-shaped-diamond-pendant-nec-8201f493.jpg'),
  },
  {
    slug: 'earrings',
    title: 'Earrings',
    subtitle: 'Precision-matched studs and graceful diamond drops',
    image: resolveAsset('hRs1PQMb-Diamond-hoop-earrings-on-pedestal-d610cc05.jpg'),
  },
  {
    slug: 'bracelets',
    title: 'Bracelets',
    subtitle: 'Fluid tennis bracelets and articulated wristwear',
    image: resolveAsset('hxhJ1JZH-Gold-bangle-on-stone-pedestal-a3c768bc.jpg'),
  },
];

export interface DiamondShapeItem {
  shape: DiamondShape;
  description: string;
}

export const DIAMOND_SHAPES: DiamondShapeItem[] = [
  { shape: 'Round', description: 'Classic 58-facet brilliance with timeless fire' },
  { shape: 'Oval', description: 'Elongated silhouette with graceful finger presence' },
  { shape: 'Emerald', description: 'Architectural step-cut facets of quiet clarity' },
  { shape: 'Pear', description: 'Teardrop symmetry blending brilliance and poise' },
  { shape: 'Radiant', description: 'Crisp cropped corners with vibrant scintillation' },
  { shape: 'Princess', description: 'Geometric square profile with sharp modern sparkle' },
  { shape: 'Marquise', description: 'Regal tapered silhouette maximising visible spread' },
  { shape: 'Heart', description: 'Romantic contour cut for expressive symmetry' },
  { shape: 'Cushion', description: 'Soft pillowed corners with warm candlelit depth' },
];
