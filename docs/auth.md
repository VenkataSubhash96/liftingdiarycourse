# Auth Coding Standards

## Provider

This app uses **Clerk** for all authentication. Do NOT use NextAuth, Auth.js, Lucia, or any other auth library.

## Getting the Current User

Always use Clerk's server-side helpers to get the authenticated user. Never trust client-provided user IDs.

### In Server Components and Data Helpers

Use `auth()` from `@clerk/nextjs/server` to get the current user's ID:

```ts
import { auth } from "@clerk/nextjs/server";

const { userId } = await auth();
if (!userId) throw new Error("Unauthorized");
```

### In Middleware

Use Clerk's `clerkMiddleware` in `middleware.ts` to protect routes:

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

## UI Components

Use Clerk's pre-built components for sign-in, sign-up, and user management. Do NOT build custom auth forms.

- `<SignIn />` — sign-in page
- `<SignUp />` — sign-up page
- `<UserButton />` — user avatar/menu in the nav
- `<SignedIn>` / `<SignedOut>` — conditionally render based on auth state

## User-Scoping Data

Every data helper that returns user data MUST scope the query to the authenticated user's Clerk `userId`. See `data_fetching.md` for the required pattern.

The `userId` from Clerk is the value to store and filter by in the database — not an email or username.

## Summary

| Concern | Rule |
|---|---|
| Auth provider | Clerk only |
| Get current user (server) | `auth()` from `@clerk/nextjs/server` |
| Protect routes | `clerkMiddleware` in `middleware.ts` |
| Auth UI | Clerk pre-built components only |
| User ID in DB | Store and filter by Clerk `userId` |
