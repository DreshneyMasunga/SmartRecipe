"use server";

import { suggestMissingIngredients, SuggestMissingIngredientsInput } from '@/ai/flows/suggest-missing-ingredients';

export async function getAISuggestions(data: SuggestMissingIngredientsInput) {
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
