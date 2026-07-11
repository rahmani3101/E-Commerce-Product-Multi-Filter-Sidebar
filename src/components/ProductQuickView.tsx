import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import { FaStar } from "react-icons/fa";
import { FaHeart, FaRegHeart, FaXmark } from "react-icons/fa6";
import type { Product } from "../types/product";

type ProductQuickViewProps = {
  product: Product | null;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
  onClose: () => void;
};

export default function ProductQuickView({
  product,
  isFavorite,
  onToggleFavorite,
  onClose,
}: ProductQuickViewProps) {
  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product && (
        <>
          <motion.div
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            aria-hidden="true"
          />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="quick-view-title"
              className="glass glass-strong relative grid w-full max-w-2xl grid-cols-1 overflow-hidden rounded-2xl shadow-2xl sm:grid-cols-2"
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
            >
              <button
                type="button"
                onClick={onClose}
                aria-label="Close quick view"
                className="absolute right-3 top-3 z-10 rounded-full bg-white/80 p-2 text-gray-600 shadow-sm backdrop-blur transition-transform hover:scale-110 focus:ring-2 focus:ring-blue-500 dark:bg-gray-900/80 dark:text-gray-300"
              >
                <FaXmark size={16} />
              </button>

              <div className="aspect-square bg-gray-100 sm:aspect-auto dark:bg-gray-800">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-col gap-3 p-6">
                <span className="text-xs font-medium uppercase tracking-wide text-blue-600 dark:text-blue-400">
                  {product.category}
                </span>
                <h2
                  id="quick-view-title"
                  className="text-xl font-bold text-gray-900 dark:text-gray-100"
                >
                  {product.name}
                </h2>

                <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <FaStar
                      key={i}
                      size={14}
                      className={
                        i < Math.round(product.rating)
                          ? "text-amber-400"
                          : "text-gray-300 dark:text-gray-600"
                      }
                    />
                  ))}
                  <span className="ml-1">{product.rating.toFixed(1)}</span>
                </div>

                <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                  {product.description}
                </p>

                <div className="mt-auto flex items-center justify-between pt-4">
                  <span className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                    ${product.price.toFixed(2)}
                  </span>
                  <button
                    type="button"
                    onClick={() => onToggleFavorite(product.id)}
                    aria-pressed={isFavorite}
                    className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold backdrop-blur-md transition-colors focus:ring-2 focus:ring-blue-500 ${
                      isFavorite
                        ? "border-rose-300 bg-rose-50/80 text-rose-600 dark:border-rose-400/30 dark:bg-rose-500/10 dark:text-rose-400"
                        : "border-white/40 bg-white/50 text-gray-700 hover:bg-white/70 dark:border-white/10 dark:bg-white/5 dark:text-gray-200 dark:hover:bg-white/10"
                    }`}
                  >
                    {isFavorite ? <FaHeart size={14} /> : <FaRegHeart size={14} />}
                    {isFavorite ? "Wishlisted" : "Add to Wishlist"}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
