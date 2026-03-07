# Server Components Coding Standards

## Overview

All page-level data fetching must be done in React Server Components. See `/docs/data_fetching.md` for data fetching rules.

## Dynamic Route Params

This is a **Next.js 15** project. Route params are **asynchronous** — `params` is a `Promise` and must be awaited before accessing any values.

### Correct pattern

```ts
type Props = {
  params: Promise<{ workoutId: string }>;
};

export default async function EditWorkoutPage({ params }: Props) {
  const { workoutId } = await params;
  // use workoutId
}
```

### Incorrect pattern — DO NOT do this

```ts
// ❌ Wrong — params is a Promise in Next.js 15, not a plain object
export default async function EditWorkoutPage({ params }: { params: { workoutId: string } }) {
  const { workoutId } = params; // runtime error
}
```

This applies to all dynamic segments: `params`, `searchParams`, and any other async request APIs.

## Search Params

`searchParams` is also a Promise in Next.js 15 and must be awaited:

```ts
type Props = {
  searchParams: Promise<{ date?: string }>;
};

export default async function Page({ searchParams }: Props) {
  const { date } = await searchParams;
}
```

## Summary

| API | Type in Next.js 15 | Must await? |
|---|---|---|
| `params` | `Promise<{ ... }>` | Yes |
| `searchParams` | `Promise<{ ... }>` | Yes |
