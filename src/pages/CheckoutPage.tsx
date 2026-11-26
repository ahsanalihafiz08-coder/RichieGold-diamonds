import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Lock, MessageCircle, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG, getWhatsAppUrl } from '../config/siteConfig';
import { useStore } from '../context/StoreContext';
import { ResilientImage } from '../components/ResilientImage';

type StepNumber = 1 | 2 | 3 | 4;

export const CheckoutPage: React.FC = () => {
  const { cart, cartSubtotalAED, getProductById, clearCart, formatPrice, tr } = useStore();
  const [step, setStep] = useState<StepNumber>(1);
  const [demoOrderRef, setDemoOrderRef] = useState<string | null>(null);

  const [customer, setCustomer] = useState({
    fullName: '',
    email: '',
    phone: '',
  });

  const [delivery, setDelivery] = useState({
    address: '',
    city: 'Dubai',
    postalCode: '',
    instructions: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateStep1 = () => {
    const next: Record<string, string> = {};
    if (!customer.fullName.trim()) next.fullName = 'Full name is required.';
    if (!customer.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email)) {
      next.email = 'Valid email is required.';
    }
    if (!customer.phone.trim() || customer.phone.trim().length < 7) {
      next.phone = 'Valid phone / WhatsApp number is required.';
    }
    setErrors(next);
    if (Object.keys(next).length === 0) setStep(2);
  };

  const validateStep2 = () => {
    const next: Record<string, string> = {};
    if (!delivery.address.trim()) next.address = 'UAE delivery street address is required.';
    if (!delivery.city.trim()) next.city = 'City / Emirate is required.';
    setErrors(next);
    if (Object.keys(next).length === 0) setStep(3);
  };

  const handleConfirmDemoOrder = () => {
    const ref = `RGD-DEMO-${Math.floor(100000 + Math.random() * 900000)}`;
    setDemoOrderRef(ref);
    clearCart();
  };

  if (demoOrderRef) {
    const orderWhatsAppText = `Hello RichieGold&Diamonds, I have placed a Demo Order Enquiry (${demoOrderRef}) for ${customer.fullName} in ${delivery.city}. Please assist with live confirmation and payment arrangements.`;

    return (
      <div className="bg-[#FAF6F0] min-h-[75vh] py-14 px-4 sm:px-6">
        <div className="max-w-2xl mx-auto bg-[#F3ECE1] border border-[#DDD0BE] p-8 sm:p-10 space-y-6">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-7 h-7 text-[#241914] shrink-0 mt-0.5" />
            <div className="space-y-1.5">
              <p className="text-xs uppercase tracking-[0.14em] text-[#635143]">
                Demo Checkout Confirmation · {demoOrderRef}
              </p>
              <h1 className="font-serif text-3xl text-[#241914]">
                Demo Order Request Recorded
              </h1>
              <p className="text-sm text-[#635143] leading-relaxed">
                No real payment has been charged because a live payment provider is not yet connected. To finalise this order with our Dubai boutique team, please connect via WhatsApp or phone.
              </p>
            </div>
          </div>

          <div className="bg-[#FAF6F0] border border-[#DDD0BE] p-5 text-sm space-y-1.5 text-[#635143]">
            <p><strong className="text-[#241914]">Customer:</strong> {customer.fullName} ({customer.phone})</p>
            <p><strong className="text-[#241914]">Delivery:</strong> {delivery.address}, {delivery.city}</p>
            <p><strong className="text-[#241914]">Status:</strong> Awaiting live payment &amp; boutique verification</p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={getWhatsAppUrl(orderWhatsAppText)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#241914] text-[#FAF6F0] text-xs font-medium tracking-[0.14em] uppercase hover:bg-[#382820]"
            >
              <MessageCircle className="w-4 h-4" />
              Confirm via WhatsApp
            </a>
            <Link
              to="/collections/all"
              className="px-6 py-3.5 border border-[#241914] text-[#241914] text-xs font-medium tracking-[0.14em] uppercase hover:bg-[#EBE0D0]"
            >
              Continue Browsing
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="bg-[#FAF6F0] min-h-[70vh] py-16 px-4 text-center">
        <div className="max-w-md mx-auto bg-[#F3ECE1] border border-[#DDD0BE] p-8 space-y-4">
          <h1 className="font-serif text-3xl text-[#241914]">Your bag is empty</h1>
          <p className="text-sm text-[#635143]">
            Add a piece to your shopping bag before proceeding to checkout.
          </p>
          <Link
            to="/collections/all"
            className="inline-block px-7 py-3.5 bg-[#241914] text-[#FAF6F0] text-xs font-medium tracking-[0.16em] uppercase hover:bg-[#382820]"
          >
            Explore Collections
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF6F0] min-h-screen py-10 sm:py-14">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 space-y-8">
        {/* Header & Stepper */}
        <div className="space-y-4 border-b border-[#DDD0BE] pb-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h1 className="font-serif text-3xl sm:text-4xl text-[#241914]">Checkout</h1>
            <span className="text-xs uppercase tracking-[0.14em] text-[#635143]">
              Demo Mode · Payment Integration Ready
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
            {[
              { num: 1 as StepNumber, label: '01. Customer Details' },
              { num: 2 as StepNumber, label: '02. Delivery Details' },
              { num: 3 as StepNumber, label: '03. Order Summary' },
              { num: 4 as StepNumber, label: '04. Payment (Demo)' },
            ].map((item) => (
              <button
                key={item.num}
                type="button"
                onClick={() => {
                  if (item.num < step) setStep(item.num);
                }}
                className={`py-2.5 px-3 text-left border transition-colors ${
                  step === item.num
                    ? 'bg-[#241914] text-[#FAF6F0] border-[#241914]'
                    : step > item.num
                    ? 'bg-[#EBE0D0] text-[#241914] border-[#DDD0BE]'
                    : 'bg-[#F3ECE1] text-[#8B7765] border-[#DDD0BE] cursor-default'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Multi-Step Form */}
          <div className="lg:col-span-7 bg-[#F3ECE1] border border-[#DDD0BE] p-6 sm:p-8 space-y-6">
            {step === 1 && (
              <div className="space-y-4">
                <h2 className="font-serif text-2xl text-[#241914]">
                  Step 1 — Customer Details
                </h2>
                <div>
                  <label className="block text-xs uppercase tracking-[0.1em] text-[#241914] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={customer.fullName}
                    onChange={(e) => setCustomer({ ...customer, fullName: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#FAF6F0] border border-[#DDD0BE] text-sm focus:outline-none focus:border-[#241914]"
                  />
                  {errors.fullName && <p className="text-xs text-[#7D2E2E] mt-1">{errors.fullName}</p>}
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-[0.1em] text-[#241914] mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={customer.email}
                    onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#FAF6F0] border border-[#DDD0BE] text-sm focus:outline-none focus:border-[#241914]"
                  />
                  {errors.email && <p className="text-xs text-[#7D2E2E] mt-1">{errors.email}</p>}
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-[0.1em] text-[#241914] mb-1.5">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    value={customer.phone}
                    onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                    placeholder="+971 50 ..."
                    className="w-full px-3.5 py-2.5 bg-[#FAF6F0] border border-[#DDD0BE] text-sm focus:outline-none focus:border-[#241914]"
                  />
                  {errors.phone && <p className="text-xs text-[#7D2E2E] mt-1">{errors.phone}</p>}
                </div>
                <button
                  type="button"
                  onClick={validateStep1}
                  className="px-7 py-3.5 bg-[#241914] text-[#FAF6F0] text-xs font-medium tracking-[0.14em] uppercase hover:bg-[#382820]"
                >
                  Continue to Delivery
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <h2 className="font-serif text-2xl text-[#241914]">
                  Step 2 — Delivery Details (UAE)
                </h2>
                <div>
                  <label className="block text-xs uppercase tracking-[0.1em] text-[#241914] mb-1.5">
                    UAE Street Address *
                  </label>
                  <input
                    type="text"
                    value={delivery.address}
                    onChange={(e) => setDelivery({ ...delivery, address: e.target.value })}
                    placeholder="Villa / Building, Street, Community"
                    className="w-full px-3.5 py-2.5 bg-[#FAF6F0] border border-[#DDD0BE] text-sm focus:outline-none focus:border-[#241914]"
                  />
                  {errors.address && <p className="text-xs text-[#7D2E2E] mt-1">{errors.address}</p>}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-[0.1em] text-[#241914] mb-1.5">
                      City / Emirate *
                    </label>
                    <select
                      value={delivery.city}
                      onChange={(e) => setDelivery({ ...delivery, city: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-[#FAF6F0] border border-[#DDD0BE] text-sm focus:outline-none focus:border-[#241914]"
                    >
                      <option>Dubai</option>
                      <option>Abu Dhabi</option>
                      <option>Sharjah</option>
                      <option>Ajman</option>
                      <option>Ras Al Khaimah</option>
                      <option>Fujairah</option>
                      <option>Umm Al Quwain</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-[0.1em] text-[#241914] mb-1.5">
                      Postal Code (If Applicable)
                    </label>
                    <input
                      type="text"
                      value={delivery.postalCode}
                      onChange={(e) => setDelivery({ ...delivery, postalCode: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-[#FAF6F0] border border-[#DDD0BE] text-sm focus:outline-none focus:border-[#241914]"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-[0.1em] text-[#241914] mb-1.5">
                    Delivery Instructions
                  </label>
                  <textarea
                    rows={2}
                    value={delivery.instructions}
                    onChange={(e) => setDelivery({ ...delivery, instructions: e.target.value })}
                    placeholder="Preferred courier window or concierge notes..."
                    className="w-full px-3.5 py-2.5 bg-[#FAF6F0] border border-[#DDD0BE] text-sm focus:outline-none focus:border-[#241914]"
                  />
                </div>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="px-6 py-3.5 border border-[#241914] text-[#241914] text-xs font-medium tracking-[0.14em] uppercase"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={validateStep2}
                    className="px-7 py-3.5 bg-[#241914] text-[#FAF6F0] text-xs font-medium tracking-[0.14em] uppercase hover:bg-[#382820]"
                  >
                    Review Order Summary
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-5">
                <h2 className="font-serif text-2xl text-[#241914]">
                  Step 3 — Order Summary
                </h2>
                <div className="bg-[#FAF6F0] border border-[#DDD0BE] p-4 text-sm space-y-1 text-[#635143]">
                  <p><strong className="text-[#241914]">Recipient:</strong> {customer.fullName} · {customer.email} · {customer.phone}</p>
                  <p><strong className="text-[#241914]">Address:</strong> {delivery.address}, {delivery.city} {delivery.postalCode}</p>
                  {delivery.instructions && (
                    <p><strong className="text-[#241914]">Notes:</strong> {delivery.instructions}</p>
                  )}
                </div>

                <div className="divide-y divide-[#DDD0BE]">
                  {cart.map((item) => {
                    const product = getProductById(item.productId);
                    if (!product) return null;
                    return (
                      <div key={item.key} className="py-3 flex items-center justify-between gap-4 text-sm">
                        <div>
                          <p className="font-serif text-lg text-[#241914]">{product.name}</p>
                          <p className="text-xs text-[#635143]">
                            {item.metal} {product.isRing ? `· Size ${item.ringSize}` : ''} · Qty {item.quantity}
                          </p>
                        </div>
                        <span className="font-semibold tabular-nums">
                          {formatPrice(product.priceAED * item.quantity)}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="px-6 py-3.5 border border-[#241914] text-[#241914] text-xs font-medium tracking-[0.14em] uppercase"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(4)}
                    className="px-7 py-3.5 bg-[#241914] text-[#FAF6F0] text-xs font-medium tracking-[0.14em] uppercase hover:bg-[#382820]"
                  >
                    Continue to Payment
                  </button>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-5">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.12em] text-[#635143]">
                  <Lock className="w-4 h-4 text-[#241914]" />
                  <span>Payment Integration-Ready Interface</span>
                </div>
                <h2 className="font-serif text-2xl text-[#241914]">
                  Step 4 — Checkout Demo Mode
                </h2>

                <div className="bg-[#FAF6F0] border border-[#DDD0BE] p-5 space-y-3 text-sm text-[#635143]">
                  <p className="text-[#241914] font-medium">
                    {SITE_CONFIG.paymentConfig.providerName}
                  </p>
                  <p className="leading-relaxed">
                    No live payment gateway is connected in this environment, so no card details are collected and no real payment is processed. Submitting below creates a clearly labelled demonstration order confirmation that you can forward directly to our Dubai concierge via WhatsApp.
                  </p>
                  <div className="pt-2 flex flex-wrap gap-2 text-xs">
                    <span className="text-[#241914] font-medium">Ready for provider integration:</span>
                    <span>{SITE_CONFIG.paymentConfig.plannedMethodsPlaceholder.join(' · ')}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="px-6 py-3.5 border border-[#241914] text-[#241914] text-xs font-medium tracking-[0.14em] uppercase"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={handleConfirmDemoOrder}
                    className="px-7 py-3.5 bg-[#241914] text-[#FAF6F0] text-xs font-medium tracking-[0.14em] uppercase hover:bg-[#382820]"
                  >
                    Confirm Demo Order ({formatPrice(cartSubtotalAED)})
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Summary Sidebar */}
          <aside className="lg:col-span-5 bg-[#F3ECE1] border border-[#DDD0BE] p-6 space-y-5">
            <h2 className="font-serif text-2xl text-[#241914] border-b border-[#DDD0BE] pb-3">
              Bag Summary
            </h2>
            <ul className="space-y-4">
              {cart.map((item) => {
                const product = getProductById(item.productId);
                if (!product) return null;
                return (
                  <li key={item.key} className="flex gap-3 items-center">
                    <div className="w-16 h-16 bg-[#EBE0D0] border border-[#DDD0BE] shrink-0 overflow-hidden">
                      <ResilientImage
                        src={product.mainImage}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-serif text-base text-[#241914] truncate">{product.name}</p>
                      <p className="text-xs text-[#635143]">
                        {item.metal} {product.isRing ? `· Size ${item.ringSize}` : ''} · Qty {item.quantity}
                      </p>
                    </div>
                    <span className="text-sm font-medium tabular-nums">
                      {formatPrice(product.priceAED * item.quantity)}
                    </span>
                  </li>
                );
              })}
            </ul>

            <div className="pt-4 border-t border-[#DDD0BE] space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-[#635143]">{tr('Subtotal')}</span>
                <span className="tabular-nums font-medium">{formatPrice(cartSubtotalAED)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#635143]">UAE Insured Delivery</span>
                <span className="text-[#241914]">Complimentary</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-[#DDD0BE] text-base font-semibold">
                <span>Total (Demo)</span>
                <span className="tabular-nums">{formatPrice(cartSubtotalAED)}</span>
              </div>
            </div>

            <div className="flex items-start gap-2 text-xs text-[#635143] pt-1">
              <ShieldCheck className="w-4 h-4 text-[#241914] shrink-0 mt-0.5" />
              <span>{SITE_CONFIG.defaultDeliveryEstimate}</span>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
