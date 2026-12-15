import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router";
import FilterBar from "../components/FilterBar";
import RecipeCard from "../components/RecipeCard";
import { useRecipeStore } from "../store/useRecipeStore";

const HomePage = () => {
  const navigate = useNavigate();

  const recipes = useRecipeStore((s) => s.items);
  const fetchRecipes = useRecipeStore((s: any) => s.fetchRecipes);
  const toggleFavorite = useRecipeStore(
    (s: any) => s.toggleFavorite ?? s.toggleSave ?? s.toggleBookmark,
  );

  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    if (typeof fetchRecipes === "function" && recipes.length === 0) {
      fetchRecipes();
    }
  }, [fetchRecipes, recipes.length]);

  const filteredRecipes = useMemo(() => {
    if (selectedCategory === "All") return recipes;
    return recipes.filter(
      (item) =>
        item.category?.toLowerCase() === selectedCategory.toLowerCase(),
    );
  }, [recipes, selectedCategory]);

  const isSaved = (id: number) => {
    const recipe = recipes.find((r) => r.id === id) as any;
    return Boolean(recipe?.isFavorite ?? recipe?.saved);
  };

  return (
    <div className="mx-auto flex w-full min-w-0 max-w-7xl flex-col gap-5 overflow-x-clip bg-stone-50 px-4 py-5 text-stone-900 sm:px-5 lg:gap-8 lg:px-8 lg:py-8">
      <FilterBar selected={selectedCategory} onSelect={setSelectedCategory} />

      {filteredRecipes.length === 0 ? (
        <div className="rounded-2xl bg-white p-6 text-center shadow-xs sm:p-8">
          <p className="font-serif text-xl font-medium text-stone-900">
            No recipes in {selectedCategory}
          </p>
          <p className="mt-1 font-sans text-sm text-stone-600">
            Select another category or add a new recipe to get started.
          </p>
        </div>
      ) : (
        <section className="flex w-full min-w-0 flex-col gap-3 lg:gap-4">
          <div className="flex items-baseline justify-between">
            <h2 className="font-serif text-2xl font-medium leading-8 text-stone-900 lg:text-[28px]">
              {selectedCategory === "All" ? "All Recipes" : selectedCategory}
            </h2>
            <span className="font-sans text-xs font-medium text-stone-500">
              {filteredRecipes.length}{" "}
              {filteredRecipes.length === 1 ? "recipe" : "recipes"}
            </span>
          </div>

          <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {filteredRecipes.map((item) => (
              <RecipeCard
                key={item.id}
                saved={isSaved(item.id)}
                item={item}
                onSelect={(id) => navigate(`/recipes/${id}`)}
                onToggleSave={toggleFavorite}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default HomePage;