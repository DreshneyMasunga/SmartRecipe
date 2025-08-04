export interface Recipe {
  id: number;
  title: string;
  image: string;
  imageType: string;
  usedIngredientCount: number;
  missedIngredientCount: number;
  missedIngredients: Ingredient[];
  usedIngredients: Ingredient[];
  unusedIngredients: Ingredient[];
  likes: number;
  calories: number;
  protein: string;
  fat: string;
  carbs: string;
  cuisine: string[];
  diets: string[];
}

export interface Ingredient {
  id: number;
  amount: number;
  unit: string;
  unitLong: string;
  unitShort: string;
  aisle: string;
  name: string;
  original: string;
  originalName: string;
  image: string;
}

export type Filters = {
  query: string;
  diet: string;
  cuisine: string;
  excludeIngredients: string[];
  maxCalories: number;
};
