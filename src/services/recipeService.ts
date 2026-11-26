import { useRecipeStore } from "../store/useRecipeStore";
import type {
  CreateRecipeDto,
  Recipe,
  UpdateRecipeDto,
} from "../types/Recipe";

async function fetchRecipesFromJson(): Promise<Recipe[]> {
  const response = await fetch("/data/recipes.json");
  if (!response.ok) {
    throw new Error(`Failed to load /data/recipes.json (HTTP ${response.status}).`);
  }
  const data = (await response.json()) as unknown;
  if (!Array.isArray(data)) {
    throw new Error("Invalid recipes.json format: expected an array.");
  }
  return data as Recipe[];
}

export const recipeService = {
  async list(options?: { forceReloadSeed?: boolean }): Promise<Recipe[]> {
    const store = useRecipeStore.getState();
    if (store.hasLoadedSeed && !options?.forceReloadSeed) {
      return store.items;
    }

    store.setLoading(true);
    store.setError(null);
    try {
      const recipes = await fetchRecipesFromJson();
      useRecipeStore.getState().setSeedRecipes(recipes);
      return useRecipeStore.getState().items;
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to load recipes.";
      useRecipeStore.getState().setError(message);
      useRecipeStore.getState().setLoading(false);
      throw err;
    }
  },

  async get(id: number): Promise<Recipe> {
    const store = useRecipeStore.getState();
    if (!store.hasLoadedSeed) {
      await recipeService.list();
    }
    const found = useRecipeStore.getState().items.find((r) => r.id === id);
    if (!found) {
      throw new Error(`Recipe with id ${id} not found.`);
    }
    return found;
  },

  create(dto: CreateRecipeDto): Recipe {
    return useRecipeStore.getState().addRecipe(dto);
  },

  update(id: number, dto: UpdateRecipeDto): void {
    useRecipeStore.getState().updateRecipe(id, dto);
  },

  remove(id: number): void {
    useRecipeStore.getState().deleteRecipe(id);
  },

  toggleFavorite(id: number): void {
    useRecipeStore.getState().toggleFavorite(id);
  },

  async resetToSeed(): Promise<Recipe[]> {
    useRecipeStore.getState().resetStore();
    return recipeService.list({ forceReloadSeed: true });
  },
};