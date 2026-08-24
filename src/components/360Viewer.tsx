import React, { useState, useRef, useEffect } from 'react';
import { RotateCw, Play, Pause, ZoomIn, ZoomOut, Sparkles, Compass, Eye } from 'lucide-react';
import { Product } from '../types';

interface ThreeSixtyViewerProps {
  product: Product;
  autoPlayDefault?: boolean;
}

export const ThreeSixtyViewer: React.FC<ThreeSixtyViewerProps> = ({
  product,
  autoPlayDefault = false
}) => {
  const frames = product.threeSixtyImages && product.threeSixtyImages.length > 0
    ? product.threeSixtyImages
    : product.images;

  const totalFrames = frames.length;
  const [currentFrame, setCurrentFrame] = useState(0);
  const [isAutoSpinning, setIsAutoSpinning] = useState(autoPlayDefault);
  const [isZoomed, setIsZoomed] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // Auto-spin animation effect
  useEffect(() => {
    if (!isAutoSpinning) return;
    const interval = setInterval(() => {
      setCurrentFrame((prev) => (prev + 1) % totalFrames);
    }, 180);
    return () => clearInterval(interval);
  }, [isAutoSpinning, totalFrames]);

  // Mouse / Touch Dragging to scrub 360 rotation
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setStartX(e.clientX);
    setIsAutoSpinning(false);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const deltaX = e.clientX - startX;
    const threshold = 18; // pixels of movement per frame change
    if (Math.abs(deltaX) > threshold) {
      const step = deltaX > 0 ? -1 : 1;
      setCurrentFrame((prev) => {
        const next = (prev + step + totalFrames) % totalFrames;
        return next;
      });
      setStartX(e.clientX);
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Touch handlers for mobile devices
  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    setStartX(e.touches[0].clientX);
    setIsAutoSpinning(false);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    const deltaX = e.touches[0].clientX - startX;
    const threshold = 14;
    if (Math.abs(deltaX) > threshold) {
      const step = deltaX > 0 ? -1 : 1;
      setCurrentFrame((prev) => (prev + step + totalFrames) % totalFrames);
      setStartX(e.touches[0].clientX);
    }
  };

  const angleDegrees = Math.round((currentFrame / totalFrames) * 360);

  return (
    <div className="relative w-full bg-[#0F0F0F] rounded-2xl border border-white/10 overflow-hidden select-none shadow-2xl">
      
      {/* 360 Top Header Bar */}
      <div className="absolute top-4 inset-x-4 z-20 flex items-center justify-between pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-xs text-[#DFC283] pointer-events-auto">
          <RotateCw className="w-3.5 h-3.5 text-[#C5A059] animate-spin" />
          <span className="font-mono font-medium tracking-wider">{angleDegrees}° VIEW</span>
        </div>

        <div className="flex items-center gap-2 pointer-events-auto">
          <button
            onClick={() => setIsAutoSpinning(!isAutoSpinning)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-xs text-gray-200 hover:text-[#DFC283] transition-colors"
          >
            {isAutoSpinning ? (
              <>
                <Pause className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>Pause Auto-Spin</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>360° Auto-Spin</span>
              </>
            )}
          </button>

          <button
            onClick={() => setIsZoomed(!isZoomed)}
            className="p-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-gray-200 hover:text-[#DFC283] transition-colors"
            title={isZoomed ? 'Zoom Out' : 'Zoom Fabric Detail'}
          >
            {isZoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Main Interactive Drag Area */}
      <div
        ref={containerRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleMouseUp}
        className={`relative aspect-[3/4] w-full flex items-center justify-center cursor-grab active:cursor-grabbing overflow-hidden ${
          isZoomed ? 'cursor-zoom-out' : ''
        }`}
      >
        <img
          src={frames[currentFrame]}
          alt={`${product.name} frame ${currentFrame + 1}`}
          className={`w-full h-full object-cover object-center transition-transform duration-100 ${
            isZoomed ? 'scale-150' : 'scale-100'
          }`}
          draggable={false}
        />

        {/* Center Drag Hint Overlay (fades out during interaction) */}
        {!isDragging && !isAutoSpinning && (
          <div className="absolute bottom-16 px-4 py-2 rounded-full bg-black/70 backdrop-blur-md border border-[#C5A059]/30 text-[#DFC283] text-xs tracking-wider flex items-center gap-2 pointer-events-none animate-pulse">
            <Compass className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Drag horizontally or click angles to rotate 360°</span>
          </div>
        )}
      </div>

      {/* Bottom Angle Dial & Angle Preset Buttons */}
      <div className="p-4 bg-[#141414] border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
        
        {/* Frame Progress Slider */}
        <div className="w-full sm:w-1/2 flex items-center gap-3">
          <span className="text-[11px] font-mono text-gray-400">0°</span>
          <input
            type="range"
            min={0}
            max={totalFrames - 1}
            value={currentFrame}
            onChange={(e) => {
              setCurrentFrame(parseInt(e.target.value));
              setIsAutoSpinning(false);
            }}
            className="w-full h-1.5 bg-[#222222] rounded-lg appearance-none cursor-pointer accent-[#C5A059]"
          />
          <span className="text-[11px] font-mono text-gray-400">360°</span>
        </div>

        {/* Angle Snapshots */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => { setCurrentFrame(0); setIsAutoSpinning(false); }}
            className={`px-2.5 py-1 text-[11px] rounded-md tracking-wider uppercase transition-colors ${
              currentFrame === 0 ? 'bg-[#C5A059] text-black font-semibold' : 'bg-[#1C1A14] text-gray-300 hover:text-white'
            }`}
          >
            Front
          </button>
          <button
            onClick={() => { setCurrentFrame(Math.floor(totalFrames * 0.25)); setIsAutoSpinning(false); }}
            className={`px-2.5 py-1 text-[11px] rounded-md tracking-wider uppercase transition-colors ${
              currentFrame === Math.floor(totalFrames * 0.25) ? 'bg-[#C5A059] text-black font-semibold' : 'bg-[#1C1A14] text-gray-300 hover:text-white'
            }`}
          >
            Profile 90°
          </button>
          <button
            onClick={() => { setCurrentFrame(Math.floor(totalFrames * 0.5)); setIsAutoSpinning(false); }}
            className={`px-2.5 py-1 text-[11px] rounded-md tracking-wider uppercase transition-colors ${
              currentFrame === Math.floor(totalFrames * 0.5) ? 'bg-[#C5A059] text-black font-semibold' : 'bg-[#1C1A14] text-gray-300 hover:text-white'
            }`}
          >
            Back 180°
          </button>
          <button
            onClick={() => { setCurrentFrame(Math.floor(totalFrames * 0.75)); setIsAutoSpinning(false); }}
            className={`px-2.5 py-1 text-[11px] rounded-md tracking-wider uppercase transition-colors ${
              currentFrame === Math.floor(totalFrames * 0.75) ? 'bg-[#C5A059] text-black font-semibold' : 'bg-[#1C1A14] text-gray-300 hover:text-white'
            }`}
          >
            3/4 Turn
          </button>
        </div>

      </div>

    </div>
  );
};
