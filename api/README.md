# Notebook PWA API

A RESTful API backend for the Notebook PWA application, built with Node.js, Express, TypeScript, and PostgreSQL.

## Tech Stack

- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: JWT tokens with email verification
- **Password Hashing**: bcrypt
- **Email Service**: Nodemailer
- **Validation**: Zod schemas
- **Testing**: Jest with Supertest
- **Development**: ts-node with nodemon

## Prerequisites

- Node.js (v18 or higher)
- PostgreSQL database
- SMTP email service (for verification emails)

## Quick Start

### Option 1: Using Root Makefile (Recommended)

From the project root directory, you can use the main Makefile to manage the entire project:

```bash
# Start PostgreSQL database with Docker
make db-up

# Set up database with migrations
make db-reset

# Start API development server
make api-dev

# See all available commands
make help
```

### Option 2: Manual Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Setup

Create a `.env` file in the api directory:

```env
# Database URLs (configured for Docker PostgreSQL from root Makefile)
DATABASE_URL="postgresql://app:app@localhost:5432/app"
SHADOW_DATABASE_URL="postgresql://app:app@localhost:5432/app_shadow"

# JWT and Email Configuration
JWT_SECRET="your-super-secret-jwt-key"
EMAIL_HOST="smtp.gmail.com"
EMAIL_PORT=587
EMAIL_USER="your-email@gmail.com"
EMAIL_PASS="your-app-password"
```

**Note**: The database URLs above are configured to work with the Docker PostgreSQL setup managed by the root Makefile.

### 3. Database Setup

Using the root Makefile (recommended):

```bash
# From project root directory
make db-up          # Start PostgreSQL with Docker
make db-reset       # Setup database and run migrations
```

Or manually:

```bash
# Generate Prisma client
npx prisma generate

# Run database migrations
npx prisma migrate dev

# (Optional) View your data
npx prisma studio
```

### 4. Development

```bash
# Start development server with hot reload
npm run dev

# Run tests
npm test

# Build for production
npm run build

# Start production server
npm start
```

## Root Makefile Commands

The project includes a comprehensive Makefile in the root directory for managing the entire application stack:

```bash
# �️ Database Management (Docker PostgreSQL)
make db-up          # Start Postgres container in background
make db-down        # Stop Postgres and remove container + volume (DATA LOSS)
make db-reset       # Recreate DB, start Postgres, run migrations (DATA LOSS)
make db-psql        # Open interactive psql shell
make db-logs        # Tail Postgres logs

# 🔄 Prisma Operations
make prisma-migrate # Apply Prisma migrations
make prisma-push    # DEV-ONLY: push schema without migrations
make prisma-studio  # Open Prisma Studio (database GUI)

# 🚀 Development Servers
make api-dev        # Run API in dev mode (from /api directory)
make web-dev        # Run Web in dev mode (from /web directory)
make start          # Instructions for running both servers

# 🧪 Testing
make api-test       # Run API tests
make web-test       # Run Web tests

# ℹ️ Help
make help           # Show all available commands with descriptions
```

**Note**: All Makefile commands should be run from the project root directory (one level up from this API folder).

## API Endpoints

### Authentication Routes (`/auth`)

#### POST `/auth/register`

Register a new user account.

```json
{
  "email": "user@example.com",
  "password": "securepassword"
}
```

**Response**: `201 Created` with verification token sent to email

#### POST `/auth/verify`

Verify email address with token.

```json
{
  "token": "verification-token-from-email"
}
```

**Response**: `200 OK` with JWT cookie set

#### POST `/auth/login`

Login with verified credentials.

```json
{
  "email": "user@example.com",
  "password": "securepassword"
}
```

**Response**: `200 OK` with JWT cookie set

#### POST `/auth/logout`

Logout and clear authentication cookie.
**Response**: `200 OK`

### Notes Routes (`/notes`)

_All notes routes require authentication via JWT cookie_

#### GET `/notes`

Get all notes for the authenticated user.
**Response**: `200 OK` with array of notes

#### POST `/notes`

Create a new note.

```json
{
  "title": "My Note Title",
  "content": "Note content here..."
}
```

**Response**: `201 Created` with created note

#### GET `/notes/:id`

Get a specific note by ID.
**Response**: `200 OK` with note data or `404 Not Found`

#### PUT `/notes/:id`

Update an existing note.

```json
{
  "title": "Updated Title",
  "content": "Updated content..."
}
```

**Response**: `200 OK` with updated note or `404 Not Found`

#### DELETE `/notes/:id`

Delete a note.
**Response**: `204 No Content` or `404 Not Found`

### Utility Routes

#### GET `/health`

Health check endpoint.
**Response**: `200 OK` with `{"status": "ok"}`

## Folder Structure

```
api/
├── prisma/
│   ├── schema.prisma          # Database schema definition
│   └── migrations/            # Database migration files
├── src/
│   ├── controllers/           # Request handlers
│   │   ├── auth.controller.ts # Authentication logic
│   │   └── notes.controller.ts# Notes CRUD operations
│   ├── middleware/            # Express middleware
│   │   └── auth.ts           # JWT authentication middleware
│   ├── routes/               # Route definitions
│   │   ├── auth.routes.ts    # Authentication routes
│   │   └── notes.routes.ts   # Notes routes
│   ├── schemas/              # Zod validation schemas
│   │   ├── auth.ts          # Auth request validation
│   │   └── notes.ts         # Notes request validation
│   ├── services/             # Business logic services
│   │   ├── mailer.ts        # Email sending service
│   │   └── tokens.ts        # Token generation/validation
│   ├── utils/                # Utility functions
│   │   ├── jwt.ts           # JWT token utilities
│   │   ├── password.ts      # Password hashing utilities
│   │   └── prisma.ts        # Prisma client instance
│   ├── tests/                # Test files
│   │   ├── auth.register.test.ts
│   │   ├── health.test.ts
│   │   └── notes.routes.test.ts
│   └── index.ts              # Application entry point
├── .env                      # Environment variables
├── package.json              # Dependencies and scripts
├── tsconfig.json             # TypeScript configuration
└── README.md                 # This file
```

## Database Schema

### Users Table

- `id`: UUID primary key
- `email`: Unique email address
- `password_hash`: bcrypt hashed password
- `is_verified`: Email verification status
- `created_at`: Account creation timestamp

### VerificationTokens Table

- `id`: UUID primary key
- `user_id`: Foreign key to Users
- `token`: Unique verification token
- `expires_at`: Token expiration time
- `created_at`: Token creation timestamp

### Notes Table

- `id`: UUID primary key
- `user_id`: Foreign key to Users
- `title`: Note title
- `content`: Note content
- `created_at`: Note creation timestamp
- `updated_at`: Last modification timestamp

## Security Features

- **Password Hashing**: bcrypt with salt rounds
- **JWT Authentication**: HTTP-only cookies
- **Email Verification**: Required before login
- **Input Validation**: Zod schema validation
- **Authorization**: User-scoped data access
- **CORS Protection**: Configured for frontend domain

## Development Notes

- The API runs on port 8080 by default
- All authentication uses HTTP-only cookies for security
- Database uses UUID primary keys for all tables
- Timestamps are handled automatically by Prisma
- All routes except health and auth require authentication
- Email verification tokens expire after a set time period

## Testing

Run the test suite:

```bash
npm test
```

Tests cover:

- Health endpoint functionality
- User registration flow
- Authentication middleware
- Notes route authorization

## Production Deployment

1. Set production environment variables
2. Run `npm run build` to compile TypeScript
3. Run database migrations: `npx prisma migrate deploy`
4. Start with `npm start`

For production, ensure:

- Strong JWT secret
- Secure database credentials
- Proper SMTP configuration
- HTTPS enabled
- Rate limiting configured
