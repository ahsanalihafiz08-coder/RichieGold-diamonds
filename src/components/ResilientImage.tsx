import React, { useEffect, useState } from 'react';
import { Diamond } from 'lucide-react';
import { resolveAsset } from '../utils/assetResolver';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fallbackTitle?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  loading = 'eager',
  fallbackTitle,
}) => {
  const normalizedSrc = resolveAsset(src);
  const [retryCount, setRetryCount] = useState(0);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setRetryCount(0);
    setHasError(false);
  }, [normalizedSrc]);

  if (hasError || !normalizedSrc) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#EBE0D0] text-[#635143] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Diamond className="w-8 h-8 mb-2 stroke-[1.25] text-[#8B7765]" />
        <span className="font-serif text-sm tracking-wide text-[#241914]">
          {fallbackTitle || 'RichieGold&Diamonds'}
        </span>
      </div>
    );
  }

  const resolvedSrc =
    retryCount > 0
      ? `${normalizedSrc}${normalizedSrc.includes('?') ? '&' : '?'}r=${retryCount}`
      : normalizedSrc;

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      loading={loading}
      decoding="async"
      onError={() => {
        if (retryCount < 1) {
          setRetryCount((prev) => prev + 1);
        } else {
          setHasError(true);
        }
      }}
      className={`block ${className}`}
    />
  );
};
