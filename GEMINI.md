# Urbantrends Blog - GEMINI Context

This project is a modern Next.js application for the Urbantrends blog, utilizing the latest web technologies and a specialized version of Next.js.

## Project Overview

- **Core Framework:** Next.js 16.2.6 (Note: This is an experimental/internal version with breaking changes. Refer to `AGENTS.md` and `node_modules/next/dist/docs/` for guidance).
- **UI Library:** React 19.2.4.
- **Styling:** Tailwind CSS 4.x with `@tailwindcss/postcss`.
- **Component System:** Shadcn UI (configured in `components.json`) using `@base-ui/react`.
- **Language:** TypeScript.
- **Icons:** Lucide React.

## Building and Running

The project uses standard npm scripts:

- **Development:** `npm run dev` - Starts the development server on `http://localhost:3000`.
- **Build:** `npm run build` - Creates an optimized production build.
- **Start:** `npm run start` - Runs the production server.
- **Lint:** `npm run lint` - Runs ESLint for code quality checks.

## Project Structure

- `app/`: Contains the application routes and layout using the Next.js App Router.
- `components/`: Reusable UI components.
  - `ui/`: Shadcn UI components.
- `lib/`: Utility functions and shared logic.
  - `utils.ts`: Contains the `cn` helper for tailwind class merging.
- `public/`: Static assets like images and fonts.

## Development Conventions

- **Path Aliases:** Use `@/*` to refer to the project root (e.g., `@/components/...`).
- **Styling:** Prefer Tailwind CSS utility classes. Use the `cn` utility from `@/lib/utils` for conditional classes.
- **Typography:** Uses Geist, Geist Mono, and Inter fonts configured via `next/font`.
- **RSC:** The project is configured to use React Server Components by default (`rsc: true` in `components.json`).
- **Icons:** Use `lucide-react` for iconography.

## Critical Warnings

- **Next.js Version:** As stated in `AGENTS.md`, this version of Next.js has breaking changes. Always verify API usage against local documentation in `node_modules` if something behaves unexpectedly compared to standard Next.js 14/15 knowledge.
