import React from 'react';
import { X, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { Product, Currency } from '../types';
import { formatPrice } from '../utils/currency';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  wishlistItems: Product[];
  onRemoveWishlist: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  currency: Currency;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  isOpen,
  onClose,
  wishlistItems,
  onRemoveWishlist,
  onAddToCart,
  currency
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div onClick={onClose} className="absolute inset-0 bg-black/80 backdrop-blur-sm" />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#0F0F0F] border-l border-white/10 flex flex-col justify-between shadow-2xl">
          
          {/* Header */}
          <div className="p-6 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Heart className="w-5 h-5 text-rose-500 fill-current" />
              <h3 className="font-cinzel text-lg font-bold text-white tracking-wider">
                YOUR SAVED PIECES
              </h3>
              <span className="px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 text-xs font-mono">
                {wishlistItems.length}
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-white rounded-full hover:bg-white/5 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {wishlistItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-16 h-16 rounded-full bg-[#141414] border border-white/10 flex items-center justify-center text-gray-500 mb-4">
                  <Heart className="w-8 h-8 text-[#C5A059]" />
                </div>
                <h4 className="font-cinzel text-base font-bold text-white mb-1">Your wishlist is empty</h4>
                <p className="text-xs text-gray-400 max-w-xs mb-6 font-sans">
                  Save pieces from the runway and haute couture collections to revisit anytime.
                </p>
              </div>
            ) : (
              wishlistItems.map((product) => (
                <div
                  key={product.id}
                  className="p-4 rounded-2xl bg-[#141414] border border-white/10 flex gap-4"
                >
                  <div className="w-20 h-24 rounded-xl overflow-hidden bg-[#0A0A0A] border border-white/10 flex-shrink-0">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="font-cinzel text-xs font-bold text-white line-clamp-1">
                        {product.name}
                      </h4>
                      <p className="text-[11px] text-[#C5A059] font-mono mt-0.5">
                        {product.subtitle}
                      </p>
                      <span className="font-mono text-sm font-bold text-[#DFC283] block mt-1">
                        {formatPrice(product.price, currency)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-white/10">
                      <button
                        onClick={() => {
                          onAddToCart(product);
                          onRemoveWishlist(product);
                        }}
                        className="py-1.5 px-3 rounded-lg bg-gradient-to-r from-[#C5A059] via-[#D4AF37] to-[#B38E46] text-black text-[11px] font-bold tracking-wider uppercase hover:brightness-110 flex items-center gap-1 transition-all"
                      >
                        <ShoppingBag className="w-3 h-3" />
                        <span>Move to Bag</span>
                      </button>

                      <button
                        onClick={() => onRemoveWishlist(product)}
                        className="text-gray-500 hover:text-rose-400 p-1 transition-colors"
                        title="Remove"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          {wishlistItems.length > 0 && (
            <div className="p-6 bg-[#141414] border-t border-white/10">
              <button
                onClick={() => {
                  wishlistItems.forEach((p) => onAddToCart(p));
                  onClose();
                }}
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#C5A059] via-[#D4AF37] to-[#B38E46] text-black font-bold text-xs tracking-widest uppercase hover:brightness-110 shadow-lg shadow-[#C5A059]/20 transition-all flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Move All to Bag</span>
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
