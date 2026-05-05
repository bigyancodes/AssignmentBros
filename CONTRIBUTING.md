# Contributing to AssignmentBros

Thank you for contributing to AssignmentBros. Follow the guidelines below to keep the codebase clean and easy to deploy.

## Local Development

1. Ensure you are running **Node.js 20+** (see `.nvmrc`).
2. Install frontend dependencies:
   ```sh
   cd frontend
   npm ci
   ```
3. Start the dev server:
   ```sh
   npm run dev
   ```

## Before Opening a Pull Request

Run all three verification commands inside `frontend/`:

```sh
npm run lint
npm run typecheck
npm run build
```

## Updating Content

Most site copy and configuration live in dedicated modules so you rarely need to edit layout components:

- **Brand, email, WhatsApp & social links**: `frontend/src/config/site.ts`
- **Navigation links**: `frontend/src/data/navigation.ts`
- **Services catalog**: `frontend/src/data/services.ts`
- **Supported countries & stats**: `frontend/src/data/countries.ts`
- **4-step workflow**: `frontend/src/data/process.ts`
- **Quote builder options**: `frontend/src/data/quote.ts`
- **Student reviews**: `frontend/src/data/reviews.ts`
- **FAQs (synced with JSON-LD schema)**: `frontend/src/data/faq.ts`

## Commit Conventions

Use short, focused [Conventional Commits](https://www.conventionalcommits.org/) (e.g., `feat(faq): ...`, `fix(navbar): ...`, `style(hero): ...`, `a11y(worldwide): ...`, `chore(deps): ...`).
