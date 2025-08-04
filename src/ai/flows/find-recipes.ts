'use server';

/**
 * @fileOverview A flow to find recipes based on a list of ingredients.
 *
 * - findRecipes - A function that finds recipes.
 * - FindRecipesInput - The input type for the findRecipes function.
 * - FindRecipesOutput - The return type for the findRecipes function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecipeSchema = z.object({
    title: z.string().describe('The title of the recipe.'),
    description: z.string().describe('A short description of the recipe.'),
    ingredients: z.array(z.string()).describe('A list of ingredients for the recipe.'),
    instructions: z.array(z.string()).describe('The detailed, step-by-step instructions to prepare the recipe. Each step should be a clear and concise action.'),
    calories: z.number().describe('The estimated number of calories.'),
    protein: z.string().describe('The estimated amount of protein (e.g., "25g").'),
    fat: z.string().describe('The estimated amount of fat (e.g., "15g").'),
    carbs: z.string().describe('The estimated amount of carbs (e.g., "50g").'),
    cuisine: z.array(z.string()).describe('The cuisine categories of the recipe (e.g., "Italian", "Mexican").'),
    diets: z.array(z.string()).describe('The diet categories of the recipe (e.g., "Vegan", "Gluten-Free").'),
    image: z.string().describe('A query for an image search that would fit the recipe. E.g. "plate of pasta".'),
    likes: z.number().describe('A fictional number of likes for the recipe, between 10 and 500.'),
});

const FindRecipesInputSchema = z.object({
  ingredients: z
    .string()
    .describe('A comma-separated list of ingredients provided by the user.'),
});
export type FindRecipesInput = z.infer<typeof FindRecipesInputSchema>;

const FindRecipesOutputSchema = z.object({
  recipes: z.array(RecipeSchema),
});
export type FindRecipesOutput = z.infer<typeof FindRecipesOutputSchema>;

export async function findRecipes(
  input: FindRecipesInput
): Promise<FindRecipesOutput> {
  return findRecipesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'findRecipesPrompt',
  input: {schema: FindRecipesInputSchema},
  output: {schema: FindRecipesOutputSchema},
  prompt: `You are an expert chef who creates delicious recipes based on ingredients provided. The user will provide a list of ingredients they have. You will respond with a list of 3-6 recipes they can make. Make the recipes creative and appealing. For the instructions, provide a detailed, step-by-step guide for each recipe. Each step should be a clear and concise action.

User Ingredients: {{{ingredients}}}

Provide a list of recipes in the specified format.`,
});

const findRecipesFlow = ai.defineFlow(
  {
    name: 'findRecipesFlow',
    inputSchema: FindRecipesInputSchema,
    outputSchema: FindRecipesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
