import { AnimatePresence } from "framer-motion";
import ProductCard from "./ProductCard";
import type { Product } from "../types/product";

type ProductGridProps = {
  products: Product[];
  favorites: Set<number>;
  onToggleFavorite: (id: number) => void;
  onView: (id: number) => void;
  onOpen: (product: Product) => void;
};

export default function ProductGrid({ products, favorites, onToggleFavorite, onView, onOpen }: ProductGridProps) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
      <AnimatePresence mode="popLayout">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            isFavorite={favorites.has(product.id)}
            onToggleFavorite={onToggleFavorite}
            onView={onView}
            onOpen={onOpen}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
