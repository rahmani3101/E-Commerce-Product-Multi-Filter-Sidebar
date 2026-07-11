import { FaStar } from "react-icons/fa";

type RatingFilterProps = {
  minimumRating: number | null;
  onChange: (rating: number | null) => void;
};

const RATINGS = [4, 3, 2, 1];

export default function RatingFilter({ minimumRating, onChange }: RatingFilterProps) {
  return (
    <fieldset>
      <legend className="mb-3 text-sm font-semibold text-gray-900 dark:text-gray-100">
        Customer Rating
      </legend>
      <div className="flex flex-col gap-2">
        {RATINGS.map((rating) => {
          const inputId = `rating-${rating}`;
          return (
            <label
              key={rating}
              htmlFor={inputId}
              className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm text-gray-700 transition-colors hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
            >
              <input
                id={inputId}
                type="radio"
                name="rating"
                checked={minimumRating === rating}
                onChange={() => onChange(rating)}
                className="h-4 w-4 border-gray-300 text-blue-600 focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 dark:border-gray-600 dark:bg-gray-800"
              />
              <span className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <FaStar
                    key={i}
                    className={i < rating ? "text-amber-400" : "text-gray-300 dark:text-gray-600"}
                    size={13}
                  />
                ))}
                <span className="ml-1">{rating === 5 ? "5 Stars" : `${rating} & Up`}</span>
              </span>
            </label>
          );
        })}
      </div>
      {minimumRating !== null && (
        <button
          type="button"
          onClick={() => onChange(null)}
          className="mt-2 text-xs font-medium text-blue-600 hover:underline dark:text-blue-400"
        >
          Clear rating
        </button>
      )}
    </fieldset>
  );
}
