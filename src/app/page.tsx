import UpcomingMeals from "@/components/dashboard/upcoming-meals";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { UtensilsCrossed } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="grid gap-6">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <UtensilsCrossed className="h-6 w-6 text-primary" />
            <CardTitle>Upcoming Meals</CardTitle>
          </div>
          <CardDescription>
            Here's what you've got planned for the next few days.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <UpcomingMeals />
        </CardContent>
      </Card>
    </div>
  );
}
