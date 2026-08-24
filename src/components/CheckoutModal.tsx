import React, { useState } from 'react';
import { X, Check, ShieldCheck, Sparkles, Truck, Gift, CreditCard, Lock, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';
import { CartItem, Currency } from '../types';
import { formatPrice } from '../utils/currency';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  currency: Currency;
  discountAmount: number;
  promoCode: string;
  onOrderSuccess: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cartItems,
  currency,
  discountAmount,
  promoCode,
  onOrderSuccess
}) => {
  const [step, setStep] = useState<'form' | 'success'>('form');
  const [formData, setFormData] = useState({
    name: 'Eleanor Vance',
    email: 'eleanor.vance@vogue-atelier.com',
    address: '742 Evergreen Terrace / 14 Rue du Faubourg Saint-Honoré',
    city: 'Paris',
    country: 'France',
    giftPackaging: true,
    giftMessage: 'With deepest admiration and elegance.'
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderId, setOrderId] = useState('');

  if (!isOpen) return null;

  const rawSubtotal = cartItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const packagingFee = formData.giftPackaging ? 0 : 0; // Complimentary luxury packaging
  const finalTotal = Math.max(0, rawSubtotal - discountAmount + packagingFee);

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      const generatedId = `LUM-${Math.floor(100000 + Math.random() * 900000)}-PARIS`;
      setOrderId(generatedId);
      setStep('success');

      confetti({
        particleCount: 120,
        spread: 90,
        origin: { y: 0.5 },
        colors: ['#c5a059', '#ffffff', '#111111', '#c8868a']
      });
      onOrderSuccess();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-[#0F0F0F] border border-white/10 rounded-3xl overflow-hidden shadow-2xl my-8">
        
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-30 p-2.5 rounded-full bg-black/60 hover:bg-black text-gray-300 hover:text-white border border-white/10 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {step === 'form' ? (
          <form onSubmit={handleSubmitOrder} className="p-6 sm:p-8">
            
            {/* Header */}
            <div className="mb-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C5A059]/10 border border-[#C5A059]/30 text-[#DFC283] text-xs tracking-widest uppercase mb-2">
                <Lock className="w-3.5 h-3.5" />
                <span>SECURE BESPOKE CHECKOUT</span>
              </div>
              <h2 className="font-cinzel text-2xl sm:text-3xl font-bold text-white">
                COMMISSION & SHIPPING DETAILS
              </h2>
            </div>

            {/* Form Fields */}
            <div className="space-y-4">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs uppercase tracking-wider text-gray-300 block mb-1 font-semibold">
                    Client Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#141414] border border-white/10 text-white text-sm focus:outline-none focus:border-[#C5A059] font-sans"
                  />
                </div>
                <div>
                  <label className="text-xs uppercase tracking-wider text-gray-300 block mb-1 font-semibold">
                    Email for Courier & Fitting Updates
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#141414] border border-white/10 text-white text-sm focus:outline-none focus:border-[#C5A059] font-sans"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs uppercase tracking-wider text-gray-300 block mb-1 font-semibold">
                  Delivery Address / Private Residence
                </label>
                <input
                  type="text"
                  required
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#141414] border border-white/10 text-white text-sm focus:outline-none focus:border-[#C5A059] font-sans"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs uppercase tracking-wider text-gray-300 block mb-1 font-semibold">
                    City
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#141414] border border-white/10 text-white text-sm focus:outline-none focus:border-[#C5A059] font-sans"
                  />
                </div>
                <div>
                  <label className="text-xs uppercase tracking-wider text-gray-300 block mb-1 font-semibold">
                    Country
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#141414] border border-white/10 text-white text-sm focus:outline-none focus:border-[#C5A059] font-sans"
                  />
                </div>
              </div>

              {/* Luxury Packaging Option */}
              <div className="p-4 rounded-2xl bg-[#141414] border border-white/10 flex items-start gap-3">
                <input
                  type="checkbox"
                  id="gift-pack"
                  checked={formData.giftPackaging}
                  onChange={(e) => setFormData({ ...formData, giftPackaging: e.target.checked })}
                  className="mt-1 w-4 h-4 rounded text-[#C5A059] focus:ring-[#C5A059] bg-black border-gray-600"
                />
                <label htmlFor="gift-pack" className="text-xs text-gray-300 cursor-pointer">
                  <span className="font-cinzel text-white font-bold block mb-0.5">
                    Signature Gold-Embossed Keepsake Presentation (Complimentary)
                  </span>
                  Includes our handcrafted wooden wardrobe hanger, lavender cedar sachet, and personalized wax-sealed atelier card.
                </label>
              </div>

              {formData.giftPackaging && (
                <div>
                  <label className="text-xs uppercase tracking-wider text-gray-300 block mb-1 font-semibold">
                    Wax-Sealed Card Message
                  </label>
                  <input
                    type="text"
                    value={formData.giftMessage}
                    onChange={(e) => setFormData({ ...formData, giftMessage: e.target.value })}
                    placeholder="Message to recipient..."
                    className="w-full px-4 py-2 rounded-xl bg-[#141414] border border-white/10 text-white text-xs focus:outline-none focus:border-[#C5A059] font-cormorant text-base italic"
                  />
                </div>
              )}

              {/* Order Summary Strip */}
              <div className="p-4 rounded-2xl bg-[#141414] border border-white/10 flex items-center justify-between">
                <div>
                  <span className="text-xs text-gray-400 block">Total Due Upon Commission</span>
                  <span className="text-xl font-bold font-mono text-[#DFC283]">
                    {formatPrice(finalTotal, currency)}
                  </span>
                </div>
                <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1 font-mono">
                  <Truck className="w-3.5 h-3.5" />
                  Carbon-Neutral Courier
                </span>
              </div>

            </div>

            {/* Submit Button */}
            <div className="mt-8">
              <button
                type="submit"
                disabled={isProcessing}
                className="w-full py-4 px-6 rounded-full bg-gradient-to-r from-[#C5A059] via-[#D4AF37] to-[#B38E46] text-black font-bold text-xs tracking-[0.2em] uppercase hover:brightness-110 shadow-xl shadow-[#C5A059]/20 transition-all flex items-center justify-center gap-2"
              >
                {isProcessing ? (
                  <>
                    <Sparkles className="w-4 h-4 animate-spin" />
                    <span>Engraving & Authorizing Order...</span>
                  </>
                ) : (
                  <>
                    <Lock className="w-4 h-4" />
                    <span>Authorize Atelier Commission • {formatPrice(finalTotal, currency)}</span>
                  </>
                )}
              </button>
            </div>

          </form>
        ) : (
          <div className="p-8 text-center space-y-6 animate-fadeIn">
            <div className="w-20 h-20 rounded-full bg-[#C5A059]/20 text-[#DFC283] border border-[#C5A059]/40 flex items-center justify-center mx-auto animate-bounce">
              <Sparkles className="w-10 h-10" />
            </div>

            <div>
              <span className="text-xs uppercase tracking-widest text-emerald-400 font-mono font-bold block mb-1">
                ORDER COMMISSION CONFIRMED
              </span>
              <h3 className="font-cinzel text-3xl font-bold text-white mb-2">
                MERCI, {formData.name.toUpperCase()}
              </h3>
              <p className="text-xs sm:text-sm text-gray-300 max-w-md mx-auto leading-relaxed">
                Your garments are now entering production in our Paris & Milan ateliers. 
                A dedicated private concierge will contact you at <span className="text-[#DFC283]">{formData.email}</span> with live tailoring status.
              </p>
            </div>

            {/* Tracking Receipt Card */}
            <div className="p-5 rounded-2xl bg-[#141414] border border-white/10 max-w-md mx-auto text-left space-y-2">
              <div className="flex items-center justify-between text-xs border-b border-white/10 pb-2">
                <span className="text-gray-400">Atelier Commission No.</span>
                <span className="font-mono text-[#DFC283] font-bold">{orderId}</span>
              </div>
              <div className="flex items-center justify-between text-xs border-b border-white/10 pb-2">
                <span className="text-gray-400">Delivery Destination</span>
                <span className="text-white font-medium">{formData.city}, {formData.country}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-400">Total Investment</span>
                <span className="font-mono text-[#DFC283] font-bold">{formatPrice(finalTotal, currency)}</span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="px-8 py-3 rounded-full bg-gradient-to-r from-[#C5A059] via-[#D4AF37] to-[#B38E46] text-black font-bold text-xs tracking-wider uppercase hover:brightness-110 shadow-lg shadow-[#C5A059]/20 transition-all"
            >
              Continue Exploring LUMIÈRE
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
