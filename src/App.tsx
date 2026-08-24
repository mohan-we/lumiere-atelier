/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, Sliders, Search, Filter, RotateCw, 
  ArrowUpDown, Compass, Check, Heart, ShoppingBag, Eye 
} from 'lucide-react';
import { LUXURY_PRODUCTS } from './data/products';
import { Product, Currency, CartItem, BespokeGarmentConfig } from './types';
import { Navbar } from './components/Navbar';
import { HeroCinematic } from './components/HeroCinematic';
import { ProductCard } from './components/ProductCard';
import { ProductQuickView } from './components/ProductQuickView';
import { BespokeCustomizer } from './components/BespokeCustomizer';
import { VirtualAIStylist } from './components/VirtualAIStylist';
import { OutfitBuilder } from './components/OutfitBuilder';
import { LookbookReels } from './components/LookbookReels';
import { CartDrawer } from './components/CartDrawer';
import { WishlistDrawer } from './components/WishlistDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { Footer } from './components/Footer';

export default function App() {
  const [currency, setCurrency] = useState<Currency>('USD');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'rating'>('featured');
  
  // Cart & Wishlist
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: 'initial-cart-1',
      productId: 'lumiere-01',
      product: LUXURY_PRODUCTS[0],
      selectedColor: 'Obsidian Noir',
      selectedSize: 'M',
      quantity: 1,
      unitPrice: LUXURY_PRODUCTS[0].price
    }
  ]);
  const [wishlist, setWishlist] = useState<Product[]>([LUXURY_PRODUCTS[1]]);
  
  // Modals & Drawers
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [checkoutDiscount, setCheckoutDiscount] = useState(0);
  const [checkoutPromoCode, setCheckoutPromoCode] = useState('');
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  
  // Toast Notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3200);
  };

  // Scroll to section helper
  const scrollToSection = (sectionId: string) => {
    if (sectionId === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (sectionId === 'collection') {
      const el = document.getElementById('collection-section');
      el?.scrollIntoView({ behavior: 'smooth' });
    } else if (sectionId === 'lookbook') {
      const el = document.getElementById('lookbook-reels-section');
      el?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenCustomizer = () => {
    const el = document.getElementById('bespoke-atelier-section');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleOpenAIStylist = () => {
    const el = document.getElementById('ai-stylist-section');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleOpenOutfitBuilder = () => {
    const el = document.getElementById('outfit-builder-section');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  // Toggle Wishlist
  const handleToggleWishlist = (product: Product) => {
    const exists = wishlist.some((p) => p.id === product.id);
    if (exists) {
      setWishlist(wishlist.filter((p) => p.id !== product.id));
      showToast(`Removed "${product.name}" from your wishlist`);
    } else {
      setWishlist([...wishlist, product]);
      showToast(`Saved "${product.name}" to your wishlist`);
    }
  };

  // Add standard product to cart
  const handleAddToCart = (
    product: Product,
    selectedColor?: string,
    selectedSize: string = 'M',
    quantity: number = 1
  ) => {
    const existingIndex = cartItems.findIndex(
      (item) =>
        item.productId === product.id &&
        item.selectedColor === selectedColor &&
        item.selectedSize === selectedSize
    );

    if (existingIndex > -1) {
      const updated = [...cartItems];
      updated[existingIndex].quantity += quantity;
      setCartItems(updated);
    } else {
      const newItem: CartItem = {
        id: `cart-${product.id}-${Date.now()}`,
        productId: product.id,
        product,
        selectedColor: selectedColor || product.colors[0]?.name,
        selectedSize,
        quantity,
        unitPrice: product.price
      };
      setCartItems([...cartItems, newItem]);
    }
    showToast(`Added ${quantity}x "${product.name}" to your Atelier Bag`);
    setIsCartOpen(true);
  };

  // Add bespoke custom garment to cart
  const handleAddBespokeToCart = (bespokeItem: {
    isBespoke: boolean;
    bespokeConfig: BespokeGarmentConfig;
    customTitle: string;
    selectedSize: string;
    unitPrice: number;
  }) => {
    const newItem: CartItem = {
      id: `bespoke-${Date.now()}`,
      isBespoke: true,
      bespokeConfig: bespokeItem.bespokeConfig,
      customTitle: bespokeItem.customTitle,
      selectedSize: bespokeItem.selectedSize,
      quantity: 1,
      unitPrice: bespokeItem.unitPrice
    };
    setCartItems([...cartItems, newItem]);
    showToast(`Added Bespoke Masterpiece Commission to your Bag`);
    setIsCartOpen(true);
  };

  // Add multiple items (from Outfit Builder)
  const handleAddMultipleToCart = (items: CartItem[]) => {
    setCartItems([...cartItems, ...items]);
    showToast(`Added Complete Curated Look (${items.length} pieces) to Bag`);
    setIsCartOpen(true);
  };

  // Cart Management
  const handleUpdateQuantity = (id: string, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveCartItem(id);
    } else {
      setCartItems(
        cartItems.map((item) => (item.id === id ? { ...item, quantity: newQty } : item))
      );
    }
  };

  const handleRemoveCartItem = (id: string) => {
    setCartItems(cartItems.filter((item) => item.id !== id));
  };

  const handleProceedToCheckout = (discount: number, promo: string) => {
    setCheckoutDiscount(discount);
    setCheckoutPromoCode(promo);
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  // Filter & Sort Products
  const filteredProducts = LUXURY_PRODUCTS.filter((product) => {
    const matchesCategory =
      activeCategory === 'all' || product.category === activeCategory;
    const matchesSearch =
      searchQuery.trim() === '' ||
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.fabricDetails.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  }).sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0; // featured default
  });

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#EDEDED] selection:bg-[#C5A059]/30 selection:text-[#DFC283] flex flex-col">
      
      {/* Toast Notification Banner */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-24 right-6 z-50 px-5 py-3 rounded-2xl bg-[#141414] border border-[#C5A059]/40 text-[#DFC283] text-xs font-medium shadow-2xl flex items-center gap-2.5 backdrop-blur-md"
          >
            <Sparkles className="w-4 h-4 text-[#C5A059]" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Luxury Header */}
      <Navbar
        cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        wishlistCount={wishlist.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenCustomizer={handleOpenCustomizer}
        onOpenAIStylist={handleOpenAIStylist}
        onOpenOutfitBuilder={handleOpenOutfitBuilder}
        currency={currency}
        onCurrencyChange={setCurrency}
        activeSection="collection"
        onNavigate={scrollToSection}
      />

      {/* Hero Cinematic Moving Visual Section */}
      <HeroCinematic
        onExploreCollection={() => scrollToSection('collection')}
        onOpenCustomizer={handleOpenCustomizer}
        onOpenLookbook={() => scrollToSection('lookbook')}
        currency={currency}
      />

      {/* Moving Lookbook Reels Runway Story Section */}
      <LookbookReels
        currency={currency}
        onSelectProduct={(p) => setQuickViewProduct(p)}
        onOpenCustomizer={handleOpenCustomizer}
      />

      {/* Haute Couture Collections Catalog Section */}
      <section id="collection-section" className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C5A059]/10 border border-[#C5A059]/30 text-[#DFC283] text-xs tracking-[0.25em] uppercase mb-4">
              <span>HAUTE COUTURE CATALOG</span>
            </div>
            <h2 className="font-cinzel text-3xl sm:text-5xl font-bold text-white tracking-tight">
              THE AUTUMN EDITORIAL
            </h2>
            <p className="text-gray-400 text-xs sm:text-sm mt-2 max-w-xl">
              Hover over pieces to experience multi-angle garment motion or launch our interactive 360° virtual turntable.
            </p>
          </div>

          {/* Search & Sort Controls */}
          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            {/* Search Input */}
            <div className="relative flex-1 sm:w-64">
              <Search className="w-3.5 h-3.5 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search cashmere, silk, gowns..."
                className="w-full pl-9 pr-3 py-2 rounded-full bg-[#141414] border border-[#262626] text-xs text-white placeholder:text-gray-500 focus:outline-none focus:border-[#C5A059] font-sans"
              />
            </div>

            {/* Sort Selector */}
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="px-4 py-2 rounded-full bg-[#141414] border border-[#262626] text-xs text-gray-300 focus:outline-none focus:border-[#C5A059] font-sans cursor-pointer uppercase tracking-wider"
              >
                <option value="featured">Featured Runway</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Atelier Rated</option>
              </select>
            </div>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 border-b border-white/10 no-scrollbar">
          {[
            { id: 'all', label: 'All Collections' },
            { id: 'outerwear', label: 'Cashmere Coats' },
            { id: 'haute-couture', label: 'Gala Evening Gowns' },
            { id: 'tailored-suits', label: 'Tailored Blazers' },
            { id: 'silk-satin', label: 'Silk & Satin' },
            { id: 'avant-garde', label: 'Avant-Garde' },
            { id: 'accessories', label: 'Leather Accessories' }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs tracking-wider uppercase font-medium whitespace-nowrap transition-all ${
                activeCategory === cat.id
                  ? 'bg-[#C5A059] text-black font-semibold shadow-md shadow-[#C5A059]/20'
                  : 'bg-[#141414] text-gray-300 hover:text-white border border-[#262626] hover:bg-[#1E1E1E]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Product Cards Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 bg-[#111111] rounded-3xl border border-white/10">
            <Search className="w-12 h-12 text-gray-500 mx-auto mb-3" />
            <h3 className="font-cinzel text-lg font-bold text-white mb-1">No garments match your filter</h3>
            <p className="text-xs text-gray-400 mb-4">Try clearing your search query or selecting a different category.</p>
            <button
              onClick={() => { setActiveCategory('all'); setSearchQuery(''); }}
              className="px-6 py-2 rounded-full bg-[#C5A059] text-black text-xs font-semibold uppercase"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                currency={currency}
                isWishlisted={wishlist.some((p) => p.id === product.id)}
                onToggleWishlist={handleToggleWishlist}
                onQuickView={(p) => setQuickViewProduct(p)}
                onAddToCart={handleAddToCart}
                onOpenCustomizerWithProduct={() => handleOpenCustomizer()}
              />
            ))}
          </div>
        )}

      </section>

      {/* Bespoke Garment Customizer Studio Section */}
      <BespokeCustomizer
        currency={currency}
        onAddToCart={handleAddBespokeToCart}
      />

      {/* Virtual AI Stylist Powered by Gemini */}
      <VirtualAIStylist
        currency={currency}
        onOpenCustomizer={handleOpenCustomizer}
      />

      {/* Curated Outfit Wardrobe Builder */}
      <OutfitBuilder
        currency={currency}
        onAddLookToBag={handleAddMultipleToCart}
      />

      {/* Footer */}
      <Footer />

      {/* Quick View Modal */}
      {quickViewProduct && (
        <ProductQuickView
          product={quickViewProduct}
          currency={currency}
          isWishlisted={wishlist.some((p) => p.id === quickViewProduct.id)}
          onToggleWishlist={handleToggleWishlist}
          onAddToCart={handleAddToCart}
          onOpenCustomizerWithProduct={() => {
            setQuickViewProduct(null);
            handleOpenCustomizer();
          }}
          onClose={() => setQuickViewProduct(null)}
        />
      )}

      {/* Cart Bag Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveCartItem}
        currency={currency}
        onProceedToCheckout={handleProceedToCheckout}
      />

      {/* Wishlist Drawer */}
      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlistItems={wishlist}
        onRemoveWishlist={handleToggleWishlist}
        onAddToCart={(p) => handleAddToCart(p)}
        currency={currency}
      />

      {/* Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        currency={currency}
        discountAmount={checkoutDiscount}
        promoCode={checkoutPromoCode}
        onOrderSuccess={() => setCartItems([])}
      />

    </div>
  );
}
