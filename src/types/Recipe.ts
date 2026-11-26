export interface Ingredient {
  name: string;
  quantity: number;
  unit: string;
}

export type Difficulty = "Easy" | "Medium" | "Hard";

export interface Recipe {
  id: number;
  name: string;
  description: string;
  image: string;
  category: string;
  prepTime: number;
  cookTime: number;
  servings: number;
  difficulty: Difficulty;
  ingredients: Ingredient[];
  instructions: string[];
  tags: string[];
  isFavorite: boolean;
  createdBy: number | undefined
}

export type CreateRecipeDto = Omit<Recipe, "id" | "createdBy">;
export type UpdateRecipeDto = Partial<Omit<Recipe, "id" | "createdBy">>;