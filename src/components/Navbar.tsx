import React, { useState } from 'react';
import { ShoppingBag, Heart, Sparkles, Sliders, Search, Globe, Menu, X, Compass } from 'lucide-react';
import { Currency } from '../types';
import { CURRENCY_RATES } from '../utils/currency';

interface NavbarProps {
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenCustomizer: () => void;
  onOpenAIStylist: () => void;
  onOpenOutfitBuilder: () => void;
  currency: Currency;
  onCurrencyChange: (c: Currency) => void;
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  onOpenCustomizer,
  onOpenAIStylist,
  onOpenOutfitBuilder,
  currency,
  onCurrencyChange,
  activeSection,
  onNavigate
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCurrencyDropdownOpen, setIsCurrencyDropdownOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#0A0A0A]/90 backdrop-blur-md border-b border-white/10 transition-all">
      {/* Top Luxe Notification Bar */}
      <div className="bg-gradient-to-r from-[#111111] via-[#1F1B12] to-[#111111] text-[#DFC283]/90 text-xs py-1.5 px-4 text-center tracking-widest uppercase border-b border-[#C5A059]/15 flex items-center justify-center gap-2">
        <Sparkles className="w-3.5 h-3.5 text-[#C5A059] animate-pulse" />
        <span>COMPLIMENTARY WORLDWIDE COURIER & BESPOKE TAILORING ON ORDERS OVER $1,000</span>
        <span className="hidden md:inline-block text-[#DFC283] font-semibold">• CODE: LUMIERE20</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Left: Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-8">
            <button
              id="nav-collection"
              onClick={() => onNavigate('collection')}
              className={`text-sm tracking-wider uppercase transition-colors hover:text-[#C5A059] ${
                activeSection === 'collection' ? 'text-[#C5A059] font-medium' : 'text-gray-300'
              }`}
            >
              Collections
            </button>
            <button
              id="nav-lookbook"
              onClick={() => onNavigate('lookbook')}
              className={`text-sm tracking-wider uppercase transition-colors hover:text-[#C5A059] flex items-center gap-1.5 ${
                activeSection === 'lookbook' ? 'text-[#C5A059] font-medium' : 'text-gray-300'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              Moving Lookbook
            </button>
            <button
              id="nav-customizer"
              onClick={onOpenCustomizer}
              className="text-sm tracking-wider uppercase text-[#DFC283] font-medium hover:text-amber-200 flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C5A059]/10 border border-[#C5A059]/30 transition-all hover:bg-[#C5A059]/20"
            >
              <Sliders className="w-3.5 h-3.5" />
              Bespoke Atelier Studio
            </button>
            <button
              id="nav-stylist"
              onClick={onOpenAIStylist}
              className="text-sm tracking-wider uppercase text-gray-300 hover:text-[#C5A059] flex items-center gap-1.5 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
              AI Stylist
            </button>
            <button
              id="nav-outfit-builder"
              onClick={onOpenOutfitBuilder}
              className="text-sm tracking-wider uppercase text-gray-300 hover:text-[#C5A059] flex items-center gap-1.5 transition-colors"
            >
              <Compass className="w-3.5 h-3.5 text-indigo-400" />
              Outfit Builder
            </button>
          </nav>

          {/* Center: Brand Logo */}
          <div className="flex-1 lg:flex-initial text-center lg:text-left">
            <button
              onClick={() => onNavigate('hero')}
              className="group text-left inline-block focus:outline-none"
            >
              <span className="font-cinzel text-2xl sm:text-3xl font-bold tracking-[0.25em] text-white group-hover:text-[#DFC283] transition-colors">
                LUMIÈRE
              </span>
              <span className="block text-[9px] tracking-[0.4em] uppercase text-[#C5A059]/90 -mt-1 text-center font-light">
                Haute Couture Paris
              </span>
            </button>
          </div>

          {/* Right: Currency & Actions */}
          <div className="flex items-center space-x-4 sm:space-x-6">
            
            {/* Currency Selector */}
            <div className="relative">
              <button
                id="currency-switcher-btn"
                onClick={() => setIsCurrencyDropdownOpen(!isCurrencyDropdownOpen)}
                className="flex items-center gap-1 text-xs text-gray-300 hover:text-[#C5A059] transition-colors uppercase tracking-wider py-1 px-2 rounded border border-white/10 bg-[#141414]"
              >
                <Globe className="w-3.5 h-3.5 text-gray-400" />
                <span>{currency}</span>
              </button>

              {isCurrencyDropdownOpen && (
                <div className="absolute right-0 mt-2 w-28 bg-[#141414] border border-white/10 rounded-lg shadow-2xl py-1 z-50">
                  {(Object.keys(CURRENCY_RATES) as Currency[]).map((cur) => (
                    <button
                      key={cur}
                      onClick={() => {
                        onCurrencyChange(cur);
                        setIsCurrencyDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-1.5 text-xs tracking-wider flex items-center justify-between hover:bg-[#1E1E1E] ${
                        currency === cur ? 'text-[#C5A059] font-semibold' : 'text-gray-300'
                      }`}
                    >
                      <span>{cur}</span>
                      <span className="text-gray-500">{CURRENCY_RATES[cur].symbol}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Wishlist Button */}
            <button
              id="wishlist-btn"
              onClick={onOpenWishlist}
              className="relative p-2 text-gray-300 hover:text-[#C5A059] transition-colors"
              title="View Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-rose-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Shopping Bag Button */}
            <button
              id="cart-btn"
              onClick={onOpenCart}
              className="relative p-2 text-gray-300 hover:text-[#C5A059] transition-colors"
              title="Shopping Bag"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-[#C5A059] text-black text-[10px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center animate-bounce">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              id="mobile-menu-btn"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-gray-300 hover:text-white"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-[#0F0F0F] border-b border-white/10 px-4 pt-3 pb-6 space-y-3 animate-fadeIn">
          <button
            onClick={() => {
              onNavigate('collection');
              setIsMobileMenuOpen(false);
            }}
            className="block w-full text-left py-2 text-sm uppercase tracking-wider text-gray-200 hover:text-[#C5A059]"
          >
            Collections
          </button>
          <button
            onClick={() => {
              onNavigate('lookbook');
              setIsMobileMenuOpen(false);
            }}
            className="block w-full text-left py-2 text-sm uppercase tracking-wider text-gray-200 hover:text-[#C5A059] flex items-center gap-2"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
            Moving Lookbook Stories
          </button>
          <button
            onClick={() => {
              onOpenCustomizer();
              setIsMobileMenuOpen(false);
            }}
            className="block w-full text-left py-2 text-sm uppercase tracking-wider text-[#DFC283] font-semibold flex items-center gap-2"
          >
            <Sliders className="w-4 h-4" />
            Bespoke Atelier Studio
          </button>
          <button
            onClick={() => {
              onOpenAIStylist();
              setIsMobileMenuOpen(false);
            }}
            className="block w-full text-left py-2 text-sm uppercase tracking-wider text-gray-200 hover:text-[#C5A059] flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-[#C5A059]" />
            AI Virtual Stylist
          </button>
          <button
            onClick={() => {
              onOpenOutfitBuilder();
              setIsMobileMenuOpen(false);
            }}
            className="block w-full text-left py-2 text-sm uppercase tracking-wider text-gray-200 hover:text-[#C5A059] flex items-center gap-2"
          >
            <Compass className="w-4 h-4 text-indigo-400" />
            Outfit Look Builder
          </button>
        </div>
      )}
    </header>
  );
};
