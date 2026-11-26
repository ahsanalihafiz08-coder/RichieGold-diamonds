import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone } from 'lucide-react';
import { MEDIA_PLACEHOLDERS, SITE_CONFIG, getMapsUrl, getWhatsAppUrl } from '../config/siteConfig';
import { ResilientImage } from '../components/ResilientImage';
import { AppointmentForm } from '../components/AppointmentForm';
import { WhatsAppIcon } from '../components/WhatsAppIcon';

export const ContactPage: React.FC = () => {
  return (
    <div className="bg-[#FAF6F0] min-h-screen">
      <div className="border-b border-[#DDD0BE] bg-[#F3ECE1]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-3 text-xs text-[#635143] flex items-center gap-2">
          <Link to="/" className="hover:text-[#241914]">Home</Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#241914] font-medium">Contact Us</span>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-14 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-6 flex flex-col justify-center">
            <div className="space-y-3">
              <p className="text-xs uppercase tracking-[0.16em] text-[#635143]">
                {SITE_CONFIG.locationShort}
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl text-[#241914]">
                Visit {SITE_CONFIG.brandName}
              </h1>
              <p className="text-base text-[#635143] leading-relaxed max-w-lg">
                Connect with our Dubai fine jewellery specialists for private viewings, bespoke ring consultations, or collection enquiries.
              </p>
            </div>

            <div className="bg-[#F3ECE1] border border-[#DDD0BE] rounded-2xl p-6 space-y-4 text-sm text-[#635143]">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#241914] mt-1 shrink-0" />
                <div>
                  <p className="font-medium text-[#241914]">Boutique Address</p>
                  <p>{SITE_CONFIG.address}</p>
                </div>
              </div>
              <div>
                <p className="font-medium text-[#241914]">Email</p>
                <a
                  href={`mailto:${SITE_CONFIG.emailPlaceholder}`}
                  className="underline underline-offset-4 hover:text-[#241914]"
                >
                  {SITE_CONFIG.emailPlaceholder}
                </a>
              </div>
              <div>
                <p className="font-medium text-[#241914]">Telephone &amp; WhatsApp</p>
                <p>{SITE_CONFIG.phoneDisplay}</p>
              </div>
              <div>
                <p className="font-medium text-[#241914]">Opening Hours</p>
                <p>{SITE_CONFIG.operatingHoursPlaceholder}</p>
              </div>
              <div>
                <p className="font-medium text-[#241914]">Social Profiles</p>
                <div className="flex flex-wrap gap-4 pt-1 text-xs">
                  {SITE_CONFIG.socialLinks.instagram && (
                    <a
                      href={SITE_CONFIG.socialLinks.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#241914] underline underline-offset-4 hover:text-[#635143]"
                    >
                      Instagram
                    </a>
                  )}
                  {SITE_CONFIG.socialLinks.facebook && (
                    <a
                      href={SITE_CONFIG.socialLinks.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#241914] underline underline-offset-4 hover:text-[#635143]"
                    >
                      Facebook
                    </a>
                  )}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={getMapsUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-full bg-[#241914] text-[#FAF6F0] text-xs font-medium tracking-[0.14em] uppercase hover:bg-[#382820] active:scale-95 transition-all"
              >
                Get Directions
              </a>
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#241914] text-[#241914] text-xs font-medium tracking-[0.14em] uppercase hover:bg-[#EBE0D0] active:scale-95 transition-all"
              >
                <Phone className="w-3.5 h-3.5" />
                Call Now
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#25D366] text-white text-xs font-medium tracking-[0.14em] uppercase hover:bg-[#1EBE5D] active:scale-95 transition-all"
              >
                <WhatsAppIcon className="w-4 h-4" />
                WhatsApp
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 aspect-video rounded-2xl bg-[#EFE6D8] border border-[#DDD0BE] overflow-hidden">
            <ResilientImage
              src={MEDIA_PLACEHOLDERS.STORE_IMAGE_PLACEHOLDER}
              alt="RichieGold&Diamonds Dubai boutique interior"
              loading="eager"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="max-w-4xl mx-auto">
          <AppointmentForm />
        </div>
      </div>
    </div>
  );
};
