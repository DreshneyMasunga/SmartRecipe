export interface Recipe {
  title: string;
  description: string;
  image: string;
  ingredients: string[];
  instructions: string[];
  likes: number;
  calories: number;
  protein: string;
  fat: string;
  carbs: string;
  cuisine: string[];
  diets: string[];
}

export type Filters = {
  query: string;
  diet: string;
  cuisine: string;
  excludeIngredients: string[];
  maxCalories: number;
};
