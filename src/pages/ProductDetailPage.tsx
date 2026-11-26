import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  Calendar,
  ChevronDown,
  Expand,
  Heart,
  RotateCw,
  ShieldCheck,
  Truck,
  X,
} from 'lucide-react';
import { MetalOption } from '../data/products';
import { useStore } from '../context/StoreContext';
import { ResilientImage } from '../components/ResilientImage';
import { ProductCard } from '../components/ProductCard';

interface AccordionItem {
  id: string;
  title: string;
  content: React.ReactNode;
}

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { products, addToCart, toggleWishlist, isWishlisted, formatPrice, tr } = useStore();

  const product = useMemo(
    () => products.find((p) => p.slug === slug) || products[0],
    [products, slug]
  );

  const galleryImages = useMemo(
    () =>
      product.additionalImages.length > 0
        ? product.additionalImages
        : [product.mainImage],
    [product]
  );

  const [activeImgIndex, setActiveImgIndex] = useState(0);
  const [selectedMetal, setSelectedMetal] = useState<MetalOption>(
    product.availableMetals[0] || 'Yellow Gold'
  );
  const [selectedSize, setSelectedSize] = useState<string>(
    product.availableRingSizes[0] || '5'
  );
  const [openAccordion, setOpenAccordion] = useState<string>('description');
  const [isFullscreenOpen, setFullscreenOpen] = useState(false);
  const [is360Open, set360Open] = useState(false);

  useEffect(() => {
    setActiveImgIndex(0);
    setSelectedMetal(product.availableMetals[0] || 'Yellow Gold');
    setSelectedSize(product.availableRingSizes[0] || '5');
    setOpenAccordion('description');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product]);

  const relatedProducts = useMemo(() => {
    const mapped = product.relatedProductIds
      .map((id) => products.find((p) => p.id === id))
      .filter((p): p is NonNullable<typeof p> => Boolean(p));
    if (mapped.length > 0) return mapped;
    return products.filter((p) => p.id !== product.id).slice(0, 3);
  }, [product, products]);

  const wishlisted = isWishlisted(product.id);

  const accordions: AccordionItem[] = [
    {
      id: 'description',
      title: '1. Description',
      content: (
        <p className="text-sm text-[#635143] leading-relaxed">{product.description}</p>
      ),
    },
    {
      id: 'diamond',
      title: '2. Center Stone / Diamond Details',
      content: (
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
          <div>
            <dt className="text-xs uppercase tracking-[0.1em] text-[#8B7765]">Origin</dt>
            <dd className="text-[#241914] font-medium">{product.diamondDetails.originLabel}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-[0.1em] text-[#8B7765]">Shape &amp; Carat (Demo)</dt>
            <dd className="text-[#241914] tabular-nums">
              {product.diamondShape} · {product.caratWeight.toFixed(2)} ct
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-[0.1em] text-[#8B7765]">Cut / Style</dt>
            <dd className="text-[#241914]">{product.diamondDetails.cutGrade}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-[0.1em] text-[#8B7765]">Colour &amp; Clarity</dt>
            <dd className="text-[#241914]">{product.diamondDetails.colourClarityNote}</dd>
          </div>
        </dl>
      ),
    },
    {
      id: 'metal',
      title: '3. Metal & Weight Details',
      content: (
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
          <div>
            <dt className="text-xs uppercase tracking-[0.1em] text-[#8B7765]">Selected Metal</dt>
            <dd className="text-[#241914] font-medium">{selectedMetal}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-[0.1em] text-[#8B7765]">Purity</dt>
            <dd className="text-[#241914]">{product.metalDetails.purity}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-[0.1em] text-[#8B7765]">Finish</dt>
            <dd className="text-[#241914]">{product.metalDetails.finish}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-[0.1em] text-[#8B7765]">Weight Note</dt>
            <dd className="text-[#241914]">{product.weightNote}</dd>
          </div>
        </dl>
      ),
    },
    {
      id: 'design',
      title: '4. Design Details',
      content: (
        <p className="text-sm text-[#635143] leading-relaxed">
          Setting profile: {product.diamondDetails.settingStyle}. Collection: {product.collection}. Crafted with balanced proportions for comfort and stone security.
        </p>
      ),
    },
    {
      id: 'certification',
      title: '5. Certification',
      content: (
        <p className="text-sm text-[#635143] leading-relaxed">
          {product.certificationInfo} Specific laboratory report numbers are provided only upon individual piece verification.
        </p>
      ),
    },
    {
      id: 'care',
      title: '6. Jewellery Care & Maintenance',
      content: (
        <p className="text-sm text-[#635143] leading-relaxed">
          Clean gently using warm water, mild soap, and a soft brush. Store pieces individually to avoid contact scratches and schedule periodic setting inspections at our Dubai boutique.
        </p>
      ),
    },
  ];

  const categorySlug =
    product.category === 'Engagement Rings'
      ? 'engagement-rings'
      : product.category === 'Pendants'
      ? 'pendants'
      : product.category === 'Earrings'
      ? 'earrings'
      : product.category === 'Bracelets'
      ? 'bracelets'
      : 'all';

  return (
    <div className="bg-[#FAF6F0] min-h-screen">
      {/* Breadcrumbs */}
      <div className="border-b border-[#DDD0BE] bg-[#F3ECE1]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-3 text-xs text-[#635143] flex flex-wrap items-center gap-2">
          <Link to="/" className="hover:text-[#241914]">{tr('Home')}</Link>
          <span aria-hidden="true">/</span>
          <Link to={`/collections/${categorySlug}`} className="hover:text-[#241914]">
            {tr(product.category)}
          </Link>
          {product.engagementStyle && (
            <>
              <span aria-hidden="true">/</span>
              <Link
                to={`/collections/engagement-rings?style=${encodeURIComponent(
                  product.engagementStyle
                )}`}
                className="hover:text-[#241914]"
              >
                {tr(product.engagementStyle)}
              </Link>
            </>
          )}
          <span aria-hidden="true">/</span>
          <span className="text-[#241914] font-medium">{product.name}</span>
        </div>
      </div>

      {/* Main Product Section */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Product Gallery */}
          <div className="lg:col-span-7 space-y-3 lg:sticky lg:top-24">
            <div className="relative aspect-[4/3] sm:aspect-square lg:max-h-[540px] bg-[#EFE6D8] border border-[#DDD0BE] rounded-2xl overflow-hidden">
              <ResilientImage
                src={galleryImages[activeImgIndex]}
                alt={`${product.name} view ${activeImgIndex + 1}`}
                loading="eager"
                className="w-full h-full object-cover"
              />

              <div className="absolute bottom-3 right-3 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => set360Open(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FAF6F0]/95 border border-[#DDD0BE] text-[11px] font-medium uppercase tracking-[0.12em] text-[#241914] hover:border-[#241914] active:scale-95 transition-all"
                >
                  <RotateCw className="w-3.5 h-3.5" />
                  <span>360° View</span>
                </button>
                <button
                  type="button"
                  onClick={() => setFullscreenOpen(true)}
                  aria-label="Open full-screen image view"
                  className="w-8 h-8 rounded-full flex items-center justify-center bg-[#FAF6F0]/95 border border-[#DDD0BE] text-[#241914] hover:border-[#241914] active:scale-95 transition-all"
                >
                  <Expand className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Thumbnails */}
            <div className="grid grid-cols-4 sm:grid-cols-5 gap-2.5">
              {galleryImages.map((imgUrl, idx) => (
                <button
                  key={`${imgUrl}-${idx}`}
                  type="button"
                  onClick={() => setActiveImgIndex(idx)}
                  aria-label={`View angle ${idx + 1}`}
                  className={`aspect-[4/3] sm:aspect-square rounded-xl bg-[#EFE6D8] overflow-hidden border transition-all active:scale-95 ${
                    activeImgIndex === idx
                      ? 'border-[#241914] ring-1 ring-[#241914]'
                      : 'border-[#DDD0BE] hover:border-[#8B7765]'
                  }`}
                >
                  <ResilientImage
                    src={imgUrl}
                    alt={`${product.name} thumbnail ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Contiguous Purchase Module */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3 pb-5 border-b border-[#DDD0BE]">
              <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#635143]">
                <span className="font-semibold text-[#241914]">{tr(product.origin)}</span>
                <span aria-hidden="true">·</span>
                <span>{tr(product.availability)}</span>
                <span aria-hidden="true">·</span>
                <span>SKU: {product.sku}</span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl text-[#241914] leading-tight">
                {product.name}
              </h1>

              <div className="flex items-baseline gap-3 pt-1">
                <span className="text-2xl font-semibold text-[#241914] tabular-nums">
                  {formatPrice(product.priceAED)}
                </span>
                <span className="text-xs text-[#8B7765]">
                  Demonstration catalog pricing
                </span>
              </div>

              <p className="text-sm text-[#635143] leading-relaxed pt-1">
                {product.description}
              </p>
            </div>

            {/* Metal Selector */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.12em]">
                <span className="font-semibold text-[#241914]">{tr('Material')}</span>
                <span className="text-[#635143]">{tr(selectedMetal)}</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {product.availableMetals.map((metal) => (
                  <button
                    key={metal}
                    type="button"
                    onClick={() => setSelectedMetal(metal)}
                    className={`py-2.5 px-3.5 rounded-xl text-xs font-medium border text-left transition-all active:scale-95 ${
                      selectedMetal === metal
                        ? 'bg-[#241914] text-[#FAF6F0] border-[#241914]'
                        : 'bg-[#F3ECE1] text-[#241914] border-[#DDD0BE] hover:border-[#241914]'
                    }`}
                  >
                    {tr(metal)}
                  </button>
                ))}
              </div>
            </div>

            {/* Ring Size Selector */}
            {product.isRing && product.availableRingSizes.length > 0 && (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.12em]">
                  <span className="font-semibold text-[#241914]">Ring Size</span>
                  <span className="text-[#635143]">Selected: {selectedSize}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.availableRingSizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`w-10 h-10 rounded-full text-xs font-medium border transition-all active:scale-95 ${
                        selectedSize === size
                          ? 'bg-[#241914] text-[#FAF6F0] border-[#241914]'
                          : 'bg-[#F3ECE1] text-[#241914] border-[#DDD0BE] hover:border-[#241914]'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Delivery Notice */}
            <div className="bg-[#F3ECE1] border border-[#DDD0BE] rounded-2xl p-4 space-y-2 text-xs text-[#635143]">
              <div className="flex items-center gap-2 text-[#241914] font-medium">
                <Truck className="w-4 h-4 shrink-0" />
                <span>{product.deliveryEstimate}</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 shrink-0 text-[#241914]" />
                <span>Insured delivery &amp; protective boutique presentation</span>
              </div>
            </div>

            {/* Purchase Actions */}
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => addToCart(product, selectedMetal, selectedSize, 1)}
                  className="py-3.5 px-6 rounded-full bg-[#241914] text-[#FAF6F0] text-xs font-medium tracking-[0.14em] uppercase hover:bg-[#382820] active:scale-95 transition-all"
                >
                  {tr('Add to Cart')}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    addToCart(product, selectedMetal, selectedSize, 1);
                    navigate('/checkout');
                  }}
                  className="py-3.5 px-6 rounded-full bg-[#EBE0D0] text-[#241914] border border-[#241914] text-xs font-medium tracking-[0.14em] uppercase hover:bg-[#DDD0BE] active:scale-95 transition-all"
                >
                  {tr('Buy It Now')}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  className="py-3 px-4 rounded-full border border-[#DDD0BE] text-[#241914] text-xs font-medium tracking-[0.12em] uppercase flex items-center justify-center gap-2 hover:border-[#241914] active:scale-95 transition-all whitespace-nowrap"
                >
                  <Heart className={`w-4 h-4 shrink-0 ${wishlisted ? 'fill-current' : ''}`} />
                  <span>{wishlisted ? tr('Saved in Wishlist') : tr('Add to Wishlist')}</span>
                </button>

                <Link
                  to={`/appointment?product=${encodeURIComponent(product.name)}`}
                  className="py-3 px-4 rounded-full border border-[#DDD0BE] text-[#241914] text-xs font-medium tracking-[0.12em] uppercase flex items-center justify-center gap-2 hover:border-[#241914] active:scale-95 transition-all whitespace-nowrap"
                >
                  <Calendar className="w-4 h-4 shrink-0" />
                  <span>{tr('Book an Appointment')}</span>
                </Link>
              </div>
            </div>

            {/* 6 Specification Accordions */}
            <div className="pt-4 border-t border-[#DDD0BE] divide-y divide-[#DDD0BE]">
              {accordions.map((item) => {
                const isOpen = openAccordion === item.id;
                return (
                  <div key={item.id} className="py-3.5">
                    <button
                      type="button"
                      onClick={() => setOpenAccordion(isOpen ? '' : item.id)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between text-left gap-3"
                    >
                      <span className="font-sans text-xs font-semibold uppercase tracking-[0.13em] text-[#241914]">
                        {item.title}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#635143] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && <div className="pt-3">{item.content}</div>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="bg-[#F3ECE1] border-t border-[#DDD0BE] py-10 sm:py-14">
        <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <h2 className="font-serif text-2xl sm:text-3xl text-[#241914]">{tr('You May Also Like')}</h2>
            <Link
              to={`/collections/${categorySlug}`}
              className="text-xs uppercase tracking-[0.14em] text-[#241914] underline underline-offset-4 hover:text-[#635143]"
            >
              {tr('Back to Collection')}
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-5">
            {relatedProducts.slice(0, 3).map((rel) => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </div>
      </section>

      {/* Fullscreen Image Lightbox */}
      {isFullscreenOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#241914]/90 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Full screen product image"
        >
          <button
            type="button"
            onClick={() => setFullscreenOpen(false)}
            aria-label="Close full-screen view"
            className="absolute top-4 right-4 w-11 h-11 rounded-full bg-[#FAF6F0] text-[#241914] flex items-center justify-center active:scale-95 transition-all"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="max-w-3xl w-full aspect-square rounded-2xl bg-[#EFE6D8] overflow-hidden">
            <ResilientImage
              src={galleryImages[activeImgIndex]}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      )}

      {/* 360-degree Viewing Placeholder Modal */}
      {is360Open && (
        <div
          className="fixed inset-0 z-50 bg-[#241914]/60 backdrop-blur-[2px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="360 degree viewer placeholder"
        >
          <div className="bg-[#FAF6F0] border border-[#DDD0BE] rounded-2xl max-w-md w-full p-6 sm:p-8 space-y-4 text-center relative">
            <button
              type="button"
              onClick={() => set360Open(false)}
              aria-label="Close 360 viewer"
              className="absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center hover:bg-[#EBE0D0]"
            >
              <X className="w-4 h-4" />
            </button>
            <RotateCw className="w-8 h-8 mx-auto text-[#635143] stroke-[1.5]" />
            <h3 className="font-serif text-2xl text-[#241914]">
              360° Jewellery Viewer Placeholder
            </h3>
            <p className="text-sm text-[#635143] leading-relaxed">
              This slot is prepared for interactive 360° studio turntables or custom video captures of <strong className="text-[#241914]">{product.name}</strong> once media assets are connected.
            </p>
            <button
              type="button"
              onClick={() => set360Open(false)}
              className="px-6 py-2.5 rounded-full bg-[#241914] text-[#FAF6F0] text-xs uppercase tracking-[0.14em] active:scale-95 transition-all"
            >
              Return to Gallery
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
