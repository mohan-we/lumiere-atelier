import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight, Sliders, Play, Pause, Compass, ShieldCheck } from 'lucide-react';
import { Currency } from '../types';
import { formatPrice } from '../utils/currency';

interface HeroCinematicProps {
  onExploreCollection: () => void;
  onOpenCustomizer: () => void;
  onOpenLookbook: () => void;
  currency: Currency;
}

const HERO_SLIDES = [
  {
    id: 1,
    tagline: 'AUTUMN / WINTER 2026',
    title: 'THE ARCHITECTURE OF PRESENCE',
    subtitle: 'Sculptured Italian Cashmere, fluid mulberry silk, and hand-embroidered bespoke craftsmanship in motion.',
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1800&auto=format&fit=crop',
    featuredProduct: 'The Obsidian Cashmere Trench',
    price: 1850,
    accentColor: '#d4af37'
  },
  {
    id: 2,
    tagline: 'HAUTE COUTURE RED CARPET',
    title: 'MOLTEN SILK & ETHEREAL SHIMMER',
    subtitle: 'Bias-cut drape gowns engineered to capture candlelight with hypnotic Parisian sophistication.',
    image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=1800&auto=format&fit=crop',
    featuredProduct: 'Aura Silk Satin Gala Gown',
    price: 2400,
    accentColor: '#c8868a'
  },
  {
    id: 3,
    tagline: 'MILANESE SARTORIAL ATELIER',
    title: 'COMMANDING LINES, RAZOR CUTS',
    subtitle: 'Super 180s Tasmanian wool floating canvas blazers tailored exclusively to your unique silhouette.',
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1800&auto=format&fit=crop',
    featuredProduct: 'Architectural Silk Blazer',
    price: 1450,
    accentColor: '#d4af37'
  }
];

export const HeroCinematic: React.FC<HeroCinematicProps> = ({
  onExploreCollection,
  onOpenCustomizer,
  onOpenLookbook,
  currency
}) => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isPlayingMotion, setIsPlayingMotion] = useState(true);

  useEffect(() => {
    if (!isPlayingMotion) return;
    const interval = setInterval(() => {
      setCurrentSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(interval);
  }, [isPlayingMotion]);

  const currentSlide = HERO_SLIDES[currentSlideIndex];

  return (
    <section className="relative min-h-[90vh] lg:min-h-[92vh] flex items-center justify-center overflow-hidden bg-[#0A0A0A]">
      
      {/* Background Moving Photo Layer with Smooth Transition */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide.id}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 z-0"
        >
          <img
            src={currentSlide.image}
            alt={currentSlide.title}
            className="w-full h-full object-cover object-top filter brightness-[0.62] contrast-[1.08] animate-slow-pan"
          />
          {/* Multi-gradient Vignette Overlay for Ultra Classy Cinematic Depth */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/40 to-black/60" />
          <div className="absolute inset-0 bg-radial-gradient from-transparent via-[#0A0A0A]/30 to-[#0A0A0A]/80" />
        </motion.div>
      </AnimatePresence>

      {/* Decorative Subtle Gold Ambient Flares */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-[#C5A059]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/10 w-96 h-96 bg-[#8C6D37]/10 rounded-full blur-[160px] pointer-events-none" />

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 flex flex-col justify-between h-full min-h-[85vh]">
        
        {/* Top Runway Badges & Season Indicator */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/50 backdrop-blur-md border border-[#C5A059]/30 text-[#DFC283] text-xs tracking-[0.25em] uppercase"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>{currentSlide.tagline}</span>
          </motion.div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsPlayingMotion(!isPlayingMotion)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/50 backdrop-blur-md border border-white/10 text-xs text-gray-300 hover:text-white transition-colors"
              title={isPlayingMotion ? 'Pause Ambient Slideshow' : 'Resume Ambient Slideshow'}
            >
              {isPlayingMotion ? (
                <>
                  <Pause className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span className="text-[11px] tracking-wider uppercase">Live Motion</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span className="text-[11px] tracking-wider uppercase">Paused</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Center Main Headline & Value Proposition */}
        <div className="my-auto max-w-3xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide.id}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="font-cinzel text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.08] mb-6">
                {currentSlide.title}
              </h1>
              <p className="text-base sm:text-xl text-gray-200/90 font-light leading-relaxed max-w-2xl mb-10 font-sans">
                {currentSlide.subtitle}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 sm:gap-6">
                <button
                  id="hero-explore-collection-btn"
                  onClick={onExploreCollection}
                  className="px-8 py-4 rounded-full bg-gradient-to-r from-[#C5A059] via-[#D4AF37] to-[#B38E46] text-black font-semibold text-sm tracking-[0.15em] uppercase hover:brightness-110 shadow-lg shadow-[#C5A059]/20 transition-all flex items-center gap-3 group"
                >
                  <span>Explore Collection</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  id="hero-bespoke-customizer-btn"
                  onClick={onOpenCustomizer}
                  className="px-8 py-4 rounded-full bg-black/60 backdrop-blur-md border border-[#C5A059]/40 text-[#DFC283] font-medium text-sm tracking-[0.15em] uppercase hover:bg-[#C5A059]/10 hover:border-[#C5A059] transition-all flex items-center gap-2.5"
                >
                  <Sliders className="w-4 h-4 text-[#C5A059]" />
                  <span>Customize Garment</span>
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Bar: Slide Selector & Featured Look Tag */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-8 border-t border-white/10">
          
          {/* Slide Indicator Bars */}
          <div className="flex items-center gap-3">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                onClick={() => setCurrentSlideIndex(idx)}
                className="group py-2 focus:outline-none"
              >
                <div className="flex items-center gap-2">
                  <div
                    className={`h-1 transition-all rounded-full ${
                      currentSlideIndex === idx
                        ? 'w-12 bg-[#C5A059]'
                        : 'w-4 bg-white/20 group-hover:bg-white/50'
                    }`}
                  />
                  <span className={`text-[10px] tracking-widest uppercase font-mono ${
                    currentSlideIndex === idx ? 'text-[#DFC283]' : 'text-gray-400 opacity-60'
                  }`}>
                    0{idx + 1}
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* Current Featured Piece Quick Preview Card */}
          <div className="bg-[#121212]/85 backdrop-blur-md border border-white/10 rounded-xl px-4 py-2.5 flex items-center gap-4">
            <div>
              <span className="text-[10px] uppercase tracking-widest text-[#DFC283]/90 block font-light">
                Runway Feature
              </span>
              <span className="text-sm font-cinzel text-white font-semibold">
                {currentSlide.featuredProduct}
              </span>
            </div>
            <div className="border-l border-white/10 pl-4 text-right">
              <span className="text-sm font-semibold text-[#DFC283]">
                {formatPrice(currentSlide.price, currency)}
              </span>
            </div>
            <button
              onClick={onOpenLookbook}
              className="p-1.5 rounded-lg bg-[#C5A059]/20 text-[#DFC283] hover:bg-[#C5A059]/30 transition-colors"
              title="Watch Moving Lookbook"
            >
              <Compass className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>

      {/* Kinetic Runway Ticker */}
      <div className="absolute bottom-0 inset-x-0 bg-[#070707] border-t border-white/10 py-2 overflow-hidden pointer-events-none">
        <div className="flex whitespace-nowrap animate-marquee">
          {[...Array(4)].map((_, idx) => (
            <div key={idx} className="flex items-center gap-8 text-[11px] tracking-[0.3em] uppercase text-gray-400 font-mono mx-4">
              <span>PARIS COUTURE WEEK 2026</span>
              <span className="text-[#C5A059]">✦</span>
              <span>100% ITALIAN MONGOLIAN CASHMERE</span>
              <span className="text-[#C5A059]">✦</span>
              <span>REAL-TIME 360° BESPOKE ATELIER</span>
              <span className="text-[#C5A059]">✦</span>
              <span>SUSTAINABLE REGENERATIVE SILK</span>
              <span className="text-[#C5A059]">✦</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
