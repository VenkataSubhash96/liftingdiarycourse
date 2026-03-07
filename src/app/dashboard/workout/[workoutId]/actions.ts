"use server";

import { z } from "zod";
import { redirect } from "next/navigation";
import { updateWorkout } from "@/data/workouts";

const updateWorkoutSchema = z.object({
  workoutId: z.number().int().positive(),
  name: z.string().min(1, "Workout name is required"),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format"),
});

export async function updateWorkoutAction(params: {
  workoutId: number;
  name: string;
  date: string;
}) {
  const parsed = updateWorkoutSchema.safeParse(params);
  if (!parsed.success) {
    throw new Error(parsed.error.errors[0].message);
  }

  const { workoutId, ...data } = parsed.data;
  await updateWorkout(workoutId, data);
  redirect("/dashboard");
}
