# Chap2

**Fork notice:** This repository is a fork of the original Angular Design Patterns project and has since diverged from it. Code, dependencies, and instructions may differ from the upstream repository.

This project uses Angular and Angular CLI 22.

## Development server

Run `npm start` for a dev server. Navigate to `http://localhost:4200/`. The app will automatically reload if you change any of the source files.

## Build

Run `npm run build` to build the project. The build artifacts will be stored in the `dist/` directory.

## Running unit tests

Run `npm test` to execute the unit tests with Vitest.

## Linting

Run `npm run lint` to lint the TypeScript and Angular templates.

## Type checking

Run `npm run typecheck` to type-check the application (including Angular templates) and the unit tests without emitting output.

## Formatting

Run `npm run format` to format the code with Prettier, or `npm run format:check` to verify formatting without changing files.

## Running end-to-end tests

Run `npm run e2e` to execute the Playwright tests. Install the browser once with `npx playwright install chromium`.
