import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ResilientImage } from './ResilientImage';

const SUGGESTED_COLLECTIONS = [
  { label: 'Engagement Rings', to: '/collections/engagement-rings' },
  { label: 'Ready to Ship', to: '/collections/ready-to-ship' },
  { label: 'Natural Diamonds', to: '/collections/natural-jewellery' },
  { label: 'Lab-Grown Diamonds', to: '/collections/lab-grown-jewellery' },
  { label: 'Pendants', to: '/collections/pendants' },
  { label: 'Earrings', to: '/collections/earrings' },
  { label: 'Bracelets', to: '/collections/bracelets' },
];

export const SearchOverlay: React.FC = () => {
  const { isSearchOpen, setSearchOpen, products, formatPrice, tr } = useStore();
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return [];
    return products.filter((p) => {
      return (
        p.name.toLowerCase().includes(trimmed) ||
        p.category.toLowerCase().includes(trimmed) ||
        p.diamondShape.toLowerCase().includes(trimmed) ||
        p.origin.toLowerCase().includes(trimmed) ||
        (p.engagementStyle && p.engagementStyle.toLowerCase().includes(trimmed)) ||
        p.collection.toLowerCase().includes(trimmed)
      );
    });
  }, [query, products]);

  if (!isSearchOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-[#FAF6F0] md:bg-[#241914]/45 md:backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Search jewellery catalog"
    >
      <div className="bg-[#FAF6F0] w-full border-b border-[#DDD0BE] shadow-xl max-h-full flex flex-col overflow-hidden md:rounded-b-3xl">
        {/* Search Input Header */}
        <div className="max-w-[1200px] w-full mx-auto px-4 sm:px-6 lg:px-10 py-5 flex items-center gap-3 border-b border-[#E4D7C5]">
          <Search className="w-5 h-5 text-[#635143] shrink-0 stroke-[1.5]" />
          <input
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by jewellery name, category, diamond shape (Oval, Emerald), or Natural / Lab Grown..."
            className="w-full bg-transparent text-base sm:text-lg text-[#241914] placeholder:text-[#8B7765] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-xs uppercase tracking-[0.12em] text-[#635143] hover:text-[#241914] px-2.5 py-1 rounded-full hover:bg-[#EBE0D0] active:scale-95 transition-all"
            >
              {tr('Clear')}
            </button>
          )}
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            aria-label="Close search"
            className="w-10 h-10 rounded-full flex items-center justify-center text-[#241914] hover:bg-[#EBE0D0] active:scale-95 transition-all shrink-0"
          >
            <X className="w-5 h-5 stroke-[1.5]" />
          </button>
        </div>

        {/* Body */}
        <div className="max-w-[1200px] w-full mx-auto px-4 sm:px-6 lg:px-10 py-6 overflow-y-auto flex-1">
          {!query.trim() ? (
            <div className="space-y-6">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#635143] mb-3 font-sans">
                  {tr('Suggested Collections')}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {SUGGESTED_COLLECTIONS.map((col) => (
                    <Link
                      key={col.to}
                      to={col.to}
                      onClick={() => setSearchOpen(false)}
                      className="px-4 py-2 rounded-full bg-[#F3ECE1] border border-[#DDD0BE] text-sm text-[#241914] hover:bg-[#241914] hover:text-[#FAF6F0] active:scale-95 transition-all whitespace-nowrap"
                    >
                      {tr(col.label)}
                    </Link>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#635143] mb-3 font-sans">
                  {tr('Popular Searches')}
                </h3>
                <div className="flex flex-wrap gap-2.5 text-sm">
                  {['Solitaire', 'Oval', 'Emerald', 'Natural', 'Lab Grown', 'Tennis Bracelet', 'Pendant'].map(
                    (term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => setQuery(term)}
                        className="px-3.5 py-1.5 rounded-full bg-[#FAF6F0] border border-[#DDD0BE] text-[#241914] hover:bg-[#EBE0D0] active:scale-95 transition-all"
                      >
                        {tr(term)}
                      </button>
                    )
                  )}
                </div>
              </div>
            </div>
          ) : results.length > 0 ? (
            <div>
              <p className="text-xs uppercase tracking-[0.12em] text-[#635143] mb-4">
                {results.length} matching {results.length === 1 ? 'piece' : 'pieces'}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {results.map((product) => (
                  <Link
                    key={product.id}
                    to={`/product/${product.slug}`}
                    onClick={() => setSearchOpen(false)}
                    className="flex items-center gap-4 p-3 rounded-2xl bg-[#F6F0E6] border border-[#DDD0BE] hover:border-[#241914] active:scale-[0.985] transition-all"
                  >
                    <div className="w-20 h-20 rounded-xl bg-[#EBE0D0] shrink-0 overflow-hidden">
                      <ResilientImage
                        src={product.mainImage}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] uppercase tracking-[0.1em] text-[#635143]">
                        {tr(product.origin)} · {tr(product.diamondShape)}
                      </p>
                      <p className="font-serif text-base text-[#241914] truncate">
                        {product.name}
                      </p>
                      <p className="text-sm font-medium text-[#241914] tabular-nums mt-0.5">
                        {formatPrice(product.priceAED)}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            <div className="py-12 text-center max-w-md mx-auto space-y-4">
              <p className="font-serif text-2xl text-[#241914]">
                No pieces matched “{query}”
              </p>
              <p className="text-sm text-[#635143]">
                Try searching by diamond cut (Round, Oval, Emerald), category (Pendants, Bracelets), or origin (Natural, Lab Grown).
              </p>
              <Link
                to="/collections/all"
                onClick={() => setSearchOpen(false)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#241914] text-[#FAF6F0] text-xs font-medium tracking-[0.14em] uppercase hover:bg-[#382820] active:scale-95 transition-all"
              >
                {tr('Explore All Collections')}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Desktop backdrop click closes */}
      <div className="hidden md:block flex-1" onClick={() => setSearchOpen(false)} />
    </div>
  );
};
