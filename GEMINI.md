# GEMINI.md - BYD Annual Report Analysis Dashboard

This project is a high-fidelity, interactive financial analysis dashboard for the BYD 2025 Annual Report. It is built as a modern React application focused on data visualization and insights.

## Project Overview

- **Purpose**: To provide a professional-grade dashboard for analyzing BYD's 2025 financial performance, global strategy, and technological advancements.
- **Main Technologies**:
  - **Frontend**: React 19 + TypeScript
  - **Build Tool**: Vite 8
  - **Styling**: Tailwind CSS v4 (using the new `@theme` configuration)
  - **Data Visualization**: Recharts
  - **Icons**: Lucide React
  - **Animations**: Framer Motion
- **Architecture**: A single-page application (SPA) featuring a persistent sidebar for navigation and a dynamic main content area. Data for the report is currently embedded within the `src/App.tsx` file for rapid prototyping and visualization.

## Building and Running

### Prerequisites
- Node.js (Latest LTS recommended)
- npm or yarn

### Key Commands
- **Start Development Server**: 
  ```bash
  npm run dev
  ```
  Runs the app in development mode with HMR (Hot Module Replacement).
- **Production Build**: 
  ```bash
  npm run build
  ```
  Compiles TypeScript and bundles the application for production using Vite.
- **Linting**: 
  ```bash
  npm run lint
  ```
  Runs ESLint to ensure code quality and adherence to style guides.
- **Preview Production Build**: 
  ```bash
  npm run preview
  ```
  Starts a local server to preview the production-ready application.

## Development Conventions

- **State Management**: Uses React's `useState` for local UI state (e.g., active tabs).
- **Styling**: 
  - Follows Tailwind CSS v4 practices. Custom theme variables (colors, spacing, animations) are defined in `src/index.css`.
  - Uses the `cn` utility function (`src/lib/utils.ts`) for clean, conditional class name merging.
- **Components**: 
  - Prefers functional components and hooks.
  - UI components like `StatCard` and `SectionHeader` are designed to be reusable and are localized within `src/App.tsx` for current scope.
- **Data**: Financial and operational data is defined as constants at the top of `src/App.tsx`.
- **Colors**: Utilizes `oklch` color space for consistent and accessible design tokens.

## Key Files
- `src/App.tsx`: Main application logic, data, and dashboard views.
- `src/index.css`: Global styles and Tailwind v4 theme configuration.
- `src/lib/utils.ts`: Utility functions (e.g., `cn` for Tailwind class merging).
- `vite.config.ts`: Build and development configuration for Vite.
