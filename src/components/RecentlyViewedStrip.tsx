import type { Product } from "../types/product";

type RecentlyViewedStripProps = {
  products: Product[];
  onSelect: (product: Product) => void;
};

export default function RecentlyViewedStrip({ products, onSelect }: RecentlyViewedStripProps) {
  if (products.length === 0) return null;

  return (
    <div className="mb-6">
      <h2 className="mb-2 text-sm font-semibold text-gray-700 dark:text-gray-300">
        Recently Viewed
      </h2>
      <div className="flex gap-3 overflow-x-auto pb-2">
        {products.map((product) => (
          <button
            key={product.id}
            type="button"
            onClick={() => onSelect(product)}
            title={product.name}
            className="flex w-20 shrink-0 flex-col items-center gap-1 rounded-lg p-1 transition-colors hover:bg-gray-100 focus:ring-2 focus:ring-blue-500 dark:hover:bg-gray-800"
          >
            <img
              src={product.image}
              alt={product.name}
              className="h-16 w-16 rounded-lg object-cover shadow-sm"
            />
            <span className="w-full truncate text-center text-[11px] text-gray-600 dark:text-gray-400">
              {product.name}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
