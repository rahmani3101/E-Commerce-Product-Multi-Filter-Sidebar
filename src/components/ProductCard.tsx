import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { FaStar } from "react-icons/fa";
import { FaHeart, FaRegHeart } from "react-icons/fa6";
import type { Product } from "../types/product";

type ProductCardProps = {
  product: Product;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
  onView: (id: number) => void;
  onOpen: (product: Product) => void;
};

const VIEW_DWELL_MS = 1000;

export default function ProductCard({
  product,
  isFavorite,
  onToggleFavorite,
  onView,
  onOpen,
}: ProductCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const node = cardRef.current;
    if (!node) return;

    let dwellTimer: ReturnType<typeof setTimeout> | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          dwellTimer = setTimeout(() => onView(product.id), VIEW_DWELL_MS);
        } else {
          clearTimeout(dwellTimer);
        }
      },
      { threshold: 0.6 },
    );

    observer.observe(node);
    return () => {
      clearTimeout(dwellTimer);
      observer.disconnect();
    };
  }, [product.id, onView]);

  return (
    <motion.article
      ref={cardRef}
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.25 }}
      onClick={() => onOpen(product)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen(product);
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`View details for ${product.name}`}
      className="group relative flex cursor-pointer flex-col overflow-hidden rounded-xl bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:bg-gray-900 dark:focus:ring-offset-gray-950"
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onToggleFavorite(product.id);
        }}
        aria-label={isFavorite ? "Remove from wishlist" : "Add to wishlist"}
        aria-pressed={isFavorite}
        className="absolute right-3 top-3 z-10 rounded-full bg-white/90 p-2 text-gray-500 shadow-sm backdrop-blur transition-transform hover:scale-110 focus:ring-2 focus:ring-blue-500 dark:bg-gray-900/90 dark:text-gray-300"
      >
        {isFavorite ? <FaHeart className="text-rose-500" size={15} /> : <FaRegHeart size={15} />}
      </button>

      <div className="aspect-square overflow-hidden bg-gray-100 dark:bg-gray-800">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <span className="text-xs font-medium uppercase tracking-wide text-blue-600 dark:text-blue-400">
          {product.category}
        </span>
        <h3 className="line-clamp-2 text-sm font-semibold text-gray-900 dark:text-gray-100">
          {product.name}
        </h3>

        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="text-lg font-bold text-gray-900 dark:text-gray-100">
            ${product.price.toFixed(2)}
          </span>
          <span className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400">
            <FaStar className="text-amber-400" size={13} />
            {product.rating.toFixed(1)}
          </span>
        </div>
      </div>
    </motion.article>
  );
}
