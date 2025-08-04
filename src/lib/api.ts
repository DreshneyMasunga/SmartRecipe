import type { Recipe } from '@/types';

const mockRecipes: Recipe[] = [
  {
    id: 716429,
    title: 'Pasta with Garlic, Scallions, Cauliflower & Breadcrumbs',
    image: 'https://placehold.co/600x400.png',
    imageType: 'jpg',
    usedIngredientCount: 2,
    missedIngredientCount: 3,
    missedIngredients: [
      { id: 1001, amount: 1, unit: 'large head', name: 'cauliflower', original: '1 large head of cauliflower', originalName: 'cauliflower', unitShort: 'large head', unitLong: 'large head', aisle: 'Produce', image: 'cauliflower.jpg' },
      { id: 20081, amount: 0.5, unit: 'cup', name: 'flour', original: '1/2 cup flour', originalName: 'flour', unitShort: 'cup', unitLong: 'cups', aisle: 'Baking', image: 'flour.png' },
      { id: 1032047, amount: 2, unit: 'servings', name: 'parmesan cheese', original: 'parmesan cheese', originalName: 'parmesan cheese', unitShort: 'servings', unitLong: 'servings', aisle: 'Cheese', image: 'parmesan.jpg' }
    ],
    usedIngredients: [
      { id: 11215, amount: 1, unit: 'clove', name: 'garlic', original: '1 clove of garlic', originalName: 'garlic', unitShort: 'clove', unitLong: 'clove', aisle: 'Produce', image: 'garlic.png' },
      { id: 2047, amount: 1, unit: 'tablespoon', name: 'salt', original: '1 tablespoon salt', originalName: 'salt', unitShort: 'tbsp', unitLong: 'tablespoon', aisle: 'Spices and Seasonings', image: 'salt.jpg' }
    ],
    unusedIngredients: [],
    likes: 3,
    calories: 584,
    protein: '22g',
    fat: '18g',
    carbs: '80g',
    cuisine: ['Italian', 'Mediterranean'],
    diets: ['vegetarian'],
  },
  {
    id: 641803,
    title: 'Easy & Delish! ~ Apple Crumble',
    image: 'https://placehold.co/600x400.png',
    imageType: 'jpg',
    usedIngredientCount: 1,
    missedIngredientCount: 4,
    missedIngredients: [
      { id: 10018364, amount: 4, unit: 'cups', name: 'rolled oats', original: '4 cups rolled oats', originalName: 'rolled oats', unitShort: 'cups', unitLong: 'cups', aisle: 'Baking', image: 'rolled-oats.jpg' },
      { id: 19334, amount: 1, unit: 'cup', name: 'brown sugar', original: '1 cup brown sugar', originalName: 'brown sugar', unitShort: 'cup', unitLong: 'cup', aisle: 'Baking', image: 'dark-brown-sugar.png' },
      { id: 2010, amount: 1, unit: 'tsp', name: 'cinnamon', original: '1 tsp cinnamon', originalName: 'cinnamon', unitShort: 'tsp', unitLong: 'teaspoon', aisle: 'Spices and Seasonings', image: 'cinnamon.png' },
      { id: 1145, amount: 0.5, unit: 'cup', name: 'butter', original: '1/2 cup butter', originalName: 'butter', unitShort: 'cup', unitLong: 'cup', aisle: 'Baking', image: 'butter-sliced.jpg' }
    ],
    usedIngredients: [
      { id: 1079003, amount: 6, unit: '', name: 'apples', original: '6 apples', originalName: 'apples', unitShort: '', unitLong: '', aisle: 'Produce', image: 'apple.jpg' }
    ],
    unusedIngredients: [],
    likes: 12,
    calories: 350,
    protein: '5g',
    fat: '12g',
    carbs: '60g',
    cuisine: ['American', 'European'],
    diets: ['lacto vegetarian'],
  },
  {
    id: 673463,
    title: 'Slow Cooker Potato and Leak Soup',
    image: 'https://placehold.co/600x400.png',
    imageType: 'jpg',
    usedIngredientCount: 1,
    missedIngredientCount: 4,
    missedIngredients: [
        { id: 11297, amount: 3, unit: '', name: 'leeks', original: '3 leeks', originalName: 'leeks', unitShort: '', unitLong: '', aisle: 'Produce', image: 'leeks.jpg' },
        { id: 1056, amount: 1, unit: 'cup', name: 'broth', original: '1 cup broth', originalName: 'broth', unitShort: 'cup', unitLong: 'cup', aisle: 'Canned and Jarred', image: 'chicken-broth.png' },
        { id: 1017, amount: 0.5, unit: 'cup', name: 'heavy cream', original: '1/2 cup heavy cream', originalName: 'heavy cream', unitShort: 'cup', unitLong: 'cup', aisle: 'Milk, Eggs, Other Dairy', image: 'heavy-cream.png' },
        { id: 11291, amount: 2, unit: 'stalks', name: 'celery', original: '2 stalks celery', originalName: 'celery', unitShort: 'stalks', unitLong: 'stalks', aisle: 'Produce', image: 'celery.jpg' }
    ],
    usedIngredients: [
        { id: 11352, amount: 4, unit: 'large', name: 'potatoes', original: '4 large potatoes', originalName: 'potatoes', unitShort: 'large', unitLong: 'larges', aisle: 'Produce', image: 'potatoes-yukon-gold.png' },
    ],
    unusedIngredients: [],
    likes: 5,
    calories: 400,
    protein: '8g',
    fat: '20g',
    carbs: '50g',
    cuisine: ['European'],
    diets: ['gluten free', 'vegetarian'],
  },
  {
    id: 715497,
    title: 'Berry Banana Breakfast Smoothie',
    image: 'https://placehold.co/600x400.png',
    imageType: 'jpg',
    usedIngredientCount: 2,
    missedIngredientCount: 1,
    missedIngredients: [
      { id: 9316, amount: 1, unit: 'cup', name: 'strawberries', original: '1 cup strawberries', originalName: 'strawberries', unitShort: 'cup', unitLong: 'cup', aisle: 'Produce', image: 'strawberries.png' }
    ],
    usedIngredients: [
      { id: 9040, amount: 1, unit: '', name: 'banana', original: '1 banana', originalName: 'banana', unitShort: '', unitLong: '', aisle: 'Produce', image: 'bananas.jpg' },
      { id: 1077, amount: 1, unit: 'cup', name: 'milk', original: '1 cup milk', originalName: 'milk', unitShort: 'cup', unitLong: 'cup', aisle: 'Milk, Eggs, Other Dairy', image: 'milk.png' }
    ],
    unusedIngredients: [],
    likes: 25,
    calories: 210,
    protein: '9g',
    fat: '3g',
    carbs: '40g',
    cuisine: [],
    diets: ['gluten free', 'vegetarian'],
  },
  {
    id: 1098357,
    title: 'Spicy Vegan Chili',
    image: 'https://placehold.co/600x400.png',
    imageType: 'jpg',
    usedIngredientCount: 2,
    missedIngredientCount: 6,
    missedIngredients: [
        { id: 10211821, amount: 1, unit: 'tbsp', name: 'chili powder', original: '1 tbsp chili powder', originalName: 'chili powder', unitShort: 'tbsp', unitLong: 'tablespoon', aisle: 'Spices and Seasonings', image: 'chili-powder.jpg' },
        { id: 1002014, amount: 1, unit: 'tsp', name: 'cumin', original: '1 tsp cumin', originalName: 'cumin', unitShort: 'tsp', unitLong: 'teaspoon', aisle: 'Spices and Seasonings', image: 'cumin.png' },
        { id: 11821, amount: 1, unit: '', name: 'red onion', original: '1 red onion', originalName: 'red onion', unitShort: '', unitLong: '', aisle: 'Produce', image: 'red-onion.png' },
        { id: 11165, amount: 1, unit: 'cup', name: 'cilantro', original: '1 cup cilantro', originalName: 'cilantro', unitShort: 'cup', unitLong: 'cup', aisle: 'Produce', image: 'cilantro.png' },
        { id: 10016034, amount: 1, unit: 'can', name: 'kidney beans', original: '1 can kidney beans', originalName: 'kidney beans', unitShort: 'can', unitLong: 'can', aisle: 'Canned and Jarred', image: 'kidney-beans.jpg' },
        { id: 11124, amount: 2, unit: '', name: 'carrots', original: '2 carrots', originalName: 'carrots', unitShort: '', unitLong: '', aisle: 'Produce', image: 'carrots.jpg' },
    ],
    usedIngredients: [
        { id: 11529, amount: 2, unit: 'cans', name: 'tomatoes', original: '2 cans diced tomatoes', originalName: 'diced tomatoes', unitShort: 'cans', unitLong: 'cans', aisle: 'Canned and Jarred', image: 'canned-tomatoes.png' },
        { id: 16015, amount: 1, unit: 'can', name: 'black beans', original: '1 can black beans', originalName: 'black beans', unitShort: 'can', unitLong: 'can', aisle: 'Canned and Jarred', image: 'black-beans.jpg' }
    ],
    unusedIngredients: [],
    likes: 150,
    calories: 380,
    protein: '17g',
    fat: '5g',
    carbs: '70g',
    cuisine: ['Mexican', 'American'],
    diets: ['vegan', 'gluten free', 'vegetarian'],
  },
];


export const fetchRecipes = async (ingredients: string[]): Promise<Recipe[]> => {
  console.log('Fetching recipes for:', ingredients);
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  if (ingredients.length === 0) {
    return mockRecipes;
  }

  // Simple mock logic: filter recipes that use at least one of the provided ingredients.
  const lowercasedIngredients = ingredients.map(i => i.toLowerCase());
  const filtered = mockRecipes.filter(recipe => {
    const recipeIngredients = recipe.usedIngredients.map(i => i.name.toLowerCase());
    return lowercasedIngredients.some(userIngredient => recipeIngredients.includes(userIngredient));
  });

  return filtered;
};

export const getAvailableCuisines = (): string[] => {
  const cuisines = new Set<string>();
  mockRecipes.forEach(recipe => {
    recipe.cuisine.forEach(c => cuisines.add(c));
  });
  return Array.from(cuisines);
};

export const getAvailableDiets = (): string[] => {
  const diets = new Set<string>();
  mockRecipes.forEach(recipe => {
    recipe.diets.forEach(d => diets.add(d));
  });
  return Array.from(diets);
};
