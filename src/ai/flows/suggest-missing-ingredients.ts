'use server';

/**
 * @fileOverview A flow to suggest missing ingredients to enhance a recipe search.
 *
 * - suggestMissingIngredients - A function that suggests missing ingredients based on the provided ingredients.
 * - SuggestMissingIngredientsInput - The input type for the suggestMissingIngredients function.
 * - SuggestMissingIngredientsOutput - The return type for the suggestMissingIngredients function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestMissingIngredientsInputSchema = z.object({
  ingredients: z
    .string()
    .describe('A comma-separated list of ingredients provided by the user.'),
});
export type SuggestMissingIngredientsInput = z.infer<
  typeof SuggestMissingIngredientsInputSchema
>;

const SuggestMissingIngredientsOutputSchema = z.object({
  suggestedIngredients: z
    .string()
    .describe(
      'A comma-separated list of suggested ingredients to enhance the recipe search.'
    ),
});
export type SuggestMissingIngredientsOutput = z.infer<
  typeof SuggestMissingIngredientsOutputSchema
>;

export async function suggestMissingIngredients(
  input: SuggestMissingIngredientsInput
): Promise<SuggestMissingIngredientsOutput> {
  return suggestMissingIngredientsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestMissingIngredientsPrompt',
  input: {schema: SuggestMissingIngredientsInputSchema},
  output: {schema: SuggestMissingIngredientsOutputSchema},
  prompt: `You are a recipe assistant. The user will provide a list of ingredients they have. You will respond with a list of missing ingredients that would enhance the recipe search, given the ingredients that the user already has.

User Ingredients: {{{ingredients}}}

Suggested Missing Ingredients:`,
});

const suggestMissingIngredientsFlow = ai.defineFlow(
  {
    name: 'suggestMissingIngredientsFlow',
    inputSchema: SuggestMissingIngredientsInputSchema,
    outputSchema: SuggestMissingIngredientsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
