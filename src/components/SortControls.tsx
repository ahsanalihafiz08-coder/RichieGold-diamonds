import React from 'react';
import { useStore } from '../context/StoreContext';

export type SortOption =
  | 'featured'
  | 'relevant'
  | 'best-selling'
  | 'alpha-asc'
  | 'alpha-desc'
  | 'price-asc'
  | 'price-desc'
  | 'date-asc'
  | 'date-desc';

interface SortControlsProps {
  value: SortOption;
  onChange: (value: SortOption) => void;
}

export const SortControls: React.FC<SortControlsProps> = ({ value, onChange }) => {
  const { tr } = useStore();

  return (
    <div className="flex items-center gap-2 min-w-0 max-w-full">
      <label
        htmlFor="collection-sort"
        className="text-xs uppercase tracking-[0.12em] text-[#635143] whitespace-nowrap shrink-0"
      >
        {tr('Sort By')}
      </label>
      <select
        id="collection-sort"
        value={value}
        onChange={(e) => onChange(e.target.value as SortOption)}
        className="max-w-[185px] sm:max-w-none px-3.5 py-2 rounded-full bg-[#FAF6F0] border border-[#DDD0BE] text-xs sm:text-sm text-[#241914] focus:outline-none focus:border-[#241914] transition-colors truncate"
      >
        <option value="featured">{tr('Featured')}</option>
        <option value="relevant">{tr('Most Relevant')}</option>
        <option value="best-selling">{tr('Best Selling')}</option>
        <option value="alpha-asc">{tr('Alphabetically A–Z')}</option>
        <option value="alpha-desc">{tr('Alphabetically Z–A')}</option>
        <option value="price-asc">{tr('Price: Low to High')}</option>
        <option value="price-desc">{tr('Price: High to Low')}</option>
        <option value="date-asc">{tr('Date: Old to New')}</option>
        <option value="date-desc">{tr('Date: New to Old')}</option>
      </select>
    </div>
  );
};
