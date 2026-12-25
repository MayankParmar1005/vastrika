export type ProductAvailability = 'in-stock' | 'low-stock' | 'out-of-stock';

export interface ProductImage {
  id: string;
  url: string;
  alt: string;
  sortOrder: number;
  isPrimary: boolean;
}

export interface ProductVariant {
  id: string;
  name: string;
  value: string;
  sku: string;
  stockQuantity: number;
}

export interface ProductReview {
  id: string;
  customerName: string;
  rating: number;
  title: string;
  comment: string;
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  sku: string;
  categoryId: string;
  description: string;
  shortDescription: string;
  fabric: string;
  colour: string;
  occasion: string;
  originalPrice: number | null;
  sellingPrice: number;
  stockQuantity: number;
  sareeLength: string;
  sareeWidth?: string;
  weavingTechnique?: string;
  blousePieceLength?: string;
  blousePiece: boolean;
  careInstructions: string;
  images: ProductImage[];
  rating: number;
  reviewCount: number;
  isNewArrival: boolean;
  isBestSeller: boolean;
  isFeatured: boolean;
  isActive: boolean;
  variants?: ProductVariant[];
  reviews?: ProductReview[];
  createdAt: string;
  updatedAt: string;
}
