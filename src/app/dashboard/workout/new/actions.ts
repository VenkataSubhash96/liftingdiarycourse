"use server";

import { z } from "zod";
import { redirect } from "next/navigation";
import { createWorkout } from "@/data/workouts";

const createWorkoutSchema = z.object({
  name: z.string().min(1, "Workout name is required"),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format"),
});

export async function createWorkoutAction(params: { name: string; date: string }) {
  const parsed = createWorkoutSchema.safeParse(params);
  if (!parsed.success) {
    throw new Error(parsed.error.errors[0].message);
  }

  await createWorkout(parsed.data);
  redirect("/dashboard");
}
