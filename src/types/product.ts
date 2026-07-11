export type Category =
  | "Electronics"
  | "Apparel"
  | "Footwear"
  | "Home"
  | "Accessories";

export type Product = {
  id: number;
  name: string;
  category: Category;
  price: number;
  rating: number;
  image: string;
  description: string;
};

export type SortOption =
  | "default"
  | "price-asc"
  | "price-desc"
  | "rating-desc"
  | "name-asc"
  | "name-desc";

export type FilterState = {
  search: string;
  selectedCategories: Category[];
  minPrice: number;
  maxPrice: number;
  minRating: number | null;
};

export const PRICE_BOUNDS = { min: 20, max: 2000 } as const;

export const CATEGORIES: Category[] = [
  "Electronics",
  "Apparel",
  "Footwear",
  "Home",
  "Accessories",
];
