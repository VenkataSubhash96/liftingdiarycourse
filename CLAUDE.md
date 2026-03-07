# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — start development server
- `npm run build` — production build
- `npm run lint` — run ESLint
- No test framework is configured yet

## Stack

- **Next.js 16** (App Router) with **React 19**
- **TypeScript**
- **Tailwind CSS v4** (configured via `@tailwindcss/postcss`)

## Docs-First Rule

IMPORTANT: Before generating any code, always check the `/docs` directory for relevant documentation files. Read the applicable docs first, then write code that follows the patterns and conventions described there.

- /docs/ui.md
- /docs/data_fetching.md
- /docs/auth.md
- /docs/data_mutations.md
- /docs/server-components.md
- /docs/routing.md

## Project Structure

This is a fresh Next.js App Router project. Application code lives in `src/app/`:
- `layout.tsx` — root layout
- `page.tsx` — home page
- `globals.css` — global styles with Tailwind directives
