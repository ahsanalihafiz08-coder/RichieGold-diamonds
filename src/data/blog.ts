import { resolveAsset } from '../utils/assetResolver';

export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  dateLabel: string;
  category: string;
  readTime: string;
  excerpt: string;
  image: string;
  isSampleContent: true;
  paragraphs: string[];
  relatedSlugs: string[];
}

const RAW_BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'blog-1',
    slug: 'from-hand-drawn-sketch-to-ring-blueprint',
    title: 'From Hand-Drawn Sketch to Ring Blueprint',
    dateLabel: 'Atelier Journal',
    category: 'Bespoke Design',
    readTime: '4 min read',
    excerpt:
      'Every bespoke diamond ring begins at the workbench with pencil sketches exploring silhouette, prong balance, and profile harmony.',
    image: '/images/35sdVpGC-Diamond-ring-sketches-on-workbench-d56bcc9c.jpg',
    isSampleContent: true,
    paragraphs: [
      'Before a single gram of gold is cast, a ring takes shape on paper at the jeweller’s workbench. Hand-drawn sketches allow our designers to explore crown height, gallery curves, and stone proportions freely.',
      'By studying top-down and side-profile views side by side, every curve of the shank and taper of the shoulders is calibrated for both visual grace and everyday durability.',
      'Once the proportions feel balanced on paper, those measurements translate directly into the technical blueprint guiding the goldsmith at the bench.',
    ],
    relatedSlugs: [
      'refining-facet-proportions-with-your-designer',
      'inspecting-loose-diamonds-under-the-loupe',
    ],
  },
  {
    id: 'blog-2',
    slug: 'refining-facet-proportions-with-your-designer',
    title: 'Refining Facet Proportions with Your Designer',
    dateLabel: 'Atelier Journal',
    category: 'Consultation & Design',
    readTime: '4 min read',
    excerpt:
      'Reviewing diamond sketches together lets you fine-tune stone geometry, band thickness, and setting details before crafting begins.',
    image: '/images/ymMB9sv1-Hand-pointing-at-diamond-sketch-c5b17d70.jpg',
    isSampleContent: true,
    paragraphs: [
      'True bespoke craftsmanship is a quiet dialogue. Walking through each line of the diamond sketch together lets you examine facet angles, prong placement, and subtle gallery arches up close.',
      'During this stage at our Dubai atelier, clients can compare slightly finer or fuller band widths and decide how high the centre diamond should sit above a companion wedding band.',
      'Every adjustment made on the drawing ensures the finished creation feels unmistakably personal from the moment it is unveiled.',
    ],
    relatedSlugs: [
      'from-hand-drawn-sketch-to-ring-blueprint',
      'the-final-fitting-trying-on-your-finished-ring',
    ],
  },
  {
    id: 'blog-3',
    slug: 'inspecting-loose-diamonds-under-the-loupe',
    title: 'Inspecting Loose Diamonds Under the Loupe',
    dateLabel: 'Atelier Journal',
    category: 'Diamond Selection',
    readTime: '5 min read',
    excerpt:
      'Handled with precision diamond tweezers, loose stones are evaluated side-by-side for brilliance, facet symmetry, and optical fire.',
    image: '/images/JjqNbyfT-Tweezers-holding-loose-cut-diamonds-bb2f0138.jpg',
    isSampleContent: true,
    paragraphs: [
      'Viewing loose diamonds outside a finished mount offers complete transparency. Held carefully in precision tweezers, each natural or lab-grown diamond reveals how cleanly its facets return light.',
      'Comparing loose stones side by side allows you to observe crisp table reflections, lively scintillation, and subtle differences in outline ratio across round and fancy cuts.',
      'Only after a diamond passes visual inspection for balanced proportions and fire does it move forward to custom setting.',
    ],
    relatedSlugs: [
      'hand-filing-gold-prongs-for-a-secure-seat',
      'from-hand-drawn-sketch-to-ring-blueprint',
    ],
  },
  {
    id: 'blog-4',
    slug: 'hand-filing-gold-prongs-for-a-secure-seat',
    title: 'Hand-Filing Gold Prongs for a Secure Seat',
    dateLabel: 'Atelier Journal',
    category: 'Bench Craftsmanship',
    readTime: '4 min read',
    excerpt:
      'Our master goldsmith hand-files each 18k gold prong at the bench so your diamond sits securely with crisp, low-profile symmetry.',
    image: '/images/JwqzxbsY-Jeweler-filing-gold-ring-prongs-db234862.jpg',
    isSampleContent: true,
    paragraphs: [
      'Precision stone setting relies on disciplined handwork. Using fine needle files, the goldsmith shapes each 18k gold prong and cuts an exact seat tailored to the girdle of the chosen diamond.',
      'Careful hand-filing eliminates excess bulk around the crown so the metal frames the gemstone cleanly without obstructing light entering through the pavilion.',
      'Every claw tip is then burnished smooth to ensure it glides effortlessly without catching on delicate fabrics.',
    ],
    relatedSlugs: [
      'inspecting-loose-diamonds-under-the-loupe',
      'comparing-gold-and-platinum-ring-alloys',
    ],
  },
  {
    id: 'blog-5',
    slug: 'comparing-gold-and-platinum-ring-alloys',
    title: 'Comparing 18k Gold & Platinum Ring Alloys',
    dateLabel: 'Atelier Journal',
    category: 'Precious Metals',
    readTime: '4 min read',
    excerpt:
      'Presented side-by-side on soft linen, refined ring bands reveal the subtle tonal interplay of yellow gold, rose gold, and platinum.',
    image: '/images/LzNYjn8F-Alloy-ring-bands-on-linen-4b1268fd.jpg',
    isSampleContent: true,
    paragraphs: [
      'Precious metal colour shapes the entire character of a ring. Placing 18k yellow gold, warm rose gold, white gold, and 950 platinum bands side by side lets you judge their lustre in natural daylight.',
      'Warm 18k yellow gold creates rich classic contrast around crisp white diamonds, while cool white gold and naturally bright platinum offer seamless monochrome brilliance.',
      'Testing band profiles and alloy tones together ensures your chosen metal complements both your skin undertone and your daily wardrobe.',
    ],
    relatedSlugs: [
      'hand-filing-gold-prongs-for-a-secure-seat',
      'the-final-fitting-trying-on-your-finished-ring',
    ],
  },
  {
    id: 'blog-6',
    slug: 'the-final-fitting-trying-on-your-finished-ring',
    title: 'The Final Fitting: Trying On Your Finished Ring',
    dateLabel: 'Atelier Journal',
    category: 'Private Presentation',
    readTime: '3 min read',
    excerpt:
      'Slipping on the completed ring confirms comfort-fit sizing, balanced finger presence, and final mirror polish in person.',
    image: '/images/XxPLQ5G5-Designer-placing-ring-on-finger-093b829a.jpg',
    isSampleContent: true,
    paragraphs: [
      'The most rewarding moment of any commission arrives at the final fitting. Placing the finished ring onto the hand brings every sketch, stone selection, and bench detail to life.',
      'Our specialist checks that the comfort-fit interior glides smoothly over the knuckle and rests centred on the finger without spinning.',
      'With final sizing and mirror-polish inspection complete, your ring is presented with its documentation and care guidance ready for the moment ahead.',
    ],
    relatedSlugs: [
      'comparing-gold-and-platinum-ring-alloys',
      'refining-facet-proportions-with-your-designer',
    ],
  },
];

export const BLOG_ARTICLES: BlogArticle[] = RAW_BLOG_ARTICLES.map((article) => ({
  ...article,
  image: resolveAsset(article.image),
}));
