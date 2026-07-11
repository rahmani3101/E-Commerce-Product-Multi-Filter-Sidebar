type PriceRangeSliderProps = {
  min: number;
  max: number;
  bounds: { min: number; max: number };
  onChange: (range: { min: number; max: number }) => void;
};

const MIN_GAP = 10;

export default function PriceRangeSlider({ min, max, bounds, onChange }: PriceRangeSliderProps) {
  const minPercent = ((min - bounds.min) / (bounds.max - bounds.min)) * 100;
  const maxPercent = ((max - bounds.min) / (bounds.max - bounds.min)) * 100;

  const handleMinChange = (value: number) => {
    onChange({ min: Math.min(value, max - MIN_GAP), max });
  };

  const handleMaxChange = (value: number) => {
    onChange({ min, max: Math.max(value, min + MIN_GAP) });
  };

  return (
    <div>
      <legend className="mb-3 text-sm font-semibold text-gray-900 dark:text-gray-100">
        Price Range
      </legend>

      <div className="relative h-4">
        <div className="absolute top-1/2 h-1.5 w-full -translate-y-1/2 rounded-full bg-gray-200 dark:bg-gray-700" />
        <div
          className="absolute top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-blue-600"
          style={{ left: `${minPercent}%`, right: `${100 - maxPercent}%` }}
        />
        <input
          type="range"
          className="range-thumb"
          min={bounds.min}
          max={bounds.max}
          value={min}
          onChange={(e) => handleMinChange(Number(e.target.value))}
          aria-label="Minimum price"
          style={{ zIndex: min > bounds.max - MIN_GAP ? 5 : 3 }}
        />
        <input
          type="range"
          className="range-thumb"
          min={bounds.min}
          max={bounds.max}
          value={max}
          onChange={(e) => handleMaxChange(Number(e.target.value))}
          aria-label="Maximum price"
          style={{ zIndex: 4 }}
        />
      </div>

      <div className="mt-3 flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
        <span className="rounded-md bg-gray-100 px-2 py-1 font-medium dark:bg-gray-800">
          ${min.toLocaleString()}
        </span>
        <span aria-hidden="true">–</span>
        <span className="rounded-md bg-gray-100 px-2 py-1 font-medium dark:bg-gray-800">
          ${max.toLocaleString()}
        </span>
      </div>
    </div>
  );
}
