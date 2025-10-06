# 🏗️ PROJECT_ARCHITECTURE.md (Draft)

**Status:** Draft — this document is a living outline of the current project structure, architecture, and workflow for the Notebook PWA. It will evolve as development continues.

## 1. Overview

Notebook PWA is a mobile-first Progressive Web App for creating and managing notes in a minimal, responsive interface. It supports user registration, email verification, and login. Users can create, edit, and delete notes styled like notebook pages.

### Goals

- **Simplicity** — keep the user experience minimal and intuitive
- **Responsiveness** — mobile-first design that adapts to desktop layouts
- **Maintainability** — single source of truth for data and logic
- **Quality** — enforce tests for all components and backend routes

### Project Structure

The project has two main parts:

- `/web` — React + TypeScript frontend built with Vite and Ant Design
- `/api` — Express + Prisma + PostgreSQL backend running in Docker

## 2. Folder Structure (Draft)

```
notebook-pwa/
│
├── api/                       # Backend
│   ├── src/
│   │   ├── index.ts           # Express app entry
│   │   ├── routes/            # Route definitions
│   │   ├── controllers/       # Business logic for routes
│   │   ├── middleware/        # Auth & validation logic
│   │   ├── services/          # Mailer, JWT handling, etc.
│   │   ├── tests/             # Unit/integration tests
│   │   └── utils/             # Helper functions
│   ├── prisma/
│   │   ├── schema.prisma      # Database schema (single source of truth)
│   │   └── migrations/
│   ├── .env
│   └── package.json
│
├── web/                       # Frontend
│   ├── src/
│   │   ├── components/        # Reusable UI components
│   │   ├── hooks/             # Reusable React hooks
│   │   ├── pages/             # Route-level components (Login, Notes, etc.)
│   │   ├── context/           # Zustand or React context for global state
│   │   ├── services/          # API clients (React Query)
│   │   ├── styles/            # Theming and global styles
│   │   ├── tests/             # Unit tests for components and hooks
│   │   └── main.tsx
│   ├── vite.config.ts
│   ├── tsconfig.json
│   └── package.json
│
├── docs/                      # Documentation
│   ├── PROJECT_SPEC.md
│   ├── DB_SPEC.md
│   └── PROJECT_ARCHITECTURE.md
│
├── docker-compose.yml
├── .gitignore
└── README.md
```

## 3. Guiding Principles

### Single Source of Truth

- The database schema in `api/prisma/schema.prisma` defines all models and relations
- TypeScript types, API contracts, and frontend models must align with the schema
- No duplication of model definitions or data structures across layers

### Test Coverage Requirement

- Every new component, hook, or route must include at least one unit test that verifies its basic functionality
- Tests are written using Jest and React Testing Library on the frontend, and Jest + Supertest on the backend
- No feature or PR is considered complete without tests

### Consistency

- Follow consistent naming conventions across the entire stack:
  - Components → PascalCase (`NoteCard.tsx`)
  - Hooks → camelCase (`useNotes.ts`)
  - Routes → plural nouns (`/notes`, `/users`)
- Keep logic separated from presentation
- All shared constants, enums, and helpers should live in dedicated utility files

## 4. Adding New Components or Features

### Frontend

Create a new component in `web/src/components/` or `web/src/pages/` as needed.

Every component must have:

1. A main file (e.g., `NoteCard.tsx`)
2. A matching test file (`NoteCard.test.tsx`)
3. Optional type definitions if needed (`NoteCard.types.ts`)

#### Tests should verify:

1. The component renders without crashing
2. The main user interaction works (e.g., clicking, input, etc.)
3. Props and states behave as expected

#### Components must:

1. Use React hooks and global state correctly
2. Follow Ant Design's accessibility and structure
3. Pull all dynamic data from a single source of truth (state, props, or React Query)

### Backend

If adding a new feature or route:

1. Update `schema.prisma` and run a migration
2. Add routes, controllers, and services in `/api/src/`
3. Add integration tests to `/api/src/tests/`

#### All new routes must:

1. Handle validation and error cases
2. Check authentication and user ownership where relevant
3. Return clear, typed responses

## 5. Phases of Development

### Phase 1 – Foundations ✅

1. Setup `/api` and `/web` folders
2. Initialize Docker Compose with Postgres
3. Confirm backend and frontend build/run locally

### Phase 2 – Authentication

1. Add User and VerificationToken models
2. Implement register, verify, and login APIs
3. Add email verification flow
4. Connect frontend Register/Login forms

### Phase 3 – Notes

1. Add Note model + CRUD routes
2. Implement NotesCarousel (mobile) and NotesGrid (desktop)
3. Add add/edit/delete functionality
4. Include tests for each component and route

### Phase 4 – UX and Theming

1. Add dark/light theme switch
2. Add swipe gestures for mobile navigation
3. Improve accessibility and keyboard navigation

### Phase 5 – Prototype Complete

1. Run full app in Docker Compose (API + DB + Web)
2. Test end-to-end flow (Register → Verify → Login → Notes)
3. Prepare for GitHub CI pipeline (lint + test)

## 6. Workflow for New Features

1. **Create a new feature branch**

   ```bash
   git checkout -b feat/<feature-name>
   ```

2. **Implement the feature**
3. **Add or update unit tests**

4. **Run tests locally:**

   ```bash
   cd web && npm test
   cd ../api && npm test
   ```

5. **Update documentation if schema or structure changed**
6. **Commit and push:**
   ```bash
   git add .
   git commit -m "feat: add <feature> with tests"
   git push origin feat/<feature-name>
   ```
7. **Open a pull request**

## 7. Quality Checklist (Draft)

Before merging:

- [ ] Tests added and passing
- [ ] Database schema and types aligned
- [ ] Documentation updated
- [ ] Lint and build pass
- [ ] Feature works on both mobile and desktop views
