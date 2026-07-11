import { FaXmark } from "react-icons/fa6";

type FilterBadgeProps = {
  label: string;
  onRemove: () => void;
};

export default function FilterBadge({ label, onRemove }: FilterBadgeProps) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200/60 bg-blue-50/70 py-1 pl-3 pr-1.5 text-sm font-medium text-blue-700 backdrop-blur-md dark:border-blue-400/20 dark:bg-blue-500/10 dark:text-blue-300">
      {label}
      <button
        type="button"
        onClick={onRemove}
        aria-label={`Remove filter: ${label}`}
        className="rounded-full p-0.5 hover:bg-blue-200/70 focus:ring-2 focus:ring-blue-500 dark:hover:bg-blue-500/20"
      >
        <FaXmark size={11} />
      </button>
    </span>
  );
}
