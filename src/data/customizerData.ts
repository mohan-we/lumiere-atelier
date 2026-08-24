import { BespokeGarmentConfig } from '../types';

export const GARMENT_BASE_TYPES = [
  {
    id: 'tailored-coat',
    name: 'The Sovereign Overcoat',
    category: 'Outerwear',
    basePrice: 1650,
    description: 'Iconic double-breasted long overcoat with hand-padded shoulders and tailored waist.',
    image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=800&auto=format&fit=crop',
    estimatedDays: '14-18 Days Handcrafted'
  },
  {
    id: 'silk-blazer',
    name: 'The Milanese Silk Blazer',
    category: 'Suits & Tailoring',
    basePrice: 1280,
    description: 'Razor-cut architectural jacket with floating canvas and surgeon cuffs.',
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800&auto=format&fit=crop',
    estimatedDays: '10-14 Days Handcrafted'
  },
  {
    id: 'evening-gown',
    name: 'The Luminary Gala Gown',
    category: 'Haute Couture',
    basePrice: 1950,
    description: 'Floor-length bias-cut draped gown with open back and trailing silken train.',
    image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=800&auto=format&fit=crop',
    estimatedDays: '18-21 Days Handcrafted'
  },
  {
    id: 'avant-garde-suit',
    name: 'The Neo-Tokyo Avant-Garde Suit',
    category: 'Avant-Garde',
    basePrice: 1420,
    description: 'Asymmetric wrap jacket with fluid pleated trousers and magnet fastenings.',
    image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=800&auto=format&fit=crop',
    estimatedDays: '12-16 Days Handcrafted'
  },
  {
    id: 'kimono-cape',
    name: 'The Imperial Kimono Cape',
    category: 'Capsule Statement',
    basePrice: 1150,
    description: 'Cascading oversized cape with wide dramatic sleeves and hand-finished hems.',
    image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=800&auto=format&fit=crop',
    estimatedDays: '8-12 Days Handcrafted'
  }
];

export const BESPOKE_FABRICS = [
  {
    id: 'cashmere-biella',
    name: 'Italian Grade-A Cashmere',
    origin: 'Biella, Italy',
    weight: '620 GSM',
    textureUrl: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?q=80&w=400&auto=format&fit=crop',
    description: 'Supreme warmth, buttery soft hand feel, subtle natural matte luster.',
    priceMultiplier: 1.35
  },
  {
    id: 'mulberry-silk',
    name: 'Lyon Mulberry Silk Charmeuse',
    origin: 'Lyon, France',
    weight: '32 Momme',
    textureUrl: 'https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?q=80&w=400&auto=format&fit=crop',
    description: 'Hypnotic fluid drape with high light reflectivity and liquid sheen.',
    priceMultiplier: 1.45
  },
  {
    id: 'royal-velvet',
    name: 'Venetian Deep Velvet',
    origin: 'Venice, Italy',
    weight: '540 GSM',
    textureUrl: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?q=80&w=400&auto=format&fit=crop',
    description: 'Dense plush pile that absorbs and reflects ambient lights with dramatic depth.',
    priceMultiplier: 1.25
  },
  {
    id: 'super-wool',
    name: 'Super 180s Tasmanian Merino Wool',
    origin: 'Tasmania & England',
    weight: '290 GSM',
    textureUrl: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=400&auto=format&fit=crop',
    description: 'Ultra-fine crisp drape, breathable, natural wrinkle resistance, year-round comfort.',
    priceMultiplier: 1.20
  },
  {
    id: 'tech-twill',
    name: 'Technical Japanese Memory Silk',
    origin: 'Kyoto, Japan',
    weight: '340 GSM',
    textureUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=400&auto=format&fit=crop',
    description: 'Micro-structured architectural memory weave with subtle metallic sheen.',
    priceMultiplier: 1.15
  }
];

export const BESPOKE_COLORS = [
  { id: 'obsidian', name: 'Obsidian Noir', hex: '#0f1015', accentHex: '#252834' },
  { id: 'champagne', name: 'Champagne Royal', hex: '#cbb07a', accentHex: '#e4cf9e' },
  { id: 'emerald', name: 'Imperial Emerald', hex: '#0e3a2f', accentHex: '#1b5b4a' },
  { id: 'bordeaux', name: 'Monaco Bordeaux', hex: '#4e1423', accentHex: '#782239' },
  { id: 'alabaster', name: 'Alabaster Ivory', hex: '#f2eee6', accentHex: '#ded5c5' },
  { id: 'cobalt', name: 'Midnight Cobalt', hex: '#111e38', accentHex: '#1f3460' },
  { id: 'bronze', name: 'Smoked Bronze', hex: '#634b35', accentHex: '#8c6b4e' },
  { id: 'chrome', name: 'Titanium Graphite', hex: '#373a43', accentHex: '#525765' }
];

export const BESPOKE_LAPELS = [
  { id: 'peak-architectural', name: 'Architectural Peak Lapel', price: 90, description: 'Sweeping upward cut that accentuates shoulders and adds commanding presence.' },
  { id: 'shawl-smoking', name: 'Sleek Satin Shawl Collar', price: 120, description: 'Continuous unbroken curved lapel synonymous with classic black-tie glamour.' },
  { id: 'notched-tailored', name: 'Modern Tailored Notch', price: 0, description: 'Versatile contemporary angle suited for both formal and elevated casual moments.' },
  { id: 'mandarin-minimal', name: 'Neo-Mandarin Standing Collar', price: 75, description: 'Minimalist 3cm standing collar inspired by Eastern architectural silhouettes.' },
  { id: 'collarless-wrap', name: 'Minimalist Collarless Wrap', price: 50, description: 'Clean seamless neckline for fluid draped layering.' }
];

export const BESPOKE_HARDWARE = [
  { id: 'brushed-brass', name: 'Brushed Champagne Brass', color: '#c5a059', price: 80 },
  { id: 'gold-plated', name: '24k Gold-Plated Sculpted Rings', color: '#e5b838', price: 140 },
  { id: 'mother-pearl', name: 'Smoked Tahitian Mother-of-Pearl', color: '#8d929b', price: 95 },
  { id: 'matte-titanium', name: 'Matte Black Titanium Buttons', color: '#1a1b1e', price: 65 },
  { id: 'tortoise-horn', name: 'Artisanal Natural Buffalo Horn', color: '#3d2e24', price: 50 }
];

export const BESPOKE_LININGS = [
  { id: 'monogram-jacquard', name: 'LUMIÈRE Monogram Gold Jacquard', pattern: 'monogram', price: 110 },
  { id: 'baroque-crimson', name: 'Florentine Baroque Crimson Silk', pattern: 'baroque', price: 130 },
  { id: 'solid-satin-noir', name: 'Lustrous Noir Satin', pattern: 'solid', price: 0 },
  { id: 'celestial-silver', name: 'Celestial Star Map Cupro', pattern: 'celestial', price: 90 }
];

export const BESPOKE_SILHOUETTES = [
  { id: 'sculpted-slim', name: 'Sculpted Parisian Slim', description: 'Defined waist suppression, razor-cut armholes, and sharp clean drape.' },
  { id: 'relaxed-avant', name: 'Relaxed Avant-Garde Draping', description: 'Generous dropped shoulders and fluid cascade across the body.' },
  { id: 'power-double', name: 'Commanding Double-Breasted', description: 'Wide chest overlap with structured canvased chest architecture.' },
  { id: 'boxy-minimal', name: 'Boxy Minimalist Modern', description: 'Clean perpendicular drop with uninhibited comfort and bold street couture edge.' }
];

export const DEFAULT_BESPOKE_CONFIG: BespokeGarmentConfig = {
  garmentType: 'tailored-coat',
  fabric: BESPOKE_FABRICS[0],
  color: BESPOKE_COLORS[0],
  lapel: BESPOKE_LAPELS[0],
  hardware: BESPOKE_HARDWARE[0],
  lining: BESPOKE_LININGS[0],
  silhouette: BESPOKE_SILHOUETTES[0],
  monogram: {
    text: 'LV',
    font: 'classic-serif',
    placement: 'left-chest',
    threadColor: '#c5a059'
  },
  sleeveLength: 'standard',
  selectedSize: 'Custom Bespoke (Tailored to Measurements)'
};
