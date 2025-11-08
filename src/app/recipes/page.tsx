import RecipeBrowser from "@/components/recipes/recipe-browser";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookHeart } from "lucide-react";

export default function RecipesPage() {
  return (
    <div className="grid gap-6">
        <Card>
            <CardHeader>
                <div className="flex items-center gap-2">
                    <BookHeart className="h-6 w-6 text-primary" />
                    <CardTitle>Recipe Browser</CardTitle>
                </div>
                <CardDescription>
                    Browse your saved recipes or find new ideas with the AI Recipe Assistant.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <RecipeBrowser />
            </CardContent>
        </Card>
    </div>
  );
}
