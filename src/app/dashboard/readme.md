# Dashboard Folder Structure & Component Usage

## Overview

This folder contains all files related to the **dashboard** section of the app, organizing features, pages, and components with clear boundaries and naming conventions.

## Folder & Naming Conventions

- **`(pages)/` folders**

  - These folders **do NOT create routes**.
  - Used to group related files or nested layouts/pages without adding to the URL structure.
  - Example:
    ```
    dashboard/
      account-management/
        (pages)/
          page.tsx
          edit.tsx
    ```
    The `(pages)` folder groups page files without creating an extra route segment.

- **`_components/` folders**

  - Used for components **local to the current scope** (dashboard, feature, or page).
  - The `_` prefix means the folder is **NOT a route**.
  - Example folders:
    - `dashboard/_components/` — components shared only within the dashboard.
    - `account-management/_components/` — components specific to account management feature.
    - `create/_components/` — components used only on the create page.

- **Global Components**

  - Stored in `app/components/`.
  - These are shared UI components used **across the entire app**, like Buttons, Inputs, Modals, etc.

## Component Organization Example

app/
└── dashboard/
├── \_components/ # Dashboard-wide components
├── account-management/
│ ├── (pages)/ # Page files, not routes
│ ├── \_components/ # Feature-local components
│ └── create/
│ ├── \_components/ # Page-local components (create page)
│ └── page.tsx # Page entry point

## Import Guidelines

- Use **relative imports** for local components inside the dashboard folder.
- Use **absolute imports** (`@/components/...`) for global components.
- The `_` prefix signals **non-route folders** and helps developers distinguish internal folders from route folders.
- The `(pages)` folder groups page files without affecting routing.

## Why This Matters

- Clear separation between local and global components helps reduce bundle size and avoid accidental coupling.
- Makes component scope and usage explicit, improving maintainability.
- Helps new developers quickly understand the project structure and conventions.
- Prevents accidental route creation from folders meant for grouping or local components.

---

## Summary

- Use `(pages)` folders to group pages **without creating routes**.
- Use folders prefixed with `_` for **non-route folders** like `_components`, `_libs`, `_screens`.
- Keep **global shared components** inside `app/components/`.
- Prefer relative imports for local dashboard components; use absolute imports for global ones.

---

If you add new features or pages with local components, create a `_components` folder inside that feature or page folder accordingly.

---
