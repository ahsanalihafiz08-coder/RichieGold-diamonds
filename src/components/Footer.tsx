import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Instagram, Facebook, Mail, MapPin, Phone } from 'lucide-react';
import { SITE_CONFIG, getMapsUrl, getWhatsAppUrl } from '../config/siteConfig';
import { useStore } from '../context/StoreContext';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FooterAccordionProps {
  title: string;
  children: React.ReactNode;
}

const FooterColumn: React.FC<FooterAccordionProps> = ({ title, children }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-[#3E2D24] md:border-b-0">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="w-full py-3.5 md:py-0 flex items-center justify-between text-left md:cursor-default"
        aria-expanded={open}
      >
        <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#DDD0BE] md:mb-4">
          {title}
        </h3>
        <ChevronDown
          className={`w-4 h-4 text-[#DDD0BE] md:hidden transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>
      <div className={`${open ? 'pb-4 block' : 'hidden'} md:block`}>{children}</div>
    </div>
  );
};

export const Footer: React.FC = () => {
  const { socialLinks, paymentConfig, certificationReferences } = SITE_CONFIG;
  const { tr } = useStore();

  return (
    <footer className="bg-[#241914] text-[#FAF6F0] pt-14 pb-20 sm:pb-12 border-t border-[#382820]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 pb-12 border-b border-[#3E2D24]">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link to="/" className="inline-block font-serif text-2xl tracking-[0.03em] text-[#FAF6F0]">
              {SITE_CONFIG.brandName}
            </Link>
            <p className="text-sm text-[#DDD0BE] leading-relaxed max-w-xs">
              {tr("Discover timeless diamonds and beautifully crafted jewellery, thoughtfully selected for life's most meaningful moments.")}
            </p>
            {/* Social Media Slots */}
            <div className="pt-2">
              <p className="text-[11px] uppercase tracking-[0.12em] text-[#9E8975] mb-2.5">
                {tr('Follow Us')}
              </p>
              <div className="flex items-center gap-3">
                {socialLinks.instagram ? (
                  <a
                    href={socialLinks.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="w-9 h-9 rounded-full border border-[#4D392E] flex items-center justify-center text-[#FAF6F0] hover:bg-[#382820] active:scale-95 transition-all"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                ) : (
                  <Link
                    to="/contact"
                    title="Instagram URL placeholder — configure in src/config/siteConfig.ts"
                    className="px-3 py-1.5 rounded-full border border-[#4D392E] text-[11px] text-[#DDD0BE] hover:bg-[#382820] transition-colors inline-flex items-center gap-1.5"
                  >
                    <Instagram className="w-3.5 h-3.5" />
                    <span>Instagram</span>
                  </Link>
                )}

                {socialLinks.facebook ? (
                  <a
                    href={socialLinks.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="w-9 h-9 rounded-full border border-[#4D392E] flex items-center justify-center text-[#FAF6F0] hover:bg-[#382820] active:scale-95 transition-all"
                  >
                    <Facebook className="w-4 h-4" />
                  </a>
                ) : (
                  <Link
                    to="/contact"
                    title="Facebook URL placeholder — configure in src/config/siteConfig.ts"
                    className="px-3 py-1.5 rounded-full border border-[#4D392E] text-[11px] text-[#DDD0BE] hover:bg-[#382820] transition-colors inline-flex items-center gap-1.5"
                  >
                    <Facebook className="w-3.5 h-3.5" />
                    <span>Facebook</span>
                  </Link>
                )}
              </div>

              <div className="mt-4 space-y-1.5 text-xs text-[#DDD0BE]">
                <a
                  href={`mailto:${SITE_CONFIG.emailPlaceholder}`}
                  className="inline-flex items-center gap-2 hover:text-[#FAF6F0] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#9E8975] shrink-0" />
                  <span>{SITE_CONFIG.emailPlaceholder}</span>
                </a>
                <div className="flex items-center gap-2 text-[#BFB09B]">
                  <MapPin className="w-3.5 h-3.5 text-[#9E8975] shrink-0" />
                  <span>{tr(SITE_CONFIG.locationShort)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Collections */}
          <FooterColumn title={tr('Collections')}>
            <ul className="space-y-2.5 text-sm text-[#DDD0BE]">
              <li><Link to="/collections/ready-to-ship" className="hover:text-[#FAF6F0] transition-colors">{tr('Ready to Ship')}</Link></li>
              <li><Link to="/collections/engagement-rings" className="hover:text-[#FAF6F0] transition-colors">{tr('Engagement Rings')}</Link></li>
              <li><Link to="/collections/natural-jewellery" className="hover:text-[#FAF6F0] transition-colors">{tr('Natural Jewellery')}</Link></li>
              <li><Link to="/collections/lab-grown-jewellery" className="hover:text-[#FAF6F0] transition-colors">{tr('Lab-Grown Jewellery')}</Link></li>
              <li><Link to="/collections/rings" className="hover:text-[#FAF6F0] transition-colors">{tr('Rings')}</Link></li>
              <li><Link to="/collections/pendants" className="hover:text-[#FAF6F0] transition-colors">{tr('Pendants')}</Link></li>
              <li><Link to="/collections/earrings" className="hover:text-[#FAF6F0] transition-colors">{tr('Earrings')}</Link></li>
              <li><Link to="/collections/bracelets" className="hover:text-[#FAF6F0] transition-colors">{tr('Bracelets')}</Link></li>
            </ul>
          </FooterColumn>

          {/* Service & Information */}
          <FooterColumn title={tr('Service & Information')}>
            <ul className="space-y-2.5 text-sm text-[#DDD0BE]">
              <li><Link to="/about" className="hover:text-[#FAF6F0] transition-colors">{tr('About Us')}</Link></li>
              <li><Link to="/bespoke" className="hover:text-[#FAF6F0] transition-colors">{tr('Bespoke Jewellery')}</Link></li>
              <li><Link to="/care" className="hover:text-[#FAF6F0] transition-colors">{tr('Jewellery Care')}</Link></li>
              <li><Link to="/delivery" className="hover:text-[#FAF6F0] transition-colors">{tr('Delivery Information')}</Link></li>
              <li><Link to="/returns" className="hover:text-[#FAF6F0] transition-colors">{tr('Returns & Exchanges')}</Link></li>
              <li><Link to="/faqs" className="hover:text-[#FAF6F0] transition-colors">{tr('FAQs')}</Link></li>
              <li><Link to="/contact" className="hover:text-[#FAF6F0] transition-colors">{tr('Contact Us')}</Link></li>
            </ul>
          </FooterColumn>

          {/* Visit Us */}
          <FooterColumn title={tr('Visit Us')}>
            <ul className="space-y-3 text-sm text-[#DDD0BE]">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-[#9E8975]" />
                <span>
                  {tr(SITE_CONFIG.locationShort)}
                  <br />
                  <span className="text-xs text-[#BFB09B]">{tr(SITE_CONFIG.address)}</span>
                </span>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.emailPlaceholder}`}
                  className="inline-flex items-center gap-2 hover:text-[#FAF6F0] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#9E8975]" />
                  <span>{SITE_CONFIG.emailPlaceholder}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center gap-2 hover:text-[#FAF6F0] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#9E8975]" />
                  <span className="tabular-nums">{SITE_CONFIG.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#FAF6F0] transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                  <span>{tr('WhatsApp Us')}</span>
                </a>
              </li>
              <li className="pt-1">
                <Link
                  to="/appointment"
                  className="inline-block px-4 py-2 rounded-full border border-[#DDD0BE] text-xs uppercase tracking-[0.12em] text-[#FAF6F0] hover:bg-[#FAF6F0] hover:text-[#241914] active:scale-95 transition-all"
                >
                  {tr('Book an Appointment')}
                </Link>
              </li>
              <li>
                <a
                  href={getMapsUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs underline underline-offset-4 text-[#BFB09B] hover:text-[#FAF6F0]"
                >
                  {tr('Open Directions')}
                </a>
              </li>
            </ul>
          </FooterColumn>
        </div>

        {/* Trust & Payment Integration Placeholder Strip */}
        <div className="py-6 border-b border-[#3E2D24] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 text-xs text-[#BFB09B]">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="uppercase tracking-[0.12em] text-[#9E8975]">
              Certification References (Where Applicable):
            </span>
            {certificationReferences.map((cert) => (
              <span key={cert.code} className="text-[#FAF6F0] font-medium">
                {cert.code}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="uppercase tracking-[0.12em] text-[#9E8975]">
              Payment Options:
            </span>
            {paymentConfig.isLiveGatewayConnected ? (
              paymentConfig.supportedMethods.map((method) => (
                <span key={method} className="px-2.5 py-1 border border-[#4D392E] text-[#FAF6F0]">
                  {method}
                </span>
              ))
            ) : (
              <span className="text-[#DDD0BE]">
                Secure checkout integration slot ({paymentConfig.plannedMethodsPlaceholder.join(' · ')} — enabled upon gateway connection)
              </span>
            )}
          </div>
        </div>

        {/* Legal & Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#BFB09B]">
          <p>© 2026 {SITE_CONFIG.brandName}. {tr('All Rights Reserved.')}</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/privacy-policy" className="hover:text-[#FAF6F0] transition-colors">{tr('Privacy Policy')}</Link>
            <Link to="/terms" className="hover:text-[#FAF6F0] transition-colors">{tr('Terms & Conditions')}</Link>
            <Link to="/shipping-policy" className="hover:text-[#FAF6F0] transition-colors">{tr('Shipping Policy')}</Link>
            <Link to="/returns-policy" className="hover:text-[#FAF6F0] transition-colors">{tr('Returns Policy')}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
