import React, { useState } from 'react';
import { CheckCircle2, MessageCircle } from 'lucide-react';
import { SITE_CONFIG, getWhatsAppUrl } from '../config/siteConfig';

interface FormState {
  fullName: string;
  email: string;
  whatsapp: string;
  jewelleryType: string;
  originPreference: string;
  preferredMetal: string;
  budgetRange: string;
  designDescription: string;
  preferredDate: string;
  additionalMessage: string;
}

const INITIAL_FORM: FormState = {
  fullName: '',
  email: '',
  whatsapp: '',
  jewelleryType: 'Engagement Ring',
  originPreference: 'Natural Diamond',
  preferredMetal: '18k Yellow Gold',
  budgetRange: 'AED 10,000 – 20,000',
  designDescription: '',
  preferredDate: '',
  additionalMessage: '',
};

interface AppointmentFormProps {
  defaultNotes?: string;
}

export const AppointmentForm: React.FC<AppointmentFormProps> = ({ defaultNotes = '' }) => {
  const [form, setForm] = useState<FormState>({
    ...INITIAL_FORM,
    designDescription: defaultNotes,
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.fullName.trim()) nextErrors.fullName = 'Please enter your full name.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.whatsapp.trim() || form.whatsapp.trim().length < 7) {
      nextErrors.whatsapp = 'Please enter a valid phone or WhatsApp number.';
    }
    if (!form.designDescription.trim()) {
      nextErrors.designDescription = 'Please share a brief description of your desired piece.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const refId = `RGD-DEMO-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(refId);
  };

  if (submittedRef) {
    const whatsappSummary = `Hello RichieGold&Diamonds, I submitted an appointment enquiry (${submittedRef}). Name: ${form.fullName}, Type: ${form.jewelleryType}, Preference: ${form.originPreference}, Metal: ${form.preferredMetal}, Budget: ${form.budgetRange}. Design notes: ${form.designDescription}`;

    return (
      <div className="bg-[#F3ECE1] border border-[#DDD0BE] p-6 sm:p-8 space-y-4">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-[#241914] shrink-0 mt-0.5" />
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#635143]">
              Demo Enquiry Recorded · {submittedRef}
            </p>
            <h3 className="font-serif text-2xl text-[#241914]">
              Thank you, {form.fullName}
            </h3>
            <p className="text-sm text-[#635143] leading-relaxed">
              This storefront is currently running in demonstration mode without a live CRM/email backend connected. To send your enquiry directly to our Dubai boutique team right now, forward your request via WhatsApp or call {SITE_CONFIG.phoneDisplay}.
            </p>
          </div>
        </div>

        <div className="bg-[#FAF6F0] border border-[#DDD0BE] p-4 text-xs text-[#635143] grid grid-cols-1 sm:grid-cols-2 gap-2">
          <div><strong className="text-[#241914]">Piece:</strong> {form.jewelleryType}</div>
          <div><strong className="text-[#241914]">Origin:</strong> {form.originPreference}</div>
          <div><strong className="text-[#241914]">Metal:</strong> {form.preferredMetal}</div>
          <div><strong className="text-[#241914]">Budget:</strong> {form.budgetRange}</div>
          {form.preferredDate && (
            <div className="sm:col-span-2">
              <strong className="text-[#241914]">Preferred Date:</strong> {form.preferredDate}
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          <a
            href={getWhatsAppUrl(whatsappSummary)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 bg-[#241914] text-[#FAF6F0] text-xs font-medium tracking-[0.14em] uppercase hover:bg-[#382820] transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            Send via WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmittedRef(null);
              setForm(INITIAL_FORM);
            }}
            className="px-5 py-3 border border-[#241914] text-[#241914] text-xs font-medium tracking-[0.14em] uppercase hover:bg-[#EBE0D0] transition-colors"
          >
            Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="bg-[#F3ECE1] border border-[#DDD0BE] rounded-2xl p-6 sm:p-8 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#DDD0BE]">
        <div>
          <h3 className="font-serif text-2xl text-[#241914]">
            Request a Private Consultation
          </h3>
          <p className="text-xs text-[#635143] mt-0.5">
            Demo submission mode — direct WhatsApp dispatch available after validation.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-medium uppercase tracking-[0.1em] text-[#241914] mb-1.5">
            Full Name *
          </label>
          <input
            type="text"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            placeholder="Your full name"
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF6F0] border border-[#DDD0BE] text-sm text-[#241914] focus:outline-none focus:border-[#241914]"
          />
          {errors.fullName && <p className="text-xs text-[#7D2E2E] mt-1">{errors.fullName}</p>}
        </div>

        <div>
          <label className="block text-xs font-medium uppercase tracking-[0.1em] text-[#241914] mb-1.5">
            Email Address *
          </label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="name@example.com"
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF6F0] border border-[#DDD0BE] text-sm text-[#241914] focus:outline-none focus:border-[#241914]"
          />
          {errors.email && <p className="text-xs text-[#7D2E2E] mt-1">{errors.email}</p>}
        </div>

        <div>
          <label className="block text-xs font-medium uppercase tracking-[0.1em] text-[#241914] mb-1.5">
            WhatsApp Number *
          </label>
          <input
            type="tel"
            value={form.whatsapp}
            onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
            placeholder="+971 50 ..."
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF6F0] border border-[#DDD0BE] text-sm text-[#241914] focus:outline-none focus:border-[#241914]"
          />
          {errors.whatsapp && <p className="text-xs text-[#7D2E2E] mt-1">{errors.whatsapp}</p>}
        </div>

        <div>
          <label className="block text-xs font-medium uppercase tracking-[0.1em] text-[#241914] mb-1.5">
            Jewellery Type
          </label>
          <select
            value={form.jewelleryType}
            onChange={(e) => setForm({ ...form, jewelleryType: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF6F0] border border-[#DDD0BE] text-sm text-[#241914] focus:outline-none focus:border-[#241914]"
          >
            <option>Engagement Ring</option>
            <option>Wedding / Eternity Band</option>
            <option>Bespoke Ring</option>
            <option>Diamond Pendant</option>
            <option>Diamond Earrings</option>
            <option>Diamond Bracelet</option>
            <option>Other Fine Jewellery</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium uppercase tracking-[0.1em] text-[#241914] mb-1.5">
            Natural / Lab Grown Preference
          </label>
          <select
            value={form.originPreference}
            onChange={(e) => setForm({ ...form, originPreference: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF6F0] border border-[#DDD0BE] text-sm text-[#241914] focus:outline-none focus:border-[#241914]"
          >
            <option>Natural Diamond</option>
            <option>Lab-Grown Diamond</option>
            <option>Open to Comparing Both</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium uppercase tracking-[0.1em] text-[#241914] mb-1.5">
            Preferred Metal
          </label>
          <select
            value={form.preferredMetal}
            onChange={(e) => setForm({ ...form, preferredMetal: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF6F0] border border-[#DDD0BE] text-sm text-[#241914] focus:outline-none focus:border-[#241914]"
          >
            <option>18k Yellow Gold</option>
            <option>18k Rose Gold</option>
            <option>18k White Gold</option>
            <option>950 Platinum</option>
            <option>Undecided</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium uppercase tracking-[0.1em] text-[#241914] mb-1.5">
            Budget Range (AED)
          </label>
          <select
            value={form.budgetRange}
            onChange={(e) => setForm({ ...form, budgetRange: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF6F0] border border-[#DDD0BE] text-sm text-[#241914] focus:outline-none focus:border-[#241914]"
          >
            <option>Under AED 5,000</option>
            <option>AED 5,000 – 10,000</option>
            <option>AED 10,000 – 20,000</option>
            <option>AED 20,000 – 40,000</option>
            <option>AED 40,000+</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium uppercase tracking-[0.1em] text-[#241914] mb-1.5">
            Preferred Appointment Date
          </label>
          <input
            type="date"
            value={form.preferredDate}
            onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF6F0] border border-[#DDD0BE] text-sm text-[#241914] focus:outline-none focus:border-[#241914]"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium uppercase tracking-[0.1em] text-[#241914] mb-1.5">
          Description of Desired Design *
        </label>
        <textarea
          rows={3}
          value={form.designDescription}
          onChange={(e) => setForm({ ...form, designDescription: e.target.value })}
          placeholder="Share preferred diamond cut, carat range, setting inspiration, or occasion..."
          className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF6F0] border border-[#DDD0BE] text-sm text-[#241914] focus:outline-none focus:border-[#241914]"
        />
        {errors.designDescription && (
          <p className="text-xs text-[#7D2E2E] mt-1">{errors.designDescription}</p>
        )}
      </div>

      <div>
        <label className="block text-xs font-medium uppercase tracking-[0.1em] text-[#241914] mb-1.5">
          Additional Message
        </label>
        <textarea
          rows={2}
          value={form.additionalMessage}
          onChange={(e) => setForm({ ...form, additionalMessage: e.target.value })}
          placeholder="Any timing notes, ring size guidance, or questions..."
          className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF6F0] border border-[#DDD0BE] text-sm text-[#241914] focus:outline-none focus:border-[#241914]"
        />
      </div>

      <button
        type="submit"
        className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#241914] text-[#FAF6F0] text-xs font-medium tracking-[0.14em] uppercase hover:bg-[#382820] active:scale-95 transition-all"
      >
        Start Your Bespoke Journey
      </button>
    </form>
  );
};
