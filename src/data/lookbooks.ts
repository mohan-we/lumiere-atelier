import { LookbookScene } from '../types';

export const LOOKBOOK_SCENES: LookbookScene[] = [
  {
    id: 'scene-01',
    title: 'ACT I: Nocturne in Paris',
    collection: 'Fall/Winter Couture',
    season: 'Autumn 2026',
    location: 'Palais Garnier, Place de l’Opéra',
    imageUrl: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1200&auto=format&fit=crop',
    movingImageUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=1200&auto=format&fit=crop',
    quote: '"Fashion is the architecture of personal presence in motion."',
    hotspots: [
      {
        x: 48,
        y: 42,
        productId: 'lumiere-01',
        title: 'Obsidian Cashmere Tailored Trench',
        price: 1850
      },
      {
        x: 62,
        y: 78,
        productId: 'lumiere-06',
        title: 'Sculptured Monogram Leather Envelope Clutch',
        price: 890
      }
    ]
  },
  {
    id: 'scene-02',
    title: 'ACT II: The Venetian Gala',
    collection: 'L’Éclat Soirée Capsule',
    season: 'Resort 2026',
    location: 'Grand Canal Palazzo, Venice',
    imageUrl: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=1200&auto=format&fit=crop',
    movingImageUrl: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?q=80&w=1200&auto=format&fit=crop',
    quote: '"Silk does not just catch the light — it generates an aura."',
    hotspots: [
      {
        x: 52,
        y: 50,
        productId: 'lumiere-02',
        title: 'Aura Silk Satin Draped Gala Gown',
        price: 2400
      }
    ]
  },
  {
    id: 'scene-03',
    title: 'ACT III: Sartorial Power & Precision',
    collection: 'Milanese Tailoring Series',
    season: 'Spring/Summer Pre-Drop',
    location: 'Via Montenapoleone, Milan',
    imageUrl: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1200&auto=format&fit=crop',
    movingImageUrl: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=1200&auto=format&fit=crop',
    quote: '"A suit cut with architectural mastery alters the posture of destiny."',
    hotspots: [
      {
        x: 45,
        y: 40,
        productId: 'lumiere-03',
        title: 'Architectural Double-Breasted Silk Blazer',
        price: 1450
      }
    ]
  },
  {
    id: 'scene-04',
    title: 'ACT IV: Neo-Tokyo Fluidity',
    collection: 'Avant-Garde Capsule',
    season: 'Year-Round Edition',
    location: 'Roppongi Hills Atelier, Tokyo',
    imageUrl: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=1200&auto=format&fit=crop',
    movingImageUrl: 'https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?q=80&w=1200&auto=format&fit=crop',
    quote: '"Beyond gender, beyond seasons — purity of pure form."',
    hotspots: [
      {
        x: 50,
        y: 48,
        productId: 'lumiere-04',
        title: 'Avant-Garde Pleated Kimono Duster',
        price: 1290
      }
    ]
  }
];
