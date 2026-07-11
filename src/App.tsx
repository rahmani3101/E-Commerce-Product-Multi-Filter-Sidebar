import { useEffect, useMemo, useState } from "react";
import { FaBars, FaHeart, FaMagnifyingGlass, FaMoon, FaRegHeart, FaSun } from "react-icons/fa6";
import Sidebar from "./components/Sidebar";
import SortDropdown from "./components/SortDropdown";
import ProductGrid from "./components/ProductGrid";
import EmptyState from "./components/EmptyState";
import FilterBadge from "./components/FilterBadge";
import RecentlyViewedStrip from "./components/RecentlyViewedStrip";
import ProductQuickView from "./components/ProductQuickView";
import Footer from "./components/Footer";
import { useProducts } from "./hooks/useProducts";
import { useRecentlyViewed } from "./hooks/useRecentlyViewed";
import { products } from "./data/products";
import type { Product } from "./types/product";

const FAVORITES_KEY = "ecommerce-filter-sidebar:favorites";
const THEME_KEY = "ecommerce-filter-sidebar:theme";

function useFavorites() {
  const [favorites, setFavorites] = useState<Set<number>>(() => {
    try {
      const stored = localStorage.getItem(FAVORITES_KEY);
      return stored ? new Set(JSON.parse(stored)) : new Set();
    } catch {
      return new Set();
    }
  });

  useEffect(() => {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify([...favorites]));
  }, [favorites]);

  const toggleFavorite = (id: number) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  return { favorites, toggleFavorite };
}

function useDarkMode() {
  const [isDark, setIsDark] = useState(() => {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored) return stored === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    localStorage.setItem(THEME_KEY, isDark ? "dark" : "light");
  }, [isDark]);

  return { isDark, toggleDark: () => setIsDark((prev) => !prev) };
}

function App() {
  const {
    totalCount,
    visibleProducts,
    search,
    setSearch,
    selectedCategories,
    toggleCategory,
    removeCategory,
    priceRange,
    setPriceRange,
    priceBounds,
    minimumRating,
    setMinimumRating,
    sortBy,
    setSortBy,
    resetFilters,
    isFiltered,
  } = useProducts();

  const { favorites, toggleFavorite } = useFavorites();
  const { isDark, toggleDark } = useDarkMode();
  const { recentlyViewedIds, markViewed } = useRecentlyViewed();
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const hasPriceFilter =
    priceRange.min !== priceBounds.min || priceRange.max !== priceBounds.max;

  const displayedProducts = useMemo(
    () => (showFavoritesOnly ? visibleProducts.filter((p) => favorites.has(p.id)) : visibleProducts),
    [visibleProducts, showFavoritesOnly, favorites],
  );

  const recentlyViewedProducts = useMemo(
    () =>
      recentlyViewedIds
        .map((id) => products.find((p) => p.id === id))
        .filter((p): p is (typeof products)[number] => p !== undefined),
    [recentlyViewedIds],
  );

  return (
    <div className="relative flex min-h-screen flex-col">
      {/* Ambient color field so glass surfaces have something to refract */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-blue-400/30 blur-3xl dark:bg-blue-600/20" />
        <div className="absolute -right-24 top-20 h-80 w-80 rounded-full bg-fuchsia-400/25 blur-3xl dark:bg-fuchsia-600/15" />
        <div className="absolute left-1/3 top-96 h-96 w-96 rounded-full bg-amber-300/20 blur-3xl dark:bg-amber-500/10" />
      </div>

      <header className="glass sticky top-0 z-30">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => setIsMobileFiltersOpen(true)}
            aria-label="Open filters"
            className="rounded-lg p-2 text-gray-600 hover:bg-white/50 focus:ring-2 focus:ring-blue-500 lg:hidden dark:text-gray-300 dark:hover:bg-white/10"
          >
            <FaBars size={18} />
          </button>

          <h1 className="text-lg font-bold text-gray-900 sm:text-xl dark:text-gray-100">
            AsadMart
          </h1>

          <div className="relative ml-auto flex-1 max-w-md">
            <FaMagnifyingGlass
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              size={14}
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products…"
              aria-label="Search products"
              className="w-full rounded-full border border-white/40 bg-white/50 py-2 pl-9 pr-3 text-sm text-gray-900 shadow-sm backdrop-blur-md transition-colors placeholder:text-gray-500 focus:border-blue-400 focus:bg-white/80 focus:ring-2 focus:ring-blue-500 dark:border-white/10 dark:bg-white/5 dark:text-gray-100 dark:placeholder:text-gray-400 dark:focus:bg-white/10"
            />
          </div>

          <button
            type="button"
            onClick={() => setShowFavoritesOnly((prev) => !prev)}
            aria-pressed={showFavoritesOnly}
            aria-label={showFavoritesOnly ? "Show all products" : "Show wishlist only"}
            className={`flex items-center gap-1.5 rounded-full px-2.5 py-2 text-sm font-medium transition-colors focus:ring-2 focus:ring-blue-500 ${
              showFavoritesOnly
                ? "bg-rose-500/15 text-rose-600 dark:bg-rose-500/20 dark:text-rose-400"
                : "text-gray-600 hover:bg-white/50 dark:text-gray-300 dark:hover:bg-white/10"
            }`}
          >
            {showFavoritesOnly ? <FaHeart size={16} /> : <FaRegHeart size={16} />}
            <span className="hidden sm:inline">{favorites.size}</span>
          </button>

          <button
            type="button"
            onClick={toggleDark}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="rounded-full p-2 text-gray-600 hover:bg-white/50 focus:ring-2 focus:ring-blue-500 dark:text-gray-300 dark:hover:bg-white/10"
          >
            {isDark ? <FaSun size={17} /> : <FaMoon size={17} />}
          </button>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-7xl flex-1 gap-6 px-4 py-6 sm:px-6 lg:px-8">
        <Sidebar
          selectedCategories={selectedCategories}
          onToggleCategory={toggleCategory}
          priceRange={priceRange}
          priceBounds={priceBounds}
          onPriceChange={setPriceRange}
          minimumRating={minimumRating}
          onRatingChange={setMinimumRating}
          onReset={resetFilters}
          isFiltered={isFiltered}
          isMobileOpen={isMobileFiltersOpen}
          onCloseMobile={() => setIsMobileFiltersOpen(false)}
        />

        <section className="min-w-0 flex-1">
          <RecentlyViewedStrip
            products={recentlyViewedProducts}
            onSelect={(product) => setQuickViewProduct(product)}
          />

          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Showing <span className="font-semibold text-gray-900 dark:text-gray-100">{displayedProducts.length}</span> of{" "}
              {totalCount} products
              {showFavoritesOnly && " (wishlist)"}
            </p>
            <SortDropdown value={sortBy} onChange={setSortBy} />
          </div>

          {isFiltered && (
            <div className="mb-5 flex flex-wrap items-center gap-2">
              {selectedCategories.map((category) => (
                <FilterBadge
                  key={category}
                  label={category}
                  onRemove={() => removeCategory(category)}
                />
              ))}
              {minimumRating !== null && (
                <FilterBadge
                  label={`${minimumRating}★ & Up`}
                  onRemove={() => setMinimumRating(null)}
                />
              )}
              {hasPriceFilter && (
                <FilterBadge
                  label={`$${priceRange.min}–${priceRange.max}`}
                  onRemove={() => setPriceRange(priceBounds)}
                />
              )}
              {search && (
                <FilterBadge label={`"${search}"`} onRemove={() => setSearch("")} />
              )}
              <button
                type="button"
                onClick={resetFilters}
                className="text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
              >
                Clear All
              </button>
            </div>
          )}

          {displayedProducts.length > 0 ? (
            <ProductGrid
              products={displayedProducts}
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
              onView={markViewed}
              onOpen={setQuickViewProduct}
            />
          ) : showFavoritesOnly ? (
            <EmptyState variant="wishlist" onReset={() => setShowFavoritesOnly(false)} />
          ) : (
            <EmptyState variant="filters" onReset={resetFilters} />
          )}
        </section>
      </main>

      <Footer />

      <ProductQuickView
        product={quickViewProduct}
        isFavorite={quickViewProduct ? favorites.has(quickViewProduct.id) : false}
        onToggleFavorite={toggleFavorite}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
}

export default App;
