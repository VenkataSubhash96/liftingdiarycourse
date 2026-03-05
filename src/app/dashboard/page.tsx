"use client";

import { useState } from "react";
import { format } from "date-fns";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

function formatDate(date: Date): string {
  const day = date.getDate();
  const ordinal =
    day % 100 >= 11 && day % 100 <= 13
      ? "th"
      : ["th", "st", "nd", "rd"][Math.min(day % 10, 4)] ?? "th";
  return `${day}${ordinal} ${format(date, "MMM yyyy")}`;
}

const MOCK_WORKOUTS = [
  {
    id: 1,
    name: "Morning Push",
    exercises: [
      { name: "Bench Press", sets: 4, reps: 8, weight: "80kg" },
      { name: "Overhead Press", sets: 3, reps: 10, weight: "50kg" },
      { name: "Tricep Dips", sets: 3, reps: 12, weight: "BW" },
    ],
  },
  {
    id: 2,
    name: "Evening Accessory",
    exercises: [
      { name: "Lateral Raises", sets: 4, reps: 15, weight: "10kg" },
      { name: "Face Pulls", sets: 3, reps: 20, weight: "15kg" },
    ],
  },
];

export default function DashboardPage() {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-5xl mx-auto space-y-6">
        <h1 className="text-3xl font-bold">Dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-[auto_1fr] gap-6 items-start">
          {/* Date Picker */}
          <Card>
            <CardContent className="p-3">
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={(date) => date && setSelectedDate(date)}
              />
            </CardContent>
          </Card>

          {/* Workouts for selected date */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-muted-foreground">
              Workouts for{" "}
              <span className="text-foreground">{formatDate(selectedDate)}</span>
            </h2>

            {MOCK_WORKOUTS.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center text-muted-foreground">
                  No workouts logged for this date.
                </CardContent>
              </Card>
            ) : (
              MOCK_WORKOUTS.map((workout) => (
                <Card key={workout.id}>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">{workout.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {workout.exercises.map((exercise, i) => (
                        <div
                          key={i}
                          className="flex items-center justify-between py-2 border-b last:border-0"
                        >
                          <span className="font-medium">{exercise.name}</span>
                          <div className="flex items-center gap-2">
                            <Badge variant="secondary">
                              {exercise.sets} × {exercise.reps}
                            </Badge>
                            <Badge variant="outline">{exercise.weight}</Badge>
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
