import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ResilientImage } from '../components/ResilientImage';

export const WishlistPage: React.FC = () => {
  const { wishlist, getProductById, toggleWishlist, addToCart, formatPrice, tr } = useStore();
  const savedProducts = wishlist
    .map((id) => getProductById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="bg-[#FAF6F0] min-h-[75vh]">
      <div className="border-b border-[#DDD0BE] bg-[#F3ECE1]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-3 text-xs text-[#635143] flex items-center gap-2">
          <Link to="/" className="hover:text-[#241914]">{tr('Home')}</Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#241914] font-medium">{tr('Wishlist')}</span>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16 space-y-10">
        <div className="space-y-2 border-b border-[#DDD0BE] pb-6">
          <h1 className="font-serif text-3xl sm:text-5xl text-[#241914]">
            {tr('Saved Wishlist')}
          </h1>
          <p className="text-sm text-[#635143] tabular-nums">
            {savedProducts.length} saved {savedProducts.length === 1 ? 'creation' : 'creations'}
          </p>
        </div>

        {savedProducts.length === 0 ? (
          <div className="max-w-lg mx-auto text-center py-14 px-6 bg-[#F3ECE1] border border-[#DDD0BE] rounded-2xl space-y-4">
            <Heart className="w-9 h-9 mx-auto text-[#8B7765] stroke-[1.3]" />
            <h2 className="font-serif text-2xl text-[#241914]">
              {tr('Your wishlist is currently empty')}
            </h2>
            <p className="text-sm text-[#635143] leading-relaxed">
              Save your favourite engagement rings, diamond pendants, and fine jewellery pieces to compare designs or revisit later.
            </p>
            <div className="pt-2">
              <Link
                to="/collections/all"
                className="inline-block px-7 py-3 rounded-full bg-[#241914] text-[#FAF6F0] text-xs font-medium tracking-[0.14em] uppercase hover:bg-[#382820] active:scale-95 transition-all"
              >
                {tr('Explore Collections')}
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-5">
            {savedProducts.map((product) => (
              <div
                key={product.id}
                className="bg-[#F6F0E6] border border-[#DDD0BE] rounded-2xl overflow-hidden flex flex-col justify-between transition-all hover:border-[#241914] active:scale-[0.985]"
              >
                <div>
                  <Link
                    to={`/product/${product.slug}`}
                    className="block aspect-[4/3] bg-[#EFE6D8] overflow-hidden"
                  >
                    <ResilientImage
                      src={product.mainImage}
                      alt={product.name}
                      className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
                    />
                  </Link>
                  <div className="p-3 sm:p-4 space-y-1">
                    <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.08em] text-[#635143] truncate">
                      {tr(product.origin)} · {tr(product.diamondShape)}
                    </p>
                    <Link
                      to={`/product/${product.slug}`}
                      className="block font-serif text-sm sm:text-lg text-[#241914] hover:text-[#635143] line-clamp-2"
                    >
                      {product.name}
                    </Link>
                    <p className="text-xs sm:text-sm font-semibold text-[#241914] tabular-nums pt-0.5">
                      {formatPrice(product.priceAED)}
                    </p>
                  </div>
                </div>

                <div className="p-3 sm:p-4 pt-0 flex gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      addToCart(
                        product,
                        product.availableMetals[0] || 'Yellow Gold',
                        product.availableRingSizes[0] || '5',
                        1
                      )
                    }
                    className="flex-1 py-2 px-2.5 rounded-full bg-[#241914] text-[#FAF6F0] text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.1em] flex items-center justify-center gap-1.5 hover:bg-[#382820] active:scale-95 transition-all"
                  >
                    <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{tr('Move to Cart')}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(product.id)}
                    aria-label={`Remove ${product.name} from wishlist`}
                    className="w-9 h-9 rounded-full flex items-center justify-center border border-[#DDD0BE] text-[#635143] hover:text-[#241914] hover:border-[#241914] active:scale-95 transition-all shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
