import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Phone, Star } from 'lucide-react';
import { MEDIA_PLACEHOLDERS, SITE_CONFIG, getMapsUrl, getWhatsAppUrl } from '../config/siteConfig';
import {
  DIAMOND_SHAPES,
  ENGAGEMENT_STYLES,
  OriginType,
  SHOP_BY_CATEGORY_ITEMS,
} from '../data/collections';
import { BLOG_ARTICLES } from '../data/blog';
import { useStore } from '../context/StoreContext';
import { OriginToggle } from '../components/OriginToggle';
import { DiamondShapeSvg } from '../components/DiamondShapeSvg';
import { EngagementStyleSvg } from '../components/EngagementStyleSvg';
import { ProductCard } from '../components/ProductCard';
import { ResilientImage } from '../components/ResilientImage';
import { AppointmentForm } from '../components/AppointmentForm';
import { WhatsAppIcon } from '../components/WhatsAppIcon';

const BESPOKE_STEPS = [
  {
    step: 'STEP 01',
    title: 'Personal Consultation',
    description:
      'Discuss your ideas, preferred style, budget, gemstone and design requirements.',
  },
  {
    step: 'STEP 02',
    title: '3D CAD Design',
    description:
      'Explore your proposed design through detailed visual concepts and approve the final direction.',
  },
  {
    step: 'STEP 03',
    title: 'Handcrafted Creation',
    description:
      'Your bespoke jewellery design moves into the creation process in Dubai.',
  },
  {
    step: 'STEP 04',
    title: 'Final Presentation',
    description:
      'Receive your finished piece with appropriate documentation, packaging and care guidance.',
  },
];

export const HomePage: React.FC = () => {
  const { products, tr } = useStore();
  const [engagementOrigin, setEngagementOrigin] = useState<OriginType>('Natural');
  const [categoryOrigin, setCategoryOrigin] = useState<OriginType>('Natural');
  const [shapeOrigin, setShapeOrigin] = useState<OriginType>('Natural');
  const [showBespokeForm, setShowBespokeForm] = useState(true);

  const readyToShipProducts = useMemo(
    () => products.filter((p) => p.readyToShip).slice(0, 3),
    [products]
  );

  const customerFavouriteProducts = useMemo(() => {
    const best = products.filter((p) => p.bestSelling);
    return best.slice(0, 6);
  }, [products]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-[#FAF6F0] text-[#241914]">
      {/* 1. HERO & JEWELLERY FINDER SECTION */}
      <section className="border-b border-[#DDD0BE]">
        <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-10 py-4 sm:py-6 lg:py-7 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-center">
          {/* Editorial Copy */}
          <div className="lg:col-span-6 flex flex-col justify-center gap-3.5 sm:gap-5">
            <div className="space-y-2 sm:space-y-3 max-w-xl">
              <p className="text-[11px] sm:text-xs uppercase tracking-[0.18em] text-[#635143]">
                {tr(SITE_CONFIG.locationShort)}
              </p>
              <h1 className="font-serif text-2xl sm:text-4xl lg:text-[3.1rem] leading-[1.1] text-[#241914] text-balance">
                {tr('Find the jewellery made for this moment.')}
              </h1>
              <p className="text-xs sm:text-base text-[#635143] leading-relaxed">
                {tr("Discover timeless diamonds and beautifully crafted jewellery, thoughtfully selected for life's most meaningful moments.")}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-0.5">
              <button
                type="button"
                onClick={() => scrollToSection('engagement-styles')}
                className="px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-[#241914] text-[#FAF6F0] text-xs font-medium tracking-[0.14em] uppercase hover:bg-[#382820] active:scale-95 transition-all whitespace-nowrap"
              >
                {tr('Find My Jewellery')}
              </button>
              <Link
                to="/collections/all"
                className="px-5 sm:px-6 py-2.5 sm:py-3 rounded-full border border-[#241914] text-[#241914] text-xs font-medium tracking-[0.14em] uppercase hover:bg-[#EBE0D0] active:scale-95 transition-all whitespace-nowrap"
              >
                {tr('Explore Collections')}
              </Link>
            </div>

            {/* Editable Customer Rating Component */}
            <div className="pt-2.5 sm:pt-3 border-t border-[#E4D7C5] max-w-md">
              {SITE_CONFIG.customerRating.isConfigured &&
              SITE_CONFIG.customerRating.ratingValue !== null ? (
                <div className="flex items-center gap-2 text-xs text-[#241914]">
                  <Star className="w-4 h-4 fill-[#241914]" />
                  <span className="font-semibold tabular-nums">
                    {SITE_CONFIG.customerRating.ratingValue.toFixed(1)}
                  </span>
                  <span className="text-[#635143] tabular-nums">
                    ({SITE_CONFIG.customerRating.reviewCount} verified reviews)
                  </span>
                </div>
              ) : (
                <div className="flex items-center gap-2.5 text-[11px] sm:text-xs text-[#635143]">
                  <div className="flex items-center gap-0.5 text-[#8B7765] shrink-0" aria-hidden="true">
                    <Star className="w-3.5 h-3.5" />
                    <Star className="w-3.5 h-3.5" />
                    <Star className="w-3.5 h-3.5" />
                    <Star className="w-3.5 h-3.5" />
                    <Star className="w-3.5 h-3.5" />
                  </div>
                  <span>{tr(SITE_CONFIG.customerRating.placeholderText)}</span>
                </div>
              )}
            </div>
          </div>

          {/* Clean Unobstructed Landscape Hero Photo on both Mobile & Desktop */}
          <div className="order-first lg:order-last lg:col-span-6 aspect-[16/10] sm:aspect-video lg:max-h-[340px] w-full rounded-2xl bg-[#EFE6D8] border border-[#DDD0BE] overflow-hidden shadow-sm">
            {MEDIA_PLACEHOLDERS.HERO_VIDEO_PLACEHOLDER ? (
              <video
                src={MEDIA_PLACEHOLDERS.HERO_VIDEO_PLACEHOLDER}
                poster={MEDIA_PLACEHOLDERS.HERO_IMAGE_PLACEHOLDER}
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
              />
            ) : (
              <ResilientImage
                src={MEDIA_PLACEHOLDERS.HERO_IMAGE_PLACEHOLDER}
                alt="RichieGold&Diamonds fine diamond jewellery displayed on warm champagne silk"
                loading="eager"
                className="w-full h-full object-cover"
              />
            )}
          </div>
        </div>
      </section>

      {/* 2. ENGAGEMENT RING STYLE DISCOVERY (Single Row on Desktop, Clean Cards) */}
      <section id="engagement-styles" className="py-8 sm:py-12 border-b border-[#DDD0BE]">
        <div className="max-w-[1440px] mx-auto px-2 sm:px-6 lg:px-10">
          <div className="flex flex-col items-center text-center md:flex-row md:items-end md:justify-between md:text-left gap-4 mb-5">
            <div className="space-y-1.5 max-w-xl">
              <h2 className="font-serif text-2xl sm:text-3xl text-[#241914] text-balance">
                {tr('Find Your Perfect Engagement Ring')}
              </h2>
              <p className="text-sm text-[#635143]">
                {tr('Switch between Natural and Lab Grown diamonds, then tap a style to preview or browse.')}
              </p>
            </div>
            <div className="flex justify-center md:justify-end w-full md:w-auto">
              <OriginToggle
                value={engagementOrigin}
                onChange={setEngagementOrigin}
                ariaLabel="Toggle Natural or Lab Grown engagement ring styles"
              />
            </div>
          </div>

          {/* 7 Boxed Engagement Style Selector Cards: Single Row on Desktop (md:grid-cols-7) */}
          <div className="flex flex-wrap justify-center md:grid md:grid-cols-7 gap-2 items-stretch">
            {ENGAGEMENT_STYLES.map((style) => {
              return (
                <Link
                  key={style.name}
                  to={`/collections/engagement-rings?style=${encodeURIComponent(
                    style.queryStyle
                  )}&origin=${encodeURIComponent(engagementOrigin)}`}
                  className="group w-[calc(25%-0.45rem)] md:w-full h-full min-w-0 bg-[#F6F0E6] border border-[#DDD0BE] rounded-2xl px-1.5 py-2 sm:p-2.5 flex flex-col items-center justify-center text-center gap-1.5 text-[#241914] transition-all duration-150 hover:border-[#241914] hover:bg-[#EFE6D8] active:bg-[#241914] active:text-[#FAF6F0] active:border-[#241914] active:ring-2 active:ring-[#241914]/25 active:scale-95"
                >
                  <EngagementStyleSvg
                    styleName={style.name}
                    className="w-9 h-9 sm:w-10 sm:h-10 lg:w-11 lg:h-11 transition-transform duration-200 group-hover:scale-105 shrink-0"
                  />
                  <h3 className="font-serif text-[11px] sm:text-xs xl:text-sm leading-tight max-w-full truncate">
                    {tr(style.label)}
                  </h3>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. SHOP BY CATEGORY (4 Categories — 2-col Mobile, 4-col Single Row Desktop) */}
      <section className="py-10 sm:py-14 bg-[#F3ECE1] border-b border-[#DDD0BE]">
        <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-10">
          <div className="flex flex-col items-center text-center md:flex-row md:items-end md:justify-between md:text-left gap-4 mb-7">
            <div className="space-y-1.5 max-w-xl">
              <h2 className="font-serif text-2xl sm:text-3xl text-[#241914] text-balance">
                {tr('Shop by Category')}
              </h2>
              <p className="text-sm text-[#635143]">
                {tr('Timeless designs, exceptional details and jewellery for every occasion.')}
              </p>
            </div>
            <OriginToggle
              value={categoryOrigin}
              onChange={setCategoryOrigin}
              ariaLabel="Toggle Natural or Lab Grown categories"
            />
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {SHOP_BY_CATEGORY_ITEMS.map((cat) => (
              <Link
                key={cat.slug}
                to={`/collections/${cat.slug}?origin=${encodeURIComponent(categoryOrigin)}`}
                className="group bg-[#FAF6F0] border border-[#DDD0BE] rounded-2xl overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-[#241914] active:scale-[0.985] active:bg-[#EFE6D8]"
              >
                <div className="aspect-[4/3] bg-[#EFE6D8] overflow-hidden">
                  <ResilientImage
                    src={cat.image}
                    alt={`${cat.title} — ${categoryOrigin} collection`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-3 sm:p-4 space-y-1">
                  <div className="flex items-center justify-between gap-1.5">
                    <h3 className="font-serif text-base sm:text-xl text-[#241914] truncate">{tr(cat.title)}</h3>
                    <span className="text-[10px] uppercase tracking-[0.08em] text-[#8B7765] whitespace-nowrap shrink-0">
                      {tr(categoryOrigin)}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#635143] leading-snug line-clamp-2">
                    {tr(cat.subtitle)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FIND YOUR PERFECT CUT / SHAPE (Mobile: 4 + 4 + 1 centered; Desktop: Single Horizontal Row md:grid-cols-9) */}
      <section className="py-10 sm:py-14 border-b border-[#DDD0BE]">
        <div className="max-w-[1440px] mx-auto px-2 sm:px-6 lg:px-10">
          <div className="flex flex-col items-center text-center md:flex-row md:items-end md:justify-between md:text-left gap-4 mb-6">
            <div className="space-y-1.5 max-w-xl">
              <h2 className="font-serif text-2xl sm:text-3xl text-[#241914] text-balance">
                {tr('Every Shape Has Its Own Story')}
              </h2>
              <p className="text-sm text-[#635143]">
                {tr('Discover the cut that reflects your individual style.')}
              </p>
            </div>
            <OriginToggle
              value={shapeOrigin}
              onChange={setShapeOrigin}
              ariaLabel="Toggle Natural or Lab Grown diamond shapes"
            />
          </div>

          <div className="grid grid-cols-4 md:grid-cols-9 gap-1.5 sm:gap-2 items-stretch">
            {DIAMOND_SHAPES.map(({ shape }, idx) => (
              <Link
                key={shape}
                to={`/collections/all?shape=${encodeURIComponent(
                  shape
                )}&origin=${encodeURIComponent(shapeOrigin)}`}
                className={`group h-full min-w-0 bg-[#F6F0E6] border border-[#DDD0BE] rounded-2xl px-1.5 py-2 sm:p-2.5 flex flex-col items-center justify-center text-center gap-1.5 text-[#241914] transition-all duration-150 hover:border-[#241914] hover:bg-[#EFE6D8] active:bg-[#241914] active:text-[#FAF6F0] active:border-[#241914] active:ring-2 active:ring-[#241914]/25 active:scale-95 ${
                  idx === 8
                    ? 'col-span-4 justify-self-center w-1/4 md:col-span-1 md:w-full'
                    : 'col-span-1'
                }`}
              >
                <DiamondShapeSvg
                  shape={shape}
                  className="w-8 h-8 sm:w-10 sm:h-10 lg:w-11 lg:h-11 transition-transform duration-200 group-hover:scale-105 shrink-0"
                />
                <h3 className="font-serif text-[11px] sm:text-xs xl:text-sm max-w-full truncate">
                  {tr(shape)}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. READY TO SHIP BANNER & PRODUCT SHOWCASE (3 cards per row on desktop, 2 on mobile) */}
      <section className="py-10 sm:py-14 bg-[#F3ECE1] border-b border-[#DDD0BE]">
        <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-10 space-y-8">
          {/* Editorial Banner */}
          <div className="bg-[#241914] text-[#FAF6F0] rounded-2xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 space-y-3">
              <p className="text-xs uppercase tracking-[0.16em] text-[#DDD0BE]">
                {tr('Ready to Ship Selection')}
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#FAF6F0] text-balance">
                {tr('Beautifully Chosen. Ready to Ship.')}
              </h2>
              <p className="text-sm text-[#DDD0BE] max-w-2xl leading-relaxed">
                {tr('Discover exceptional jewellery pieces selected and prepared for a seamless shopping experience.')}
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 text-[11px] uppercase tracking-[0.1em] text-[#DDD0BE]">
                <span className="whitespace-nowrap">{tr('Insured Delivery')}</span>
                <span aria-hidden="true">·</span>
                <span className="whitespace-nowrap">{tr('Secure Packaging')}</span>
                <span aria-hidden="true">·</span>
                <span>{tr('Certification Details Where Applicable')}</span>
              </div>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <Link
                to="/collections/ready-to-ship"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FAF6F0] text-[#241914] text-xs font-medium tracking-[0.14em] uppercase hover:bg-[#EBE0D0] active:scale-95 transition-all whitespace-nowrap"
              >
                <span>{tr('Shop Ready to Ship')}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Demo Product Showcase */}
          <div>
            <div className="flex items-baseline justify-between mb-4 gap-2">
              <p className="text-[11px] uppercase tracking-[0.12em] text-[#635143]">
                {tr('Curated Ready to Ship Selection')}
              </p>
              <Link
                to="/collections/ready-to-ship"
                className="text-xs uppercase tracking-[0.14em] text-[#241914] underline underline-offset-4 hover:text-[#635143] whitespace-nowrap"
              >
                {tr('View All')}
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-5">
              {readyToShipProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. EDITORIAL & CRAFTSMANSHIP FEATURE */}
      <section className="py-10 sm:py-14 border-b border-[#DDD0BE]">
        <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 aspect-video rounded-2xl bg-[#EFE6D8] overflow-hidden border border-[#DDD0BE]">
            <ResilientImage
              src={MEDIA_PLACEHOLDERS.CRAFTSMANSHIP_IMAGE_PLACEHOLDER}
              alt="Master jeweller adjusting a diamond ring at RichieGold&Diamonds atelier"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs uppercase tracking-[0.16em] text-[#635143]">
              {tr('Dubai Craftsmanship')}
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl leading-[1.12] text-[#241914] text-balance">
              {tr('The Art of Timeless Jewellery')}
            </h2>
            <p className="text-sm sm:text-base text-[#635143] leading-relaxed">
              {tr('Every exceptional piece begins with an appreciation for beauty, precision and detail. Discover jewellery designed to become part of your most treasured moments.')}
            </p>
            <div className="pt-1">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#241914] text-[#241914] text-xs font-medium tracking-[0.14em] uppercase hover:bg-[#241914] hover:text-[#FAF6F0] active:scale-95 transition-all whitespace-nowrap"
              >
                <span>{tr('Discover Our Story')}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. CUSTOMER FAVOURITES & LAB-GROWN COLLECTION (3 cards per row on desktop) */}
      <section className="py-10 sm:py-14 bg-[#F3ECE1] border-b border-[#DDD0BE]">
        <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-10 space-y-12">
          {/* Pieces to Treasure Forever */}
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div className="space-y-1.5 max-w-xl">
                <h2 className="font-serif text-2xl sm:text-3xl text-[#241914] text-balance">
                  {tr('Pieces to Treasure Forever')}
                </h2>
                <p className="text-sm text-[#635143]">
                  {tr('Explore jewellery loved for its timeless beauty and exceptional design.')}
                </p>
              </div>
              <Link
                to="/collections/all"
                className="text-xs uppercase tracking-[0.14em] text-[#241914] underline underline-offset-4 hover:text-[#635143] whitespace-nowrap"
              >
                {tr('Explore Full Catalog')}
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-5">
              {customerFavouriteProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>

          {/* Lab-Grown Editorial Feature */}
          <div className="bg-[#FAF6F0] border border-[#DDD0BE] rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-center gap-4">
              <p className="text-xs uppercase tracking-[0.16em] text-[#635143]">
                {tr('Modern Diamond Innovation')}
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#241914] leading-tight text-balance">
                {tr('Discover the Beauty of Lab-Grown Diamonds')}
              </h2>
              <p className="text-sm text-[#635143] leading-relaxed">
                {tr('Explore beautifully crafted lab-grown diamond jewellery, offering another way to celebrate exceptional design and personal style.')}
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs sm:text-sm text-[#241914]">
                <li className="border-t border-[#E4D7C5] pt-2">{tr('Modern diamond innovation')}</li>
                <li className="border-t border-[#E4D7C5] pt-2">{tr('Exceptional visual beauty')}</li>
                <li className="border-t border-[#E4D7C5] pt-2">{tr('Different budget possibilities')}</li>
                <li className="border-t border-[#E4D7C5] pt-2">{tr('Distinctive jewellery designs')}</li>
              </ul>
              <div className="pt-1">
                <Link
                  to="/collections/lab-grown-jewellery"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#241914] text-[#FAF6F0] text-xs font-medium tracking-[0.14em] uppercase hover:bg-[#382820] active:scale-95 transition-all whitespace-nowrap"
                >
                  <span>{tr('Discover Lab Grown')}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 aspect-video bg-[#EFE6D8] overflow-hidden">
              <ResilientImage
                src={MEDIA_PLACEHOLDERS.LAB_GROWN_IMAGE_PLACEHOLDER}
                alt="Brilliant lab-grown diamonds and solitaire ring resting on natural stone"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 8. BESPOKE JEWELLERY PROCESS */}
      <section id="bespoke-process" className="py-10 sm:py-14 border-b border-[#DDD0BE]">
        <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-10 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <p className="text-xs uppercase tracking-[0.16em] text-[#635143]">
                {tr('Bespoke Atelier')}
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#241914] text-balance">
                {tr('One of a Kind. Made for You.')}
              </h2>
              <p className="text-sm text-[#635143] leading-relaxed">
                {tr('Bring your vision to life with a personalised jewellery experience, thoughtfully guided from the first conversation to the finished creation.')}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowBespokeForm((prev) => !prev)}
              className="px-6 py-3 rounded-full bg-[#241914] text-[#FAF6F0] text-xs font-medium tracking-[0.14em] uppercase hover:bg-[#382820] active:scale-95 transition-all whitespace-nowrap self-start md:self-auto"
            >
              {showBespokeForm ? tr('Hide Enquiry Form') : tr('Start Your Bespoke Journey')}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {BESPOKE_STEPS.map((item) => (
              <div
                key={item.step}
                className="bg-[#F6F0E6] border border-[#DDD0BE] rounded-2xl p-5 space-y-2"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8B7765]">
                  {item.step}
                </p>
                <h3 className="font-serif text-xl text-[#241914]">{tr(item.title)}</h3>
                <p className="text-sm text-[#635143] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {showBespokeForm && (
            <div className="max-w-4xl mx-auto">
              <AppointmentForm />
            </div>
          )}
        </div>
      </section>

      {/* 9. STORE LOCATION & CONTACT */}
      <section className="py-10 sm:py-14 bg-[#F3ECE1] border-b border-[#DDD0BE]">
        <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 aspect-video rounded-2xl bg-[#EFE6D8] border border-[#DDD0BE] overflow-hidden">
            <ResilientImage
              src={MEDIA_PLACEHOLDERS.STORE_IMAGE_PLACEHOLDER}
              alt="Clients seated at RichieGold&Diamonds private jewellery consultation in Dubai"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-5 bg-[#FAF6F0] border border-[#DDD0BE] rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <p className="text-xs uppercase tracking-[0.16em] text-[#635143]">
                {tr('Dubai Boutique')}
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#241914]">
                {tr('Visit RichieGold&Diamonds')}
              </h2>

              <div className="space-y-2.5 text-sm text-[#635143] pt-1">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#241914] mt-1 shrink-0" />
                  <div>
                    <p className="font-medium text-[#241914]">{tr('Address')}</p>
                    <p>{tr(SITE_CONFIG.address)}</p>
                  </div>
                </div>

                <div>
                  <p className="font-medium text-[#241914]">{tr('Phone & WhatsApp')}</p>
                  <p className="tabular-nums">{SITE_CONFIG.phoneDisplay}</p>
                </div>

                <div>
                  <p className="font-medium text-[#241914]">{tr('Email')}</p>
                  <a
                    href={`mailto:${SITE_CONFIG.emailPlaceholder}`}
                    className="text-[#241914] underline underline-offset-4 hover:text-[#635143]"
                  >
                    {SITE_CONFIG.emailPlaceholder}
                  </a>
                </div>

                <div>
                  <p className="font-medium text-[#241914]">{tr('Operating Hours')}</p>
                  <p>{SITE_CONFIG.operatingHoursPlaceholder}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <a
                href={getMapsUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-full bg-[#241914] text-[#FAF6F0] text-xs font-medium tracking-[0.12em] uppercase hover:bg-[#382820] active:scale-95 transition-all whitespace-nowrap"
              >
                {tr('Get Directions')}
              </a>
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#241914] text-[#241914] text-xs font-medium tracking-[0.12em] uppercase hover:bg-[#EBE0D0] active:scale-95 transition-all whitespace-nowrap"
              >
                <Phone className="w-3.5 h-3.5" />
                {tr('Call Now')}
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#25D366] text-white text-xs font-medium tracking-[0.12em] uppercase hover:bg-[#1EBE5D] active:scale-95 transition-all whitespace-nowrap"
              >
                <WhatsAppIcon className="w-4 h-4" />
                {tr('WhatsApp')}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 10. BLOG & JEWELLERY INSIGHTS (Balanced 50/50 Photo & Text Cards, 2-col Mobile, 3-col Desktop) */}
      <section className="py-10 sm:py-14">
        <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-10 space-y-7">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div className="space-y-1.5 max-w-xl">
              <p className="text-xs uppercase tracking-[0.16em] text-[#635143]">
                {tr('Editorial Journal')}
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#241914] text-balance">
                {tr('Stories, Knowledge & Inspiration')}
              </h2>
            </div>
            <Link
              to="/blog"
              className="text-xs uppercase tracking-[0.14em] text-[#241914] underline underline-offset-4 hover:text-[#635143] whitespace-nowrap"
            >
              {tr('View All Articles')}
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-5">
            {BLOG_ARTICLES.map((article) => (
              <article
                key={article.id}
                className="group bg-[#F6F0E6] border border-[#DDD0BE] rounded-2xl flex flex-col justify-between overflow-hidden transition-all hover:border-[#241914] active:scale-[0.99]"
              >
                <div>
                  <Link to={`/blog/${article.slug}`} className="block aspect-[4/3] bg-[#EFE6D8] overflow-hidden">
                    <ResilientImage
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </Link>
                  <div className="p-2.5 sm:p-4 space-y-1 sm:space-y-1.5">
                    <p className="text-[10px] sm:text-xs text-[#635143] truncate">
                      {article.dateLabel} · {article.readTime}
                    </p>
                    <h3 className="font-serif text-sm sm:text-lg text-[#241914] leading-snug line-clamp-2">
                      <Link to={`/blog/${article.slug}`} className="hover:text-[#635143] transition-colors">
                        {article.title}
                      </Link>
                    </h3>
                    <p className="text-xs sm:text-sm text-[#635143] leading-snug line-clamp-2">
                      {article.excerpt}
                    </p>
                  </div>
                </div>
                <div className="px-2.5 sm:px-4 pb-3 sm:pb-4 pt-0.5">
                  <Link
                    to={`/blog/${article.slug}`}
                    className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-medium uppercase tracking-[0.12em] text-[#241914] underline underline-offset-4 hover:text-[#635143] whitespace-nowrap"
                  >
                    <span>{tr('Read More')}</span>
                    <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
