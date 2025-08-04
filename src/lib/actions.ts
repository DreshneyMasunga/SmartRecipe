"use server";

import { suggestMissingIngredients, SuggestMissingIngredientsInput } from '@/ai/flows/suggest-missing-ingredients';
import { findRecipes, FindRecipesInput, FindRecipesOutput } from '@/ai/flows/find-recipes';

export async function getAISuggestions(data: SuggestMissingIngredientsInput): Promise<string[] | { error: string }> {
    try {
        const result = await suggestMissingIngredients(data);
        if (result && result.suggestedIngredients) {
            return result.suggestedIngredients.split(',').map(s => s.trim().toLowerCase()).filter(Boolean);
        }
        return [];
    } catch (error) {
        console.error("Error fetching AI suggestions:", error);
        return { error: "Failed to get suggestions. Please try again." };
    }
}


export async function findRecipesByIngredients(data: FindRecipesInput): Promise<FindRecipesOutput | { error: string }> {
    try {
        const result = await findRecipes(data);
        return result;
    } catch (error) {
        console.error("Error fetching recipes:", error);
        return { error: "Failed to find recipes. Please try again." };
    }
}
