# Routing Coding Standards

## Route Structure

All application routes live under `/dashboard`. There are no other application routes besides the root `/` (marketing/landing page), `/sign-in`, and `/sign-up`.

Current routes:
- `/dashboard` — main dashboard
- `/dashboard/workout/new` — create a new workout
- `/dashboard/workout/[workoutId]` — view/edit a specific workout

## Protected Routes

All `/dashboard` routes are protected and require the user to be authenticated. Route protection is handled exclusively via **Next.js middleware** — do NOT add per-page auth checks as the primary protection mechanism.

### Middleware Pattern

Use Clerk's `clerkMiddleware` in `src/middleware.ts`:

```ts
import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

const isPublicRoute = createRouteMatcher(["/", "/sign-in(.*)", "/sign-up(.*)"]);

export default clerkMiddleware(async (auth, req) => {
  if (!isPublicRoute(req)) {
    await auth.protect();
  }
});

export const config = {
  matcher: ["/((?!_next|.*\\..*).*)"],
};
```

Any route not explicitly listed as public is automatically protected. Adding a new route under `/dashboard` requires no extra configuration — it is protected by default.

## Rules

| Concern | Rule |
|---|---|
| App routes | All under `/dashboard` |
| Public routes | `/`, `/sign-in(.*)`, `/sign-up(.*)` only |
| Route protection | Next.js middleware (`src/middleware.ts`) using `clerkMiddleware` |
| Per-page auth guards | Not used as primary protection — middleware handles it |
| New protected routes | No extra config needed — protected by default |
