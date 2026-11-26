/**
 * CENTRAL BUSINESS, MEDIA & STOREFRONT CONFIGURATION
 * --------------------------------------------------
 * Replace placeholder URLs, photography, videos, opening hours,
 * payment integrations, and delivery settings here in one place.
 */
import { resolveAsset } from '../utils/assetResolver';

export interface PriceBracket {
  id: string;
  label: string;
  min: number;
  max: number | null;
}

export const MEDIA_PLACEHOLDERS = {
  // Replace with custom campaign photography or video asset URL when ready
  HERO_IMAGE_PLACEHOLDER: resolveAsset('VcM9jfCC-Diamond-jewelry-on-silk-fabric-82c3aaaa.jpg'),
  HERO_VIDEO_PLACEHOLDER: '', // Optional MP4/WebM URL; falls back to HERO_IMAGE_PLACEHOLDER when empty

  // Editorial & Storefront Imagery
  CRAFTSMANSHIP_IMAGE_PLACEHOLDER: resolveAsset('9HZkNm8F-Jeweler-adjusting-diamond-ring-745f42a1.jpg'),
  LAB_GROWN_IMAGE_PLACEHOLDER: resolveAsset('Hf7r1YwK-Diamonds-and-ring-on-stone-b823cead.jpg'),
  STORE_IMAGE_PLACEHOLDER: resolveAsset('6cZP4pTS-Clients-seated-at-jewelry-consul-b76d4705.jpg'),
  BLOG_IMAGE_PLACEHOLDER: resolveAsset('35sdVpGC-Diamond-ring-sketches-on-workbench-d56bcc9c.jpg'),

  // Product Studio Photography Slots
  PRODUCT_IMAGE_PLACEHOLDER: {
    solitaire: resolveAsset('product_solitaire_ring_1795648779553.jpg'),
    halo: resolveAsset('product_halo_ring_1795648779595.jpg'),
    trilogy: resolveAsset('product_trilogy_emerald_ring_1795648779894.jpg'),
    pendant: resolveAsset('product_diamond_pendant_1795648780662.jpg'),
    braceletEarrings: resolveAsset('product_bracelet_earrings_1795648781058.jpg'),
    eternityToiMoi: resolveAsset('product_eternity_toi_moi_1795648782128.jpg'),
    flowerInvisible: resolveAsset('product_flower_diamond_ring_1795648807207.jpg'),
  },

  PRODUCT_GALLERY_PLACEHOLDER: [
    resolveAsset('product_solitaire_ring_1795648779553.jpg'),
    resolveAsset('lab_grown_editorial_1795648778938.jpg'),
    resolveAsset('craftsmanship_atelier_1795648779083.jpg'),
  ],
} as const;

export const SITE_CONFIG = {
  brandName: 'RichieGold&Diamonds',
  locationShort: 'Dubai, United Arab Emirates',
  address: 'Old Baladiya Street 3a, Sector, Dubai, United Arab Emirates',
  phoneDisplay: '+971 50 109 3943',
  phoneHref: 'tel:+971501093943',
  whatsappNumberRaw: '971501093943',
  whatsappPrefillMessage:
    'Hello RichieGold&Diamonds, I would like to enquire about your jewellery collections.',
  emailPlaceholder: 'edwin@richie.ae',

  // Editable opening hours placeholder — do not invent hours; confirm before publishing
  operatingHoursPlaceholder: 'Opening hours to be confirmed — private appointments available by request',

  // Editable announcement bar & delivery estimates
  announcementBarText:
    'Complimentary insured delivery across the UAE | Express dispatch in 1–3 business days',
  defaultDeliveryEstimate: 'Estimated UAE insured dispatch: 1–3 business days (subject to confirmation)',
  bespokeLeadTimeNotice: 'Bespoke & made-to-order creations: timeline confirmed during consultation',

  // Editable Google Maps URL — replace with verified Google Maps share link when supplied
  googleMapsUrlPlaceholder: '',
  googleMapsSearchQuery: 'Old Baladiya Street 3a, Dubai, United Arab Emirates',

  // Editable Social Media URLs
  socialLinks: {
    instagram: 'https://www.instagram.com/richiegolddiamonds?fqnt=MXIxa3dweWVneTIzYw==',
    facebook: 'https://www.facebook.com/profile.php?id=61572747314354',
    tiktok: '',
  },

  // Language & Currency configuration (ready for future multi-currency/locale expansion)
  locale: {
    language: 'English',
    currencyCode: 'AED',
    currencyLabel: 'AED',
    supportedLanguages: ['English'] as const,
    supportedCurrencies: ['AED'] as const,
  },

  // Editable Customer Rating component — populate only when verified rating & review count exist
  customerRating: {
    isConfigured: false,
    ratingValue: null as number | null,
    reviewCount: null as number | null,
    placeholderText: 'Client reviews & verified rating module ready for live store integration',
  },

  // Supported certification laboratories referenced as industry options (not blanket claims)
  certificationReferences: [
    { code: 'GIA', fullName: 'Gemological Institute of America' },
    { code: 'HRD', fullName: 'HRD Antwerp' },
    { code: 'IGI', fullName: 'International Gemological Institute' },
  ],

  // Editable ring sizes & precious metals
  ringSizes: ['5', '5.5', '6', '6.5', '7', '7.5', '8', '8.5', '9'] as const,
  metals: ['Yellow Gold', 'Rose Gold', 'White Gold', 'Platinum'] as const,

  // Editable price brackets for collection filtering
  priceBrackets: [
    { id: 'under-2000', label: 'Under AED 2,000', min: 0, max: 1999 },
    { id: '2000-5000', label: 'AED 2,000 – 5,000', min: 2000, max: 5000 },
    { id: '5000-10000', label: 'AED 5,000 – 10,000', min: 5000, max: 10000 },
    { id: '10000-20000', label: 'AED 10,000 – 20,000', min: 10000, max: 20000 },
    { id: '20000-plus', label: 'AED 20,000+', min: 20000, max: null },
  ] as PriceBracket[],

  caratBrackets: [
    { id: '0.20-0.50', label: '0.20 CT – 0.50 CT', min: 0.2, max: 0.5 },
    { id: '0.51-1.50', label: '0.51 CT – 1.50 CT', min: 0.51, max: 1.5 },
    { id: '1.50-3.00', label: '1.50 CT – 3.00 CT', min: 1.5, max: 3.0 },
    { id: '3.01-plus', label: '3.01 CT +', min: 3.01, max: null },
  ],

  // Payment integration configuration — keep empty until live gateway (e.g. Stripe / Telr / Network International) is wired
  paymentConfig: {
    isLiveGatewayConnected: false,
    providerName: 'Payment Gateway Not Yet Connected (Demo Mode)',
    supportedMethods: [] as string[],
    plannedMethodsPlaceholder: ['Visa', 'Mastercard', 'Apple Pay'],
  },
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const msg = encodeURIComponent(customMessage || SITE_CONFIG.whatsappPrefillMessage);
  return `https://wa.me/${SITE_CONFIG.whatsappNumberRaw}?text=${msg}`;
}

export function getMapsUrl(): string {
  if (SITE_CONFIG.googleMapsUrlPlaceholder) {
    return SITE_CONFIG.googleMapsUrlPlaceholder;
  }
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    SITE_CONFIG.googleMapsSearchQuery
  )}`;
}

export const CURRENCY_RATES: Record<'AED' | 'USD' | 'GBP' | 'EUR', number> = {
  AED: 1,
  USD: 0.272294,
  GBP: 0.215,
  EUR: 0.252,
};

export function formatPriceFromAED(
  amountAED: number,
  currency: 'AED' | 'USD' | 'GBP' | 'EUR' = 'AED'
): string {
  const rate = CURRENCY_RATES[currency] ?? 1;
  const converted = Math.round(amountAED * rate);
  return `${currency} ${converted.toLocaleString('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })}`;
}

export function formatPriceBracketLabel(
  bracket: PriceBracket,
  currency: 'AED' | 'USD' | 'GBP' | 'EUR' = 'AED',
  language: 'en' | 'ar' = 'en'
): string {
  if (currency === 'AED' && language === 'en') {
    return bracket.label;
  }
  const rate = CURRENCY_RATES[currency] ?? 1;
  const fmt = (val: number) =>
    Math.round(val * rate).toLocaleString('en-US', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    });

  if (bracket.min === 0 && bracket.max !== null) {
    const upper = fmt(bracket.max + 1);
    return language === 'ar' ? `أقل من ${currency} ${upper}` : `Under ${currency} ${upper}`;
  }
  if (bracket.max === null) {
    const lower = fmt(bracket.min);
    return `${currency} ${lower}+`;
  }
  return `${currency} ${fmt(bracket.min)} – ${fmt(bracket.max)}`;
}

export function formatAED(amount: number): string {
  return formatPriceFromAED(amount, 'AED');
}
