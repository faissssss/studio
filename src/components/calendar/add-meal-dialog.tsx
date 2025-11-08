"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { mockRecipes } from "@/lib/data";
import { PlusCircle } from "lucide-react";
import React from "react";
import { format } from "date-fns";
import { useToast } from "@/hooks/use-toast";

type AddMealDialogProps = {
  date: Date;
  onMealAdded?: () => void;
};

export function AddMealDialog({ date, onMealAdded }: AddMealDialogProps) {
  const [open, setOpen] = React.useState(false);
  const [mealType, setMealType] = React.useState<string>("");
  const [recipeId, setRecipeId] = React.useState<string>("");
  const { toast } = useToast();

  const handleAddMeal = () => {
    if (!mealType || !recipeId) {
      toast({
        variant: "destructive",
        title: "Missing Information",
        description: "Please select a meal type and a recipe.",
      });
      return;
    }
    // In a real app, this would update a database or global state.
    console.log(
      `Adding meal: ${recipeId} for ${mealType} on ${format(
        date,
        "yyyy-MM-dd"
      )}`
    );
    toast({
      title: "Meal Added!",
      description: `${
        mockRecipes.find((r) => r.id === recipeId)?.name
      } added for ${mealType}.`,
    });
    onMealAdded?.();
    setOpen(false);
    setMealType("");
    setRecipeId("");
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm" className="w-full justify-start gap-2">
          <PlusCircle className="h-4 w-4" />
          Add Meal
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add Meal for {format(date, "EEEE, LLL d")}</DialogTitle>
          <DialogDescription>
            Choose a meal type and a recipe to add to your plan.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="meal-type" className="text-right">
              Meal
            </Label>
            <Select value={mealType} onValueChange={setMealType}>
              <SelectTrigger id="meal-type" className="col-span-3">
                <SelectValue placeholder="Select a meal type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Breakfast">Breakfast</SelectItem>
                <SelectItem value="Lunch">Lunch</SelectItem>
                <SelectItem value="Dinner">Dinner</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="recipe" className="text-right">
              Recipe
            </Label>
            <Select value={recipeId} onValueChange={setRecipeId}>
              <SelectTrigger id="recipe" className="col-span-3">
                <SelectValue placeholder="Select a recipe" />
              </SelectTrigger>
              <SelectContent>
                {mockRecipes.map((recipe) => (
                  <SelectItem key={recipe.id} value={recipe.id}>
                    {recipe.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter>
          <Button onClick={handleAddMeal}>Add to Plan</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
