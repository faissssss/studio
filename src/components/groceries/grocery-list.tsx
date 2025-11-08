"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { mockMeals, mockRecipes } from "@/lib/data";
import { endOfWeek, startOfWeek } from "date-fns";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { ClipboardCheck, Sparkles } from "lucide-react";

type GroceryItem = {
  item: string;
  quantity: string[];
  checked: boolean;
};

export default function GroceryList() {
  const [groceryList, setGroceryList] = useState<GroceryItem[]>([]);
  const [isGenerated, setIsGenerated] = useState(false);

  const generateList = () => {
    const today = new Date();
    const weekStart = startOfWeek(today, { weekStartsOn: 1 });
    const weekEnd = endOfWeek(today, { weekStartsOn: 1 });

    const mealsThisWeek = mockMeals.filter((meal) => {
      const mealDate = new Date(meal.date);
      return mealDate >= weekStart && mealDate <= weekEnd;
    });

    const ingredientsMap = new Map<string, string[]>();

    for (const meal of mealsThisWeek) {
      const recipe = mockRecipes.find((r) => r.id === meal.recipeId);
      if (recipe) {
        for (const ing of recipe.ingredients) {
          const existing = ingredientsMap.get(ing.item.toLowerCase()) || [];
          ingredientsMap.set(ing.item.toLowerCase(), [
            ...existing,
            ing.quantity,
          ]);
        }
      }
    }

    const aggregatedList: GroceryItem[] = [];
    ingredientsMap.forEach((quantities, item) => {
      // Simple aggregation for now
      const combinedQuantity = quantities.join(", ");
      aggregatedList.push({
        item: item.charAt(0).toUpperCase() + item.slice(1),
        quantity: [combinedQuantity],
        checked: false,
      });
    });

    setGroceryList(
      aggregatedList.sort((a, b) => a.item.localeCompare(b.item))
    );
    setIsGenerated(true);
  };
  
  const handleCheckItem = (item: string) => {
      setGroceryList(prevList => prevList.map(i => i.item === item ? {...i, checked: !i.checked} : i));
  }
  
  const checkedCount = groceryList.filter(i => i.checked).length;
  const totalCount = groceryList.length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Button onClick={generateList} disabled={isGenerated}>
          <Sparkles className="mr-2 h-4 w-4" />
          {isGenerated ? "List Generated for This Week" : "Generate List"}
        </Button>
        {isGenerated && (
            <p className="text-sm text-muted-foreground font-medium">
                {checkedCount} / {totalCount} items checked
            </p>
        )}
      </div>

      {isGenerated && groceryList.length > 0 && (
        <Card>
          <CardContent className="p-6">
            <div className="space-y-4">
              {groceryList.map((item) => (
                <div key={item.item} className="flex items-center space-x-3 rounded-md p-2 transition-colors hover:bg-secondary/50">
                  <Checkbox
                    id={`item-${item.item}`}
                    checked={item.checked}
                    onCheckedChange={() => handleCheckItem(item.item)}
                    aria-label={`Mark ${item.item} as purchased`}
                  />
                  <Label
                    htmlFor={`item-${item.item}`}
                    className={`flex-1 cursor-pointer text-sm ${item.checked ? 'text-muted-foreground line-through' : 'text-foreground'}`}
                  >
                    <span className="font-semibold">{item.item}</span>
                    <span className="ml-2 text-muted-foreground">({item.quantity.join(', ')})</span>
                  </Label>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {isGenerated && groceryList.length === 0 && (
        <div className="flex flex-col items-center justify-center gap-4 rounded-lg border-2 border-dashed border-border bg-background p-8 text-center">
            <div className="rounded-full bg-secondary p-4">
                <ClipboardCheck className="h-10 w-10 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold">List Generated!</h3>
            <p className="text-muted-foreground">Your grocery list is empty. Plan some meals for this week to see ingredients here.</p>
        </div>
      )}
    </div>
  );
}
