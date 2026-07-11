import type { FilterState, Product } from "../types/product";

export function filterProducts(products: Product[], filters: FilterState): Product[] {
  const { search, selectedCategories, minPrice, maxPrice, minRating } = filters;
  const query = search.trim().toLowerCase();

  return products.filter((product) => {
    const matchesSearch = query.length === 0 || product.name.toLowerCase().includes(query);

    const matchesCategory =
      selectedCategories.length === 0 || selectedCategories.includes(product.category);

    const matchesPrice = product.price >= minPrice && product.price <= maxPrice;

    const matchesRating = minRating === null || product.rating >= minRating;

    return matchesSearch && matchesCategory && matchesPrice && matchesRating;
  });
}
