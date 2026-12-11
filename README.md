# Design Token Lab

A browser-based toolkit for exploring the foundations of a design system: color, typography, contrast and reusable tokens.

## Features

- Create and edit brand, semantic and neutral color tokens.
- Experiment with typography sizes, weights, families and spacing.
- Explore contrast and component previews.
- Import token JSON and copy or download CSS variables or JSON from the export screen.

## Getting started

Requires a Node.js version compatible with the project's Vite dependency and npm.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite.

## Development

```sh
npm test
npm run lint
npm run build
npm run preview
```

Built with React, TypeScript, Vite, Tailwind CSS and wouter. Utility logic is in `src/utils/tokens.ts`; tests are in `src/test/tokens.test.ts`.

## Current scope

This is an AI-assisted portfolio prototype, not a hosted design-system service. The palette and typography editors currently keep page-local state; the export screen starts with default tokens or an imported JSON file. Export your work where supported rather than assuming changes are saved across screens. Contrast checks are not a full accessibility audit.

Part of [Aliabbas Sayyed's portfolio](https://github.com/sirally72).
