export const dynamic = "force-dynamic";

import { format, parseISO } from "date-fns";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DatePicker } from "./date-picker";
import { getWorkoutsByDate } from "@/data/workouts";

function formatDate(date: Date): string {
  const day = date.getDate();
  const ordinal =
    day % 100 >= 11 && day % 100 <= 13
      ? "th"
      : ["th", "st", "nd", "rd"][Math.min(day % 10, 4)] ?? "th";
  return `${day}${ordinal} ${format(date, "MMM yyyy")}`;
}

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ date?: string }>;
}) {
  const { date: dateParam } = await searchParams;
  const selectedDate = dateParam ? parseISO(dateParam) : new Date();
  const dateString = format(selectedDate, "yyyy-MM-dd");
  const workouts = await getWorkoutsByDate(dateString);

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-5xl mx-auto space-y-6">
        <h1 className="text-3xl font-bold">Dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-[auto_1fr] gap-6 items-start">
          <DatePicker selected={selectedDate} />

          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-muted-foreground">
              Workouts for{" "}
              <span className="text-foreground">{formatDate(selectedDate)}</span>
            </h2>

            {workouts.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center text-muted-foreground">
                  No workouts logged for this date.
                </CardContent>
              </Card>
            ) : (
              workouts.map((workout) => (
                <Card key={workout.id}>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">{workout.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {workout.exercises.map((exercise) => (
                        <div key={exercise.name}>
                          <p className="font-medium mb-2">{exercise.name}</p>
                          <div className="space-y-1">
                            {exercise.sets.map((set) => (
                              <div
                                key={set.setNumber}
                                className="flex items-center justify-between py-1 border-b last:border-0 text-sm"
                              >
                                <span className="text-muted-foreground">Set {set.setNumber}</span>
                                <div className="flex items-center gap-2">
                                  {set.reps !== null && (
                                    <Badge variant="secondary">{set.reps} reps</Badge>
                                  )}
                                  {set.weight !== null && (
                                    <Badge variant="outline">{set.weight} kg</Badge>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
