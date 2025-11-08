"use client";

import { recipeAssistant, RecipeAssistantOutput } from "@/ai/flows/recipe-assistant";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Sparkles } from "lucide-react";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import RecipeCard from "./recipe-card";
import { mockRecipes } from "@/lib/data";
import { Separator } from "../ui/separator";

const formSchema = z.object({
  ingredients: z.string().min(3, "Please list at least one ingredient."),
  dietaryRestrictions: z.string().optional(),
});

export default function RecipeBrowser() {
  const [isLoading, setIsLoading] = useState(false);
  const [aiRecipe, setAiRecipe] = useState<RecipeAssistantOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      ingredients: "",
      dietaryRestrictions: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setAiRecipe(null);
    try {
      const result = await recipeAssistant(values);
      setAiRecipe(result);
    } catch (error) {
      console.error("AI recipe assistant failed:", error);
      toast({
        variant: "destructive",
        title: "Oh no! Something went wrong.",
        description: "There was a problem with the AI recipe assistant.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid gap-8">
      <section>
        <h3 className="mb-4 text-xl font-bold tracking-tight text-foreground">AI Recipe Assistant</h3>
        <Card className="bg-background/50">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                    <Sparkles className="text-primary"/>
                    <span>Feeling Uninspired?</span>
                </CardTitle>
                <CardDescription>
                    Enter ingredients you have on hand, and our AI will suggest a recipe for you!
                </CardDescription>
            </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="ingredients"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Available Ingredients</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., chicken breast, tomatoes, rice" {...field} />
                      </FormControl>
                      <FormDescription>
                        Separate ingredients with commas.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="dietaryRestrictions"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Dietary Restrictions (optional)</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., vegetarian, gluten-free" {...field} />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={isLoading}>
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    "Generate Recipe"
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>

          {aiRecipe && (
            <CardFooter className="flex flex-col items-start gap-4 border-t px-6 py-6">
                <h4 className="font-semibold text-md">Suggested Recipe: {aiRecipe.recipeName}</h4>
                <div className="w-full space-y-4 text-sm">
                    <div>
                        <h5 className="font-medium">Ingredients:</h5>
                        <p className="text-muted-foreground whitespace-pre-wrap">{aiRecipe.ingredients}</p>
                    </div>
                    <div>
                        <h5 className="font-medium">Instructions:</h5>
                        <p className="text-muted-foreground whitespace-pre-wrap">{aiRecipe.instructions}</p>
                    </div>
                </div>
                <Button variant="secondary" onClick={() => toast({ title: "Recipe Saved!", description: "This feature is coming soon." })}>Save Recipe</Button>
            </CardFooter>
          )}
        </Card>
      </section>
      
      <Separator />

      <section>
        <h3 className="mb-4 text-xl font-bold tracking-tight text-foreground">Saved Recipes</h3>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {mockRecipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      </section>
    </div>
  );
}
