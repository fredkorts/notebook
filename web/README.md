# Notebook PWA Web

A modern React frontend for the Notebook PWA application, built with TypeScript, Vite, and Ant Design.

## Tech Stack

- **Framework**: React 19 with TypeScript
- **Build Tool**: Vite for fast development and optimized builds
- **UI Library**: Ant Design for polished React components
- **State Management**: React Query for server state, Zustand for client state
- **HTTP Client**: Axios for API communication
- **Routing**: React Router DOM for navigation
- **Testing**: Vitest with React Testing Library
- **Mobile Support**: React Swipeable for touch gestures
- **Styling**: CSS modules with Ant Design theming

## Prerequisites

- Node.js (v18 or higher)
- API server running (see `/api` folder)

## Quick Start

### Option 1: Using Root Makefile (Recommended)

From the project root directory:

```bash
# Start web development server
make web-dev

# Run web tests
make web-test

# See all available commands
make help
```

### Option 2: Manual Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Setup

Create a `.env` file in the web directory:

```env
VITE_API_URL=http://localhost:8080
```

### 3. Development

```bash
# Start development server with hot reload
npm run dev

# Run tests
npm test

# Run tests with UI
npm run test:ui

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

## Root Makefile Commands

The project includes a comprehensive Makefile in the root directory for managing the entire application stack:

```bash
# 🚀 Development Servers
make web-dev        # Run Web in dev mode (from /web directory)
make api-dev        # Run API in dev mode (from /api directory)
make start          # Instructions for running both servers

# 🧪 Testing
make web-test       # Run Web tests
make api-test       # Run API tests

# 🗄️ Database Management (for full stack development)
make db-up          # Start Postgres container
make db-reset       # Reset database with fresh data

# ℹ️ Help
make help           # Show all available commands with descriptions
```

**Note**: All Makefile commands should be run from the project root directory (one level up from this web folder).

## Features

### Authentication System

- **User Registration**: Email-based account creation
- **Email Verification**: Required before login
- **Secure Login/Logout**: JWT cookie-based authentication
- **Protected Routes**: Automatic redirection for unauthenticated users

### Notes Management

- **Create Notes**: Rich text editor for note creation
- **Edit Notes**: In-place editing with auto-save
- **Delete Notes**: Confirmation-protected deletion
- **List View**: Grid layout for desktop, card view for mobile
- **Real-time Updates**: Optimistic UI updates with React Query

### Responsive Design

- **Mobile-First**: Touch-friendly interface with swipe gestures
- **Desktop Optimized**: Grid layout with keyboard shortcuts
- **Breakpoint-Aware**: Automatic layout switching based on screen size
- **Ant Design Components**: Consistent design system

### Performance Features

- **Optimistic Updates**: Immediate UI feedback before server confirmation
- **Query Caching**: Smart data caching with React Query
- **Hot Module Replacement**: Instant development feedback with Vite
- **Code Splitting**: Automatic bundle optimization

## Folder Structure

```
web/
├── public/                    # Static assets
├── src/
│   ├── components/           # Reusable React components
│   │   ├── AddNoteButton.tsx # Floating action button for creating notes
│   │   ├── NoteCard.tsx      # Individual note display component
│   │   └── NoteEditor.tsx    # Modal editor for creating/editing notes
│   ├── hooks/                # Custom React hooks
│   │   └── useNotes.ts       # React Query hooks for notes API
│   ├── pages/                # Route-level page components
│   │   ├── Login.tsx         # User login page
│   │   ├── Register.tsx      # User registration page
│   │   ├── Verify.tsx        # Email verification page
│   │   ├── Notes.tsx         # Main notes interface
│   │   └── Pages.tsx         # Alternative notes layout
│   ├── services/             # API communication layer
│   │   ├── api.ts           # Axios configuration and interceptors
│   │   └── notes.ts         # Notes API functions
│   ├── tests/                # Test files
│   │   ├── notecard.test.tsx # Component tests
│   │   ├── register.test.tsx # Form validation tests
│   │   └── smoke.test.tsx    # Basic rendering tests
│   ├── assets/               # Images, icons, and other assets
│   ├── App.tsx               # Main application component with routing
│   ├── main.tsx              # Application entry point
│   ├── App.css               # Global application styles
│   └── index.css             # Base CSS and reset styles
├── .env                      # Environment variables
├── package.json              # Dependencies and scripts
├── vite.config.ts            # Vite configuration with Vitest
├── vitest.setup.ts           # Test environment setup
├── tsconfig.json             # TypeScript configuration
├── tsconfig.app.json         # App-specific TypeScript config
├── tsconfig.node.json        # Node.js TypeScript config
├── tsconfig.test.json        # Test TypeScript config
├── eslint.config.js          # ESLint configuration
└── README.md                 # This file
```

## Component Architecture

### Page Components

- **Login/Register/Verify**: Authentication flow pages with form validation
- **Notes**: Main application interface with responsive layout switching
- **Pages**: Alternative notes layout (if different from Notes)

### Reusable Components

- **NoteCard**: Displays individual notes with edit/delete actions
- **NoteEditor**: Modal form for creating and editing notes
- **AddNoteButton**: Floating action button for quick note creation

### Custom Hooks

- **useNotes**: React Query integration for notes CRUD operations
  - Provides `data`, `isLoading`, `error` states
  - Includes `createMut`, `updateMut`, `deleteMut` mutations
  - Handles optimistic updates and error handling

## API Integration

### Authentication Flow

1. **Registration**: POST to `/auth/register` with email/password
2. **Verification**: POST to `/auth/verify` with email token
3. **Login**: POST to `/auth/login` with credentials
4. **Logout**: POST to `/auth/logout` to clear session

### Notes Operations

- **List**: GET `/notes` - Fetch all user notes
- **Create**: POST `/notes` - Create new note
- **Read**: GET `/notes/:id` - Get specific note
- **Update**: PUT `/notes/:id` - Update existing note
- **Delete**: DELETE `/notes/:id` - Remove note

### Error Handling

- **Network Errors**: Automatic retry with exponential backoff
- **Validation Errors**: Form-level error display
- **Authentication Errors**: Automatic redirect to login
- **User Feedback**: Toast notifications for all operations

## Testing

Run the test suite:

```bash
npm test
```

Available test commands:

```bash
npm run test        # Run tests once
npm run test:ui     # Run tests with Vitest UI
npm test -- --watch # Run tests in watch mode
```

Test coverage includes:

- **Component Rendering**: Smoke tests for all major components
- **User Interactions**: Form submissions and button clicks
- **Authentication Flow**: Login/register form validation
- **API Integration**: Mocked API calls and error handling

## Development Workflow

### Local Development

1. Start the API server: `make api-dev` (from project root)
2. Start the web server: `make web-dev` (from project root)
3. Open http://localhost:5173 in your browser
4. Changes auto-reload with Vite's HMR

### Code Quality

- **TypeScript**: Strict mode enabled for type safety
- **ESLint**: Comprehensive linting rules for React and TypeScript
- **Testing**: Component and integration tests with good coverage
- **Hot Reload**: Instant feedback during development

## Build and Deployment

### Development Build

```bash
npm run build       # Build for production
npm run preview     # Preview production build locally
```

### Production Deployment

1. Set production environment variables
2. Run `npm run build` to create optimized bundle
3. Serve the `dist/` directory with any static file server
4. Ensure API endpoints are configured correctly

### Environment Variables

- `VITE_API_URL`: Backend API base URL (default: http://localhost:8080)

## Browser Support

- **Modern Browsers**: Chrome, Firefox, Safari, Edge (latest versions)
- **Mobile Browsers**: iOS Safari, Chrome Mobile, Samsung Internet
- **Progressive Web App**: Installable on mobile devices
- **Responsive Design**: Works on all screen sizes from mobile to desktop

## Performance Optimizations

- **Vite Build**: Fast builds with tree-shaking and code splitting
- **React Query**: Intelligent caching and background updates
- **Lazy Loading**: Route-based code splitting
- **Optimistic UI**: Immediate feedback before server responses
- **Bundle Analysis**: Optimized chunk sizes for fast loading
