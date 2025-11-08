"use client";

import React, { useState } from "react";
import {
  addDays,
  eachDayOfInterval,
  endOfWeek,
  format,
  isSameDay,
  startOfWeek,
  subDays,
} from "date-fns";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { mockMeals, mockRecipes, Recipe } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { AddMealDialog } from "./add-meal-dialog";

const MealCard = ({ recipe }: { recipe: Recipe }) => (
  <div className="mt-1 rounded-md border bg-card p-2 text-xs shadow-sm">
    <p className="truncate font-medium">{recipe.name}</p>
  </div>
);

export default function MealCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date());

  const weekStart = startOfWeek(currentDate, { weekStartsOn: 1 });
  const weekEnd = endOfWeek(currentDate, { weekStartsOn: 1 });
  const days = eachDayOfInterval({ start: weekStart, end: weekEnd });

  const goToPreviousWeek = () => {
    setCurrentDate(subDays(currentDate, 7));
  };

  const goToNextWeek = () => {
    setCurrentDate(addDays(currentDate, 7));
  };
  
  // Dummy state refresh for optimistic UI
  const [_, setRefresh] = useState(0);
  const handleMealAdded = () => {
      setRefresh(v => v+1);
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" onClick={goToPreviousWeek}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon" onClick={goToNextWeek}>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
        <h2 className="text-lg font-semibold">
          {format(weekStart, "LLL d")} - {format(weekEnd, "LLL d, yyyy")}
        </h2>
      </div>
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border bg-border sm:grid-cols-7">
        {days.map((day) => {
          const mealsForDay = mockMeals.filter((meal) =>
            isSameDay(new Date(meal.date), day)
          );
          const breakfast = mealsForDay.find((m) => m.type === "Breakfast");
          const lunch = mealsForDay.find((m) => m.type === "Lunch");
          const dinner = mealsForDay.find((m) => m.type === "Dinner");

          const breakfastRecipe = mockRecipes.find(
            (r) => r.id === breakfast?.recipeId
          );
          const lunchRecipe = mockRecipes.find((r) => r.id === lunch?.recipeId);
          const dinnerRecipe = mockRecipes.find(
            (r) => r.id === dinner?.recipeId
          );

          return (
            <div
              key={day.toString()}
              className="relative flex min-h-[180px] flex-col bg-background p-2"
            >
              <div className="flex items-center justify-between text-sm">
                <span className="font-semibold uppercase">
                  {format(day, "eee")}
                </span>
                <span className="font-bold text-primary">{format(day, "d")}</span>
              </div>
              <div className="mt-2 flex-1 space-y-2">
                <div>
                  <Badge variant="secondary" className="text-xs">
                    Breakfast
                  </Badge>
                  {breakfastRecipe && <MealCard recipe={breakfastRecipe} />}
                </div>
                <div>
                  <Badge variant="secondary" className="text-xs">
                    Lunch
                  </Badge>
                  {lunchRecipe && <MealCard recipe={lunchRecipe} />}
                </div>
                <div>
                  <Badge variant="secondary" className="text-xs">
                    Dinner
                  </Badge>
                  {dinnerRecipe && <MealCard recipe={dinnerRecipe} />}
                </div>
              </div>
              <div className="mt-2">
                <AddMealDialog date={day} onMealAdded={handleMealAdded} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
