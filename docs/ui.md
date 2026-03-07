# UI Coding Standards

## Component Library

**Only shadcn/ui components** shall be used for all UI in this project.

- Do NOT create custom UI components. If a UI element is needed, use the appropriate shadcn/ui component.
- Do NOT write custom CSS classes or inline styles for layout/styling that shadcn components already handle.
- Add shadcn components via the CLI: `npx shadcn@latest add <component>`
- All shadcn components live in `src/components/ui/` and must not be modified unless strictly necessary.

## Date Formatting

Use **date-fns** for all date formatting. Do not use `Date.toLocaleDateString()`, `Intl.DateTimeFormat`, or any other date formatting method.

### Format

Dates must be formatted with an ordinal day, abbreviated month, and full year:

```
1st Sep 2025
2nd Aug 2025
3rd Jan 2026
4th Jun 2024
```

### Implementation

Use `format` from `date-fns` with a custom ordinal helper:

```ts
import { format } from "date-fns";

function formatDate(date: Date): string {
  const day = date.getDate();
  const ordinal =
    day % 100 >= 11 && day % 100 <= 13
      ? "th"
      : ["th", "st", "nd", "rd"][Math.min(day % 10, 4)] ?? "th";

  return `${day}${ordinal} ${format(date, "MMM yyyy")}`;
}
```

This helper must be used consistently across the entire project wherever dates are displayed.
