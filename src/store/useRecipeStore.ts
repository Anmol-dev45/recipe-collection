import { create } from "zustand";
import { persist } from "zustand/middleware";
import { recipeService } from "../services/recipeService";
import { useAuthStore } from "./useAuthStore";
import type {
  CreateRecipeDto,
  Recipe,
  UpdateRecipeDto,
} from "../types/Recipe";

interface RecipeState {
  items: Recipe[];
  hasLoadedSeed: boolean;
  loading: boolean;
  error: string | null;

  fetchRecipes: (options?: { force?: boolean }) => Promise<void>;
  addRecipe: (dto: CreateRecipeDto) => Recipe;
  updateRecipe: (id: number, dto: UpdateRecipeDto) => void;
  deleteRecipe: (id: number) => void;
  toggleFavorite: (id: number) => void;
  resetRecipes: () => Promise<void>;
}

function requireAuthUser() {
  const user = useAuthStore.getState().user;
  if (!user) {
    throw new Error("Please sign in to modify recipes.");
  }
  return user;
}

function getNextId(items: Recipe[]): number {
  return items.reduce((max, r) => (r.id > max ? r.id : max), 0) + 1;
}

export const useRecipeStore = create<RecipeState>()(
  persist(
    (set, get) => ({
      items: [],
      hasLoadedSeed: false,
      loading: false,
      error: null,

      fetchRecipes: async ({ force = false } = {}) => {
        if (get().hasLoadedSeed && !force) return;

        set({ loading: true, error: null });
        try {
          const recipes = await recipeService.fetchSeedRecipes();
          set({
            items: recipes,
            hasLoadedSeed: true,
            loading: false,
            error: null,
          });
        } catch (err) {
          set({
            error:
              err instanceof Error ? err.message : "Failed to load recipes.",
            loading: false,
          });
        }
      },

      addRecipe: (dto) => {
        const user = requireAuthUser();
        const current = get().items;
        const created: Recipe = {
          ...dto,
          id: getNextId(current),
          createdBy: user.id,
        };
        set({
          items: [...current, created],
          hasLoadedSeed: true,
          error: null,
        });
        return created;
      },

      updateRecipe: (id, dto) => {
        requireAuthUser();
        const current = get().items;
        const index = current.findIndex((item) => item.id === id);
        if (index === -1) {
          throw new Error(`Recipe with id ${id} not found.`);
        }

        const updated: Recipe = {
          ...current[index],
          ...dto,
          id: current[index].id,
        };
        const next = [...current];
        next[index] = updated;
        set({ items: next, error: null });
      },

      deleteRecipe: (id) => {
        requireAuthUser();
        const current = get().items;
        const next = current.filter((item) => item.id !== id);
        if (next.length === current.length) {
          throw new Error(`Recipe with id ${id} not found.`);
        }
        set({ items: next, error: null });
      },

      toggleFavorite: (id) => {
        requireAuthUser();
        const current = get().items;
        const index = current.findIndex((item) => item.id === id);
        if (index === -1) {
          throw new Error(`Recipe with id ${id} not found.`);
        }

        const next = [...current];
        next[index] = {
          ...current[index],
          isFavorite: !current[index].isFavorite,
        };
        set({ items: next, error: null });
      },

      resetRecipes: async () => {
        set({ items: [], hasLoadedSeed: false, error: null });
        await get().fetchRecipes({ force: true });
      },
    }),
    {
      name: "coursework.recipes.store",
      partialize: (state) => ({
        items: state.items,
        hasLoadedSeed: state.hasLoadedSeed,
      }),
    },
  ),
);