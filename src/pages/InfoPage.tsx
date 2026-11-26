import React from 'react';
import { Link } from 'react-router-dom';
import { MEDIA_PLACEHOLDERS, SITE_CONFIG, getWhatsAppUrl } from '../config/siteConfig';
import { ResilientImage } from '../components/ResilientImage';

export type InfoPageKind =
  | 'about'
  | 'care'
  | 'delivery'
  | 'returns'
  | 'faqs'
  | 'privacy'
  | 'terms'
  | 'shipping'
  | 'returns-policy';

interface InfoContent {
  eyebrow: string;
  title: string;
  lead: string;
  sections: { heading: string; body: string }[];
  showImage?: boolean;
}

const INFO_COPY: Record<InfoPageKind, InfoContent> = {
  about: {
    eyebrow: 'Dubai, United Arab Emirates',
    title: 'The Art of Timeless Jewellery',
    lead: 'Every exceptional piece begins with an appreciation for beauty, precision and detail. Discover jewellery designed to become part of your most treasured moments.',
    showImage: true,
    sections: [
      {
        heading: 'Our Maison Philosophy',
        body: 'Based at Old Baladiya Street 3a in Dubai, RichieGold&Diamonds brings together natural and lab-grown diamond expertise with understated architectural proportions.',
      },
      {
        heading: 'Transparent Diamond Guidance',
        body: 'Whether selecting an earth-formed natural diamond or a modern lab-grown diamond, every creation is presented clearly with verified details supplied prior to dispatch.',
      },
    ],
  },
  care: {
    eyebrow: 'Service & Maintenance',
    title: 'Jewellery Care Guide',
    lead: 'Preserve the brilliance, surface polish, and prong security of your fine diamond jewellery across generations.',
    sections: [
      {
        heading: 'Gentle Cleaning',
        body: 'Soak diamond jewellery briefly in lukewarm water with a drop of mild dish soap, brush softly behind the setting, rinse thoroughly, and pat dry with a lint-free cloth.',
      },
      {
        heading: 'Safe Storage & Inspections',
        body: 'Store each creation individually in a soft-lined compartment so diamonds do not scratch neighbouring gold pieces. We recommend periodic setting checks at our Dubai boutique.',
      },
    ],
  },
  delivery: {
    eyebrow: 'Service & Information',
    title: 'Delivery Information',
    lead: SITE_CONFIG.announcementBarText,
    sections: [
      {
        heading: 'UAE Insured Dispatch',
        body: 'Ready-to-ship pieces are prepared for insured courier delivery across the UAE in 1–3 business days following final order verification. Bespoke and made-to-order timelines are confirmed during consultation.',
      },
      {
        heading: 'Signature & Presentation',
        body: 'All deliveries arrive in discreet protective outer packaging containing our signature presentation box and applicable piece documentation.',
      },
    ],
  },
  returns: {
    eyebrow: 'Service & Information',
    title: 'Returns & Exchanges',
    lead: 'Formal return, exchange, and resizing terms should be confirmed directly with our Dubai boutique prior to order completion.',
    sections: [
      {
        heading: 'Policy Placeholder Notice',
        body: 'This section is reserved for the official RichieGold&Diamonds return, resizing, and bespoke-order exclusion policy. Contact +971 50 109 3943 for immediate assistance.',
      },
    ],
  },
  faqs: {
    eyebrow: 'Client Guidance',
    title: 'Frequently Asked Questions',
    lead: 'Answers regarding natural and lab-grown diamonds, bespoke appointments, and UAE delivery.',
    sections: [
      {
        heading: 'Do you offer both Natural and Lab-Grown diamonds?',
        body: 'Yes. Every collection on RichieGold&Diamonds clearly labels Natural and Lab Grown creations so you can compare options transparently.',
      },
      {
        heading: 'How are diamond certifications handled?',
        body: 'Independent grading dossiers such as GIA, HRD, or IGI are referenced where applicable and confirmed individually for each verified stone before purchase.',
      },
      {
        heading: 'Can I request a bespoke ring design in Dubai?',
        body: 'Yes. Book a private consultation via our Appointment page or WhatsApp (+971 50 109 3943) to begin with personal guidance and 3D CAD concepts.',
      },
    ],
  },
  privacy: {
    eyebrow: 'Legal',
    title: 'Privacy Policy',
    lead: 'Editable legal placeholder for RichieGold&Diamonds privacy and client data practices.',
    sections: [
      {
        heading: 'Client Confidentiality',
        body: 'Replace this placeholder with your approved UAE legal Privacy Policy detailing how consultation, order, and contact data are processed.',
      },
    ],
  },
  terms: {
    eyebrow: 'Legal',
    title: 'Terms & Conditions',
    lead: 'Editable legal placeholder for RichieGold&Diamonds storefront terms and conditions.',
    sections: [
      {
        heading: 'Storefront Terms Placeholder',
        body: 'Replace this placeholder with your confirmed terms of sale, pricing in AED, custom order conditions, and governing UAE jurisdiction clauses.',
      },
    ],
  },
  shipping: {
    eyebrow: 'Legal & Logistics',
    title: 'Shipping Policy',
    lead: SITE_CONFIG.announcementBarText,
    sections: [
      {
        heading: 'Dispatch & Courier Coverage',
        body: 'Ready-to-ship orders typically dispatch within 1–3 business days across the UAE. Same-day courier options are offered only when explicitly confirmed by our boutique.',
      },
    ],
  },
  'returns-policy': {
    eyebrow: 'Legal & Care',
    title: 'Returns Policy',
    lead: 'Editable policy placeholder for returns, condition verification, and bespoke exclusions.',
    sections: [
      {
        heading: 'Approved Policy Slot',
        body: 'Replace this placeholder with your final commercial return window, inspection criteria, and refund/exchange workflow.',
      },
    ],
  },
};

export const InfoPage: React.FC<{ kind: InfoPageKind }> = ({ kind }) => {
  const copy = INFO_COPY[kind];

  return (
    <div className="bg-[#FAF6F0] min-h-[75vh]">
      <div className="border-b border-[#DDD0BE] bg-[#F3ECE1]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 py-3 text-xs text-[#635143] flex items-center gap-2">
          <Link to="/" className="hover:text-[#241914]">Home</Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#241914] font-medium">{copy.title}</span>
        </div>
      </div>

      <div className="max-w-[1000px] mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-10">
        <div className="space-y-3">
          <p className="text-xs uppercase tracking-[0.16em] text-[#635143]">{copy.eyebrow}</p>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#241914]">{copy.title}</h1>
          <p className="text-base sm:text-lg text-[#635143] leading-relaxed">{copy.lead}</p>
        </div>

        {copy.showImage && (
          <div className="aspect-[16/9] bg-[#EFE6D8] border border-[#DDD0BE] overflow-hidden">
            <ResilientImage
              src={MEDIA_PLACEHOLDERS.CRAFTSMANSHIP_IMAGE_PLACEHOLDER}
              alt="RichieGold&Diamonds master craftsmanship"
              loading="eager"
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <div className="space-y-8 border-t border-[#DDD0BE] pt-8">
          {copy.sections.map((sec) => (
            <section key={sec.heading} className="space-y-2">
              <h2 className="font-serif text-2xl text-[#241914]">{sec.heading}</h2>
              <p className="text-sm sm:text-base text-[#635143] leading-relaxed">{sec.body}</p>
            </section>
          ))}
        </div>

        <div className="bg-[#F3ECE1] border border-[#DDD0BE] p-6 flex flex-wrap items-center justify-between gap-4">
          <div className="text-sm text-[#635143]">
            Questions? Reach our Dubai concierge at <strong className="text-[#241914]">{SITE_CONFIG.phoneDisplay}</strong>.
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 bg-[#241914] text-[#FAF6F0] text-xs uppercase tracking-[0.14em]"
            >
              WhatsApp Concierge
            </a>
            <Link
              to="/collections/all"
              className="px-5 py-2.5 border border-[#241914] text-[#241914] text-xs uppercase tracking-[0.14em]"
            >
              Explore Collections
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
