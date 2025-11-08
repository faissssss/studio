import { Recipe } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Clock, Users } from "lucide-react";

type RecipeCardProps = {
  recipe: Recipe;
};

export default function RecipeCard({ recipe }: RecipeCardProps) {
  const image = PlaceHolderImages.find((img) => img.id === recipe.image);

  return (
    <Card className="flex h-full flex-col overflow-hidden transition-all hover:shadow-md">
      <CardHeader className="p-0">
        <div className="relative h-48 w-full">
          {image ? (
            <Image
              src={image.imageUrl}
              alt={image.description}
              fill
              className="object-cover"
              data-ai-hint={image.imageHint}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-secondary">
              <span className="text-muted-foreground">No image</span>
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent className="flex-1 p-4">
        <CardTitle className="mb-2 text-lg font-bold leading-tight">{recipe.name}</CardTitle>
        <CardDescription className="line-clamp-3 text-sm">
          {recipe.description}
        </CardDescription>
      </CardContent>
      <CardFooter className="flex flex-col items-start gap-3 p-4 pt-0">
        <div className="flex w-full justify-between text-sm text-muted-foreground">
            <div className="flex items-center gap-1.5">
                <Clock className="h-4 w-4"/>
                <span>{recipe.prepTime}</span>
            </div>
            <div className="flex items-center gap-1.5">
                <Users className="h-4 w-4"/>
                <span>Serves {recipe.servings}</span>
            </div>
        </div>
        <Button variant="outline" className="w-full">View Recipe</Button>
      </CardFooter>
    </Card>
  );
}
