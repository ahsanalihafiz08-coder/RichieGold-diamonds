import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { SITE_CONFIG } from '../config/siteConfig';
import { ResilientImage } from './ResilientImage';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    cartCount,
    cartSubtotalAED,
    isCartOpen,
    setCartOpen,
    getProductById,
    updateCartQuantity,
    removeFromCart,
    formatPrice,
    tr,
  } = useStore();
  const navigate = useNavigate();

  if (!isCartOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
    >
      <div
        className="fixed inset-0 bg-[#241914]/45 backdrop-blur-[2px]"
        onClick={() => setCartOpen(false)}
      />

      <aside className="relative z-10 w-full max-w-md bg-[#FAF6F0] text-[#241914] h-full flex flex-col border-l border-[#DDD0BE] shadow-2xl sm:rounded-l-3xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#DDD0BE]">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-4 h-4 stroke-[1.5]" />
            <h2 className="font-serif text-xl">
              {tr('Shopping Bag')} ({cartCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setCartOpen(false)}
            aria-label="Close shopping bag"
            className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-[#EBE0D0] active:scale-95 transition-all"
          >
            <X className="w-5 h-5 stroke-[1.5]" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
              <ShoppingBag className="w-10 h-10 text-[#8B7765] stroke-[1.2]" />
              <div className="space-y-1.5">
                <p className="font-serif text-2xl text-[#241914]">{tr('Your bag is empty')}</p>
                <p className="text-sm text-[#635143] max-w-xs">
                  Explore our natural and lab-grown diamond creations curated in Dubai.
                </p>
              </div>
              <Link
                to="/collections/all"
                onClick={() => setCartOpen(false)}
                className="px-6 py-3 rounded-full bg-[#241914] text-[#FAF6F0] text-xs font-medium tracking-[0.14em] uppercase hover:bg-[#382820] active:scale-95 transition-all"
              >
                {tr('Explore Collections')}
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-[#E4D7C5]">
              {cart.map((item) => {
                const product = getProductById(item.productId);
                if (!product) return null;
                return (
                  <li key={item.key} className="py-5 first:pt-0 flex gap-4">
                    <Link
                      to={`/product/${product.slug}`}
                      onClick={() => setCartOpen(false)}
                      className="w-20 h-20 rounded-xl bg-[#EBE0D0] shrink-0 overflow-hidden border border-[#DDD0BE]"
                    >
                      <ResilientImage
                        src={product.mainImage}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    </Link>

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            to={`/product/${product.slug}`}
                            onClick={() => setCartOpen(false)}
                            className="font-serif text-base text-[#241914] hover:text-[#635143] leading-snug"
                          >
                            {product.name}
                          </Link>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.key)}
                            aria-label={`Remove ${product.name}`}
                            className="text-[#8B7765] hover:text-[#241914] p-1.5 rounded-full hover:bg-[#EBE0D0] active:scale-95 transition-all"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-xs text-[#635143] mt-1">
                          {tr(product.origin)} · {tr(item.metal)}
                          {product.isRing ? ` · Size ${item.ringSize}` : ''}
                        </p>
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        <div className="inline-flex items-center rounded-full border border-[#DDD0BE] bg-[#F3ECE1] overflow-hidden">
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item.key, item.quantity - 1)}
                            aria-label="Decrease quantity"
                            className="w-8 h-8 flex items-center justify-center text-[#241914] hover:bg-[#EBE0D0] active:bg-[#DDD0BE] transition-colors"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center text-xs font-medium tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item.key, item.quantity + 1)}
                            aria-label="Increase quantity"
                            className="w-8 h-8 flex items-center justify-center text-[#241914] hover:bg-[#EBE0D0] active:bg-[#DDD0BE] transition-colors"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <span className="text-sm font-semibold text-[#241914] tabular-nums">
                          {formatPrice(product.priceAED * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="p-6 bg-[#F3ECE1] border-t border-[#DDD0BE] space-y-4">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-sm">
                <span className="text-[#635143]">{tr('Subtotal')}</span>
                <span className="text-base font-semibold text-[#241914] tabular-nums">
                  {formatPrice(cartSubtotalAED)}
                </span>
              </div>
              <p className="text-xs text-[#635143]">
                {SITE_CONFIG.defaultDeliveryEstimate}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setCartOpen(false);
                  navigate('/checkout');
                }}
                className="w-full py-3.5 px-6 rounded-full bg-[#241914] text-[#FAF6F0] text-xs font-medium tracking-[0.14em] uppercase hover:bg-[#382820] active:scale-[0.985] transition-all"
              >
                {tr('Proceed to Checkout')}
              </button>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                className="w-full py-3 px-6 rounded-full border border-[#241914] text-[#241914] text-xs font-medium tracking-[0.14em] uppercase hover:bg-[#EBE0D0] active:scale-[0.985] transition-all"
              >
                {tr('Continue Shopping')}
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
};
