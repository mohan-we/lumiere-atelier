import React, { useState } from 'react';
import { X, Trash2, ShoppingBag, ArrowRight, Sparkles, Tag, ShieldCheck, Check } from 'lucide-react';
import { CartItem, Currency } from '../types';
import { formatPrice } from '../utils/currency';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, newQty: number) => void;
  onRemoveItem: (id: string) => void;
  currency: Currency;
  onProceedToCheckout: (discountAmount: number, promoCode: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  currency,
  onProceedToCheckout
}) => {
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<{ code: string; percent: number } | null>({
    code: 'LUMIERE20',
    percent: 20
  });
  const [promoError, setPromoError] = useState('');

  if (!isOpen) return null;

  const rawSubtotal = cartItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const discountAmount = appliedPromo ? Math.round((rawSubtotal * appliedPromo.percent) / 100) : 0;
  const finalTotal = Math.max(0, rawSubtotal - discountAmount);

  const freeShippingThreshold = 1000;
  const freeShippingProgress = Math.min(100, Math.round((rawSubtotal / freeShippingThreshold) * 100));

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    setPromoError('');
    const code = promoInput.trim().toUpperCase();
    if (code === 'LUMIERE20') {
      setAppliedPromo({ code: 'LUMIERE20', percent: 20 });
      setPromoInput('');
    } else if (code === 'VOGUE10') {
      setAppliedPromo({ code: 'VOGUE10', percent: 10 });
      setPromoInput('');
    } else {
      setPromoError('Invalid promotion code. Try LUMIERE20');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#0F0F0F] border-l border-white/10 flex flex-col justify-between shadow-2xl">
          
          {/* Header */}
          <div className="p-6 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <ShoppingBag className="w-5 h-5 text-[#C5A059]" />
              <h3 className="font-cinzel text-lg font-bold text-white tracking-wider">
                YOUR ATELIER BAG
              </h3>
              <span className="px-2 py-0.5 rounded-full bg-[#C5A059]/20 text-[#DFC283] text-xs font-mono">
                {cartItems.length}
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-white rounded-full hover:bg-white/5 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Complimentary Shipping Progress Bar */}
          <div className="bg-[#141414] px-6 py-3 border-b border-white/10">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="text-gray-300">
                {rawSubtotal >= freeShippingThreshold ? (
                  <span className="text-emerald-400 font-semibold flex items-center gap-1">
                    <Check className="w-3.5 h-3.5" />
                    Complimentary Worldwide Courier Unlocked
                  </span>
                ) : (
                  <span>
                    Add {formatPrice(freeShippingThreshold - rawSubtotal, currency)} more for Free Express Courier
                  </span>
                )}
              </span>
              <span className="font-mono text-[#DFC283] font-semibold">{freeShippingProgress}%</span>
            </div>
            <div className="w-full h-1.5 bg-[#222222] rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#C5A059] to-[#D4AF37] rounded-full transition-all duration-500"
                style={{ width: `${freeShippingProgress}%` }}
              />
            </div>
          </div>

          {/* Item List Scroll Area */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cartItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-16 h-16 rounded-full bg-[#141414] flex items-center justify-center text-gray-500 mb-4 border border-white/10">
                  <ShoppingBag className="w-8 h-8 text-[#C5A059]" />
                </div>
                <h4 className="font-cinzel text-base font-bold text-white mb-1">Your bag is empty</h4>
                <p className="text-xs text-gray-400 max-w-xs mb-6 font-sans">
                  Explore our Haute Couture autumn collection or customize a bespoke tailored garment.
                </p>
                <button
                  onClick={onClose}
                  className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#C5A059] via-[#D4AF37] to-[#B38E46] text-black text-xs font-bold tracking-wider uppercase hover:brightness-110 transition-all shadow-md shadow-[#C5A059]/20"
                >
                  Explore Collection
                </button>
              </div>
            ) : (
              cartItems.map((item) => (
                <div
                  key={item.id}
                  className="p-4 rounded-2xl bg-[#141414] border border-white/10 flex gap-4 relative"
                >
                  {/* Thumbnail */}
                  <div className="w-20 h-24 rounded-xl overflow-hidden bg-[#0A0A0A] border border-white/10 flex-shrink-0">
                    <img
                      src={
                        item.isBespoke
                          ? item.bespokeConfig?.fabric.textureUrl ||
                            'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=300&auto=format&fit=crop'
                          : item.product?.images[0] ||
                            'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=300&auto=format&fit=crop'
                      }
                      alt={item.customTitle || item.product?.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>

                  {/* Info */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      {item.isBespoke && (
                        <span className="px-2 py-0.5 rounded bg-[#C5A059]/20 text-[#DFC283] text-[9px] font-bold font-mono uppercase tracking-wider block mb-1">
                          ★ BESPOKE COMMISSION
                        </span>
                      )}
                      <h4 className="font-cinzel text-xs font-bold text-white line-clamp-1">
                        {item.customTitle || item.product?.name}
                      </h4>
                      <p className="text-[11px] text-gray-400 mt-0.5">
                        Size: <span className="text-[#DFC283]">{item.selectedSize}</span>
                        {item.selectedColor && (
                          <span className="ml-2">
                            • Color: <span className="text-[#DFC283]">{item.selectedColor}</span>
                          </span>
                        )}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-white/10">
                      {/* Quantity Selector */}
                      <div className="flex items-center rounded-lg bg-[#0A0A0A] border border-white/10 px-2 py-0.5">
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                          className="text-gray-400 hover:text-white text-xs px-1"
                        >
                          -
                        </button>
                        <span className="px-2 text-xs font-mono font-bold text-white">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          className="text-gray-400 hover:text-white text-xs px-1"
                        >
                          +
                        </button>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="font-mono text-sm font-bold text-[#DFC283]">
                          {formatPrice(item.unitPrice * item.quantity, currency)}
                        </span>
                        <button
                          onClick={() => onRemoveItem(item.id)}
                          className="text-gray-500 hover:text-rose-400 transition-colors p-1"
                          title="Remove"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer & Checkout Area */}
          {cartItems.length > 0 && (
            <div className="p-6 bg-[#141414] border-t border-white/10 space-y-4">
              
              {/* Promo Code Form */}
              <form onSubmit={handleApplyPromo} className="flex items-center gap-2">
                <div className="relative flex-1">
                  <Tag className="w-3.5 h-3.5 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Promo Code (e.g. LUMIERE20)"
                    className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#0A0A0A] border border-white/10 text-xs text-white uppercase placeholder:normal-case focus:outline-none focus:border-[#C5A059] font-mono"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#1C1A14] hover:bg-[#252219] text-[#DFC283] border border-[#C5A059]/30 text-xs font-semibold tracking-wider uppercase transition-colors"
                >
                  Apply
                </button>
              </form>

              {promoError && <p className="text-[11px] text-rose-400">{promoError}</p>}

              {/* Price Breakdown */}
              <div className="space-y-1.5 text-xs">
                <div className="flex items-center justify-between text-gray-400">
                  <span>Subtotal</span>
                  <span className="font-mono text-gray-200">{formatPrice(rawSubtotal, currency)}</span>
                </div>

                {appliedPromo && (
                  <div className="flex items-center justify-between text-emerald-400">
                    <span className="flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      Promo ({appliedPromo.code} -{appliedPromo.percent}%)
                    </span>
                    <span className="font-mono">-{formatPrice(discountAmount, currency)}</span>
                  </div>
                )}

                <div className="flex items-center justify-between text-gray-400">
                  <span>Global Express Courier</span>
                  <span className="text-emerald-400 font-semibold font-mono">Complimentary</span>
                </div>

                <div className="flex items-center justify-between text-sm font-bold text-white pt-2 border-t border-white/10">
                  <span className="font-cinzel">Total</span>
                  <span className="font-mono text-xl text-[#DFC283]">
                    {formatPrice(finalTotal, currency)}
                  </span>
                </div>
              </div>

              {/* Checkout CTA */}
              <button
                onClick={() => onProceedToCheckout(discountAmount, appliedPromo?.code || '')}
                className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-[#C5A059] via-[#D4AF37] to-[#B38E46] text-black font-bold text-xs tracking-[0.2em] uppercase hover:brightness-110 shadow-xl shadow-[#C5A059]/20 transition-all flex items-center justify-center gap-2"
              >
                <span>Proceed to Luxury Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center gap-2 text-[10px] text-gray-400 font-mono text-center">
                <ShieldCheck className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>256-BIT ENCRYPTED ATELIER COMMERCE</span>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
