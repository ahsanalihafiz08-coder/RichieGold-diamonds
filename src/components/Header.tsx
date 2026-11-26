import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Menu, Search, ShoppingBag } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { useStore } from '../context/StoreContext';

export const Header: React.FC = () => {
  const {
    cartCount,
    wishlistCount,
    setMenuOpen,
    setSearchOpen,
    setCartOpen,
    tr,
  } = useStore();

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Slim Announcement Bar */}
      <div className="bg-[#241914] text-[#FAF6F0] px-4 py-1 text-center text-[11px] sm:text-xs tracking-[0.04em]">
        <p className="truncate">{tr(SITE_CONFIG.announcementBarText)}</p>
      </div>

      {/* Main Header */}
      <div className="bg-[#FAF6F0]/95 backdrop-blur-md border-b border-[#DDD0BE] transition-colors">
        <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-10 h-13 sm:h-[52px] flex sm:grid sm:grid-cols-3 items-center justify-between gap-2">
          {/* Left Controls (+ Left-Shifted Mobile Logo) */}
          <div className="flex items-center gap-1 sm:gap-2 justify-start min-w-0">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-[#241914] hover:bg-[#EBE0D0] active:bg-[#DDD0BE] active:scale-95 transition-all shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#241914]"
            >
              <Menu className="w-5 h-5 stroke-[1.5]" />
            </button>

            <Link
              to="/"
              className="sm:hidden font-serif text-[16px] tracking-[0.02em] text-[#241914] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#241914] pl-0.5 pr-1 active:opacity-75 transition-opacity"
            >
              {SITE_CONFIG.brandName}
            </Link>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search jewellery"
              className="hidden sm:flex w-10 h-10 rounded-full items-center justify-center text-[#241914] hover:bg-[#EBE0D0] active:bg-[#DDD0BE] active:scale-95 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#241914]"
            >
              <Search className="w-[18px] h-[18px] stroke-[1.5]" />
            </button>
          </div>

          {/* Centre Wordmark (Desktop / Tablet) */}
          <div className="hidden sm:flex justify-center">
            <Link
              to="/"
              className="font-serif text-xl sm:text-2xl tracking-[0.03em] text-[#241914] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#241914] px-1 active:opacity-75 transition-opacity"
            >
              {SITE_CONFIG.brandName}
            </Link>
          </div>

          {/* Right Controls (Mobile: Search, Wishlist Heart, Bag; Desktop: Wishlist Heart, Bag) */}
          <div className="flex items-center gap-1 sm:gap-2 justify-end shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search jewellery"
              className="flex sm:hidden w-9 h-9 rounded-full items-center justify-center text-[#241914] hover:bg-[#EBE0D0] active:bg-[#DDD0BE] active:scale-95 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#241914]"
            >
              <Search className="w-[17px] h-[17px] stroke-[1.5]" />
            </button>

            <Link
              to="/wishlist"
              aria-label={`Wishlist (${wishlistCount} saved items)`}
              className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-[#241914] hover:bg-[#EBE0D0] active:bg-[#DDD0BE] active:scale-95 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#241914]"
            >
              <Heart className="w-[17px] h-[17px] sm:w-[18px] sm:h-[18px] stroke-[1.5]" />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 sm:top-1.5 sm:right-1.5 min-w-[15px] h-[15px] sm:min-w-[16px] sm:h-4 px-1 bg-[#241914] text-[#FAF6F0] text-[9px] sm:text-[10px] font-medium flex items-center justify-center rounded-full tabular-nums">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`Shopping bag (${cartCount} items)`}
              className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-[#241914] hover:bg-[#EBE0D0] active:bg-[#DDD0BE] active:scale-95 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#241914]"
            >
              <ShoppingBag className="w-[17px] h-[17px] sm:w-[18px] sm:h-[18px] stroke-[1.5]" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 sm:top-1.5 sm:right-1.5 min-w-[15px] h-[15px] sm:min-w-[16px] sm:h-4 px-1 bg-[#241914] text-[#FAF6F0] text-[9px] sm:text-[10px] font-medium flex items-center justify-center rounded-full tabular-nums">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
