# Data Mutations

## Overview

All data mutations follow a two-layer pattern:

1. **Data helper functions** in `src/data/` — wrap Drizzle ORM calls
2. **Server actions** in colocated `actions.ts` files — call those helpers after validation

## Data Helper Functions

All database mutation logic must live in the `src/data/` directory as named helper functions.

- Helper functions MUST use Drizzle ORM — **never write raw SQL**
- Each helper function must enforce authentication and scope mutations to the currently authenticated user
- A logged-in user must ONLY be able to mutate their own data — never another user's

### User-Scoping Requirement

This is a hard security requirement. Every helper function that mutates user data MUST verify the authenticated user's ID and ensure the target record belongs to them.

**Example pattern:**

```ts
// src/data/workouts.ts
import { db } from "@/db";
import { workouts } from "@/db/schema";
import { eq, and } from "drizzle-orm";
import { auth } from "@/auth";

export async function createWorkout(data: { name: string; date: Date }) {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Unauthorized");

  return db.insert(workouts).values({
    ...data,
    userId: session.user.id,
  });
}

export async function deleteWorkout(workoutId: string) {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Unauthorized");

  return db
    .delete(workouts)
    .where(and(eq(workouts.id, workoutId), eq(workouts.userId, session.user.id)));
}
```

## Server Actions

All data mutations triggered from the UI must go through server actions.

- Server actions must live in a colocated `actions.ts` file next to the route or component that uses them
- Server actions must be marked with `"use server"` at the top of the file
- Server actions must **not** use `FormData` as a parameter type — all params must be explicitly typed
- Server actions must validate all arguments using **zod** before calling any data helper
- After validation, server actions delegate to the appropriate `src/data/` helper function

### Example pattern:

```ts
// src/app/workouts/actions.ts
"use server";

import { z } from "zod";
import { createWorkout } from "@/data/workouts";

const createWorkoutSchema = z.object({
  name: z.string().min(1),
  date: z.date(),
});

export async function createWorkoutAction(params: {
  name: string;
  date: Date;
}) {
  const parsed = createWorkoutSchema.safeParse(params);
  if (!parsed.success) {
    throw new Error("Invalid input");
  }

  return createWorkout(parsed.data);
}
```

**Calling from a client component:**

```ts
// src/app/workouts/NewWorkoutForm.tsx
"use client";

import { createWorkoutAction } from "./actions";

export function NewWorkoutForm() {
  async function handleSubmit() {
    await createWorkoutAction({ name: "Push Day", date: new Date() });
  }

  return <button onClick={handleSubmit}>Add Workout</button>;
}
```

## Summary

| Concern | Rule |
|---|---|
| Where mutation logic lives | `src/data/` helper functions using Drizzle ORM |
| Raw SQL | Never |
| User data isolation | Always enforce authenticated user ID inside the helper |
| Where to trigger mutations | Server actions in colocated `actions.ts` files |
| Server action param types | Explicit TypeScript types — never `FormData` |
| Server action validation | Always validate with zod before calling any helper |
