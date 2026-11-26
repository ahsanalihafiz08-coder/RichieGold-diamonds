import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Heart, Mail, Phone, X } from 'lucide-react';
import { SITE_CONFIG, getWhatsAppUrl } from '../config/siteConfig';
import { useStore } from '../context/StoreContext';
import { WhatsAppIcon } from './WhatsAppIcon';

interface NavGroup {
  label: string;
  to: string;
  subcategories?: { label: string; to: string }[];
}

const NAV_ITEMS: NavGroup[] = [
  { label: 'Ready to Ship', to: '/collections/ready-to-ship' },
  {
    label: 'Engagement Rings',
    to: '/collections/engagement-rings',
    subcategories: [
      { label: 'All Engagement Rings', to: '/collections/engagement-rings' },
      { label: 'Solitaire Rings', to: '/collections/engagement-rings?style=Solitaire+Rings' },
      { label: 'Halo Rings', to: '/collections/engagement-rings?style=Halo+Rings' },
      { label: 'Side-Stone Rings', to: '/collections/engagement-rings?style=Side-Stone+Rings' },
      { label: 'Trilogy Rings', to: '/collections/engagement-rings?style=Trilogy+Rings' },
      { label: 'Under-Halo Rings', to: '/collections/engagement-rings?style=Under-Halo+Rings' },
      { label: 'Toi et Moi Rings', to: '/collections/engagement-rings?style=Toi+et+Moi+Rings' },
      { label: 'Wedding & Eternity Rings', to: '/collections/wedding-eternity-rings' },
    ],
  },
  {
    label: 'Natural Jewellery',
    to: '/collections/natural-jewellery',
    subcategories: [
      { label: 'All Natural Diamonds', to: '/collections/natural-jewellery' },
      { label: 'Natural Engagement Rings', to: '/collections/engagement-rings?origin=Natural' },
      { label: 'Natural Rings & Eternity', to: '/collections/rings?origin=Natural' },
      { label: 'Natural Bracelets', to: '/collections/bracelets?origin=Natural' },
      { label: 'Natural Gemstone Rings', to: '/collections/gemstone-rings?origin=Natural' },
    ],
  },
  {
    label: 'Lab-Grown Jewellery',
    to: '/collections/lab-grown-jewellery',
    subcategories: [
      { label: 'All Lab-Grown Diamonds', to: '/collections/lab-grown-jewellery' },
      { label: 'Lab-Grown Engagement Rings', to: '/collections/engagement-rings?origin=Lab+Grown' },
      { label: 'Lab-Grown Pendants', to: '/collections/pendants?origin=Lab+Grown' },
      { label: 'Lab-Grown Earrings', to: '/collections/earrings?origin=Lab+Grown' },
      { label: 'Lab-Grown Flower Rings', to: '/collections/flower-rings?origin=Lab+Grown' },
    ],
  },
  { label: 'Pendants', to: '/collections/pendants' },
  { label: 'Earrings', to: '/collections/earrings' },
  { label: 'Bracelets', to: '/collections/bracelets' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact', to: '/contact' },
  { label: 'Book an Appointment', to: '/appointment' },
];

export const NavigationDrawer: React.FC = () => {
  const { isMenuOpen, setMenuOpen, wishlistCount, tr } = useStore();
  const [expanded, setExpanded] = useState<string | null>('Engagement Rings');

  if (!isMenuOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex" role="dialog" aria-modal="true" aria-label="Site navigation">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#241914]/45 backdrop-blur-[2px] transition-opacity"
        onClick={() => setMenuOpen(false)}
      />

      {/* Drawer Panel */}
      <aside className="relative z-10 w-full max-w-sm bg-[#FAF6F0] text-[#241914] h-full flex flex-col border-r border-[#DDD0BE] shadow-2xl sm:rounded-r-3xl overflow-hidden">
        <div className="flex items-center justify-between px-5 py-2.5 border-b border-[#DDD0BE]">
          <span className="font-serif text-lg tracking-[0.03em]">
            {SITE_CONFIG.brandName}
          </span>
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            aria-label="Close navigation menu"
            className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-[#EBE0D0] active:scale-95 transition-all"
          >
            <X className="w-4 h-4 stroke-[1.5]" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-5 py-3 divide-y divide-[#E4D7C5]">
          {NAV_ITEMS.map((item) => {
            const isOpen = expanded === item.label;
            return (
              <div key={item.label} className="py-2.5">
                <div className="flex items-center justify-between gap-2">
                  <Link
                    to={item.to}
                    onClick={() => setMenuOpen(false)}
                    className="font-serif text-lg text-[#241914] hover:text-[#635143] active:opacity-75 transition-all py-0.5"
                  >
                    {tr(item.label)}
                  </Link>
                  {item.subcategories && (
                    <button
                      type="button"
                      onClick={() => setExpanded(isOpen ? null : item.label)}
                      aria-expanded={isOpen}
                      aria-label={`Toggle ${item.label} subcategories`}
                      className="w-8 h-8 rounded-full flex items-center justify-center text-[#635143] hover:bg-[#EBE0D0] active:scale-95 transition-all"
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  )}
                </div>

                {item.subcategories && isOpen && (
                  <div className="mt-1.5 pl-3 space-y-1 border-l border-[#DDD0BE]">
                    {item.subcategories.map((sub) => (
                      <Link
                        key={sub.to}
                        to={sub.to}
                        onClick={() => setMenuOpen(false)}
                        className="block py-1 text-sm text-[#635143] hover:text-[#241914] transition-colors"
                      >
                        {tr(sub.label)}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          <div className="py-3">
            <Link
              to="/wishlist"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-between py-1 text-sm font-medium text-[#241914] hover:text-[#635143]"
            >
              <span className="flex items-center gap-2">
                <Heart className="w-4 h-4 stroke-[1.5]" />
                {tr('Saved Wishlist')}
              </span>
              <span className="tabular-nums text-xs text-[#635143]">{wishlistCount}</span>
            </Link>
          </div>

          {/* Direct Contact Actions below Saved Wishlist */}
          <div className="py-4 space-y-2.5">
            <a
              href={SITE_CONFIG.phoneHref}
              className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-[#F3ECE1] border border-[#DDD0BE] text-xs font-medium text-[#241914] hover:border-[#241914] active:scale-[0.985] transition-all"
            >
              <Phone className="w-4 h-4 shrink-0 text-[#241914]" />
              <span className="tabular-nums">{SITE_CONFIG.phoneDisplay}</span>
            </a>
            <a
              href={`mailto:${SITE_CONFIG.emailPlaceholder}`}
              className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-[#F3ECE1] border border-[#DDD0BE] text-xs font-medium text-[#241914] hover:border-[#241914] active:scale-[0.985] transition-all"
            >
              <Mail className="w-4 h-4 shrink-0 text-[#241914]" />
              <span className="truncate">{SITE_CONFIG.emailPlaceholder}</span>
            </a>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Concierge"
              className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-[#F3ECE1] border border-[#DDD0BE] text-xs font-medium text-[#241914] hover:border-[#241914] active:scale-[0.985] transition-all"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0 text-[#25D366]" />
              <span>{tr('WhatsApp')}</span>
            </a>
          </div>
        </nav>

        <div className="px-5 py-2.5 bg-[#F3ECE1] border-t border-[#DDD0BE] text-[11px] text-[#635143]">
          <p className="font-medium text-[#241914]">{tr(SITE_CONFIG.locationShort)}</p>
          <p className="truncate">{tr(SITE_CONFIG.address)}</p>
        </div>
      </aside>
    </div>
  );
};
