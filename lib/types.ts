export type ProductCategory =
  | "Brake Parts"
  | "Batteries"
  | "Tires & Wheels"
  | "Engine Parts"
  | "Lighting"
  | "Electrical & Electronics"
  | "Filters"
  | "Suspension"
  | "Tools"
  | "Interior Accessories"
  | "Exterior Accessories"
  | "Oils & Fluids";

export type ProductStatus = "In Stock" | "Low Stock" | "Out of Stock";

export interface CompatibleVehicle {
  make: string;
  model: string;
  year: string;
  engine: string;
}

export interface ProductReview {
  id: string;
  user: string;
  rating: number;
  comment: string;
  product: string;
  createdAt: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: ProductCategory;
  sku: string;
  partNumber: string;
  description: string;
  shortDescription: string;
  price: number;
  originalPrice?: number;
  stock: number;
  rating: number;
  reviewCount: number;
  warranty: string;
  material: string;
  dimensions: string;
  weight: string;
  countryOfOrigin: string;
  badge?: string;
  featured?: boolean;
  newArrival?: boolean;
  images: string[];
  specifications: Record<string, string>;
  compatibleVehicles: CompatibleVehicle[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: "customer" | "admin";
}

export interface CategoryCard {
  name: string;
  image: string;
  count: number;
}
