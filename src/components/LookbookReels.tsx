import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, Compass, ShoppingBag, Sparkles, ChevronRight, ChevronLeft, Volume2, VolumeX, Eye } from 'lucide-react';
import { LOOKBOOK_SCENES } from '../data/lookbooks';
import { LUXURY_PRODUCTS } from '../data/products';
import { Currency, Product } from '../types';
import { formatPrice } from '../utils/currency';

interface LookbookReelsProps {
  currency: Currency;
  onSelectProduct: (product: Product) => void;
  onOpenCustomizer: () => void;
}

export const LookbookReels: React.FC<LookbookReelsProps> = ({
  currency,
  onSelectProduct,
  onOpenCustomizer
}) => {
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [selectedHotspot, setSelectedHotspot] = useState<any | null>(null);

  const scene = LOOKBOOK_SCENES[activeSceneIndex];

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setActiveSceneIndex((prev) => (prev + 1) % LOOKBOOK_SCENES.length);
      setSelectedHotspot(null);
    }, 7000);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const handleHotspotClick = (hotspot: any) => {
    setSelectedHotspot(hotspot);
    const matchedProduct = LUXURY_PRODUCTS.find((p) => p.id === hotspot.productId);
    if (matchedProduct) {
      onSelectProduct(matchedProduct);
    }
  };

  return (
    <section id="lookbook-reels-section" className="py-16 lg:py-24 bg-[#0A0A0A] relative overflow-hidden border-y border-white/10">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs tracking-[0.25em] uppercase mb-4">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              <span>CINEMATIC EDITORIAL STORIES</span>
            </div>
            <h2 className="font-cinzel text-3xl sm:text-5xl font-bold text-white tracking-tight">
              MOVING LOOKBOOK REELS
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#141414] border border-[#262626] text-xs text-gray-300 hover:text-white transition-colors"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span>Pause Story Reel</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span>Autoplay Reels</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Cinematic Reel Container */}
        <div className="relative aspect-[16/9] lg:aspect-[21/9] w-full rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-black">
          
          {/* Moving Photo / Visual Slide */}
          <AnimatePresence mode="wait">
            <motion.div
              key={scene.id}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 1.2 }}
              className="absolute inset-0"
            >
              <img
                src={scene.imageUrl}
                alt={scene.title}
                className="w-full h-full object-cover object-center filter brightness-75 contrast-105 animate-slow-pan"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-black/30 to-black/50" />
            </motion.div>
          </AnimatePresence>

          {/* Interactive Garment Hotspots */}
          {scene.hotspots.map((spot, idx) => (
            <div
              key={idx}
              className="absolute z-30 -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
            >
              <button
                onClick={() => handleHotspotClick(spot)}
                className="group relative flex items-center justify-center focus:outline-none"
              >
                <div className="w-8 h-8 rounded-full bg-[#C5A059]/90 backdrop-blur-md flex items-center justify-center shadow-xl animate-pulse">
                  <span className="w-3 h-3 rounded-full bg-black"></span>
                </div>
                <span className="absolute -bottom-7 px-2.5 py-1 rounded-md bg-black/85 backdrop-blur-md border border-[#C5A059]/40 text-[#DFC283] text-[10px] font-mono whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
                  {spot.title} • {formatPrice(spot.price, currency)}
                </span>
              </button>
            </div>
          ))}

          {/* Top Location & Collection Overlay */}
          <div className="absolute top-6 left-6 z-20">
            <span className="text-xs uppercase tracking-widest text-[#DFC283] font-mono block">
              {scene.collection} • {scene.season}
            </span>
            <span className="text-[11px] text-gray-300 tracking-wider">
              {scene.location}
            </span>
          </div>

          {/* Bottom Captions & Scene Switcher */}
          <div className="absolute bottom-6 inset-x-6 z-20 flex flex-col md:flex-row items-start md:items-end justify-between gap-4">
            <div className="max-w-xl">
              <h3 className="font-cinzel text-2xl sm:text-3xl font-bold text-white mb-2">
                {scene.title}
              </h3>
              <p className="font-cormorant text-lg sm:text-xl text-[#DFC283]/90 italic">
                {scene.quote}
              </p>
            </div>

            {/* Next / Previous Scene Arrows */}
            <div className="flex items-center gap-2">
              {LOOKBOOK_SCENES.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setActiveSceneIndex(idx);
                    setIsPlaying(false);
                  }}
                  className={`h-1.5 rounded-full transition-all ${
                    activeSceneIndex === idx ? 'w-8 bg-[#C5A059]' : 'w-3 bg-white/20 hover:bg-white/50'
                  }`}
                />
              ))}
            </div>
          </div>

        </div>

      </div>

    </section>
  );
};
