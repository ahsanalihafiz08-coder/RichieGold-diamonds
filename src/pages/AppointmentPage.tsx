import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AppointmentForm } from '../components/AppointmentForm';

const STEPS = [
  {
    step: 'STEP 01',
    title: 'Personal Consultation',
    description:
      'Discuss your ideas, preferred style, budget, gemstone and design requirements.',
  },
  {
    step: 'STEP 02',
    title: '3D CAD Design',
    description:
      'Explore your proposed design through detailed visual concepts and approve the final direction.',
  },
  {
    step: 'STEP 03',
    title: 'Handcrafted Creation',
    description:
      'Your bespoke jewellery design moves into the creation process in Dubai.',
  },
  {
    step: 'STEP 04',
    title: 'Final Presentation',
    description:
      'Receive your finished piece with appropriate documentation, packaging and care guidance.',
  },
];

export const AppointmentPage: React.FC<{ isBespoke?: boolean }> = ({ isBespoke = false }) => {
  const [searchParams] = useSearchParams();
  const productQuery = searchParams.get('product');
  const defaultNotes = productQuery
    ? `I would like to book an appointment regarding: ${productQuery}`
    : '';

  return (
    <div className="bg-[#FAF6F0] min-h-screen">
      <div className="border-b border-[#DDD0BE] bg-[#F3ECE1]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-3 text-xs text-[#635143] flex items-center gap-2">
          <Link to="/" className="hover:text-[#241914]">Home</Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#241914] font-medium">
            {isBespoke ? 'Bespoke Jewellery' : 'Book an Appointment'}
          </span>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16 space-y-12">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs uppercase tracking-[0.16em] text-[#635143]">
            Dubai Private Atelier
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#241914] text-balance">
            One of a Kind. Made for You.
          </h1>
          <p className="text-base text-[#635143] leading-relaxed">
            Bring your vision to life with a personalised jewellery experience, thoughtfully guided from the first conversation to the finished creation.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {STEPS.map((item) => (
            <div key={item.step} className="bg-[#F6F0E6] border border-[#DDD0BE] p-6 space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8B7765]">
                {item.step}
              </p>
              <h2 className="font-serif text-2xl text-[#241914]">{item.title}</h2>
              <p className="text-sm text-[#635143] leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>

        <AppointmentForm defaultNotes={defaultNotes} />
      </div>
    </div>
  );
};
