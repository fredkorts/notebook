# 📚 DB_SPEC.md (Draft)

**Status:** Draft — this document describes the current database structure and conventions for the Notebook PWA project. The canonical source of truth is the Prisma schema file at `api/prisma/schema.prisma`.

## 1. Overview

The database uses PostgreSQL and is managed via Prisma ORM. All migrations are generated through Prisma (`npx prisma migrate dev`).

### Primary Tables

The schema includes three primary tables:

- **User** — stores user accounts and verification status
- **VerificationToken** — handles one-time email verification tokens
- **Note** — stores user-created notes

### Relations

- A User has many Notes
- A User has many VerificationTokens

## 2. Entity Relationship Diagram

```mermaid
erDiagram
    User ||--o{ VerificationToken : "has many"
    User ||--o{ Note : "has many"

    User {
        uuid id PK
        string email UNIQUE
        string password_hash
        boolean is_verified
        datetime created_at
    }

    VerificationToken {
        uuid id PK
        uuid user_id FK
        string token UNIQUE
        datetime expires_at
        datetime created_at
    }

    Note {
        uuid id PK
        uuid user_id FK
        string title
        text content
        datetime created_at
        datetime updated_at
    }
```

## 3. Table Definitions

### Table: User

| Column        | Type      | Constraints      | Description                        |
| ------------- | --------- | ---------------- | ---------------------------------- |
| id            | UUID      | PK               | Unique identifier for the user     |
| email         | TEXT      | UNIQUE, NOT NULL | User's email address               |
| password_hash | TEXT      | NOT NULL         | Hashed password (bcrypt or Argon2) |
| is_verified   | BOOLEAN   | DEFAULT false    | True if email verified             |
| created_at    | TIMESTAMP | DEFAULT now()    | Account creation time              |

### Table: VerificationToken

| Column     | Type      | Constraints      | Description                      |
| ---------- | --------- | ---------------- | -------------------------------- |
| id         | UUID      | PK               | Unique token ID                  |
| user_id    | UUID      | FK → User.id     | Owner of this verification token |
| token      | TEXT      | UNIQUE, NOT NULL | One-time token sent via email    |
| expires_at | TIMESTAMP | NOT NULL         | Expiration timestamp             |
| created_at | TIMESTAMP | DEFAULT now()    | Time of creation                 |

### Table: Note

| Column     | Type      | Constraints   | Description            |
| ---------- | --------- | ------------- | ---------------------- |
| id         | UUID      | PK            | Unique note identifier |
| user_id    | UUID      | FK → User.id  | Owner of the note      |
| title      | TEXT      | NOT NULL      | Note title             |
| content    | TEXT      | NOT NULL      | Main note body         |
| created_at | TIMESTAMP | DEFAULT now() | Creation time          |
| updated_at | TIMESTAMP | AUTO-UPDATED  | Last modification time |

## 4. Prisma Schema Reference

Located at: `api/prisma/schema.prisma`

```prisma
/// End-user of the application. Email must be unique.
/// `is_verified` determines if the account can log in.
model User {
  id            String @id @default(uuid())
  email         String @unique
  password_hash String
  is_verified   Boolean @default(false)
  created_at    DateTime @default(now())

  tokens VerificationToken[]
  notes  Note[]
}

/// One-time token used for email verification.
model VerificationToken {
  id         String @id @default(uuid())
  user_id    String
  token      String @unique
  expires_at DateTime
  created_at DateTime @default(now())

  user User @relation(fields: [user_id], references: [id], onDelete: Cascade)
}

/// User-authored note.
model Note {
  id         String @id @default(uuid())
  user_id    String
  title      String
  content    String
  created_at DateTime @default(now())
  updated_at DateTime @updatedAt

  user User @relation(fields: [user_id], references: [id], onDelete: Cascade)

  @@index([created_at(sort: Desc)])
}
```

## 5. Querying and Access Rules

### Authentication

- Users can only access data associated with their own `user_id`
- All endpoints require an active session or valid JWT
- Attempting to access another user's data returns HTTP 403 (Forbidden)

### Notes API Example

- `GET /notes` → List user's notes (sorted newest → oldest)
- `POST /notes` → Create new note
- `PUT /notes/:id` → Update title/content of owned note
- `DELETE /notes/:id` → Delete owned note

### Tokens API Example

- `POST /auth/register` → Creates a new user and token
- `POST /auth/verify` → Validates token, activates user, deletes token

## 6. Migration Workflow

1. **Modify** `schema.prisma`

2. **Run migration:**

   ```bash
   npx prisma migrate dev --name <change-name>
   ```

3. **Update this document** (`DB_SPEC.md`) if models or fields change

4. **Regenerate Prisma client:**
   ```bash
   npx prisma generate
   ```

## 7. Security Notes

- Use Argon2 or bcrypt for password hashing
- Never return password hashes or tokens from any API endpoint
- Tokens must be random and long enough to resist brute-force guessing
- Cascade deletes ensure no orphaned records remain

## 8. Change Policy

Any modification to the database schema must:

- [ ] Update `schema.prisma`
- [ ] Run and document the migration
- [ ] Update this file to match the new structure
- [ ] Ensure affected routes and tests are updated
