import React from 'react';
import { OriginType } from '../data/collections';
import { useStore } from '../context/StoreContext';

interface OriginToggleProps {
  value: OriginType;
  onChange: (value: OriginType) => void;
  ariaLabel?: string;
}

export const OriginToggle: React.FC<OriginToggleProps> = ({
  value,
  onChange,
  ariaLabel = 'Select diamond origin',
}) => {
  const { tr } = useStore();

  return (
    <div
      className="inline-flex items-center p-1 bg-[#EBE0D0] border border-[#DDD0BE] rounded-full"
      role="group"
      aria-label={ariaLabel}
    >
      <button
        type="button"
        onClick={() => onChange('Natural')}
        aria-pressed={value === 'Natural'}
        className={`px-4 py-2 text-xs font-medium tracking-[0.12em] uppercase rounded-full transition-all active:scale-95 whitespace-nowrap shrink-0 ${
          value === 'Natural'
            ? 'bg-[#241914] text-[#FAF6F0] shadow-sm'
            : 'text-[#635143] hover:text-[#241914] active:bg-[#DDD0BE]'
        }`}
      >
        {tr('Natural')}
      </button>
      <button
        type="button"
        onClick={() => onChange('Lab Grown')}
        aria-pressed={value === 'Lab Grown'}
        className={`px-4 py-2 text-xs font-medium tracking-[0.12em] uppercase rounded-full transition-all active:scale-95 whitespace-nowrap shrink-0 ${
          value === 'Lab Grown'
            ? 'bg-[#241914] text-[#FAF6F0] shadow-sm'
            : 'text-[#635143] hover:text-[#241914] active:bg-[#DDD0BE]'
        }`}
      >
        {tr('Lab Grown')}
      </button>
    </div>
  );
};
