'use server';

/**
 * @fileOverview Summarizes a recipe given its content.
 *
 * - summarizeRecipe - A function that summarizes the recipe.
 * - RecipeSummarizationInput - The input type for the summarizeRecipe function.
 * - RecipeSummarizationOutput - The return type for the summarizeRecipe function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecipeSummarizationInputSchema = z.object({
  recipeContent: z.string().describe('The full text content of the recipe.'),
});

export type RecipeSummarizationInput = z.infer<typeof RecipeSummarizationInputSchema>;

const RecipeSummarizationOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the recipe, including key steps and ingredients.'),
});

export type RecipeSummarizationOutput = z.infer<typeof RecipeSummarizationOutputSchema>;

export async function summarizeRecipe(input: RecipeSummarizationInput): Promise<RecipeSummarizationOutput> {
  return recipeSummarizationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recipeSummarizationPrompt',
  input: {schema: RecipeSummarizationInputSchema},
  output: {schema: RecipeSummarizationOutputSchema},
  prompt: `Summarize the following recipe, focusing on the key steps and ingredients.  Provide a summary that allows the user to quickly understand the recipe's main points and evaluate if it suits their needs.\n\nRecipe:\n{{{recipeContent}}}`,
});

const recipeSummarizationFlow = ai.defineFlow(
  {
    name: 'recipeSummarizationFlow',
    inputSchema: RecipeSummarizationInputSchema,
    outputSchema: RecipeSummarizationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
