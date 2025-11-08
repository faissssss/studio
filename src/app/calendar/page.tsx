import MealCalendar from "@/components/calendar/meal-calendar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CalendarDays } from "lucide-react";

export default function CalendarPage() {
  return (
    <div className="grid gap-6">
      <Card>
        <CardHeader>
            <div className="flex items-center gap-2">
                <CalendarDays className="h-6 w-6 text-primary" />
                <CardTitle>Meal Calendar</CardTitle>
            </div>
            <CardDescription>
                Plan your week by adding meals to the calendar. Click on a day to add a meal.
            </CardDescription>
        </CardHeader>
        <CardContent>
            <MealCalendar />
        </CardContent>
      </Card>
    </div>
  );
}
