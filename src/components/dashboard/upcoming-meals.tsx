"use client";

import { mockMeals, mockRecipes } from "@/lib/data";
import { addDays, format, isAfter, isSameDay, startOfToday } from "date-fns";
import { CookingPot } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent } from "@/components/ui/card";

export default function UpcomingMeals() {
  const today = startOfToday();
  const nextThreeDays = [today, addDays(today, 1), addDays(today, 2)];

  const upcomingMeals = mockMeals
    .filter((meal) => {
      const mealDate = new Date(meal.date);
      return isAfter(mealDate, addDays(today, -1));
    })
    .map((meal) => ({
      ...meal,
      recipe: mockRecipes.find((recipe) => recipe.id === meal.recipeId),
    }))
    .filter((meal) => meal.recipe);

  if (upcomingMeals.length === 0) {
    return (
        <div className="flex flex-col items-center justify-center gap-4 rounded-lg border-2 border-dashed border-border bg-background p-8 text-center">
            <div className="rounded-full bg-secondary p-4">
                <CookingPot className="h-10 w-10 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold">No Upcoming Meals</h3>
            <p className="text-muted-foreground">Go to the calendar to start planning your week!</p>
        </div>
    )
  }

  return (
    <div className="space-y-6">
      {nextThreeDays.map((day) => {
        const mealsForDay = upcomingMeals.filter((meal) =>
          isSameDay(new Date(meal.date), day)
        );
        if (mealsForDay.length === 0) return null;

        return (
          <div key={day.toString()}>
            <h3 className="mb-2 text-lg font-semibold tracking-tight">
              {format(day, "EEEE, LLL d")}
            </h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {mealsForDay.map((meal) => {
                if (!meal.recipe) return null;
                const image = PlaceHolderImages.find(
                  (img) => img.id === meal.recipe?.image
                );
                return (
                  <Card key={meal.id} className="overflow-hidden">
                    <CardContent className="p-0">
                      <div className="flex items-start">
                        {image && (
                          <div className="relative h-28 w-28 flex-shrink-0">
                            <Image
                              src={image.imageUrl}
                              alt={image.description}
                              fill
                              className="object-cover"
                              data-ai-hint={image.imageHint}
                            />
                          </div>
                        )}
                        <div className="flex-1 p-4">
                          <p className="text-xs font-semibold uppercase text-muted-foreground">
                            {meal.type}
                          </p>
                          <h4 className="font-semibold">{meal.recipe.name}</h4>
                          <p className="text-sm text-muted-foreground">
                            {meal.recipe.prepTime} prep
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
