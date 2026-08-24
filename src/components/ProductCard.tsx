import React, { useState } from 'react';
import { Heart, Sliders, Eye, ShoppingBag, RotateCw, Sparkles, Check } from 'lucide-react';
import { Product, Currency } from '../types';
import { formatPrice } from '../utils/currency';

interface ProductCardProps {
  product: Product;
  currency: Currency;
  isWishlisted: boolean;
  onToggleWishlist: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product, selectedColor?: string, selectedSize?: string) => void;
  onOpenCustomizerWithProduct?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  currency,
  isWishlisted,
  onToggleWishlist,
  onQuickView,
  onAddToCart,
  onOpenCustomizerWithProduct
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || 'M');
  const [addedAnimation, setAddedAnimation] = useState(false);

  const activeImage = isHovered && product.images.length > 1
    ? product.images[1]
    : product.images[selectedColorIndex] || product.images[0];

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product, product.colors[selectedColorIndex]?.name, selectedSize);
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 1600);
  };

  return (
    <div
      id={`product-card-${product.id}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative bg-[#0F0F0F] rounded-2xl border border-white/10 overflow-hidden transition-all duration-300 hover:border-[#C5A059]/40 hover:shadow-2xl hover:shadow-[#C5A059]/5 flex flex-col"
    >
      {/* Visual Image Container with Moving Transition */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#141414] cursor-pointer" onClick={() => onQuickView(product)}>
        
        {/* Main Product Image */}
        <img
          src={activeImage}
          alt={product.name}
          className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
          loading="lazy"
        />

        {/* Dynamic Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10 pointer-events-none">
          {product.isNew && (
            <span className="px-2.5 py-0.5 rounded-full bg-[#C5A059] text-black text-[10px] font-bold tracking-widest uppercase shadow-md">
              NEW ATELIER
            </span>
          )}
          {product.isCustomizable && (
            <span className="px-2.5 py-0.5 rounded-full bg-black/70 backdrop-blur-md border border-[#C5A059]/40 text-[#DFC283] text-[10px] font-medium tracking-wider uppercase flex items-center gap-1">
              <Sliders className="w-2.5 h-2.5" />
              BESPOKE CUSTOM
            </span>
          )}
        </div>

        {/* Wishlist Heart Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product);
          }}
          className={`absolute top-3 right-3 z-10 p-2 rounded-full backdrop-blur-md transition-all ${
            isWishlisted
              ? 'bg-rose-600 text-white shadow-lg shadow-rose-600/30'
              : 'bg-black/50 text-gray-300 hover:text-rose-400 hover:bg-black/70 border border-white/10'
          }`}
          title={isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Hover Quick Action Overlay */}
        <div className="absolute inset-x-3 bottom-3 z-10 flex items-center gap-2 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="flex-1 py-2.5 px-3 rounded-xl bg-black/80 backdrop-blur-md border border-white/20 text-white text-xs font-medium tracking-wider uppercase hover:bg-black hover:border-[#C5A059]/50 flex items-center justify-center gap-1.5 transition-colors"
          >
            <RotateCw className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>360° Inspect</span>
          </button>

          {product.isCustomizable && onOpenCustomizerWithProduct && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onOpenCustomizerWithProduct(product);
              }}
              className="py-2.5 px-3 rounded-xl bg-[#C5A059] text-black text-xs font-semibold tracking-wider uppercase hover:bg-[#D4AF37] transition-colors flex items-center gap-1 shadow-lg shadow-[#C5A059]/20"
              title="Tailor this piece in Bespoke Studio"
            >
              <Sliders className="w-3.5 h-3.5" />
              <span>Tailor</span>
            </button>
          )}
        </div>

      </div>

      {/* Product Information Section */}
      <div className="p-5 flex flex-col flex-1 justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="text-[11px] uppercase tracking-widest text-[#DFC283]/90 font-mono">
              {product.subtitle}
            </span>
            <div className="flex items-center gap-1 text-[11px] text-[#C5A059]">
              <span>★</span>
              <span className="font-semibold">{product.rating}</span>
            </div>
          </div>

          <h3
            onClick={() => onQuickView(product)}
            className="font-cinzel text-lg font-bold text-white group-hover:text-[#DFC283] transition-colors cursor-pointer line-clamp-1 mb-2"
          >
            {product.name}
          </h3>

          <p className="text-xs text-gray-400 line-clamp-2 mb-4 font-sans leading-relaxed">
            {product.description}
          </p>
        </div>

        <div>
          {/* Color Swatches */}
          {product.colors && product.colors.length > 0 && (
            <div className="flex items-center gap-2 mb-4">
              <span className="text-[10px] uppercase tracking-wider text-gray-500">Color:</span>
              <div className="flex items-center gap-1.5">
                {product.colors.map((color, idx) => (
                  <button
                    key={color.name}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedColorIndex(idx);
                    }}
                    className={`w-4 h-4 rounded-full border transition-all ${
                      selectedColorIndex === idx
                        ? 'ring-2 ring-[#C5A059] ring-offset-2 ring-offset-[#0F0F0F] scale-110'
                        : 'border-white/20 opacity-80 hover:opacity-100'
                    }`}
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Price & Add to Bag */}
          <div className="pt-3 border-t border-white/10 flex items-center justify-between">
            <div>
              <span className="text-xs text-gray-500 block -mb-0.5">Price</span>
              <span className="text-lg font-bold text-[#DFC283] font-mono">
                {formatPrice(product.price, currency)}
              </span>
            </div>

            <button
              onClick={handleQuickAdd}
              disabled={addedAnimation}
              className={`py-2 px-4 rounded-xl text-xs font-semibold tracking-wider uppercase flex items-center gap-1.5 transition-all ${
                addedAnimation
                  ? 'bg-emerald-600 text-white'
                  : 'bg-[#1A1A1A] text-gray-200 hover:bg-[#C5A059] hover:text-black border border-white/10 hover:border-transparent'
              }`}
            >
              {addedAnimation ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Added!</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Add to Bag</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

    </div>
  );
};
