import { useCallback, useEffect, useMemo, useState } from "react";
import { products as allProducts } from "../data/products";
import { filterProducts } from "../utils/filterProducts";
import { sortProducts } from "../utils/sortProducts";
import { CATEGORIES, PRICE_BOUNDS, type Category, type SortOption } from "../types/product";

type PriceRange = { min: number; max: number };

const DEFAULT_PRICE_RANGE: PriceRange = { min: PRICE_BOUNDS.min, max: PRICE_BOUNDS.max };

function readParamsFromUrl() {
  const params = new URLSearchParams(window.location.search);

  const categories = (params.get("categories") ?? "")
    .split(",")
    .filter((c): c is Category => CATEGORIES.includes(c as Category));

  const minPrice = Number(params.get("minPrice")) || DEFAULT_PRICE_RANGE.min;
  const maxPriceRaw = Number(params.get("maxPrice"));
  const maxPrice = maxPriceRaw > 0 ? maxPriceRaw : DEFAULT_PRICE_RANGE.max;

  const ratingRaw = params.get("minRating");
  const minRating = ratingRaw ? Number(ratingRaw) : null;

  const search = params.get("q") ?? "";

  const sortParam = params.get("sort") as SortOption | null;
  const sortBy: SortOption = sortParam ?? "default";

  return {
    selectedCategories: categories,
    priceRange: { min: minPrice, max: maxPrice },
    minRating,
    search,
    sortBy,
  };
}

export function useProducts() {
  const initial = useMemo(readParamsFromUrl, []);

  const [search, setSearch] = useState(initial.search);
  const [selectedCategories, setSelectedCategories] = useState<Category[]>(
    initial.selectedCategories,
  );
  const [priceRange, setPriceRange] = useState<PriceRange>(initial.priceRange);
  const [minimumRating, setMinimumRating] = useState<number | null>(initial.minRating);
  const [sortBy, setSortBy] = useState<SortOption>(initial.sortBy);

  // Keep the URL query string in sync with the active filters so views are shareable/bookmarkable.
  useEffect(() => {
    const params = new URLSearchParams();
    if (search) params.set("q", search);
    if (selectedCategories.length > 0) params.set("categories", selectedCategories.join(","));
    if (priceRange.min !== DEFAULT_PRICE_RANGE.min) params.set("minPrice", String(priceRange.min));
    if (priceRange.max !== DEFAULT_PRICE_RANGE.max) params.set("maxPrice", String(priceRange.max));
    if (minimumRating !== null) params.set("minRating", String(minimumRating));
    if (sortBy !== "default") params.set("sort", sortBy);

    const query = params.toString();
    const newUrl = query ? `${window.location.pathname}?${query}` : window.location.pathname;
    window.history.replaceState(null, "", newUrl);
  }, [search, selectedCategories, priceRange, minimumRating, sortBy]);

  const toggleCategory = useCallback((category: Category) => {
    setSelectedCategories((prev) =>
      prev.includes(category) ? prev.filter((c) => c !== category) : [...prev, category],
    );
  }, []);

  const removeCategory = useCallback((category: Category) => {
    setSelectedCategories((prev) => prev.filter((c) => c !== category));
  }, []);

  const resetFilters = useCallback(() => {
    setSearch("");
    setSelectedCategories([]);
    setPriceRange(DEFAULT_PRICE_RANGE);
    setMinimumRating(null);
    setSortBy("default");
  }, []);

  const filteredProducts = useMemo(
    () =>
      filterProducts(allProducts, {
        search,
        selectedCategories,
        minPrice: priceRange.min,
        maxPrice: priceRange.max,
        minRating: minimumRating,
      }),
    [search, selectedCategories, priceRange, minimumRating],
  );

  const visibleProducts = useMemo(
    () => sortProducts(filteredProducts, sortBy),
    [filteredProducts, sortBy],
  );

  const isFiltered =
    search.length > 0 ||
    selectedCategories.length > 0 ||
    priceRange.min !== DEFAULT_PRICE_RANGE.min ||
    priceRange.max !== DEFAULT_PRICE_RANGE.max ||
    minimumRating !== null;

  return {
    totalCount: allProducts.length,
    visibleProducts,
    search,
    setSearch,
    selectedCategories,
    toggleCategory,
    removeCategory,
    priceRange,
    setPriceRange,
    minimumRating,
    setMinimumRating,
    sortBy,
    setSortBy,
    resetFilters,
    isFiltered,
    priceBounds: PRICE_BOUNDS,
  };
}
