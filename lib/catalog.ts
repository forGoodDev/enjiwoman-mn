import rawCatalog from "@/data/catalog.json";

export interface ProductOption {
  title: string;
  values: string[];
}

export interface Product {
  id: number;
  slug: string;
  name: string;
  sku: string;
  price: number;
  salePrice: number | null;
  stock: number;
  hasInventory: boolean;
  inStock: boolean;
  categoryId: number | null;
  categoryName: string;
  categoryIds: number[];
  shortDescription: string;
  images: string[];
  options: ProductOption[];
  featured: boolean;
  bestseller: boolean;
  createdAt: string | null;
}

export interface CategoryItem {
  id: number;
  name: string;
  slug: string;
  image?: string | null;
  count: number;
}

export interface CatalogStats {
  totalProducts: number;
  inStockProducts: number;
  outOfStockProducts: number;
  totalStockUnits: number;
  onSaleProducts: number;
  bestsellerCount: number;
  categoryCount: number;
}

interface CatalogData {
  importedAt: string;
  source: string;
  stats: CatalogStats;
  categories: CategoryItem[];
  products: Product[];
}

const catalog = rawCatalog as CatalogData;

export const CATALOG_STATS: CatalogStats = catalog.stats;
export const CATEGORIES: CategoryItem[] = catalog.categories;
export const PRODUCTS: Product[] = catalog.products;

export function getProductById(id: number): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function getProductsByCategory(catId: number, limit = 8): Product[] {
  return PRODUCTS.filter((p) => p.inStock && p.categoryIds.includes(catId)).slice(0, limit);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return PRODUCTS.filter(
    (p) => p.id !== product.id && p.inStock && p.categoryId === product.categoryId,
  ).slice(0, limit);
}

export function getDefaultSizesForProduct(product: Product): string[] {
  if (product.options.length > 0 && product.options[0].values.length > 0) {
    return product.options[0].values;
  }
  if (product.categoryIds.includes(244882)) {
    return ["36", "37", "38", "39"];
  }
  return ["S", "M", "L", "XL"];
}
