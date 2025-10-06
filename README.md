# 📝 Notebook PWA

A modern, mobile-first Progressive Web App for creating and managing personal notes with a clean, notebook-style interface.

## 🚀 Overview

Notebook PWA is a full-stack application that allows users to create, edit, and manage personal notes in a responsive, mobile-first interface. The app features user authentication with email verification, real-time note management, and adaptive layouts that work seamlessly across mobile and desktop devices.

### ✨ Key Features

- **📱 Mobile-First Design** — Touch-friendly interface with swipe gestures
- **🔐 Secure Authentication** — Email verification and JWT-based sessions
- **📝 Rich Note Management** — Create, edit, delete, and organize notes
- **🎨 Responsive Layout** — Adaptive UI for mobile and desktop experiences
- **⚡ Real-Time Updates** — Optimistic UI with instant feedback
- **🔍 Modern Tech Stack** — React, TypeScript, Node.js, PostgreSQL

## 🏗️ Architecture

### Frontend (`/web`)

- **Framework**: React 19 with TypeScript
- **Build Tool**: Vite for fast development and optimized builds
- **UI Library**: Ant Design for consistent, polished components
- **State Management**: React Query for server state, Zustand for client state
- **Routing**: React Router DOM for navigation
- **Testing**: Vitest with React Testing Library

### Backend (`/api`)

- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js RESTful API
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: JWT tokens with email verification
- **Testing**: Jest with Supertest
- **Email**: Nodemailer for verification emails

### Infrastructure

- **Database**: Docker PostgreSQL container
- **Development**: Hot reload with nodemon and Vite HMR
- **Build**: TypeScript compilation and bundling
- **Testing**: Unit, integration, and E2E test suites

## 🚀 Quick Start

### Prerequisites

- Node.js (v18 or higher)
- Docker and Docker Compose
- SMTP email service (for verification emails)

### 1. Clone and Setup

```bash
# Clone the repository
git clone <repository-url>
cd notebook-pwa

# Install dependencies for both projects
cd api && npm install
cd ../web && npm install
cd ..
```

### 2. Database Setup

```bash
# Start PostgreSQL with Docker
make db-up

# Setup database with migrations
make db-reset
```

### 3. Environment Configuration

Create `/api/.env`:

```env
# Database (configured for Docker PostgreSQL)
DATABASE_URL="postgresql://app:app@localhost:5432/app"
SHADOW_DATABASE_URL="postgresql://app:app@localhost:5432/app_shadow"

# Authentication
JWT_SECRET="your-super-secret-jwt-key"

# Email Service (configure with your SMTP provider)
EMAIL_HOST="smtp.gmail.com"
EMAIL_PORT=587
EMAIL_USER="your-email@gmail.com"
EMAIL_PASS="your-app-password"
```

Create `/web/.env`:

```env
VITE_API_URL=http://localhost:8080
```

### 4. Start Development Servers

```bash
# Terminal 1: Start API server
make api-dev

# Terminal 2: Start Web server
make web-dev
```

Navigate to http://localhost:5173 to access the application.

## 🛠️ Makefile Commands

The project includes a comprehensive Makefile for managing the entire development workflow:

### 🗄️ Database Management

```bash
make db-up          # Start PostgreSQL container
make db-down        # Stop PostgreSQL (with data loss warning)
make db-reset       # Fresh database setup with migrations
make db-psql        # Open PostgreSQL shell
make db-logs        # View database logs
```

### 🔄 Prisma Operations

```bash
make prisma-migrate # Apply database migrations
make prisma-push    # Push schema changes (dev only)
make prisma-studio  # Open Prisma Studio database GUI
```

### 🚀 Development Servers

```bash
make api-dev        # Start API server with hot reload
make web-dev        # Start web server with hot reload
make start          # Instructions for running both servers
```

### 🧪 Testing

```bash
make api-test       # Run backend test suite
make web-test       # Run frontend test suite
```

### ℹ️ Help

```bash
make help           # Show all available commands
```

## 📁 Project Structure

```
notebook-pwa/
├── 📄 README.md              # This file
├── 📄 Makefile               # Development workflow automation
├── 📄 docker-compose.yml     # PostgreSQL container setup
├── 📄 CODEX.md               # Project architecture documentation
├── 📄 DB_SCHEMA.md           # Database schema and design
├── 📄 USER_STORIES.md        # User stories and acceptance criteria
├── 📁 api/                   # Backend Express.js application
│   ├── 📄 README.md          # Backend-specific documentation
│   ├── 📄 package.json       # Node.js dependencies and scripts
│   ├── 📄 tsconfig.json      # TypeScript configuration
│   ├── 📁 prisma/            # Database schema and migrations
│   ├── 📁 src/               # Source code
│   │   ├── 📁 controllers/   # Request handlers
│   │   ├── 📁 middleware/    # Express middleware
│   │   ├── 📁 routes/        # API route definitions
│   │   ├── 📁 services/      # Business logic
│   │   ├── 📁 utils/         # Utility functions
│   │   ├── 📁 schemas/       # Validation schemas
│   │   └── 📁 tests/         # Backend tests
│   └── 📄 .env               # Backend environment variables
├── 📁 web/                   # Frontend React application
│   ├── 📄 README.md          # Frontend-specific documentation
│   ├── 📄 package.json       # React dependencies and scripts
│   ├── 📄 vite.config.ts     # Vite build configuration
│   ├── 📄 tsconfig.json      # TypeScript configuration
│   ├── 📁 src/               # Source code
│   │   ├── 📁 components/    # Reusable React components
│   │   ├── 📁 pages/         # Route-level page components
│   │   ├── 📁 hooks/         # Custom React hooks
│   │   ├── 📁 services/      # API communication layer
│   │   └── 📁 tests/         # Frontend tests
│   └── 📄 .env               # Frontend environment variables
└── 📁 docs/                  # Additional documentation
```

## 🔐 Authentication Flow

1. **Registration** → User creates account with email/password
2. **Email Verification** → User clicks verification link sent to email
3. **Login** → User accesses app with verified credentials
4. **Session Management** → JWT tokens stored in HTTP-only cookies

## 📝 Notes Management

- **Create** → Add new notes with title and content
- **Read** → View notes in responsive grid (desktop) or card view (mobile)
- **Update** → Edit notes with real-time saving
- **Delete** → Remove notes with confirmation
- **Sort** → Notes displayed newest-first by default

## 📱 Responsive Design

### Mobile (< 600px)

- Card-based layout with swipe navigation
- Touch-optimized controls
- Floating action button for note creation

### Desktop (≥ 600px)

- Grid layout showing multiple notes
- Click to select and edit notes
- Keyboard shortcuts and hover states

## 🧪 Testing Strategy

### Backend Tests

- **Unit Tests** — Controller logic and utilities
- **Integration Tests** — API endpoints and database operations
- **Security Tests** — Authentication and authorization

### Frontend Tests

- **Component Tests** — React component rendering and interactions
- **Hook Tests** — Custom React hooks behavior
- **Integration Tests** — User workflows and API integration

### E2E Tests (Planned)

- **Authentication Flow** — Registration → verification → login
- **Notes CRUD** — Complete note management workflows
- **Responsive Behavior** — Mobile and desktop interactions

## 🚀 Development Workflow

### Local Development

1. Start database: `make db-up`
2. Start API server: `make api-dev`
3. Start web server: `make web-dev`
4. Open http://localhost:5173

### Database Management

- Use `make prisma-studio` for visual database management
- Run `make db-reset` for fresh database state
- Use `make prisma-migrate` for schema changes

### Code Quality

- TypeScript strict mode for type safety
- ESLint for code consistency
- Comprehensive test coverage
- Git hooks for pre-commit validation

## 🚀 Production Deployment

### Backend Deployment

1. Set production environment variables
2. Build: `cd api && npm run build`
3. Database: `npx prisma migrate deploy`
4. Start: `npm start`

### Frontend Deployment

1. Set production API URL in environment
2. Build: `cd web && npm run build`
3. Serve `dist/` directory with static file server

### Infrastructure Requirements

- Node.js server for API
- PostgreSQL database
- Static file hosting for frontend
- SMTP service for emails
- HTTPS certificates for production

## 📚 Documentation

- **[API Documentation](./api/README.md)** — Backend setup, endpoints, and development
- **[Web Documentation](./web/README.md)** — Frontend setup, components, and features
- **[Architecture Guide](./CODEX.md)** — Project architecture and design decisions
- **[Database Schema](./DB_SCHEMA.md)** — Database design and relationships
- **[User Stories](./USER_STORIES.md)** — Requirements and acceptance criteria

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Make your changes and add tests
4. Run the test suite: `make api-test && make web-test`
5. Commit your changes: `git commit -m 'Add amazing feature'`
6. Push to the branch: `git push origin feature/amazing-feature`
7. Open a Pull Request

## 📄 License

This project is licensed under the MIT License. See the LICENSE file for details.

---

**Built with ❤️ using modern web technologies for a seamless note-taking experience.**
