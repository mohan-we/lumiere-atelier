import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Compass, Send, Check, ArrowRight, Sliders, RefreshCw, Star } from 'lucide-react';
import { AIStylistRecommendation, Currency } from '../types';

interface VirtualAIStylistProps {
  currency: Currency;
  onExploreProductByName?: (productName: string) => void;
  onOpenCustomizer?: () => void;
}

const OCCASIONS = [
  'Monaco Grand Gala & Black Tie',
  'Private Art Vernissage & SoHo Opening',
  'Paris Fashion Week Runway Front-Row',
  'Executive Boardroom & Tech Keynote',
  'French Riviera Sunset Cocktail',
  'Intimate Candlelit Michelin Dinner'
];

const VIBES = [
  'Quiet Luxury & Italian Cashmere',
  'Avant-Garde Architecture',
  'Parisian Haute Couture',
  'Neo-Tokyo Technical Silk',
  'Fluid Genderless Opulence'
];

export const VirtualAIStylist: React.FC<VirtualAIStylistProps> = ({
  currency,
  onExploreProductByName,
  onOpenCustomizer
}) => {
  const [selectedOccasion, setSelectedOccasion] = useState(OCCASIONS[0]);
  const [selectedVibe, setSelectedVibe] = useState(VIBES[0]);
  const [customPrompt, setCustomPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [recommendation, setRecommendation] = useState<AIStylistRecommendation | null>(null);

  const handleCurateLook = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch('/api/gemini/stylist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          occasion: selectedOccasion,
          vibe: selectedVibe,
          prompt: customPrompt || `Curate a stunning outfit for ${selectedOccasion} with ${selectedVibe} aesthetic.`
        })
      });

      const data = await response.json();
      setRecommendation(data);
    } catch (err) {
      console.error('Stylist Error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="ai-stylist-section" className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#141414] via-[#1C1A14] to-[#141414] rounded-3xl border border-[#C5A059]/30 p-8 lg:p-12 relative overflow-hidden shadow-2xl">
        
        {/* Subtle Ambient Decorative Sparkles */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#C5A059]/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C5A059]/20 border border-[#C5A059]/40 text-[#DFC283] text-xs tracking-[0.25em] uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>POWERED BY GEMINI AI</span>
          </div>

          <h2 className="font-cinzel text-3xl sm:text-5xl font-bold text-white mb-4 tracking-tight">
            VIRTUAL HAUTE COUTURE STYLIST
          </h2>
          
          <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-8">
            Tell our Parisian AI Creative Director your upcoming gala, mood, or destination. 
            Receive a custom wardrobe curation with matching color harmonies and bespoke garment recommendations.
          </p>

          {/* Quick Occasion Selection Chips */}
          <div className="mb-6">
            <label className="text-xs uppercase tracking-widest text-[#C5A059] font-semibold block mb-2">
              Select Your Occasion
            </label>
            <div className="flex flex-wrap gap-2">
              {OCCASIONS.map((occ) => (
                <button
                  key={occ}
                  type="button"
                  onClick={() => setSelectedOccasion(occ)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all ${
                    selectedOccasion === occ
                      ? 'bg-[#C5A059] text-black font-semibold shadow-md shadow-[#C5A059]/20'
                      : 'bg-[#0A0A0A] text-gray-300 hover:text-white border border-white/10'
                  }`}
                >
                  {occ}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Aesthetic Vibe Chips */}
          <div className="mb-6">
            <label className="text-xs uppercase tracking-widest text-[#C5A059] font-semibold block mb-2">
              Select Aesthetic Vibe
            </label>
            <div className="flex flex-wrap gap-2">
              {VIBES.map((vb) => (
                <button
                  key={vb}
                  type="button"
                  onClick={() => setSelectedVibe(vb)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all ${
                    selectedVibe === vb
                      ? 'bg-[#C5A059] text-black font-semibold shadow-md shadow-[#C5A059]/20'
                      : 'bg-[#0A0A0A] text-gray-300 hover:text-white border border-white/10'
                  }`}
                >
                  {vb}
                </button>
              ))}
            </div>
          </div>

          {/* Custom Prompt Form */}
          <form onSubmit={handleCurateLook} className="flex flex-col sm:flex-row items-center gap-3">
            <input
              type="text"
              value={customPrompt}
              onChange={(e) => setCustomPrompt(e.target.value)}
              placeholder="Or write custom styling request (e.g. 'Opening night in Venice with velvet accents')..."
              className="w-full px-5 py-3.5 rounded-full bg-[#0A0A0A] border border-white/10 text-white text-sm focus:outline-none focus:border-[#C5A059] placeholder:text-gray-500 font-sans"
            />
            <button
              id="generate-styling-btn"
              type="submit"
              disabled={isLoading}
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-gradient-to-r from-[#C5A059] via-[#D4AF37] to-[#B38E46] text-black font-bold text-xs tracking-[0.2em] uppercase hover:brightness-110 shadow-lg shadow-[#C5A059]/20 transition-all flex items-center justify-center gap-2 whitespace-nowrap"
            >
              {isLoading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Curating...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Curate My Look</span>
                </>
              )}
            </button>
          </form>

        </div>

      </div>

      {/* Stylist Recommendation Output Card */}
      <AnimatePresence>
        {recommendation && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6 }}
            className="mt-8 bg-[#0F0F0F] rounded-3xl border border-[#C5A059]/40 p-6 lg:p-10 shadow-2xl"
          >
            <div className="flex flex-col lg:flex-row items-start justify-between gap-6 pb-6 border-b border-white/10">
              <div>
                <div className="flex items-center gap-2 text-[#C5A059] mb-2">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="text-xs font-bold tracking-[0.2em] uppercase font-mono">
                    CURATED SILHOUETTE • {recommendation.confidenceScore}% COMPATIBILITY
                  </span>
                </div>
                <h3 className="font-cinzel text-2xl sm:text-4xl font-bold text-white mb-2">
                  {recommendation.stylingTitle}
                </h3>
                <p className="text-gray-300 text-sm max-w-2xl leading-relaxed">
                  {recommendation.vibeSummary}
                </p>
              </div>

              {/* Color Harmony Swatch Strip */}
              <div className="bg-[#141414] p-4 rounded-2xl border border-white/10">
                <span className="text-[10px] uppercase tracking-widest text-gray-400 block mb-2">
                  Color Harmony Palette
                </span>
                <div className="flex items-center gap-2">
                  {recommendation.colorPalette?.map((hex, idx) => (
                    <div key={idx} className="flex flex-col items-center gap-1">
                      <div
                        className="w-8 h-8 rounded-lg border border-white/20 shadow-md"
                        style={{ backgroundColor: hex }}
                      />
                      <span className="text-[9px] font-mono text-gray-400">{hex}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Core Outfit Concept Narrative */}
            <div className="my-6 p-5 rounded-2xl bg-[#141414] border border-white/10">
              <span className="text-xs uppercase tracking-widest text-[#C5A059] font-semibold block mb-1">
                Outfit Architectural Blueprint
              </span>
              <p className="text-sm text-gray-200 leading-relaxed font-sans">
                {recommendation.outfitConcept}
              </p>
            </div>

            {/* Recommended Pieces Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 my-6">
              {recommendation.recommendedPieces?.map((piece, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-[#141414] border border-white/10 flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-[#C5A059]/90 font-mono block mb-1">
                      {piece.category}
                    </span>
                    <h4 className="font-cinzel text-sm font-bold text-white mb-2">{piece.name}</h4>
                    <p className="text-xs text-gray-400 leading-relaxed">{piece.reason}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Pro High-Fashion Styling Tips */}
            <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div>
                <span className="text-xs uppercase tracking-widest text-[#C5A059] font-semibold block mb-2">
                  Parisian Atelier Styling Tips
                </span>
                <ul className="space-y-1 text-xs text-gray-300">
                  {recommendation.stylingTips?.map((tip, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059]" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {onOpenCustomizer && (
                <button
                  onClick={onOpenCustomizer}
                  className="px-6 py-3 rounded-full bg-[#C5A059] text-black font-semibold text-xs tracking-wider uppercase hover:bg-[#D4AF37] transition-colors flex items-center gap-2 whitespace-nowrap shadow-lg shadow-[#C5A059]/20"
                >
                  <Sliders className="w-3.5 h-3.5" />
                  <span>Customize in Atelier</span>
                </button>
              )}
            </div>

          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
};
