const CATEGORIES = [
  "All",
  "Breakfast",
  "Lunch",
  "Dinner",
  "Snacks",
  "Dessert",
  "Drinks",
] as const;

interface FilterBarProps {
  selected: string;
  onSelect: (category: string) => void;
}

const FilterBar = ({ selected, onSelect }: FilterBarProps) => {
  return (
    <div
      role="tablist"
      aria-label="Recipe categories"
      className="flex w-full min-w-0 gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:flex-wrap lg:overflow-visible lg:pb-0"
    >
      {CATEGORIES.map((category) => {
        const isSelected = selected === category;
        return (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={isSelected}
            onClick={() => onSelect(category)}
            className={`shrink-0 rounded-full px-4 py-2 font-sans text-xs font-semibold leading-4 tracking-wide transition ${
              isSelected
                ? "bg-orange-800 text-white shadow-xs"
                : "bg-stone-100 text-stone-900 hover:bg-stone-200/70"
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
};

export default FilterBar;