import { Product } from '../types';

export const LUXURY_PRODUCTS: Product[] = [
  {
    id: 'lumiere-01',
    name: 'The Obsidian Cashmere Tailored Trench',
    subtitle: 'Fall/Winter Haute Collection',
    price: 1850,
    category: 'outerwear',
    gender: 'unisex',
    images: [
      'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200&auto=format&fit=crop'
    ],
    movingImage: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=1200&auto=format&fit=crop',
    threeSixtyImages: [
      'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'Sculpted from double-faced 100% Mongolian grade-A cashmere. Features architectural peak lapels, horn buttons with brushed champagne brass inlays, and an adjustable belted waist with fluid drape.',
    fabricDetails: '100% Mongolian Cashmere (650 gsm), woven in Biella, Italy. Silk cupro lining.',
    sustainability: 'Certified GOTS organic cashmere from sustainable pastoralist cooperatives.',
    colors: [
      { name: 'Obsidian Noir', hex: '#111215', imageIndex: 0 },
      { name: 'Champagne Camel', hex: '#c5a059', imageIndex: 1 },
      { name: 'Imperial Bordeaux', hex: '#4a1525', imageIndex: 2 }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'Custom Bespoke'],
    isNew: true,
    isBestseller: true,
    isCustomizable: true,
    rating: 4.95,
    reviewsCount: 42,
    curatorNote: 'The ultimate statement piece of the season. Drapes with royal weight and warmth.'
  },
  {
    id: 'lumiere-02',
    name: 'Aura Silk Satin Draped Gala Gown',
    subtitle: 'Haute Couture Soirée Capsule',
    price: 2400,
    category: 'haute-couture',
    gender: 'women',
    images: [
      'https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=1200&auto=format&fit=crop'
    ],
    movingImage: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=1200&auto=format&fit=crop',
    threeSixtyImages: [
      'https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'An ethereal floor-length gown cut on the bias from heavy 32mm mulberry silk satin. Features an open asymmetrical cowl back and hand-pleated corset waist that catches low ambient light with hypnotic luminescence.',
    fabricDetails: '100% Mulberry Silk Charmeuse (32 momme), crafted in Lyon, France.',
    sustainability: 'Dyed using non-toxic botanical indigo and mineral pigments with zero water runoff.',
    colors: [
      { name: 'Emerald Velvet', hex: '#0f382c', imageIndex: 0 },
      { name: 'Starlight Silver', hex: '#d9e0e8', imageIndex: 1 },
      { name: 'Ruby Vermillion', hex: '#781528', imageIndex: 2 }
    ],
    sizes: ['34 FR', '36 FR', '38 FR', '40 FR', '42 FR', 'Made-to-Measure'],
    isNew: true,
    isBestseller: false,
    isCustomizable: true,
    rating: 5.0,
    reviewsCount: 29,
    curatorNote: 'Designed for gala entrances where every movement becomes cinematic poetry.'
  },
  {
    id: 'lumiere-03',
    name: 'Architectural Double-Breasted Silk Blazer',
    subtitle: 'Bespoke Sartorial Series',
    price: 1450,
    category: 'tailored-suits',
    gender: 'unisex',
    images: [
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1598808503746-f34c53b9323e?q=80&w=1200&auto=format&fit=crop'
    ],
    movingImage: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1200&auto=format&fit=crop',
    threeSixtyImages: [
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1598808503746-f34c53b9323e?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1598808503746-f34c53b9323e?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'Impeccably sharp pagoda shoulders paired with a razor-cut double-breasted closure. Floating canvas chest piece constructed over 48 hours of hand-canvasing in our Milan atelier.',
    fabricDetails: 'Super 160s Virgin Wool & Raw Shantung Silk blend (280 gsm). Mother-of-pearl buttons.',
    sustainability: 'Ethically spun and fully traceably sourced from single-estate regenerative farms.',
    colors: [
      { name: 'Midnight Obsidian', hex: '#161922', imageIndex: 0 },
      { name: 'Monaco Ivory', hex: '#f0ece1', imageIndex: 1 },
      { name: 'Smoked Charcoal', hex: '#31343c', imageIndex: 2 }
    ],
    sizes: ['46 IT', '48 IT', '50 IT', '52 IT', '54 IT', 'Custom Fit'],
    isNew: false,
    isBestseller: true,
    isCustomizable: true,
    rating: 4.98,
    reviewsCount: 68,
    curatorNote: 'A modern armor for the discerning visionary. Perfectly transitions from boardroom to opening night.'
  },
  {
    id: 'lumiere-04',
    name: 'Avant-Garde Pleated Kimono Duster',
    subtitle: 'Neo-Tokyo x Paris Studio Project',
    price: 1290,
    category: 'avant-garde',
    gender: 'unisex',
    images: [
      'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop'
    ],
    movingImage: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=1200&auto=format&fit=crop',
    threeSixtyImages: [
      'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'Heat-set micro-pleated memory taffeta with wide geometric kimono sleeves, magnet-clasp closures, and an extended fluid hemline that undulates with every stride.',
    fabricDetails: 'Engineered Technical Silk & Recycled Polymer Micro-Pleat.',
    sustainability: '100% Circular economy garment, completely recyclable lifecycle program.',
    colors: [
      { name: 'Cyber Obsidian', hex: '#18191f', imageIndex: 0 },
      { name: 'Titanium Slate', hex: '#4f5565', imageIndex: 1 },
      { name: 'Bronze Ochre', hex: '#8a6234', imageIndex: 2 }
    ],
    sizes: ['1 (S-M)', '2 (L-XL)', 'Bespoke Silhouette'],
    isNew: true,
    isBestseller: false,
    isCustomizable: true,
    rating: 4.88,
    reviewsCount: 18,
    curatorNote: 'Fluid genderless architecture that defies traditional tailoring norms.'
  },
  {
    id: 'lumiere-05',
    name: 'Liquid Gold Fluid Slip Dress & Cape',
    subtitle: 'Red Carpet Archive Edition',
    price: 1980,
    category: 'silk-satin',
    gender: 'women',
    images: [
      'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?q=80&w=1200&auto=format&fit=crop'
    ],
    movingImage: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=1200&auto=format&fit=crop',
    threeSixtyImages: [
      'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'Molten liquid silk that hugs the curves like water. Paired with a gossamer organza sheer cape that trails 1.5 meters behind with effortless grace.',
    fabricDetails: 'Hand-dyed 100% Organza and Mulberry Silk Satin.',
    sustainability: 'Crafted in small limited runs of 50 numbered pieces.',
    colors: [
      { name: 'Champagne Molten Gold', hex: '#d4af37', imageIndex: 0 },
      { name: 'Rose Gold Nectar', hex: '#c8868a', imageIndex: 1 },
      { name: 'Pearl Alabaster', hex: '#fdfbf7', imageIndex: 2 }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'Made-to-Measure'],
    isNew: true,
    isBestseller: true,
    isCustomizable: true,
    rating: 4.97,
    reviewsCount: 34,
    curatorNote: 'Catches candlelight with an unmistakable hypnotic shimmer.'
  },
  {
    id: 'lumiere-06',
    name: 'Sculptured Monogram Leather Envelope Clutch',
    subtitle: 'Artisanal Leatherwork',
    price: 890,
    category: 'accessories',
    gender: 'unisex',
    images: [
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=1200&auto=format&fit=crop'
    ],
    movingImage: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=1200&auto=format&fit=crop',
    threeSixtyImages: [
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'Full-grain calfskin leather, hand-stitched with waxed linen thread. Features 24k gold-plated architectural clasp and customizable hot-stamped gold foil monogramming.',
    fabricDetails: 'Full-grain Tuscan Box Calf leather, lined with suede.',
    sustainability: 'Vegetable-tanned with mimosa bark in Tuscany.',
    colors: [
      { name: 'Noir Onyx', hex: '#0e0e11', imageIndex: 0 },
      { name: 'Cognac Saddle', hex: '#7a3e1d', imageIndex: 1 },
      { name: 'Alabaster Ivory', hex: '#f4ede1', imageIndex: 2 }
    ],
    sizes: ['One Size (30cm x 18cm)'],
    isNew: false,
    isBestseller: true,
    isCustomizable: true,
    rating: 4.93,
    reviewsCount: 51,
    curatorNote: 'The quintessential minimalist accessory with heirloom craftsmanship.'
  }
];
