import { Bookmark, Clock, ImageIcon } from "lucide-react";
import type { Recipe } from "../types/Recipe";
import formatDuration from "../util/formatDuration";

interface RecipeCardProps {
  item: Recipe;
  saved: boolean;
  onSelect: (id: number) => void;
  onToggleSave?: (id: number) => void;
}

const RecipeCard = ({
  item,
  saved,
  onSelect,
  onToggleSave,
}: RecipeCardProps) => {
  const badgeLabel = item.tags?.[0] || item.category;

  return (
    <article
      onClick={() => onSelect(item.id)}
      className="group flex min-h-72 w-full min-w-0 cursor-pointer flex-col overflow-hidden rounded-2xl bg-white shadow-xs transition hover:shadow-md lg:min-h-80"
    >
      <div className="relative h-44 w-full shrink-0 bg-stone-100 lg:h-48">
        {item.image ? (
          <img
            src={item.image}
            alt={item.name}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 text-stone-700">
            <ImageIcon className="size-5 text-orange-800" />
            <span className="font-sans text-xs">Recipe photo</span>
          </div>
        )}

        {onToggleSave && (
          <button
            type="button"
            aria-label={saved ? "Remove bookmark" : "Bookmark recipe"}
            aria-pressed={saved}
            onClick={(e) => {
              e.stopPropagation();
              onToggleSave(item.id);
            }}
            className="absolute top-2.5 right-2.5 flex size-9 items-center justify-center rounded-full bg-white/95 shadow-xs backdrop-blur-xs transition hover:bg-white"
          >
            <Bookmark
              className={`size-5 ${
                saved ? "fill-orange-800 text-orange-800" : "text-stone-600"
              }`}
            />
          </button>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between gap-3 p-3.5 lg:p-4">
        <h3 className="line-clamp-2 font-serif text-xl font-medium leading-7 text-stone-900">
          {item.name}
        </h3>

        <div className="flex items-center justify-between gap-2 pt-1">
          <span className="inline-flex shrink-0 items-center gap-1 font-sans text-xs font-medium text-stone-900">
            <Clock className="size-4 text-orange-800" />
            {formatDuration(item)}
          </span>
          {badgeLabel && (
            <span className="truncate rounded-full bg-emerald-50 px-2.5 py-0.5 font-sans text-xs font-semibold tracking-wide text-emerald-800">
              {badgeLabel}
            </span>
          )}
        </div>
      </div>
    </article>
  );
};

export default RecipeCard;