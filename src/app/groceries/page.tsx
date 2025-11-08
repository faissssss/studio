import GroceryList from "@/components/groceries/grocery-list";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ShoppingCart } from "lucide-react";

export default function GroceriesPage() {
  return (
    <div className="grid gap-6">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <ShoppingCart className="h-6 w-6 text-primary" />
            <CardTitle>Grocery List</CardTitle>
          </div>
          <CardDescription>
            Generate a grocery list based on your meal plan for the week.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <GroceryList />
        </CardContent>
      </Card>
    </div>
  );
}
