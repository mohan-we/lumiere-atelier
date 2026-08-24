export type Currency = 'USD' | 'EUR' | 'GBP' | 'JPY';

export interface ProductColor {
  name: string;
  hex: string;
  imageIndex?: number;
}

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  category: 'haute-couture' | 'tailored-suits' | 'outerwear' | 'silk-satin' | 'avant-garde' | 'accessories';
  gender: 'women' | 'men' | 'unisex';
  images: string[];
  movingImage?: string; // High-definition video loop or animated moving photo
  threeSixtyImages: string[]; // 8-angle frame views for 360 rotation
  description: string;
  fabricDetails: string;
  sustainability: string;
  colors: ProductColor[];
  sizes: string[];
  isNew?: boolean;
  isBestseller?: boolean;
  isCustomizable?: boolean;
  rating: number;
  reviewsCount: number;
  curatorNote: string;
}

export interface BespokeGarmentConfig {
  garmentType: 'tailored-coat' | 'silk-blazer' | 'evening-gown' | 'avant-garde-suit' | 'kimono-cape';
  fabric: {
    id: string;
    name: string;
    description: string;
    textureUrl: string;
    priceMultiplier: number;
  };
  color: {
    id: string;
    name: string;
    hex: string;
    accentHex: string;
  };
  lapel: {
    id: string;
    name: string;
    price: number;
    svgPath?: string;
  };
  hardware: {
    id: string;
    name: string;
    color: string;
    price: number;
  };
  lining: {
    id: string;
    name: string;
    pattern: string;
    price: number;
  };
  silhouette: {
    id: string;
    name: string;
    description: string;
  };
  monogram: {
    text: string;
    font: 'classic-serif' | 'modern-sans' | 'script-haute';
    placement: 'left-chest' | 'cuff' | 'inner-lapel' | 'none';
    threadColor: string;
  };
  sleeveLength: 'standard' | 'french-cuff' | 'split-wrist' | 'relaxed-fold';
  selectedSize: string;
}

export interface CartItem {
  id: string;
  productId?: string;
  product?: Product;
  isBespoke?: boolean;
  bespokeConfig?: BespokeGarmentConfig;
  customTitle?: string;
  selectedColor?: string;
  selectedSize: string;
  quantity: number;
  unitPrice: number;
  customImage?: string;
}

export interface LookbookScene {
  id: string;
  title: string;
  collection: string;
  season: string;
  location: string;
  videoUrl?: string;
  imageUrl: string;
  movingImageUrl: string;
  quote: string;
  hotspots: {
    x: number; // percentage from left
    y: number; // percentage from top
    productId: string;
    title: string;
    price: number;
  }[];
}

export interface AIStylistRecommendation {
  stylingTitle: string;
  vibeSummary: string;
  outfitConcept: string;
  colorPalette: string[];
  recommendedPieces: {
    name: string;
    category: string;
    reason: string;
  }[];
  stylingTips: string[];
  confidenceScore: number;
}
