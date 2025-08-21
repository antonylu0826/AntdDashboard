# GEMINI.md

## Project Overview

This project is a web application built with **Ant Design Pro**, a comprehensive UI solution for enterprise applications. It utilizes a modern frontend stack, including:

*   **React:** A JavaScript library for building user interfaces.
*   **Ant Design:** A popular React UI library with a set of high-quality components.
*   **UmiJS:** A pluggable enterprise-level React application framework.
*   **TypeScript:** A typed superset of JavaScript that compiles to plain JavaScript.
*   **Jest:** A delightful JavaScript Testing Framework with a focus on simplicity.
*   **Biome:** A performant linter and formatter for web development.

The project is structured as a typical UmiJS application, with a `src` directory containing the source code, a `config` directory for configuration files, and a `mock` directory for mock data.

## Building and Running

### Prerequisites

*   Node.js (version >= 20.0.0)
*   npm or yarn

### Installation

```bash
npm install
```

### Development

To start the development server, run:

```bash
npm start
```

This will start the development server on `http://localhost:8000`.

### Build

To build the project for production, run:

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

### Testing

To run the tests, run:

```bash
npm test
```

## Development Conventions

### Linting

The project uses **Biome** for linting and formatting. To check the code style, run:

```bash
npm run lint
```

### Git Hooks

The project uses **Husky** and **lint-staged** to enforce code quality before committing. A pre-commit hook is configured to run the linter on staged files.

### Configuration

The main configuration file for the application is `config/config.ts`. This file defines the routes, plugins, and other settings for the UmiJS application. The application's entry point is `src/app.tsx`, which sets up the layout and handles the initial state of the application.
