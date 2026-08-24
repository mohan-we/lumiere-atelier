import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Sliders, Sparkles, Check, RefreshCw, Scissors, Award, 
  ShoppingBag, Shield, Feather, Layers, Type, Eye, Download, Info
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { 
  GARMENT_BASE_TYPES, BESPOKE_FABRICS, BESPOKE_COLORS, 
  BESPOKE_LAPELS, BESPOKE_HARDWARE, BESPOKE_LININGS, 
  BESPOKE_SILHOUETTES, DEFAULT_BESPOKE_CONFIG 
} from '../data/customizerData';
import { BespokeGarmentConfig, Currency } from '../types';
import { formatPrice } from '../utils/currency';

interface BespokeCustomizerProps {
  currency: Currency;
  onAddToCart: (bespokeItem: {
    isBespoke: boolean;
    bespokeConfig: BespokeGarmentConfig;
    customTitle: string;
    selectedSize: string;
    unitPrice: number;
  }) => void;
  onClose?: () => void;
}

export const BespokeCustomizer: React.FC<BespokeCustomizerProps> = ({
  currency,
  onAddToCart,
  onClose
}) => {
  const [config, setConfig] = useState<BespokeGarmentConfig>(DEFAULT_BESPOKE_CONFIG);
  const [activeTab, setActiveTab] = useState<'garment' | 'fabric' | 'color' | 'lapel' | 'hardware' | 'lining' | 'silhouette' | 'monogram'>('garment');
  const [isRotatingPreview, setIsRotatingPreview] = useState(false);
  const [isAnalyzingAI, setIsAnalyzingAI] = useState(false);
  const [aiCritique, setAiCritique] = useState<{
    verdict: string;
    harmonyScore: number;
    aestheticCritique: string;
    suggestedOccasions: string[];
    curatorNote: string;
  } | null>(null);

  const currentBaseType = GARMENT_BASE_TYPES.find((g) => g.id === config.garmentType) || GARMENT_BASE_TYPES[0];

  // Calculate live dynamic price
  const calculateTotal = () => {
    const base = currentBaseType.basePrice;
    const fabricMultiplied = base * config.fabric.priceMultiplier;
    const extras = config.lapel.price + config.hardware.price + config.lining.price;
    const monogramCost = config.monogram.placement !== 'none' && config.monogram.text.trim() ? 65 : 0;
    return Math.round(fabricMultiplied + extras + monogramCost);
  };

  const totalPrice = calculateTotal();

  // Trigger AI Tailor Sartorialist Critique
  const handleGenerateCritique = async () => {
    setIsAnalyzingAI(true);
    try {
      const response = await fetch('/api/gemini/customizer-critique', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          garmentType: currentBaseType.name,
          fabric: config.fabric.name,
          color: config.color,
          lapel: config.lapel.name,
          buttons: config.hardware.name,
          lining: config.lining.name,
          silhouette: config.silhouette.name,
          monogram: config.monogram
        })
      });
      const data = await response.json();
      setAiCritique(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsAnalyzingAI(false);
    }
  };

  // Add Bespoke Piece to Bag
  const handleAddToBag = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#c5a059', '#ffffff', '#111111']
    });

    onAddToCart({
      isBespoke: true,
      bespokeConfig: config,
      customTitle: `Bespoke ${currentBaseType.name} (${config.color.name} ${config.fabric.name})`,
      selectedSize: config.selectedSize,
      unitPrice: totalPrice
    });
  };

  return (
    <section id="bespoke-atelier-section" className="py-12 lg:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Header Title & Subtitle */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C5A059]/10 border border-[#C5A059]/30 text-[#DFC283] text-xs tracking-[0.25em] uppercase mb-4">
          <Scissors className="w-3.5 h-3.5" />
          <span>LUMIÈRE HAUTE ATELIER</span>
        </div>
        <h2 className="font-cinzel text-3xl sm:text-5xl font-bold text-white mb-4 tracking-tight">
          BESPOKE GARMENT CUSTOMIZER
        </h2>
        <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
          Craft your one-of-a-kind sartorial masterpiece. Select luxury Italian fabrics, sculpted lapels, 
          custom hardware, and hand-embroidered monograms with live architectural visualization.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left 7 Columns: Visual Canvas & Layer Shader */}
        <div className="lg:col-span-7 bg-[#0F0F0F] rounded-3xl border border-white/10 p-6 lg:p-8 flex flex-col items-center justify-between relative overflow-hidden shadow-2xl">
          
          {/* Top Canvas Badges */}
          <div className="w-full flex items-center justify-between z-10 mb-4">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-[#DFC283] text-xs font-mono">
                {currentBaseType.name}
              </span>
              <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-gray-300 text-xs">
                {config.fabric.name}
              </span>
            </div>

            <button
              onClick={() => setIsRotatingPreview(!isRotatingPreview)}
              className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1A1A1A] text-xs text-gray-300 hover:text-[#C5A059] border border-white/10 transition-colors"
            >
              <RefreshCw className={`w-3 h-3 ${isRotatingPreview ? 'animate-spin' : ''}`} />
              <span>{isRotatingPreview ? 'Angle Flip' : 'Inspect Angle'}</span>
            </button>
          </div>

          {/* Dynamic Interactive SVG / Layer Canvas */}
          <div className="relative w-full max-w-md aspect-[3/4] flex items-center justify-center my-4">
            
            {/* Ambient Shadow & Glow under garment */}
            <div
              className="absolute w-64 h-64 rounded-full blur-[80px] opacity-40 transition-colors duration-700 pointer-events-none"
              style={{ backgroundColor: config.color.hex }}
            />

            {/* Base Garment Photo with Texture Filter Blend */}
            <div className="relative w-full h-full rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-[#0A0A0A]">
              <img
                src={currentBaseType.image}
                alt={currentBaseType.name}
                className="w-full h-full object-cover object-top filter contrast-[1.05]"
              />

              {/* Color Blend Layer */}
              <div
                className="absolute inset-0 mix-blend-color opacity-75 transition-colors duration-500 pointer-events-none"
                style={{ backgroundColor: config.color.hex }}
              />

              {/* Lighting Highlights & Shadows */}
              <div
                className="absolute inset-0 mix-blend-overlay opacity-50 pointer-events-none bg-gradient-to-tr from-black/80 via-transparent to-white/20"
              />

              {/* Monogram Overlay Badge */}
              {config.monogram.text.trim() && config.monogram.placement !== 'none' && (
                <div
                  className={`absolute z-20 px-2 py-1 rounded border shadow-lg backdrop-blur-sm pointer-events-none transition-all ${
                    config.monogram.placement === 'left-chest'
                      ? 'top-1/3 left-1/3'
                      : config.monogram.placement === 'cuff'
                      ? 'bottom-1/4 right-1/4'
                      : 'top-1/2 left-1/4'
                  }`}
                  style={{
                    borderColor: config.monogram.threadColor,
                    backgroundColor: 'rgba(0,0,0,0.6)'
                  }}
                >
                  <span
                    className={`text-xs tracking-widest uppercase font-bold ${
                      config.monogram.font === 'classic-serif'
                        ? 'font-serif'
                        : config.monogram.font === 'script-haute'
                        ? 'font-cormorant italic'
                        : 'font-mono'
                    }`}
                    style={{ color: config.monogram.threadColor }}
                  >
                    {config.monogram.text}
                  </span>
                </div>
              )}

              {/* Hardware Button Accent Overlay */}
              <div className="absolute bottom-1/3 left-1/2 -translate-x-1/2 flex flex-col gap-4 pointer-events-none">
                {[...Array(3)].map((_, i) => (
                  <div
                    key={i}
                    className="w-3 h-3 rounded-full shadow-md border border-black/40 transition-colors duration-300"
                    style={{ backgroundColor: config.hardware.color }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Dynamic Configuration Specs Strip */}
          <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-2 pt-4 border-t border-white/10 text-center">
            <div className="p-2 rounded-xl bg-[#141414]">
              <span className="text-[10px] text-gray-500 uppercase tracking-wider block">Lapel</span>
              <span className="text-xs text-[#DFC283] font-medium truncate block">{config.lapel.name}</span>
            </div>
            <div className="p-2 rounded-xl bg-[#141414]">
              <span className="text-[10px] text-gray-500 uppercase tracking-wider block">Hardware</span>
              <span className="text-xs text-[#DFC283] font-medium truncate block">{config.hardware.name}</span>
            </div>
            <div className="p-2 rounded-xl bg-[#141414]">
              <span className="text-[10px] text-gray-500 uppercase tracking-wider block">Lining</span>
              <span className="text-xs text-[#DFC283] font-medium truncate block">{config.lining.name}</span>
            </div>
            <div className="p-2 rounded-xl bg-[#141414]">
              <span className="text-[10px] text-gray-500 uppercase tracking-wider block">Silhouette</span>
              <span className="text-xs text-[#DFC283] font-medium truncate block">{config.silhouette.name}</span>
            </div>
          </div>

          {/* AI Tailor Critique Section */}
          <div className="w-full mt-6 pt-6 border-t border-white/10">
            {aiCritique ? (
              <div className="p-4 rounded-2xl bg-gradient-to-br from-[#1A1A1A] to-[#121212] border border-[#C5A059]/30">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2 text-[#C5A059]">
                    <Sparkles className="w-4 h-4" />
                    <span className="text-xs font-bold tracking-widest uppercase">{aiCritique.verdict}</span>
                  </div>
                  <span className="text-xs font-mono text-emerald-400 font-semibold">
                    {aiCritique.harmonyScore}% Harmony Score
                  </span>
                </div>
                <p className="text-xs text-gray-300 leading-relaxed mb-3 font-sans">
                  {aiCritique.aestheticCritique}
                </p>
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[10px] uppercase tracking-wider text-gray-500">Suited For:</span>
                  {aiCritique.suggestedOccasions.map((occ, idx) => (
                    <span key={idx} className="px-2 py-0.5 rounded-md bg-[#222222] text-[#DFC283] text-[10px]">
                      {occ}
                    </span>
                  ))}
                </div>
              </div>
            ) : (
              <button
                onClick={handleGenerateCritique}
                disabled={isAnalyzingAI}
                className="w-full py-3 px-4 rounded-xl bg-[#161616] hover:bg-[#202020] border border-[#C5A059]/30 text-[#DFC283] text-xs font-semibold tracking-wider uppercase flex items-center justify-center gap-2 transition-colors"
              >
                <Sparkles className={`w-4 h-4 ${isAnalyzingAI ? 'animate-spin text-[#C5A059]' : ''}`} />
                <span>{isAnalyzingAI ? 'Master Tailor AI Evaluating Harmony...' : 'Get AI Master Tailor Critique'}</span>
              </button>
            )}
          </div>

        </div>

        {/* Right 5 Columns: Customizer Controls Accordion / Tabs */}
        <div className="lg:col-span-5 bg-[#0F0F0F] rounded-3xl border border-white/10 p-6 lg:p-8 flex flex-col justify-between shadow-2xl">
          
          <div>
            {/* Customization Navigation Tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-3 mb-6 border-b border-white/10 no-scrollbar">
              {[
                { id: 'garment', label: 'Silhouettes', icon: Scissors },
                { id: 'fabric', label: 'Fabrics', icon: Feather },
                { id: 'color', label: 'Palette', icon: Layers },
                { id: 'lapel', label: 'Lapels', icon: Sliders },
                { id: 'hardware', label: 'Buttons', icon: Award },
                { id: 'lining', label: 'Lining', icon: Shield },
                { id: 'monogram', label: 'Monogram', icon: Type }
              ].map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`px-3 py-2 rounded-xl text-xs font-medium tracking-wider whitespace-nowrap flex items-center gap-1.5 transition-all ${
                      isActive
                        ? 'bg-[#C5A059] text-black font-semibold shadow-md shadow-[#C5A059]/20'
                        : 'bg-[#161616] text-gray-300 hover:text-white hover:bg-[#222222]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* TAB CONTENT 1: Garment Silhouette Base */}
            {activeTab === 'garment' && (
              <div className="space-y-3 animate-fadeIn">
                <h4 className="text-xs uppercase tracking-widest text-[#C5A059] font-semibold mb-3">
                  1. Select Garment Architecture
                </h4>
                {GARMENT_BASE_TYPES.map((garment) => (
                  <button
                    key={garment.id}
                    onClick={() => setConfig({ ...config, garmentType: garment.id as any })}
                    className={`w-full p-3.5 rounded-2xl border text-left flex items-center justify-between transition-all ${
                      config.garmentType === garment.id
                        ? 'border-[#C5A059] bg-[#1C1A14] shadow-lg shadow-[#C5A059]/10'
                        : 'border-white/10 bg-[#141414] hover:border-gray-600'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-cinzel text-sm font-bold text-white">{garment.name}</span>
                        {config.garmentType === garment.id && (
                          <Check className="w-4 h-4 text-[#C5A059]" />
                        )}
                      </div>
                      <p className="text-xs text-gray-400 mt-1 font-sans">{garment.description}</p>
                      <span className="text-[10px] text-[#DFC283]/80 font-mono mt-1 block">
                        {garment.estimatedDays}
                      </span>
                    </div>
                    <span className="text-sm font-mono font-bold text-[#DFC283] pl-4 whitespace-nowrap">
                      {formatPrice(garment.basePrice, currency)}
                    </span>
                  </button>
                ))}
              </div>
            )}

            {/* TAB CONTENT 2: Luxury Fabrics */}
            {activeTab === 'fabric' && (
              <div className="space-y-3 animate-fadeIn">
                <h4 className="text-xs uppercase tracking-widest text-[#C5A059] font-semibold mb-3">
                  2. Select Master Mill Fabric
                </h4>
                {BESPOKE_FABRICS.map((fab) => (
                  <button
                    key={fab.id}
                    onClick={() => setConfig({ ...config, fabric: fab })}
                    className={`w-full p-3.5 rounded-2xl border text-left flex items-center gap-3 transition-all ${
                      config.fabric.id === fab.id
                        ? 'border-[#C5A059] bg-[#1C1A14]'
                        : 'border-white/10 bg-[#141414] hover:border-gray-600'
                    }`}
                  >
                    <img
                      src={fab.textureUrl}
                      alt={fab.name}
                      className="w-12 h-12 rounded-xl object-cover border border-white/10"
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="font-cinzel text-xs font-bold text-white">{fab.name}</span>
                        {config.fabric.id === fab.id && <Check className="w-4 h-4 text-[#C5A059]" />}
                      </div>
                      <span className="text-[10px] text-gray-400 block font-mono">
                        {fab.origin} • {fab.weight}
                      </span>
                      <p className="text-[11px] text-gray-300 mt-0.5">{fab.description}</p>
                    </div>
                  </button>
                ))}
              </div>
            )}

            {/* TAB CONTENT 3: Color Palette */}
            {activeTab === 'color' && (
              <div className="space-y-4 animate-fadeIn">
                <h4 className="text-xs uppercase tracking-widest text-[#C5A059] font-semibold mb-3">
                  3. Select Atelier Colorway
                </h4>
                <div className="grid grid-cols-2 gap-3">
                  {BESPOKE_COLORS.map((col) => (
                    <button
                      key={col.id}
                      onClick={() => setConfig({ ...config, color: col })}
                      className={`p-3 rounded-2xl border flex items-center gap-3 text-left transition-all ${
                        config.color.id === col.id
                          ? 'border-[#C5A059] bg-[#1C1A14] ring-1 ring-[#C5A059]'
                          : 'border-white/10 bg-[#141414] hover:border-gray-600'
                      }`}
                    >
                      <div
                        className="w-7 h-7 rounded-full border border-white/20 shadow-md flex-shrink-0"
                        style={{ backgroundColor: col.hex }}
                      />
                      <div className="truncate">
                        <span className="text-xs font-semibold text-white block truncate">{col.name}</span>
                        <span className="text-[10px] text-gray-400 font-mono">{col.hex}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* TAB CONTENT 4: Lapels & Collars */}
            {activeTab === 'lapel' && (
              <div className="space-y-3 animate-fadeIn">
                <h4 className="text-xs uppercase tracking-widest text-[#C5A059] font-semibold mb-3">
                  4. Lapel & Collar Cut
                </h4>
                {BESPOKE_LAPELS.map((lap) => (
                  <button
                    key={lap.id}
                    onClick={() => setConfig({ ...config, lapel: lap })}
                    className={`w-full p-3.5 rounded-2xl border text-left flex items-center justify-between transition-all ${
                      config.lapel.id === lap.id
                        ? 'border-[#C5A059] bg-[#1C1A14]'
                        : 'border-white/10 bg-[#141414] hover:border-gray-600'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-cinzel text-xs font-bold text-white">{lap.name}</span>
                        {config.lapel.id === lap.id && <Check className="w-4 h-4 text-[#C5A059]" />}
                      </div>
                      <p className="text-xs text-gray-400 mt-1">{lap.description}</p>
                    </div>
                    {lap.price > 0 && (
                      <span className="text-xs font-mono text-[#DFC283] font-semibold pl-3">
                        +{formatPrice(lap.price, currency)}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            )}

            {/* TAB CONTENT 5: Hardware & Buttons */}
            {activeTab === 'hardware' && (
              <div className="space-y-3 animate-fadeIn">
                <h4 className="text-xs uppercase tracking-widest text-[#C5A059] font-semibold mb-3">
                  5. Buttons & Metal Hardware
                </h4>
                {BESPOKE_HARDWARE.map((hw) => (
                  <button
                    key={hw.id}
                    onClick={() => setConfig({ ...config, hardware: hw })}
                    className={`w-full p-3.5 rounded-2xl border text-left flex items-center justify-between transition-all ${
                      config.hardware.id === hw.id
                        ? 'border-[#C5A059] bg-[#1C1A14]'
                        : 'border-white/10 bg-[#141414] hover:border-gray-600'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="w-6 h-6 rounded-full border border-black/40 shadow"
                        style={{ backgroundColor: hw.color }}
                      />
                      <div>
                        <span className="font-cinzel text-xs font-bold text-white">{hw.name}</span>
                        {config.hardware.id === hw.id && (
                          <Check className="w-3.5 h-3.5 text-[#C5A059] inline-block ml-2" />
                        )}
                      </div>
                    </div>
                    {hw.price > 0 && (
                      <span className="text-xs font-mono text-[#DFC283] font-semibold">
                        +{formatPrice(hw.price, currency)}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            )}

            {/* TAB CONTENT 6: Inner Lining */}
            {activeTab === 'lining' && (
              <div className="space-y-3 animate-fadeIn">
                <h4 className="text-xs uppercase tracking-widest text-[#C5A059] font-semibold mb-3">
                  6. Silk Cupro Interior Lining
                </h4>
                {BESPOKE_LININGS.map((lin) => (
                  <button
                    key={lin.id}
                    onClick={() => setConfig({ ...config, lining: lin })}
                    className={`w-full p-3.5 rounded-2xl border text-left flex items-center justify-between transition-all ${
                      config.lining.id === lin.id
                        ? 'border-[#C5A059] bg-[#1C1A14]'
                        : 'border-white/10 bg-[#141414] hover:border-gray-600'
                    }`}
                  >
                    <div>
                      <span className="font-cinzel text-xs font-bold text-white">{lin.name}</span>
                      {config.lining.id === lin.id && (
                        <Check className="w-3.5 h-3.5 text-[#C5A059] inline-block ml-2" />
                      )}
                    </div>
                    {lin.price > 0 && (
                      <span className="text-xs font-mono text-[#DFC283] font-semibold">
                        +{formatPrice(lin.price, currency)}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            )}

            {/* TAB CONTENT 7: Monogram Embroidery */}
            {activeTab === 'monogram' && (
              <div className="space-y-4 animate-fadeIn">
                <h4 className="text-xs uppercase tracking-widest text-[#C5A059] font-semibold mb-1">
                  7. Hand-Embroidered Monogram
                </h4>
                <p className="text-xs text-gray-400 mb-3 font-sans">
                  Personalize with your initials or family crest motto (+{formatPrice(65, currency)}).
                </p>

                {/* Monogram Text Input */}
                <div>
                  <label className="text-[11px] text-gray-300 uppercase tracking-wider block mb-1">
                    Initials or Short Name (Max 5 chars)
                  </label>
                  <input
                    type="text"
                    maxLength={5}
                    value={config.monogram.text}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        monogram: { ...config.monogram, text: e.target.value.toUpperCase() }
                      })
                    }
                    placeholder="e.g. LV"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#141414] border border-white/10 text-white text-sm focus:outline-none focus:border-[#C5A059] font-mono uppercase"
                  />
                </div>

                {/* Placement Selector */}
                <div>
                  <label className="text-[11px] text-gray-300 uppercase tracking-wider block mb-1">
                    Placement
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'left-chest', label: 'Left Chest' },
                      { id: 'cuff', label: 'Sleeve Cuff' },
                      { id: 'inner-lapel', label: 'Inner Lapel' }
                    ].map((p) => (
                      <button
                        key={p.id}
                        onClick={() =>
                          setConfig({
                            ...config,
                            monogram: { ...config.monogram, placement: p.id as any }
                          })
                        }
                        className={`py-2 px-2 rounded-xl text-xs font-medium transition-all ${
                          config.monogram.placement === p.id
                            ? 'bg-[#C5A059] text-black font-semibold'
                            : 'bg-[#141414] text-gray-300 hover:text-white border border-white/10'
                        }`}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Thread Color */}
                <div>
                  <label className="text-[11px] text-gray-300 uppercase tracking-wider block mb-1">
                    Silk Thread Color
                  </label>
                  <div className="flex items-center gap-2">
                    {[
                      { name: 'Champagne Gold', hex: '#c5a059' },
                      { name: 'Pure Silver', hex: '#d4d8e2' },
                      { name: 'Tone-on-Tone Obsidian', hex: '#111218' },
                      { name: 'Imperial Bordeaux', hex: '#631427' }
                    ].map((t) => (
                      <button
                        key={t.name}
                        onClick={() =>
                          setConfig({
                            ...config,
                            monogram: { ...config.monogram, threadColor: t.hex }
                          })
                        }
                        className={`w-6 h-6 rounded-full border transition-all ${
                          config.monogram.threadColor === t.hex
                            ? 'ring-2 ring-[#C5A059] ring-offset-2 ring-offset-[#0F0F0F] scale-110'
                            : 'border-white/20'
                        }`}
                        style={{ backgroundColor: t.hex }}
                        title={t.name}
                      />
                    ))}
                  </div>
                </div>

              </div>
            )}
          </div>

          {/* Bottom Total Price & Add to Bag CTA */}
          <div className="pt-6 border-t border-white/10 mt-8">
            <div className="flex items-center justify-between mb-4">
              <div>
                <span className="text-[11px] text-gray-400 uppercase tracking-wider block">
                  Total Bespoke Commission
                </span>
                <span className="text-2xl font-bold font-mono text-[#DFC283]">
                  {formatPrice(totalPrice, currency)}
                </span>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-emerald-400 font-semibold block">
                  ✓ Free Global Atelier Fitting
                </span>
                <span className="text-[10px] text-gray-400">
                  Estimated {currentBaseType.estimatedDays}
                </span>
              </div>
            </div>

            <button
              id="bespoke-add-to-bag-btn"
              onClick={handleAddToBag}
              className="w-full py-4 px-6 rounded-full bg-gradient-to-r from-[#C5A059] via-[#D4AF37] to-[#B38E46] text-black font-bold text-sm tracking-[0.15em] uppercase hover:brightness-110 shadow-xl shadow-[#C5A059]/20 transition-all flex items-center justify-center gap-3"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Order Bespoke Garment</span>
            </button>
          </div>

        </div>

      </div>

    </section>
  );
};
