import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { MetalOption } from '../data/products';
import { ResilientImage } from './ResilientImage';

export const QuickViewModal: React.FC = () => {
  const {
    quickViewProduct,
    setQuickViewProduct,
    addToCart,
    toggleWishlist,
    isWishlisted,
    formatPrice,
    tr,
  } = useStore();

  const [selectedMetal, setSelectedMetal] = useState<MetalOption>('Yellow Gold');
  const [selectedSize, setSelectedSize] = useState<string>('5');

  useEffect(() => {
    if (quickViewProduct) {
      setSelectedMetal(quickViewProduct.availableMetals[0] || 'Yellow Gold');
      setSelectedSize(quickViewProduct.availableRingSizes[0] || '5');
    }
  }, [quickViewProduct]);

  if (!quickViewProduct) return null;

  const wishlisted = isWishlisted(quickViewProduct.id);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#241914]/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view ${quickViewProduct.name}`}
    >
      <div className="relative w-full max-w-3xl bg-[#FAF6F0] border border-[#DDD0BE] rounded-2xl shadow-2xl grid grid-cols-1 md:grid-cols-2 max-h-[90vh] overflow-y-auto overflow-x-hidden">
        <button
          type="button"
          onClick={() => setQuickViewProduct(null)}
          aria-label="Close quick view"
          className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full flex items-center justify-center bg-[#FAF6F0]/90 text-[#241914] hover:bg-[#EBE0D0] active:scale-95 transition-all"
        >
          <X className="w-5 h-5 stroke-[1.5]" />
        </button>

        {/* Image */}
        <div className="bg-[#EFE6D8] aspect-[4/3] md:aspect-auto md:h-full">
          <ResilientImage
            src={quickViewProduct.mainImage}
            alt={quickViewProduct.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Info */}
        <div className="p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="text-xs uppercase tracking-[0.12em] text-[#635143]">
              {tr(quickViewProduct.origin)} · {tr(quickViewProduct.category)} · {tr(quickViewProduct.availability)}
            </div>

            <h2 className="font-serif text-2xl sm:text-3xl text-[#241914] leading-tight">
              {quickViewProduct.name}
            </h2>

            <p className="text-lg font-semibold text-[#241914] tabular-nums">
              {formatPrice(quickViewProduct.priceAED)}
            </p>

            <p className="text-sm text-[#635143] leading-relaxed">
              {quickViewProduct.description}
            </p>

            {/* Metal Selector */}
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.1em] text-[#241914] mb-2">
                {tr('Material')}: <span className="text-[#635143] font-normal">{tr(selectedMetal)}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {quickViewProduct.availableMetals.map((metal) => (
                  <button
                    key={metal}
                    type="button"
                    onClick={() => setSelectedMetal(metal)}
                    className={`px-3.5 py-1.5 rounded-full text-xs border transition-all active:scale-95 ${
                      selectedMetal === metal
                        ? 'bg-[#241914] text-[#FAF6F0] border-[#241914]'
                        : 'bg-[#FAF6F0] text-[#241914] border-[#DDD0BE] hover:border-[#241914]'
                    }`}
                  >
                    {tr(metal)}
                  </button>
                ))}
              </div>
            </div>

            {/* Ring Size Selector */}
            {quickViewProduct.isRing && quickViewProduct.availableRingSizes.length > 0 && (
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.1em] text-[#241914] mb-2">
                  Ring Size: <span className="text-[#635143] font-normal">{selectedSize}</span>
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {quickViewProduct.availableRingSizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`w-9 h-9 rounded-full text-xs border transition-all active:scale-95 ${
                        selectedSize === size
                          ? 'bg-[#241914] text-[#FAF6F0] border-[#241914]'
                          : 'bg-[#FAF6F0] text-[#241914] border-[#DDD0BE] hover:border-[#241914]'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="space-y-3 pt-4 border-t border-[#E4D7C5]">
            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={() => {
                  addToCart(quickViewProduct, selectedMetal, selectedSize, 1);
                  setQuickViewProduct(null);
                }}
                className="flex-1 py-3.5 px-5 rounded-full bg-[#241914] text-[#FAF6F0] text-xs font-medium tracking-[0.14em] uppercase hover:bg-[#382820] active:scale-95 transition-all"
              >
                {tr('Add to Cart')}
              </button>
              <button
                type="button"
                onClick={() => toggleWishlist(quickViewProduct.id)}
                aria-label="Toggle wishlist"
                className="w-12 rounded-full flex items-center justify-center border border-[#241914] text-[#241914] hover:bg-[#EBE0D0] active:scale-95 transition-all"
              >
                <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>

            <Link
              to={`/product/${quickViewProduct.slug}`}
              onClick={() => setQuickViewProduct(null)}
              className="block text-center text-xs uppercase tracking-[0.12em] text-[#241914] underline underline-offset-4 hover:text-[#635143] py-1"
            >
              {tr('View Full Product Details')}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
