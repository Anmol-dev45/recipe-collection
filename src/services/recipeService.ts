import type { Recipe } from "../types/Recipe";

export const recipeService = {
  async fetchSeedRecipes(): Promise<Recipe[]> {
    const response = await fetch(`${import.meta.env.BASE_URL}data/recipes.json`);
    if (!response.ok) {
      throw new Error(
        `Failed to load /data/recipes.json (HTTP ${response.status}).`,
      );
    }

    const data = (await response.json()) as unknown;
    if (!Array.isArray(data)) {
      throw new Error("Invalid recipes.json format: expected an array.");
    }

    return data as Recipe[];
  },
};