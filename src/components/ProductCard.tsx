import React from 'react';
import { Link } from 'react-router-dom';
import { Eye, Heart } from 'lucide-react';
import { Product } from '../data/products';
import { useStore } from '../context/StoreContext';
import { ResilientImage } from './ResilientImage';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { isWishlisted, toggleWishlist, setQuickViewProduct, formatPrice, tr } = useStore();
  const wishlisted = isWishlisted(product.id);

  return (
    <article className="group flex flex-col bg-[#F6F0E6] border border-[#DDD0BE] rounded-2xl overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-[#241914] hover:shadow-[0_10px_28px_rgba(36,25,20,0.06)] active:scale-[0.985] active:bg-[#EFE6D8]">
      {/* Compact Image Frame */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[#F6F0E6]">
        <Link
          to={`/product/${product.slug}`}
          className="block w-full h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#241914]"
          aria-label={`View ${product.name}`}
        >
          <ResilientImage
            src={product.mainImage}
            alt={`${product.name} — ${product.origin} ${product.diamondShape} diamond`}
            fallbackTitle={product.name}
            className="w-full h-full object-cover scale-[1.01] transition-transform duration-500 group-hover:scale-[1.04]"
          />
        </Link>

        {/* Quiet Availability Pill */}
        <div className="absolute top-2 left-2 pointer-events-none max-w-[calc(100%-3.25rem)]">
          <span className="inline-block bg-[#FAF6F0]/92 backdrop-blur-[2px] px-2.5 py-0.5 rounded-full text-[9px] sm:text-[10px] font-medium tracking-wider uppercase text-[#241914] truncate max-w-full">
            {tr(product.availability)}
          </span>
        </div>

        {/* Top-Right Wishlist Heart */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className="absolute top-2 right-2 w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center bg-[#FAF6F0]/90 text-[#241914] rounded-full transition-all hover:bg-[#241914] hover:text-[#FAF6F0] active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#241914]"
        >
          <Heart className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${wishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Quick View Bar */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setQuickViewProduct(product);
          }}
          className="hidden sm:flex absolute inset-x-3 bottom-2.5 py-1.5 px-3 rounded-full bg-[#FAF6F0]/95 text-[#241914] text-[10px] font-medium tracking-[0.12em] uppercase items-center justify-center gap-1.5 opacity-0 group-hover:opacity-100 transition-all duration-200 border border-[#DDD0BE] hover:bg-[#241914] hover:text-[#FAF6F0] active:scale-95 focus-visible:opacity-100"
        >
          <Eye className="w-3.5 h-3.5 shrink-0" />
          <span className="whitespace-nowrap">{tr('Quick View')}</span>
        </button>
      </div>

      {/* Compact Product Details */}
      <div className="flex flex-col flex-1 justify-between p-3 sm:p-4 gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-1 text-[10px] sm:text-[11px] uppercase tracking-[0.06em] text-[#635143] mb-1 truncate">
            <span className="shrink-0">{tr(product.origin)}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{tr(product.diamondShape)} {product.caratWeight.toFixed(2)} ct</span>
          </div>
          <Link
            to={`/product/${product.slug}`}
            className="block font-serif text-sm sm:text-lg leading-snug text-[#241914] hover:text-[#635143] transition-colors line-clamp-2"
          >
            {product.name}
          </Link>
        </div>

        <div className="flex items-baseline justify-between gap-2 pt-2 border-t border-[#E4D7C5]">
          <div className="flex items-baseline gap-1.5 min-w-0">
            <span className="text-xs sm:text-sm font-semibold text-[#241914] tabular-nums whitespace-nowrap">
              {formatPrice(product.priceAED)}
            </span>
            {product.compareAtPriceAED && product.compareAtPriceAED > product.priceAED && (
              <span className="text-[11px] text-[#8B7765] line-through tabular-nums">
                {formatPrice(product.compareAtPriceAED)}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            className="sm:hidden text-[10px] uppercase tracking-[0.06em] text-[#635143] underline underline-offset-2 active:text-[#241914] shrink-0 whitespace-nowrap"
          >
            {tr('Quick View')}
          </button>
        </div>
      </div>
    </article>
  );
};
