import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X } from 'lucide-react';
import { SITE_CONFIG, formatPriceBracketLabel } from '../config/siteConfig';
import {
  COLLECTION_METADATA,
  CategorySlug,
  DiamondShape,
  OriginType,
} from '../data/collections';
import { useStore } from '../context/StoreContext';
import {
  CollectionFilters,
  EMPTY_FILTERS,
  FilterDrawer,
} from '../components/FilterDrawer';
import { SortControls, SortOption } from '../components/SortControls';
import { ProductCard } from '../components/ProductCard';
import { ResilientImage } from '../components/ResilientImage';

export const CollectionPage: React.FC = () => {
  const { slug } = useParams<{ slug?: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const { products, currency, language, tr } = useStore();

  const resolvedSlug: CategorySlug =
    slug && slug in COLLECTION_METADATA ? (slug as CategorySlug) : 'all';
  const meta = COLLECTION_METADATA[resolvedSlug];

  const [isFilterOpen, setFilterOpen] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [filters, setFilters] = useState<CollectionFilters>(EMPTY_FILTERS);

  // Sync URL query params (origin, style, shape) whenever route or query changes
  useEffect(() => {
    const originParam = searchParams.get('origin') as OriginType | null;
    const shapeParam = searchParams.get('shape') as DiamondShape | null;
    const styleParam = searchParams.get('style');

    setFilters({
      ...EMPTY_FILTERS,
      origins: originParam === 'Natural' || originParam === 'Lab Grown' ? [originParam] : [],
      shapes: shapeParam ? [shapeParam] : [],
      engagementStyle: styleParam || null,
    });
  }, [resolvedSlug, searchParams]);

  const filteredProducts = useMemo(() => {
    const result = products.filter((p) => {
      // Base collection route filter
      if (meta.filterReadyToShip && !p.readyToShip) return false;
      if (meta.filterOrigin && p.origin !== meta.filterOrigin) return false;
      if (meta.filterCategory) {
        if (meta.filterCategory === 'Rings') {
          if (p.category !== 'Rings') return false;
        } else if (meta.filterCategory === 'Engagement Rings') {
          if (p.category !== 'Engagement Rings' && !p.engagementStyle) {
            return false;
          }
        } else if (meta.filterCategory === 'Gemstone Rings') {
          if (p.category !== 'Gemstone Rings' && p.engagementStyle !== 'Gemstone Rings') {
            return false;
          }
        } else if (p.category !== meta.filterCategory) {
          return false;
        }
      }

      // Drawer / Query Filters
      if (filters.origins.length > 0 && !filters.origins.includes(p.origin)) {
        return false;
      }

      if (filters.engagementStyle && p.engagementStyle !== filters.engagementStyle) {
        return false;
      }

      if (filters.categories.length > 0) {
        const matchesCat = filters.categories.some((cat) =>
          cat === 'Rings' ? p.isRing : p.category === cat
        );
        if (!matchesCat) return false;
      }

      if (filters.shapes.length > 0) {
        if (
          resolvedSlug === 'all' &&
          filters.shapes.length === 1 &&
          !filters.engagementStyle &&
          filters.categories.length === 0
        ) {
          if (p.shapeGallery !== filters.shapes[0]) return false;
        } else if (!filters.shapes.includes(p.diamondShape)) {
          return false;
        }
      }

      if (filters.materials.length > 0) {
        const hasMetal = filters.materials.some((m) => p.availableMetals.includes(m));
        if (!hasMetal) return false;
      }

      if (filters.caratIds.length > 0) {
        const matchesCarat = filters.caratIds.some((id) => {
          const bracket = SITE_CONFIG.caratBrackets.find((b) => b.id === id);
          if (!bracket) return false;
          if (bracket.max === null) return p.caratWeight >= bracket.min;
          return p.caratWeight >= bracket.min && p.caratWeight <= bracket.max;
        });
        if (!matchesCarat) return false;
      }

      if (filters.priceIds.length > 0) {
        const matchesPrice = filters.priceIds.some((id) => {
          const bracket = SITE_CONFIG.priceBrackets.find((b) => b.id === id);
          if (!bracket) return false;
          if (bracket.max === null) return p.priceAED >= bracket.min;
          return p.priceAED >= bracket.min && p.priceAED <= bracket.max;
        });
        if (!matchesPrice) return false;
      }

      return true;
    });

    const sorted = [...result];
    switch (sortBy) {
      case 'featured':
        sorted.sort(
          (a, b) =>
            Number(b.featured) - Number(a.featured) ||
            Number(b.bestSelling) - Number(a.bestSelling) ||
            Number(b.readyToShip) - Number(a.readyToShip) ||
            a.id.localeCompare(b.id)
        );
        break;
      case 'relevant':
        sorted.sort(
          (a, b) =>
            Number(b.readyToShip) - Number(a.readyToShip) ||
            Number(b.featured) - Number(a.featured) ||
            Number(b.bestSelling) - Number(a.bestSelling) ||
            a.priceAED - b.priceAED
        );
        break;
      case 'best-selling':
        sorted.sort(
          (a, b) =>
            Number(b.bestSelling) - Number(a.bestSelling) ||
            Number(b.featured) - Number(a.featured) ||
            b.priceAED - a.priceAED
        );
        break;
      case 'alpha-asc':
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'alpha-desc':
        sorted.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case 'price-asc':
        sorted.sort((a, b) => a.priceAED - b.priceAED || a.name.localeCompare(b.name));
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.priceAED - a.priceAED || a.name.localeCompare(b.name));
        break;
      case 'date-asc':
        sorted.sort((a, b) => a.dateAdded.localeCompare(b.dateAdded) || a.id.localeCompare(b.id));
        break;
      case 'date-desc':
        sorted.sort((a, b) => b.dateAdded.localeCompare(a.dateAdded) || b.id.localeCompare(a.id));
        break;
    }

    return sorted;
  }, [products, meta, resolvedSlug, filters, sortBy]);

  const activeFilterCount =
    filters.origins.length +
    filters.caratIds.length +
    filters.materials.length +
    filters.categories.length +
    filters.shapes.length +
    filters.priceIds.length +
    (filters.engagementStyle ? 1 : 0);

  const handleClearAll = () => {
    setFilters(EMPTY_FILTERS);
    if (searchParams.toString()) {
      setSearchParams({});
    }
  };

  const isRingCollection =
    resolvedSlug === 'engagement-rings' ||
    resolvedSlug === 'rings' ||
    resolvedSlug === 'wedding-eternity-rings' ||
    resolvedSlug === 'gemstone-rings' ||
    resolvedSlug === 'flower-rings' ||
    resolvedSlug === 'invisible-diamond-rings';

  return (
    <div className="bg-[#FAF6F0] min-h-screen">
      {/* Breadcrumbs */}
      <div className="border-b border-[#DDD0BE] bg-[#F3ECE1]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-3 text-xs text-[#635143] flex flex-wrap items-center gap-2">
          <Link to="/" className="hover:text-[#241914] transition-colors">
            {tr('Home')}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#241914] font-medium">{tr(meta.title)}</span>
          {filters.engagementStyle && (
            <>
              <span aria-hidden="true">/</span>
              <span className="text-[#241914]">{tr(filters.engagementStyle)}</span>
            </>
          )}
          {filters.shapes.length === 1 && (
            <>
              <span aria-hidden="true">/</span>
              <span className="text-[#241914]">{tr(filters.shapes[0])}</span>
            </>
          )}
        </div>
      </div>

      {/* Compact Collection Banner with 16:9 Horizontal Image */}
      <section className="border-b border-[#DDD0BE] py-5 sm:py-7">
        <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-10">
          <div className="bg-[#F3ECE1] border border-[#DDD0BE] rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 px-5 sm:px-8 py-5 sm:py-7 flex flex-col justify-center space-y-2">
              <p className="text-xs uppercase tracking-[0.16em] text-[#635143]">
                RichieGold&amp;Diamonds {tr('Collections')}
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl text-[#241914] text-balance">
                {tr(meta.title)}
              </h1>
              <p className="text-sm text-[#635143] max-w-xl leading-relaxed">
                {meta.description}
              </p>
            </div>
            <div className="lg:col-span-5 aspect-video bg-[#EFE6D8] overflow-hidden border-t lg:border-t-0 lg:border-l border-[#DDD0BE]">
              <ResilientImage
                src={meta.bannerImage}
                alt={`${meta.title} banner`}
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Toolbar: Filter Header, Filter Button, Count, Quick Origin & Price Range Pills, Sort */}
      <div className="border-b border-[#DDD0BE] bg-[#FAF6F0]">
        <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-10 pt-5 pb-3.5 space-y-3.5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h2 className="font-serif text-xl sm:text-2xl text-[#241914]">
              {isRingCollection ? tr('Choose your favorite ring') : tr('Choose your favorite jewellery')}
            </h2>
            <span className="text-xs sm:text-sm text-[#635143] tabular-nums">
              {filteredProducts.length}{' '}
              {filteredProducts.length === 1 ? 'creation' : 'creations'}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <button
              type="button"
              onClick={() => setFilterOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#F3ECE1] border border-[#DDD0BE] rounded-full text-xs font-medium uppercase tracking-[0.12em] text-[#241914] hover:border-[#241914] active:scale-95 active:bg-[#EBE0D0] transition-all whitespace-nowrap shrink-0"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" />
              <span>{tr('Filter')}</span>
              {activeFilterCount > 0 && (
                <span className="tabular-nums text-[#635143]">({activeFilterCount})</span>
              )}
            </button>

            <SortControls value={sortBy} onChange={setSortBy} />
          </div>
        </div>

        {/* Inline Quick Origin & Price Range Filter Pills */}
        <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-10 pb-4 flex flex-wrap items-center gap-2">
          {!meta.filterOrigin && (
            <>
              <span className="text-[11px] uppercase tracking-[0.1em] text-[#635143] shrink-0">
                {tr('Origin:')}
              </span>
              {(['Natural', 'Lab Grown'] as OriginType[]).map((orig) => {
                const active = filters.origins.includes(orig);
                return (
                  <button
                    key={orig}
                    type="button"
                    aria-pressed={active}
                    onClick={() =>
                      setFilters({
                        ...filters,
                        origins: active
                          ? filters.origins.filter((o) => o !== orig)
                          : [orig],
                      })
                    }
                    className={`px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-medium border transition-all active:scale-95 whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#241914] text-[#FAF6F0] border-[#241914] shadow-sm'
                        : 'bg-[#F3ECE1] text-[#241914] border-[#DDD0BE] hover:border-[#241914] active:bg-[#EBE0D0]'
                    }`}
                  >
                    {tr(orig)}
                  </button>
                );
              })}
              <span className="hidden sm:inline-block h-4 w-px bg-[#DDD0BE] mx-1 shrink-0" aria-hidden="true" />
            </>
          )}
          <span className="text-[11px] uppercase tracking-[0.1em] text-[#635143] shrink-0">
            {tr('Price:')}
          </span>
          {SITE_CONFIG.priceBrackets.map((bracket) => {
            const active = filters.priceIds.includes(bracket.id);
            return (
              <button
                key={bracket.id}
                type="button"
                aria-pressed={active}
                onClick={() =>
                  setFilters({
                    ...filters,
                    priceIds: active
                      ? filters.priceIds.filter((id) => id !== bracket.id)
                      : [...filters.priceIds, bracket.id],
                  })
                }
                className={`px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-medium border transition-all active:scale-95 whitespace-nowrap shrink-0 tabular-nums ${
                  active
                    ? 'bg-[#241914] text-[#FAF6F0] border-[#241914] shadow-sm'
                    : 'bg-[#F3ECE1] text-[#241914] border-[#DDD0BE] hover:border-[#241914] active:bg-[#EBE0D0]'
                }`}
              >
                {formatPriceBracketLabel(bracket, currency, language)}
              </button>
            );
          })}
        </div>

        {/* Active Filter Summary */}
        {activeFilterCount > 0 && (
          <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-10 pb-4 flex flex-wrap items-center gap-2 text-xs">
            {filters.engagementStyle && (
              <button
                type="button"
                onClick={() => setFilters({ ...filters, engagementStyle: null })}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EBE0D0] text-[#241914] active:scale-95 transition-all whitespace-nowrap"
              >
                <span>Style: {tr(filters.engagementStyle)}</span>
                <X className="w-3 h-3 shrink-0" />
              </button>
            )}
            {filters.origins.map((o) => (
              <button
                key={o}
                type="button"
                onClick={() =>
                  setFilters({
                    ...filters,
                    origins: filters.origins.filter((x) => x !== o),
                  })
                }
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EBE0D0] text-[#241914] active:scale-95 transition-all whitespace-nowrap"
              >
                <span>{tr('Origin:')} {tr(o)}</span>
                <X className="w-3 h-3 shrink-0" />
              </button>
            ))}
            {filters.shapes.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() =>
                  setFilters({
                    ...filters,
                    shapes: filters.shapes.filter((x) => x !== s),
                  })
                }
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EBE0D0] text-[#241914] active:scale-95 transition-all whitespace-nowrap"
              >
                <span>{tr(s)}</span>
                <X className="w-3 h-3 shrink-0" />
              </button>
            ))}
            {filters.materials.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() =>
                  setFilters({
                    ...filters,
                    materials: filters.materials.filter((x) => x !== m),
                  })
                }
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EBE0D0] text-[#241914] active:scale-95 transition-all whitespace-nowrap"
              >
                <span>{tr('Material')}: {tr(m)}</span>
                <X className="w-3 h-3 shrink-0" />
              </button>
            ))}
            {filters.priceIds.map((pid) => {
              const bracket = SITE_CONFIG.priceBrackets.find((b) => b.id === pid);
              if (!bracket) return null;
              return (
                <button
                  key={pid}
                  type="button"
                  onClick={() =>
                    setFilters({
                      ...filters,
                      priceIds: filters.priceIds.filter((x) => x !== pid),
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EBE0D0] text-[#241914] active:scale-95 transition-all whitespace-nowrap tabular-nums"
                >
                  <span>{formatPriceBracketLabel(bracket, currency, language)}</span>
                  <X className="w-3 h-3 shrink-0" />
                </button>
              );
            })}
            <button
              type="button"
              onClick={handleClearAll}
              className="px-2.5 py-1 text-[#635143] underline underline-offset-4 hover:text-[#241914] whitespace-nowrap"
            >
              {tr('Clear All')}
            </button>
          </div>
        )}
      </div>

      {/* Product Grid (2 columns on mobile, 3 columns on desktop md:grid-cols-3) */}
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-10 py-8 sm:py-12">
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-5">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="py-14 text-center max-w-md mx-auto space-y-4 border border-[#DDD0BE] bg-[#F3ECE1] rounded-2xl p-8">
            <h2 className="font-serif text-2xl text-[#241914]">
              {tr('No matching pieces found')}
            </h2>
            <p className="text-sm text-[#635143]">
              Adjust your active filters or explore our complete collection of natural and lab-grown creations.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleClearAll}
                className="px-6 py-3 rounded-full bg-[#241914] text-[#FAF6F0] text-xs font-medium uppercase tracking-[0.12em] hover:bg-[#382820] active:scale-95 transition-all whitespace-nowrap"
              >
                {tr('Clear All Filters')}
              </button>
              <Link
                to="/collections/all"
                onClick={handleClearAll}
                className="px-6 py-3 rounded-full border border-[#241914] text-[#241914] text-xs font-medium uppercase tracking-[0.12em] hover:bg-[#EBE0D0] active:scale-95 transition-all whitespace-nowrap"
              >
                {tr('Show All Products')}
              </Link>
            </div>
          </div>
        )}
      </div>

      <FilterDrawer
        isOpen={isFilterOpen}
        onClose={() => setFilterOpen(false)}
        filters={filters}
        onChange={setFilters}
        onClearAll={handleClearAll}
        totalMatching={filteredProducts.length}
      />
    </div>
  );
};
