// RecipeAssistant flow to suggest recipes based on ingredients or dietary restrictions.

'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecipeAssistantInputSchema = z.object({
  ingredients: z.string().describe('A list of ingredients the user has available.'),
  dietaryRestrictions: z.string().describe('Any dietary restrictions the user has (e.g., vegetarian, gluten-free).').optional(),
});
export type RecipeAssistantInput = z.infer<typeof RecipeAssistantInputSchema>;

const RecipeAssistantOutputSchema = z.object({
  recipeName: z.string().describe('The name of the suggested recipe.'),
  ingredients: z.string().describe('The ingredients required for the recipe.'),
  instructions: z.string().describe('The instructions to prepare the recipe.'),
});
export type RecipeAssistantOutput = z.infer<typeof RecipeAssistantOutputSchema>;

export async function recipeAssistant(input: RecipeAssistantInput): Promise<RecipeAssistantOutput> {
  return recipeAssistantFlow(input);
}

const recipeAssistantPrompt = ai.definePrompt({
  name: 'recipeAssistantPrompt',
  input: {schema: RecipeAssistantInputSchema},
  output: {schema: RecipeAssistantOutputSchema},
  prompt: `You are a recipe assistant. Please suggest a recipe based on the following ingredients and dietary restrictions:

Ingredients: {{{ingredients}}}
Dietary Restrictions: {{{dietaryRestrictions}}}

Recipe Name:
Ingredients:
Instructions:`,
});

const recipeAssistantFlow = ai.defineFlow(
  {
    name: 'recipeAssistantFlow',
    inputSchema: RecipeAssistantInputSchema,
    outputSchema: RecipeAssistantOutputSchema,
  },
  async input => {
    const {output} = await recipeAssistantPrompt(input);
    return output!;
  }
);
