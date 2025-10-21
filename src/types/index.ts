export interface Organization {
  id: string;
  name: string;
  ownerId: string;
  vatStatus: string | null;
  description: string;
  logo: string | null;
  contact: string;
  pan: string;
  vat: string;
  domain: string;
  depreciationRate: number;
  deletedAt: string | null;
  createdAt: string;
  updatedAt: string;
  categories: Category[];
  products: Product[];
}

export interface Category {
  id: string;
  name: string;
  description: string;
  organizationId: string;
  createdAt: string;
  updatedAt: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  categoryId: string;
  description: string;
  image: string | null;
  price: number;
  buyPrice: number;
  estimatedPrice: number;
  stock: number;
  isPublished: boolean;
  code: string;
  sku: string;
  options: ProductOption[];
  isDeleted: boolean;
  organizationId: string;
  createdAt: string;
  updatedAt: string;
  variants: ProductVariant[];
}

export interface ProductOption {
  name: string;
  slug: string;
  values: OptionValue[];
}

export interface OptionValue {
  slug: string;
  value: string;
}

export interface ProductVariant {
  id: string;
  name: string;
  productId: string;
  description: string;
  isBase: boolean;
  price: number;
  buyPrice: number;
  estimatedPrice: number;
  stock: number;
  values: Record<string, string>;
  code: string;
  sku: string;
  createdAt: string;
  updatedAt: string;
}
