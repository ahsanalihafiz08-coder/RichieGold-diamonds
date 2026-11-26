export type LanguageCode = 'en' | 'ar';
export type CurrencyCode = 'AED' | 'USD' | 'GBP' | 'EUR';
export type LocaleId = 'en-aed' | 'ar-aed' | 'en-gbp' | 'en-usd' | 'en-eur';

export interface LocaleOption {
  id: LocaleId;
  label: string;
  language: LanguageCode;
  currency: CurrencyCode;
  countryCode: 'AE' | 'GB' | 'US' | 'EU';
}

export const LOCALE_OPTIONS: LocaleOption[] = [
  { id: 'en-aed', label: 'English / AED', language: 'en', currency: 'AED', countryCode: 'AE' },
  { id: 'ar-aed', label: 'العربية / AED', language: 'ar', currency: 'AED', countryCode: 'AE' },
  { id: 'en-gbp', label: 'English / GBP', language: 'en', currency: 'GBP', countryCode: 'GB' },
  { id: 'en-usd', label: 'English / USD', language: 'en', currency: 'USD', countryCode: 'US' },
  { id: 'en-eur', label: 'English / EUR', language: 'en', currency: 'EUR', countryCode: 'EU' },
];

export const AR_TRANSLATIONS: Record<string, string> = {
  // Announcement & Brand
  'Complimentary insured delivery across the UAE | Express dispatch in 1–3 business days':
    'توصيل مجاني ومؤمّن داخل الإمارات | شحن سريع خلال 1–3 أيام عمل',
  'Dubai, United Arab Emirates': 'دبي، الإمارات العربية المتحدة',
  'Old Baladiya Street 3a, Sector, Dubai, United Arab Emirates':
    'شارع البلدية القديم 3a، دبي، الإمارات العربية المتحدة',

  // Navigation & Header
  'Ready to Ship': 'جاهز للشحن',
  'Made to Order': 'حسب الطلب',
  'By Consultation': 'بموعد استشارة',
  'Engagement Rings': 'خواتم الخطوبة',
  'Natural Jewellery': 'مجوهرات الألماس الطبيعي',
  'Lab-Grown Jewellery': 'مجوهرات الألماس المخبري',
  'All Fine Jewellery': 'جميع المجوهرات الفاخرة',
  Pendants: 'القلادات',
  Earrings: 'الأقراط',
  Bracelets: 'الأساور',
  Rings: 'الخواتم',
  Blog: 'المدونة',
  Contact: 'تواصل معنا',
  'Book an Appointment': 'احجز موعداً',
  'Saved Wishlist': 'قائمة الأمنيات',
  Wishlist: 'قائمة الأمنيات',
  Home: 'الرئيسية',
  'Shopping Bag': 'حقيبة التسوق',
  'Your bag is empty': 'حقيبة التسوق فارغة',
  'Proceed to Checkout': 'إتمام الطلب',
  'Continue Shopping': 'مواصلة التسوق',
  Subtotal: 'المجموع الفرعي',

  // Hero
  'Find the jewellery made for this moment.': 'اكتشف المجوهرات المصنوعة لهذه اللحظة.',
  "Discover timeless diamonds and beautifully crafted jewellery, thoughtfully selected for life's most meaningful moments.":
    'استكشف قطع ألماس خالدة ومجوهرات متقنة الصنع، مختارة بعناية لأجمل لحظات حياتك.',
  'Find My Jewellery': 'ابحث عن مجوهراتك',
  'Explore Collections': 'تصفح المجموعات',
  'Client reviews & verified rating module ready for live store integration':
    'تقييمات العملاء الموثقة جاهزة للعرض عند التفعيل الكامل للمتجر',

  // Section 2: Engagement Ring Styles
  'Find Your Perfect Engagement Ring': 'اختر خاتم الخطوبة المثالي',
  'Switch between Natural and Lab Grown diamonds, then tap a style to preview or browse.':
    'بدّل بين الألماس الطبيعي والمخبري، ثم اختر التصميم المناسب للاستعراض.',
  Natural: 'طبيعي',
  'Lab Grown': 'مخبري',
  Solitaire: 'سوليتير',
  Halo: 'هالو',
  'Side Stone': 'أحجار جانبية',
  Trilogy: 'ثلاثي الأحجار',
  'Under Halo': 'هالو مخفي',
  'Toi-et-Moi': 'توا إي موا',
  Gemstone: 'أحجار كريمة',

  // Section 3: Shop by Category
  'Shop by Category': 'تسوق حسب الفئة',
  'Timeless designs, exceptional details and jewellery for every occasion.':
    'تصاميم خالدة وتفاصيل متقنة ومجوهرات تلائم كل مناسبة.',
  'Solitaires, eternity bands, and sculptural gold rings':
    'خواتم سوليتير ودبل أبدية وخواتم ذهب منحوتة',
  'Luminous solitaire drops and fine 18k gold chains':
    'قلادات سوليتير متألقة وسلاسل ذهب عيار 18',
  'Precision-matched studs and graceful diamond drops':
    'أقراط متناسقة بدقة وتصاميم متدلية أنيقة',
  'Fluid tennis bracelets and articulated wristwear':
    'أساور تنس مرنة وتصاميم معصم فاخرة',

  // Section 4: Shapes
  'Every Shape Has Its Own Story': 'لكل قصة ألماس حكايتها',
  'Discover the cut that reflects your individual style.':
    'اكتشف القطع الذي يعبر عن ذوقك الخاص.',
  Round: 'دائري',
  Oval: 'بيضاوي',
  Emerald: 'زمردي',
  Pear: 'كمثري',
  Radiant: 'راديانت',
  Princess: 'برنسيس',
  Marquise: 'ماركيز',
  Heart: 'قلب',
  Cushion: 'كوشن',

  // Section 5: Ready to Ship
  'Ready to Ship Selection': 'مختارات جاهزة للشحن',
  'Beautifully Chosen. Ready to Ship.': 'مختارة بعناية وجاهزة للشحن.',
  'Discover exceptional jewellery pieces selected and prepared for a seamless shopping experience.':
    'تشكيلة مختارة من المجوهرات الفاخرة المجهزة لتجربة تسوق سلسة وسريعة.',
  'Insured Delivery': 'توصيل مؤمّن',
  'Secure Packaging': 'تغليف آمن',
  'Certification Details Where Applicable': 'تفاصيل الشهادات عند الاقتضاء',
  'Shop Ready to Ship': 'تسوق الجاهز للشحن',
  'Curated Ready to Ship Selection': 'مختاراتنا الجاهزة للشحن',
  'View All': 'عرض الكل',

  // Section 6: Craftsmanship
  'Dubai Craftsmanship': 'حرفية دبي',
  'The Art of Timeless Jewellery': 'فن المجوهرات الخالدة',
  'Every exceptional piece begins with an appreciation for beauty, precision and detail. Discover jewellery designed to become part of your most treasured moments.':
    'تبدأ كل قطعة استثنائية بشغف الجمال والدقة والتفاصيل. اكتشف مجوهرات صُممت لتكون جزءاً من أثمن لحظاتك.',
  'Discover Our Story': 'اكتشف قصتنا',

  // Section 7: Favourites & Lab-Grown
  'Pieces to Treasure Forever': 'قطع تُقتنى للأبد',
  'Explore jewellery loved for its timeless beauty and exceptional design.':
    'استكشف مجوهرات أحبها عملاؤنا لجمالها الخالد وتصميمها المتقن.',
  'Explore Full Catalog': 'تصفح الكتالوج الكامل',
  'Modern Diamond Innovation': 'ابتكار الألماس الحديث',
  'Discover the Beauty of Lab-Grown Diamonds': 'اكتشف جمال الألماس المخبري',
  'Explore beautifully crafted lab-grown diamond jewellery, offering another way to celebrate exceptional design and personal style.':
    'استكشف مجوهرات الألماس المخبري المصنوعة بإتقان لتمنحك خياراً عصرياً للتألق والأناقة.',
  'Modern diamond innovation': 'ابتكار عصري في عالم الألماس',
  'Exceptional visual beauty': 'جمال بصري وبريق استثنائي',
  'Different budget possibilities': 'خيارات مرنة لمختلف الميزانيات',
  'Distinctive jewellery designs': 'تصاميم مجوهرات مميزة',
  'Discover Lab Grown': 'اكتشف الألماس المخبري',

  // Section 8: Bespoke
  'Bespoke Atelier': 'التصميم الخاص',
  'One of a Kind. Made for You.': 'قطعة فريدة. صُنعت لك.',
  'Bring your vision to life with a personalised jewellery experience, thoughtfully guided from the first conversation to the finished creation.':
    'حوّل رؤيتك إلى واقع مع تجربة تصميم مجوهرات مخصصة ترافقك من الفكرة الأولى حتى القطعة النهائية.',
  'Hide Enquiry Form': 'إخفاء نموذج الطلب',
  'Start Your Bespoke Journey': 'ابدأ رحلة التصميم الخاص',
  'Personal Consultation': 'استشارة شخصية',
  '3D CAD Design': 'تصميم ثلاثي الأبعاد',
  'Handcrafted Creation': 'صناعة يدوية متقنة',
  'Final Presentation': 'التقديم النهائي',

  // Section 9: Boutique
  'Dubai Boutique': 'بوتيك دبي',
  'Visit RichieGold&Diamonds': 'زُر RichieGold&Diamonds',
  Address: 'العنوان',
  'Phone & WhatsApp': 'الهاتف وواتساب',
  Email: 'البريد الإلكتروني',
  'Operating Hours': 'ساعات العمل',
  'Get Directions': 'عرض الاتجاهات',
  'Call Now': 'اتصل الآن',
  WhatsApp: 'واتساب',

  // Section 10: Stories
  'Editorial Journal': 'المجلة التحريرية',
  'Stories, Knowledge & Inspiration': 'قصص ومعرفة وإلهام',
  'View All Articles': 'عرض جميع المقالات',
  'Read More': 'اقرأ المزيد',
  'Back to Journal': 'العودة إلى المجلة',

  // Collection Toolbar & Filters & Cards
  'Choose your favorite ring': 'اختر خاتمك المفضل',
  'Choose your favorite jewellery': 'اختر مجوهراتك المفضلة',
  Filter: 'تصفية',
  'Sort By': 'ترتيب حسب',
  'Origin:': 'المصدر:',
  'Price:': 'السعر:',
  'Clear All': 'مسح الكل',
  'No matching pieces found': 'لم يتم العثور على قطع مطابقة',
  'Clear All Filters': 'مسح جميع الفلاتر',
  'Show All Products': 'عرض جميع المنتجات',
  'Quick View': 'معاينة سريعة',
  'Add to Cart': 'أضف إلى الحقيبة',
  'Move to Cart': 'نقل إلى الحقيبة',
  Featured: 'المميزة',
  'Most Relevant': 'الأكثر صلة',
  'Best Selling': 'الأكثر مبيعاً',
  'Alphabetically A–Z': 'أبجدياً أ–ي',
  'Alphabetically Z–A': 'أبجدياً ي–أ',
  'Price: Low to High': 'السعر: من الأقل للأعلى',
  'Price: High to Low': 'السعر: من الأعلى للأقل',
  'Date: Old to New': 'التاريخ: من الأقدم للأحدث',
  'Date: New to Old': 'التاريخ: من الأحدث للأقدم',
  'Filter Jewellery': 'تصفية المجوهرات',
  'Diamond Origin': 'مصدر الألماس',
  'Carat Weight': 'وزن القيراط',
  Material: 'المعدن',
  Category: 'الفئة',
  'Shape / Cut': 'الشكل / القطع',

  // Footer
  Collections: 'المجموعات',
  'Service & Information': 'الخدمات والمعلومات',
  'About & Services': 'عن الدار والخدمات',
  'Visit Us': 'تفضل بزيارتنا',
  'Follow Us': 'تابعنا',
  'Legal & Policies': 'السياسات والقوانين',
  'About Us': 'من نحن',
  'About Our Maison': 'عن الدار',
  'Bespoke Jewellery': 'مجوهرات حسب الطلب',
  'Jewellery Care': 'العناية بالمجوهرات',
  'Delivery Information': 'معلومات التوصيل',
  'Returns & Exchanges': 'الاسترجاع والاستبدال',
  'Contact Us': 'تواصل معنا',
  'Open Directions': 'عرض الاتجاهات',
  'WhatsApp Us': 'راسلنا عبر واتساب',
  'All Rights Reserved.': 'جميع الحقوق محفوظة.',
  FAQs: 'الأسئلة الشائعة',
  'Privacy Policy': 'سياسة الخصوصية',
  'Terms & Conditions': 'الشروط والأحكام',
  'Shipping Policy': 'سياسة الشحن',
  'Returns Policy': 'سياسة الاسترجاع',

  // Product / Drawer / Wishlist / Search
  'All Engagement Rings': 'جميع خواتم الخطوبة',
  'Solitaire Rings': 'خواتم سوليتير',
  'Halo Rings': 'خواتم هالو',
  'Side-Stone Rings': 'خواتم بأحجار جانبية',
  'Trilogy Rings': 'خواتم ثلاثية الأحجار',
  'Under-Halo Rings': 'خواتم هالو مخفي',
  'Toi et Moi Rings': 'خواتم توا إي موا',
  'Wedding & Eternity Rings': 'خواتم الزواج والأبدية',
  'All Natural Diamonds': 'جميع الألماس الطبيعي',
  'Natural Engagement Rings': 'خواتم خطوبة ألماس طبيعي',
  'Natural Rings & Eternity': 'خواتم طبيعية ودبل أبدية',
  'Natural Bracelets': 'أساور ألماس طبيعي',
  'Natural Gemstone Rings': 'خواتم أحجار كريمة طبيعية',
  'All Lab-Grown Diamonds': 'جميع الألماس المخبري',
  'Lab-Grown Engagement Rings': 'خواتم خطوبة ألماس مخبري',
  'Lab-Grown Pendants': 'قلادات ألماس مخبري',
  'Lab-Grown Earrings': 'أقراط ألماس مخبري',
  'Lab-Grown Flower Rings': 'خواتم زهرية ألماس مخبري',
  'Flower Rings': 'خواتم زهرية',
  'Gemstone Rings': 'خواتم أحجار كريمة',
  'Invisible Diamond Rings': 'خواتم ألماس مخفي الإطار',
  'Buy It Now': 'اشترِ الآن',
  'Add to Wishlist': 'أضف إلى قائمة الأمنيات',
  'Saved in Wishlist': 'محفوظ في قائمة الأمنيات',
  'View Full Product Details': 'عرض كامل تفاصيل القطعة',
  'You May Also Like': 'قد يعجبك أيضاً',
  'Back to Collection': 'العودة إلى المجموعة',
  'Your wishlist is currently empty': 'قائمة الأمنيات فارغة حالياً',
  'Clear': 'مسح',
  'Suggested Collections': 'مجموعات مقترحة',
  'Popular Searches': 'عمليات بحث شائعة',
  'Natural Diamonds': 'ألماس طبيعي',
  'Lab-Grown Diamonds': 'ألماس مخبري',
  'Explore All Collections': 'تصفح جميع المجموعات',
  'Yellow Gold': 'ذهب أصفر',
  'White Gold': 'ذهب أبيض',
  'Rose Gold': 'ذهب وردي',
  'Platinum': 'بلاتين',

  // Chatbot
  'Jewellery Concierge': 'مستشار المجوهرات الذكي',
  'Thinking…': 'جاري التفكير…',
  'Ask about rings, cuts, prices...': 'اسأل عن الخواتم أو القطع أو الأسعار...',
};

export function translateText(text: string, language: LanguageCode): string {
  if (language === 'en') return text;
  return AR_TRANSLATIONS[text] ?? text;
}
