import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Compass, ShoppingBag, Sparkles, Check, RefreshCw, ArrowRight, ShieldCheck } from 'lucide-react';
import confetti from 'canvas-confetti';
import { Currency } from '../types';
import { formatPrice } from '../utils/currency';

interface OutfitBuilderProps {
  currency: Currency;
  onAddLookToBag: (items: any[]) => void;
}

interface WardrobeItem {
  id: string;
  name: string;
  category: 'outerwear' | 'top' | 'bottom' | 'shoes' | 'accessory';
  price: number;
  image: string;
  colorName: string;
  hex: string;
  formality: number; // 1-10
}

const WARDROBE_LIBRARY: WardrobeItem[] = [
  // Outerwear
  { id: 'w-out-1', name: 'Obsidian Cashmere Double-Breasted Trench', category: 'outerwear', price: 1850, image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=600&auto=format&fit=crop', colorName: 'Noir', hex: '#111215', formality: 9 },
  { id: 'w-out-2', name: 'Architectural Silk Peak Blazer', category: 'outerwear', price: 1450, image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=600&auto=format&fit=crop', colorName: 'Midnight', hex: '#161922', formality: 9 },
  { id: 'w-out-3', name: 'Japanese Tech Micro-Pleated Kimono', category: 'outerwear', price: 1290, image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=600&auto=format&fit=crop', colorName: 'Graphite', hex: '#4f5565', formality: 8 },

  // Tops
  { id: 'w-top-1', name: 'Mulberry Silk Minimalist Blouse', category: 'top', price: 680, image: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?q=80&w=600&auto=format&fit=crop', colorName: 'Champagne Ivory', hex: '#f0ece1', formality: 9 },
  { id: 'w-top-2', name: 'Fine Merino Wool Turtleneck', category: 'top', price: 540, image: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?q=80&w=600&auto=format&fit=crop', colorName: 'Obsidian Noir', hex: '#121318', formality: 8 },
  { id: 'w-top-3', name: 'Draped Satin Asymmetric Camisole', category: 'top', price: 620, image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=600&auto=format&fit=crop', colorName: 'Emerald Green', hex: '#0f382c', formality: 9 },

  // Bottoms
  { id: 'w-bot-1', name: 'High-Waisted Pleated Crepe Trousers', category: 'bottom', price: 790, image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=600&auto=format&fit=crop', colorName: 'Noir', hex: '#15161c', formality: 9 },
  { id: 'w-bot-2', name: 'Liquid Silk Bias-Cut Column Skirt', category: 'bottom', price: 850, image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=600&auto=format&fit=crop', colorName: 'Molten Gold', hex: '#d4af37', formality: 10 },
  { id: 'w-bot-3', name: 'Wide-Leg Structured Wool Trousers', category: 'bottom', price: 740, image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=600&auto=format&fit=crop', colorName: 'Smoked Charcoal', hex: '#31343c', formality: 8 },

  // Footwear
  { id: 'w-sho-1', name: 'Polished Box Calfskin Chelsea Boots', category: 'shoes', price: 920, image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=600&auto=format&fit=crop', colorName: 'Noir Onyx', hex: '#0a0a0c', formality: 9 },
  { id: 'w-sho-2', name: 'Sculptured Stiletto Ankle-Wrap Pumps', category: 'shoes', price: 890, image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=600&auto=format&fit=crop', colorName: '24k Gold Accents', hex: '#c5a059', formality: 10 },

  // Accessories
  { id: 'w-acc-1', name: 'Sculptured Monogram Leather Envelope Clutch', category: 'accessory', price: 890, image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=600&auto=format&fit=crop', colorName: 'Noir Gold Clasp', hex: '#0e0e11', formality: 9 },
  { id: 'w-acc-2', name: 'Architectural Geometric Signet & Cuff Set', category: 'accessory', price: 490, image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=600&auto=format&fit=crop', colorName: 'Brushed Brass', hex: '#d4af37', formality: 9 }
];

export const OutfitBuilder: React.FC<OutfitBuilderProps> = ({
  currency,
  onAddLookToBag
}) => {
  const [selectedOuterwear, setSelectedOuterwear] = useState<WardrobeItem>(WARDROBE_LIBRARY[0]);
  const [selectedTop, setSelectedTop] = useState<WardrobeItem>(WARDROBE_LIBRARY[3]);
  const [selectedBottom, setSelectedBottom] = useState<WardrobeItem>(WARDROBE_LIBRARY[6]);
  const [selectedShoes, setSelectedShoes] = useState<WardrobeItem>(WARDROBE_LIBRARY[9]);
  const [selectedAccessory, setSelectedAccessory] = useState<WardrobeItem>(WARDROBE_LIBRARY[11]);

  const currentOutfit = [selectedOuterwear, selectedTop, selectedBottom, selectedShoes, selectedAccessory];
  const totalLookPrice = currentOutfit.reduce((sum, item) => sum + item.price, 0);
  const bundleDiscountedPrice = Math.round(totalLookPrice * 0.9); // 10% curated look discount

  // Calculate harmony score
  const avgFormality = currentOutfit.reduce((sum, i) => sum + i.formality, 0) / currentOutfit.length;
  const harmonyScore = Math.min(99, Math.round(avgFormality * 10.5));

  const handleAddFullLook = () => {
    confetti({
      particleCount: 90,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#c5a059', '#ffffff', '#222222']
    });

    const cartItems = currentOutfit.map((item) => ({
      id: `look-item-${item.id}-${Date.now()}`,
      productId: item.id,
      customTitle: `${item.name} (${item.colorName})`,
      selectedSize: 'M',
      quantity: 1,
      unitPrice: Math.round(item.price * 0.9)
    }));

    onAddLookToBag(cartItems);
  };

  return (
    <section id="outfit-builder-section" className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Title */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C5A059]/10 border border-[#C5A059]/30 text-[#DFC283] text-xs tracking-[0.25em] uppercase mb-4">
          <Compass className="w-3.5 h-3.5 text-[#C5A059]" />
          <span>WARDROBE LOOK HARMONIZER</span>
        </div>
        <h2 className="font-cinzel text-3xl sm:text-5xl font-bold text-white mb-4 tracking-tight">
          CURATED OUTFIT BUILDER
        </h2>
        <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
          Assemble complete luxury ensembles layer by layer. Discover dynamic color synergies, 
          silhouette balances, and unlock a 10% bespoke ensemble privilege.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left 7 Columns: Visual Look Mannequin Spread */}
        <div className="lg:col-span-7 bg-[#0F0F0F] rounded-3xl border border-white/10 p-6 lg:p-8 flex flex-col items-center justify-between shadow-2xl">
          
          {/* Top Harmony Gauge Bar */}
          <div className="w-full flex items-center justify-between pb-6 border-b border-white/10">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#C5A059]" />
              <span className="font-cinzel text-sm font-bold text-white uppercase tracking-wider">
                Style Harmony Rating
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-400">Synergy:</span>
              <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-mono text-xs font-bold">
                {harmonyScore}% Flawless
              </span>
            </div>
          </div>

          {/* Dynamic Layer Stack Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 w-full my-6">
            {currentOutfit.map((item, idx) => (
              <div
                key={item.id}
                className="p-3 rounded-2xl bg-[#141414] border border-white/10 flex flex-col items-center text-center relative group"
              >
                <span className="text-[10px] uppercase tracking-wider text-[#C5A059]/90 font-mono block mb-1">
                  Layer 0{idx + 1} • {item.category}
                </span>
                <div className="w-full aspect-[4/5] rounded-xl overflow-hidden mb-2 bg-[#0A0A0A] border border-white/10">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <h4 className="font-cinzel text-xs font-bold text-white line-clamp-1 mb-1">{item.name}</h4>
                <div className="flex items-center gap-2">
                  <div
                    className="w-2.5 h-2.5 rounded-full border border-white/20"
                    style={{ backgroundColor: item.hex }}
                  />
                  <span className="text-[11px] font-mono text-[#DFC283] font-semibold">
                    {formatPrice(item.price, currency)}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Total & 1-Click Buy Look */}
          <div className="w-full pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs line-through text-gray-500 font-mono">
                  {formatPrice(totalLookPrice, currency)}
                </span>
                <span className="px-2 py-0.5 rounded bg-[#C5A059]/20 text-[#DFC283] text-[10px] font-bold font-mono">
                  10% ENSEMBLE PRIVILEGE
                </span>
              </div>
              <span className="text-2xl font-bold font-mono text-[#DFC283] block">
                {formatPrice(bundleDiscountedPrice, currency)}
              </span>
            </div>

            <button
              onClick={handleAddFullLook}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-[#C5A059] via-[#D4AF37] to-[#B38E46] text-black font-bold text-xs tracking-[0.2em] uppercase hover:brightness-110 shadow-xl shadow-[#C5A059]/20 transition-all flex items-center justify-center gap-2"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Add Entire 5-Piece Look</span>
            </button>
          </div>

        </div>

        {/* Right 5 Columns: Wardrobe Picker Slots */}
        <div className="lg:col-span-5 space-y-4">
          
          {/* Outerwear Slot */}
          <div className="bg-[#0F0F0F] rounded-2xl border border-white/10 p-4">
            <span className="text-[11px] uppercase tracking-widest text-[#C5A059] font-semibold block mb-2">
              1. Choose Outerwear / Coat
            </span>
            <div className="grid grid-cols-3 gap-2">
              {WARDROBE_LIBRARY.filter((i) => i.category === 'outerwear').map((item) => (
                <button
                  key={item.id}
                  onClick={() => setSelectedOuterwear(item)}
                  className={`p-2 rounded-xl border text-left transition-all ${
                    selectedOuterwear.id === item.id
                      ? 'border-[#C5A059] bg-[#1C1A14] ring-1 ring-[#C5A059]'
                      : 'border-white/10 bg-[#141414] hover:border-gray-600'
                  }`}
                >
                  <img src={item.image} alt={item.name} className="w-full h-16 rounded-lg object-cover mb-1.5" />
                  <span className="text-[10px] font-bold text-white truncate block">{item.name}</span>
                  <span className="text-[9px] text-[#DFC283] font-mono">{formatPrice(item.price, currency)}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Top Slot */}
          <div className="bg-[#0F0F0F] rounded-2xl border border-white/10 p-4">
            <span className="text-[11px] uppercase tracking-widest text-[#C5A059] font-semibold block mb-2">
              2. Choose Silk Top / Shirt
            </span>
            <div className="grid grid-cols-3 gap-2">
              {WARDROBE_LIBRARY.filter((i) => i.category === 'top').map((item) => (
                <button
                  key={item.id}
                  onClick={() => setSelectedTop(item)}
                  className={`p-2 rounded-xl border text-left transition-all ${
                    selectedTop.id === item.id
                      ? 'border-[#C5A059] bg-[#1C1A14] ring-1 ring-[#C5A059]'
                      : 'border-white/10 bg-[#141414] hover:border-gray-600'
                  }`}
                >
                  <img src={item.image} alt={item.name} className="w-full h-16 rounded-lg object-cover mb-1.5" />
                  <span className="text-[10px] font-bold text-white truncate block">{item.name}</span>
                  <span className="text-[9px] text-[#DFC283] font-mono">{formatPrice(item.price, currency)}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Bottom Slot */}
          <div className="bg-[#0F0F0F] rounded-2xl border border-white/10 p-4">
            <span className="text-[11px] uppercase tracking-widest text-[#C5A059] font-semibold block mb-2">
              3. Choose Trousers / Skirt
            </span>
            <div className="grid grid-cols-3 gap-2">
              {WARDROBE_LIBRARY.filter((i) => i.category === 'bottom').map((item) => (
                <button
                  key={item.id}
                  onClick={() => setSelectedBottom(item)}
                  className={`p-2 rounded-xl border text-left transition-all ${
                    selectedBottom.id === item.id
                      ? 'border-[#C5A059] bg-[#1C1A14] ring-1 ring-[#C5A059]'
                      : 'border-white/10 bg-[#141414] hover:border-gray-600'
                  }`}
                >
                  <img src={item.image} alt={item.name} className="w-full h-16 rounded-lg object-cover mb-1.5" />
                  <span className="text-[10px] font-bold text-white truncate block">{item.name}</span>
                  <span className="text-[9px] text-[#DFC283] font-mono">{formatPrice(item.price, currency)}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Shoes & Accessories Row */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-[#0F0F0F] rounded-2xl border border-white/10 p-4">
              <span className="text-[10px] uppercase tracking-widest text-[#C5A059] font-semibold block mb-2">
                4. Footwear
              </span>
              <div className="space-y-2">
                {WARDROBE_LIBRARY.filter((i) => i.category === 'shoes').map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setSelectedShoes(item)}
                    className={`w-full p-2 rounded-xl border text-left flex items-center gap-2 transition-all ${
                      selectedShoes.id === item.id ? 'border-[#C5A059] bg-[#1C1A14]' : 'border-white/10 bg-[#141414]'
                    }`}
                  >
                    <img src={item.image} alt={item.name} className="w-10 h-10 rounded-lg object-cover" />
                    <div className="truncate">
                      <span className="text-[10px] font-bold text-white truncate block">{item.name}</span>
                      <span className="text-[9px] text-[#DFC283] font-mono">{formatPrice(item.price, currency)}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-[#0F0F0F] rounded-2xl border border-white/10 p-4">
              <span className="text-[10px] uppercase tracking-widest text-[#C5A059] font-semibold block mb-2">
                5. Accessories
              </span>
              <div className="space-y-2">
                {WARDROBE_LIBRARY.filter((i) => i.category === 'accessory').map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setSelectedAccessory(item)}
                    className={`w-full p-2 rounded-xl border text-left flex items-center gap-2 transition-all ${
                      selectedAccessory.id === item.id ? 'border-[#C5A059] bg-[#1C1A14]' : 'border-white/10 bg-[#141414]'
                    }`}
                  >
                    <img src={item.image} alt={item.name} className="w-10 h-10 rounded-lg object-cover" />
                    <div className="truncate">
                      <span className="text-[10px] font-bold text-white truncate block">{item.name}</span>
                      <span className="text-[9px] text-[#DFC283] font-mono">{formatPrice(item.price, currency)}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

        </div>

      </div>

    </section>
  );
};
