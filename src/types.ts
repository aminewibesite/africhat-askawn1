export interface Rug {
  id: string;
  code: string;
  nameAr: string;
  nameEn: string;
  descriptionAr: string;
  descriptionEn: string;
  price: number;
  size: string; // e.g. "3x2m"
  originAr: string;
  originEn: string;
  materialAr: string;
  materialEn: string;
  thicknessMm: number;
  weavingTimeDays: number;
  rating: number;
  reviewsCount: number;
  image: string;
  category: string;
  featuresAr: string[];
  featuresEn: string[];
  inStock: boolean;
}

export interface CartItem {
  rug: Rug;
  quantity: number;
}

export interface ClientReview {
  id: string;
  nameAr: string;
  nameEn: string;
  rating: number;
  date: string;
  commentAr: string;
  commentEn: string;
  countryAr: string;
  countryEn: string;
}

export type Language = 'ar' | 'en';
