import React, { useState } from 'react';
import { X, Heart, ShoppingBag, Sliders, RotateCw, Check, Sparkles, Shield, Ruler } from 'lucide-react';
import confetti from 'canvas-confetti';
import { Product, Currency } from '../types';
import { ThreeSixtyViewer } from './360Viewer';
import { formatPrice } from '../utils/currency';

interface ProductQuickViewProps {
  product: Product;
  currency: Currency;
  isWishlisted: boolean;
  onToggleWishlist: (product: Product) => void;
  onAddToCart: (product: Product, selectedColor?: string, selectedSize?: string, quantity?: number) => void;
  onOpenCustomizerWithProduct?: (product: Product) => void;
  onClose: () => void;
}

export const ProductQuickView: React.FC<ProductQuickViewProps> = ({
  product,
  currency,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  onOpenCustomizerWithProduct,
  onClose
}) => {
  const [activeTab, setActiveTab] = useState<'photos' | '360'>('photos');
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(0);
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || 'M');
  const [quantity, setQuantity] = useState(1);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);

  const handleAdd = () => {
    confetti({
      particleCount: 60,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#c5a059', '#ffffff', '#1a1a1a']
    });

    onAddToCart(product, product.colors[selectedColorIndex]?.name, selectedSize, quantity);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-xl overflow-y-auto">
      <div className="relative w-full max-w-5xl bg-[#0F0F0F] border border-white/10 rounded-3xl overflow-hidden shadow-2xl my-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-30 p-2.5 rounded-full bg-black/60 hover:bg-black text-gray-300 hover:text-white border border-white/10 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
          
          {/* Left 6 Columns: Interactive Visual Gallery & 360 View */}
          <div className="lg:col-span-6 bg-[#0A0A0A] p-6 lg:p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/10">
            
            {/* View Mode Switcher */}
            <div className="flex items-center gap-2 mb-4">
              <button
                onClick={() => setActiveTab('photos')}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-colors ${
                  activeTab === 'photos'
                    ? 'bg-[#C5A059] text-black font-bold'
                    : 'bg-[#161616] text-gray-300 hover:text-white'
                }`}
              >
                High-Res Gallery
              </button>
              <button
                onClick={() => setActiveTab('360')}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase flex items-center gap-1.5 transition-colors ${
                  activeTab === '360'
                    ? 'bg-[#C5A059] text-black font-bold'
                    : 'bg-[#161616] text-gray-300 hover:text-white'
                }`}
              >
                <RotateCw className="w-3.5 h-3.5" />
                <span>360° Rotate Model</span>
              </button>
            </div>

            {/* Main Visual Display */}
            {activeTab === 'photos' ? (
              <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden bg-[#141414] border border-white/10">
                <img
                  src={product.images[selectedPhotoIndex] || product.images[0]}
                  alt={product.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            ) : (
              <ThreeSixtyViewer product={product} autoPlayDefault={true} />
            )}

            {/* Thumbnail Strip */}
            {activeTab === 'photos' && product.images.length > 1 && (
              <div className="flex items-center gap-2 mt-4 overflow-x-auto pb-1">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedPhotoIndex(idx)}
                    className={`w-16 h-20 rounded-xl overflow-hidden border-2 transition-all flex-shrink-0 ${
                      selectedPhotoIndex === idx
                        ? 'border-[#C5A059] scale-105'
                        : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="thumb" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

          </div>

          {/* Right 6 Columns: Details, Sizing, & Customizer Launch */}
          <div className="lg:col-span-6 p-6 lg:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-xs uppercase tracking-widest text-[#C5A059] font-mono">
                  {product.subtitle}
                </span>
                <button
                  onClick={() => onToggleWishlist(product)}
                  className={`p-2 rounded-full border transition-colors ${
                    isWishlisted
                      ? 'bg-rose-500 text-white border-rose-500'
                      : 'bg-[#141414] text-gray-300 hover:text-rose-400 border-white/10'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
                </button>
              </div>

              <h2 className="font-cinzel text-2xl sm:text-3xl font-bold text-white mb-2">
                {product.name}
              </h2>

              <div className="flex items-center gap-3 mb-6">
                <span className="text-2xl font-bold font-mono text-[#DFC283]">
                  {formatPrice(product.price, currency)}
                </span>
                <span className="text-xs text-emerald-400 font-semibold px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">
                  In Stock & Ready for Tailoring
                </span>
              </div>

              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed mb-6 font-sans">
                {product.description}
              </p>

              {/* Fabric Specs */}
              <div className="p-3.5 rounded-2xl bg-[#141414] border border-white/10 mb-6">
                <span className="text-[11px] uppercase tracking-wider text-[#C5A059]/90 font-mono block mb-1">
                  Fabric & Provenance
                </span>
                <p className="text-xs text-gray-300">{product.fabricDetails}</p>
                <p className="text-[11px] text-gray-400 mt-1 italic">{product.sustainability}</p>
              </div>

              {/* Color Swatches */}
              <div className="mb-6">
                <label className="text-xs uppercase tracking-wider text-gray-300 block mb-2 font-semibold">
                  Atelier Color: <span className="text-[#DFC283] font-normal">{product.colors[selectedColorIndex]?.name}</span>
                </label>
                <div className="flex items-center gap-2">
                  {product.colors.map((color, idx) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColorIndex(idx)}
                      className={`w-7 h-7 rounded-full border transition-all ${
                        selectedColorIndex === idx
                          ? 'ring-2 ring-[#C5A059] ring-offset-2 ring-offset-[#0F0F0F] scale-110'
                          : 'border-white/20 opacity-70 hover:opacity-100'
                      }`}
                      style={{ backgroundColor: color.hex }}
                      title={color.name}
                    />
                  ))}
                </div>
              </div>

              {/* Size Selector & Guide */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs uppercase tracking-wider text-gray-300 font-semibold">
                    Select Size
                  </label>
                  <button
                    onClick={() => setIsSizeGuideOpen(!isSizeGuideOpen)}
                    className="text-xs text-[#C5A059] hover:underline flex items-center gap-1"
                  >
                    <Ruler className="w-3.5 h-3.5" />
                    <span>International Size Guide</span>
                  </button>
                </div>

                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((sz) => (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-semibold tracking-wider uppercase transition-all ${
                        selectedSize === sz
                          ? 'bg-[#C5A059] text-black font-bold'
                          : 'bg-[#141414] text-gray-300 hover:text-white border border-white/10'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>

                {isSizeGuideOpen && (
                  <div className="mt-3 p-3 bg-[#141414] rounded-xl border border-white/10 text-[11px] text-gray-300">
                    <p className="font-semibold text-[#DFC283] mb-1">Measurements & Fit:</p>
                    <p>• Size XS (34 FR / 38 IT) — Chest 84cm, Waist 66cm</p>
                    <p>• Size S (36 FR / 40 IT) — Chest 88cm, Waist 70cm</p>
                    <p>• Size M (38 FR / 42 IT) — Chest 94cm, Waist 76cm</p>
                    <p>• Size L (40 FR / 44 IT) — Chest 100cm, Waist 82cm</p>
                  </div>
                )}
              </div>

            </div>

            {/* Bottom Actions */}
            <div className="pt-6 border-t border-white/10 space-y-3">
              <div className="flex items-center gap-3">
                
                {/* Quantity Control */}
                <div className="flex items-center rounded-2xl bg-[#141414] border border-white/10 px-2">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-2 py-3 text-gray-400 hover:text-white text-sm"
                  >
                    -
                  </button>
                  <span className="px-3 text-xs font-mono font-bold text-white">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-2 py-3 text-gray-400 hover:text-white text-sm"
                  >
                    +
                  </button>
                </div>

                {/* Add to Bag CTA */}
                <button
                  onClick={handleAdd}
                  className="flex-1 py-4 px-6 rounded-2xl bg-gradient-to-r from-[#C5A059] via-[#D4AF37] to-[#B38E46] text-black font-bold text-xs tracking-[0.2em] uppercase hover:brightness-110 shadow-xl shadow-[#C5A059]/20 transition-all flex items-center justify-center gap-2"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Bag • {formatPrice(product.price * quantity, currency)}</span>
                </button>
              </div>

              {/* Launch Bespoke Studio Customizer */}
              {product.isCustomizable && onOpenCustomizerWithProduct && (
                <button
                  onClick={() => {
                    onOpenCustomizerWithProduct(product);
                    onClose();
                  }}
                  className="w-full py-3 rounded-2xl bg-[#141414] hover:bg-[#1A1A1A] border border-[#C5A059]/40 text-[#DFC283] text-xs font-semibold tracking-wider uppercase flex items-center justify-center gap-2 transition-colors"
                >
                  <Sliders className="w-3.5 h-3.5" />
                  <span>Customize Fabrics, Lapels & Monogram in Atelier</span>
                </button>
              )}
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
