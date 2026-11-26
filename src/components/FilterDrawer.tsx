import React from 'react';
import { X } from 'lucide-react';
import { SITE_CONFIG, formatPriceBracketLabel } from '../config/siteConfig';
import { DIAMOND_SHAPES, DiamondShape, OriginType } from '../data/collections';
import { MetalOption } from '../data/products';
import { useStore } from '../context/StoreContext';

export interface CollectionFilters {
  origins: OriginType[];
  caratIds: string[];
  materials: MetalOption[];
  categories: string[];
  shapes: DiamondShape[];
  priceIds: string[];
  engagementStyle: string | null;
}

export const EMPTY_FILTERS: CollectionFilters = {
  origins: [],
  caratIds: [],
  materials: [],
  categories: [],
  shapes: [],
  priceIds: [],
  engagementStyle: null,
};

const FILTER_CATEGORIES = [
  'Rings',
  'Engagement Rings',
  'Wedding & Eternity Rings',
  'Pendants',
  'Earrings',
  'Bracelets',
  'Gemstone Rings',
  'Flower Rings',
  'Invisible Diamond Rings',
];

interface FilterDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  filters: CollectionFilters;
  onChange: (next: CollectionFilters) => void;
  onClearAll: () => void;
  totalMatching: number;
}

function toggleValue<T>(list: T[], value: T): T[] {
  return list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
}

export const FilterDrawer: React.FC<FilterDrawerProps> = ({
  isOpen,
  onClose,
  filters,
  onChange,
  onClearAll,
  totalMatching,
}) => {
  const { currency, language, tr } = useStore();

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex"
      role="dialog"
      aria-modal="true"
      aria-label="Filter jewellery collection"
    >
      <div
        className="fixed inset-0 bg-[#241914]/45 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <aside className="relative z-10 w-full max-w-sm bg-[#FAF6F0] text-[#241914] h-full flex flex-col border-r border-[#DDD0BE] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#DDD0BE]">
          <h2 className="font-serif text-2xl">{tr('Filter Jewellery')}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close filters"
            className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-[#EBE0D0] active:scale-95 transition-all"
          >
            <X className="w-5 h-5 stroke-[1.5]" />
          </button>
        </div>

        {/* Scrollable Filter Groups */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6 divide-y divide-[#E4D7C5]">
          {/* Origin */}
          <section className="pt-1">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#241914] mb-3">
              {tr('Diamond Origin')}
            </h3>
            <div className="flex flex-wrap gap-2">
              {(['Natural', 'Lab Grown'] as OriginType[]).map((origin) => {
                const active = filters.origins.includes(origin);
                return (
                  <button
                    key={origin}
                    type="button"
                    onClick={() =>
                      onChange({ ...filters, origins: toggleValue(filters.origins, origin) })
                    }
                    className={`px-4 py-2 rounded-full text-xs border transition-all active:scale-95 whitespace-nowrap ${
                      active
                        ? 'bg-[#241914] text-[#FAF6F0] border-[#241914]'
                        : 'bg-[#F3ECE1] text-[#241914] border-[#DDD0BE] hover:border-[#241914]'
                    }`}
                  >
                    {tr(origin)}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Carat Weight */}
          <section className="pt-5">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#241914] mb-3">
              {tr('Carat Weight')}
            </h3>
            <div className="space-y-2">
              {SITE_CONFIG.caratBrackets.map((bracket) => {
                const checked = filters.caratIds.includes(bracket.id);
                return (
                  <label key={bracket.id} className="flex items-center gap-3 text-sm cursor-pointer">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() =>
                        onChange({
                          ...filters,
                          caratIds: toggleValue(filters.caratIds, bracket.id),
                        })
                      }
                      className="w-4 h-4 accent-[#241914]"
                    />
                    <span className="text-[#241914] tabular-nums">{bracket.label}</span>
                  </label>
                );
              })}
            </div>
          </section>

          {/* Material */}
          <section className="pt-5">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#241914] mb-3">
              {tr('Material')}
            </h3>
            <div className="space-y-2">
              {SITE_CONFIG.metals.map((metal) => {
                const checked = filters.materials.includes(metal);
                const label =
                  metal === 'Yellow Gold' && language === 'en'
                    ? 'Gold (Yellow Gold)'
                    : tr(metal);
                return (
                  <label key={metal} className="flex items-center gap-3 text-sm cursor-pointer">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() =>
                        onChange({
                          ...filters,
                          materials: toggleValue(filters.materials, metal),
                        })
                      }
                      className="w-4 h-4 accent-[#241914]"
                    />
                    <span className="text-[#241914]">{label}</span>
                  </label>
                );
              })}
            </div>
          </section>

          {/* Category */}
          <section className="pt-5">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#241914] mb-3">
              {tr('Category')}
            </h3>
            <div className="space-y-2">
              {FILTER_CATEGORIES.map((category) => {
                const checked = filters.categories.includes(category);
                return (
                  <label key={category} className="flex items-center gap-3 text-sm cursor-pointer">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() =>
                        onChange({
                          ...filters,
                          categories: toggleValue(filters.categories, category),
                        })
                      }
                      className="w-4 h-4 accent-[#241914]"
                    />
                    <span className="text-[#241914]">{tr(category)}</span>
                  </label>
                );
              })}
            </div>
          </section>

          {/* Shape / Cut */}
          <section className="pt-5">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#241914] mb-3">
              {tr('Shape / Cut')}
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {DIAMOND_SHAPES.map(({ shape }) => {
                const active = filters.shapes.includes(shape);
                return (
                  <button
                    key={shape}
                    type="button"
                    onClick={() =>
                      onChange({ ...filters, shapes: toggleValue(filters.shapes, shape) })
                    }
                    className={`px-3 py-2 rounded-full text-xs text-center border transition-all active:scale-95 whitespace-nowrap truncate ${
                      active
                        ? 'bg-[#241914] text-[#FAF6F0] border-[#241914]'
                        : 'bg-[#F3ECE1] text-[#241914] border-[#DDD0BE] hover:border-[#241914]'
                    }`}
                  >
                    {tr(shape)}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Price */}
          <section className="pt-5 pb-2">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#241914] mb-3">
              {language === 'ar' ? `السعر (${currency})` : `Price (${currency})`}
            </h3>
            <div className="space-y-2">
              {SITE_CONFIG.priceBrackets.map((bracket) => {
                const checked = filters.priceIds.includes(bracket.id);
                return (
                  <label key={bracket.id} className="flex items-center gap-3 text-sm cursor-pointer">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() =>
                        onChange({
                          ...filters,
                          priceIds: toggleValue(filters.priceIds, bracket.id),
                        })
                      }
                      className="w-4 h-4 accent-[#241914]"
                    />
                    <span className="text-[#241914] tabular-nums">
                      {formatPriceBracketLabel(bracket, currency, language)}
                    </span>
                  </label>
                );
              })}
            </div>
          </section>
        </div>

        {/* Footer Actions */}
        <div className="p-6 bg-[#F3ECE1] border-t border-[#DDD0BE] grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onClearAll}
            className="py-3 px-4 rounded-full border border-[#241914] text-[#241914] text-xs font-medium tracking-[0.12em] uppercase hover:bg-[#EBE0D0] active:scale-95 transition-all whitespace-nowrap"
          >
            {tr('Clear All')}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="py-3 px-4 rounded-full bg-[#241914] text-[#FAF6F0] text-xs font-medium tracking-[0.12em] uppercase hover:bg-[#382820] active:scale-95 transition-all tabular-nums whitespace-nowrap"
          >
            {language === 'ar' ? `عرض الكل (${totalMatching})` : `Show All (${totalMatching})`}
          </button>
        </div>
      </aside>
    </div>
  );
};
