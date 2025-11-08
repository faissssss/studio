'use server';

/**
 * @fileOverview Meal plan generator flow using GenAI.
 *
 * - generateMealPlan - A function that generates a meal plan based on user preferences.
 * - MealPlanInput - The input type for the generateMealPlan function.
 * - MealPlanOutput - The return type for the generateMealPlan function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MealPlanInputSchema = z.object({
  dietaryPreferences: z
    .string()
    .describe('Dietary preferences such as vegetarian, vegan, gluten-free, etc.'),
  timeConstraints: z.string().describe('Time constraints for meal preparation.'),
  availableIngredients: z
    .string()
    .describe('List of available ingredients in the kitchen.'),
  numberOfMeals: z
    .number()
    .describe('Number of meals to plan for the week')
    .default(7),
});

export type MealPlanInput = z.infer<typeof MealPlanInputSchema>;

const MealPlanOutputSchema = z.object({
  mealPlan: z.array(
    z.object({
      day: z.string().describe('Day of the week'),
      meal: z.string().describe('Name of the meal'),
      ingredients: z.array(z.string()).describe('List of ingredients'),
      instructions: z.string().describe('Cooking instructions'),
    })
  ).describe('Generated meal plan for the week.'),
});

export type MealPlanOutput = z.infer<typeof MealPlanOutputSchema>;

export async function generateMealPlan(input: MealPlanInput): Promise<MealPlanOutput> {
  return mealPlanGeneratorFlow(input);
}

const mealPlanPrompt = ai.definePrompt({
  name: 'mealPlanPrompt',
  input: {schema: MealPlanInputSchema},
  output: {schema: MealPlanOutputSchema},
  prompt: `You are a meal planning assistant. Generate a meal plan for the week based on the following criteria:

Dietary Preferences: {{{dietaryPreferences}}}
Time Constraints: {{{timeConstraints}}}
Available Ingredients: {{{availableIngredients}}}
Number of Meals: {{{numberOfMeals}}}

Ensure that the meal plan includes the day of the week, the name of the meal, a list of ingredients, and cooking instructions for each meal.

Output the entire meal plan in JSON format.`,
});

const mealPlanGeneratorFlow = ai.defineFlow(
  {
    name: 'mealPlanGeneratorFlow',
    inputSchema: MealPlanInputSchema,
    outputSchema: MealPlanOutputSchema,
  },
  async input => {
    const {output} = await mealPlanPrompt(input);
    return output!;
  }
);
