import { FaBoxOpen, FaHeart } from "react-icons/fa6";

type EmptyStateProps = {
  onReset: () => void;
  variant?: "filters" | "wishlist";
};

const CONTENT = {
  filters: {
    icon: FaBoxOpen,
    message: "No items match your criteria.",
    actionLabel: "Reset Filters",
  },
  wishlist: {
    icon: FaHeart,
    message: "You haven't added any favorites yet.",
    actionLabel: "Show All Products",
  },
} as const;

export default function EmptyState({ onReset, variant = "filters" }: EmptyStateProps) {
  const { icon: Icon, message, actionLabel } = CONTENT[variant];

  return (
    <div className="glass flex flex-col items-center justify-center gap-4 rounded-2xl py-24 text-center">
      <Icon size={44} className="text-gray-300 dark:text-gray-700" />
      <p className="text-lg font-medium text-gray-700 dark:text-gray-300">{message}</p>
      <button
        type="button"
        onClick={onReset}
        className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:scale-105 hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
      >
        {actionLabel}
      </button>
    </div>
  );
}
