# Data Fetching

## Server Components Only

ALL data fetching in this app MUST be done exclusively via React Server Components.

- **DO NOT** fetch data in route handlers (API routes)
- **DO NOT** fetch data in client components (`"use client"`)
- **DO NOT** use `useEffect` + `fetch` patterns
- **DO NOT** use SWR, React Query, or any client-side fetching library

Server components fetch data directly by calling helper functions from the `/data` directory. This is the only approved pattern.

## Data Helper Functions

All database queries must live in the `/data` directory as helper functions.

- Helper functions MUST use Drizzle ORM — **never write raw SQL**
- Each helper function is responsible for scoping queries to the currently authenticated user
- A logged-in user must ONLY be able to access their own data — never another user's

### User-Scoping Requirement

This is a hard security requirement. Every helper function that returns user data MUST filter by the authenticated user's ID. Do not rely on the caller to scope the query — enforce it inside the helper function itself.

**Example pattern:**

```ts
// data/workouts.ts
import { db } from "@/db";
import { workouts } from "@/db/schema";
import { eq } from "drizzle-orm";
import { auth } from "@/auth";

export async function getWorkouts() {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Unauthorized");

  return db
    .select()
    .from(workouts)
    .where(eq(workouts.userId, session.user.id));
}
```

**Calling from a server component:**

```ts
// app/dashboard/page.tsx
import { getWorkouts } from "@/data/workouts";

export default async function DashboardPage() {
  const workouts = await getWorkouts();
  return <div>{/* render workouts */}</div>;
}
```

## Summary

| Concern | Rule |
|---|---|
| Where to fetch data | Server components only |
| How to query the DB | Drizzle ORM via `/data` helpers |
| Raw SQL | Never |
| User data isolation | Always filter by authenticated user ID inside the helper |
