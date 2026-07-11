import { CATEGORIES, type Category } from "../types/product";

type CategoryFilterProps = {
  selectedCategories: Category[];
  onToggle: (category: Category) => void;
};

export default function CategoryFilter({ selectedCategories, onToggle }: CategoryFilterProps) {
  return (
    <fieldset>
      <legend className="mb-3 text-sm font-semibold text-gray-900 dark:text-gray-100">
        Category
      </legend>
      <div className="flex flex-col gap-2">
        {CATEGORIES.map((category) => {
          const inputId = `category-${category}`;
          const checked = selectedCategories.includes(category);
          return (
            <label
              key={category}
              htmlFor={inputId}
              className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm text-gray-700 transition-colors hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
            >
              <input
                id={inputId}
                type="checkbox"
                checked={checked}
                onChange={() => onToggle(category)}
                className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 dark:border-gray-600 dark:bg-gray-800"
              />
              {category}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
