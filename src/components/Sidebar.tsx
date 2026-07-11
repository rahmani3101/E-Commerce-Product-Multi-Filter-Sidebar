import { AnimatePresence, motion } from "framer-motion";
import { FaXmark } from "react-icons/fa6";
import CategoryFilter from "./CategoryFilter";
import PriceRangeSlider from "./PriceRangeSlider";
import RatingFilter from "./RatingFilter";
import type { Category } from "../types/product";

type SidebarProps = {
  selectedCategories: Category[];
  onToggleCategory: (category: Category) => void;
  priceRange: { min: number; max: number };
  priceBounds: { min: number; max: number };
  onPriceChange: (range: { min: number; max: number }) => void;
  minimumRating: number | null;
  onRatingChange: (rating: number | null) => void;
  onReset: () => void;
  isFiltered: boolean;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
};

function FilterContent({
  selectedCategories,
  onToggleCategory,
  priceRange,
  priceBounds,
  onPriceChange,
  minimumRating,
  onRatingChange,
  onReset,
  isFiltered,
}: Omit<SidebarProps, "isMobileOpen" | "onCloseMobile">) {
  return (
    <div className="flex flex-col gap-8">
      <CategoryFilter selectedCategories={selectedCategories} onToggle={onToggleCategory} />
      <PriceRangeSlider
        min={priceRange.min}
        max={priceRange.max}
        bounds={priceBounds}
        onChange={onPriceChange}
      />
      <RatingFilter minimumRating={minimumRating} onChange={onRatingChange} />
      {isFiltered && (
        <button
          type="button"
          onClick={onReset}
          className="rounded-xl border border-white/40 bg-white/40 px-4 py-2.5 text-sm font-semibold text-gray-700 backdrop-blur-md transition-colors hover:bg-white/70 dark:border-white/10 dark:bg-white/5 dark:text-gray-200 dark:hover:bg-white/10"
        >
          Clear All Filters
        </button>
      )}
    </div>
  );
}

export default function Sidebar(props: SidebarProps) {
  const { isMobileOpen, onCloseMobile } = props;

  return (
    <>
      {/* Desktop sticky sidebar */}
      <aside
        className="glass sticky top-24 hidden h-fit w-[300px] shrink-0 rounded-2xl p-6 lg:block"
        aria-label="Product filters"
      >
        <FilterContent {...props} />
      </aside>

      {/* Mobile slide-over drawer */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onCloseMobile}
              aria-hidden="true"
            />
            <motion.aside
              className="glass glass-strong fixed inset-y-0 left-0 z-50 w-[300px] max-w-[85vw] overflow-y-auto rounded-r-2xl p-6 shadow-2xl lg:hidden"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.25 }}
              role="dialog"
              aria-modal="true"
              aria-label="Product filters"
            >
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-base font-semibold text-gray-900 dark:text-gray-100">
                  Filters
                </h2>
                <button
                  type="button"
                  onClick={onCloseMobile}
                  aria-label="Close filters"
                  className="rounded-full p-2 text-gray-500 hover:bg-gray-100 focus:ring-2 focus:ring-blue-500 dark:text-gray-400 dark:hover:bg-gray-800"
                >
                  <FaXmark size={18} />
                </button>
              </div>
              <FilterContent {...props} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
