# Solis Laminates Backend

Node.js REST API with JWT-based authentication and MySQL / MariaDB storage (Hostinger shared hosting runs MariaDB).

## Stack

- Node.js + Express + TypeScript
- MySQL / MariaDB via `mysql2` connection pool
- JWT authentication with `jsonwebtoken`
- Input validation powered by `zod`
- Swagger UI for API documentation
- Lightweight static UI served from `/public`

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure environment**

   ```bash
   cp .env.example .env
   # set DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME, JWT_SECRET, UPLOAD_DIR
   ```

3. **Prepare the database**

   Create an empty MySQL / MariaDB database (utf8mb4). The server creates any missing tables at startup (`src/db/schema.ts`).
   To bring data over from the old PostgreSQL database: `PG_URL=postgresql://... npm run migrate:postgres-to-mysql`.

4. **Run in development**

   ```bash
   npm run dev
   ```

   API is available at `http://localhost:4000/api`, UI at `http://localhost:4000/`, and Swagger documentation at `http://localhost:4000/api-docs`.

5. **Build + start**

   ```bash
   npm run build
   npm start
   ```

## API Surface

- `POST /api/auth/register` – create a new account (email, password, displayName)
- `POST /api/auth/login` – exchange credentials for JWT tokens
- `GET /api/auth/me` – retrieve profile for a valid `Authorization: Bearer <token>` header
- `GET /api/entries` – list all entries (public)
- `POST /api/entries` – create a new entry (authenticated)
- `GET /api/entries/:id` – get a specific entry (public)
- `PUT /api/entries/:id` – update an entry (authenticated, owner only)
- `DELETE /api/entries/:id` – delete an entry (authenticated, owner only)
- `GET /health` – health probe

**API Documentation**: Visit `http://localhost:4000/api-docs` for interactive Swagger UI documentation with request/response schemas and the ability to test endpoints directly.

## Project Structure

```
├── public/              # static UI assets served by Express
├── src/
│   ├── api/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   └── routes/
│   ├── config/
│   ├── db/
│   ├── services/
│   ├── ui/              # reserved for richer UI integrations
│   └── server.ts
├── dist/                # compiled output after build
├── tsconfig.json
└── package.json
```

## Next Steps

- Replace the demo UI with a proper React/Vite client or admin console.
- Layer on migrations (Prisma, Drizzle, or Flyway) for schema evolution.
- Add refresh-token persistence, role-based authorization, audit logs, etc.

## File storage

Uploaded files (product images, 360 images, catalogue covers and brochures, blog covers) are saved on this server in `UPLOAD_DIR` (default `uploads/`) and served at `/uploads/...`. The database stores paths such as `/uploads/products/360/<file>.png`; the website passes `/uploads/*` through to this server (see `next.config.ts` in the frontend).

- The server needs a lasting disk, so it cannot run on Vercel serverless. Use a VPS or your own server.
- Back up the `uploads/` folder together with the database.
- `npm run migrate:s3-to-local` copies files still stored on AWS S3 into `uploads/` and rewrites their database URLs (add `-- --dry-run` to preview). Back up the database first.
