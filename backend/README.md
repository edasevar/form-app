# Backend README

## Overview
This backend service powers the form-app, handling authentication, form management, submissions, and file uploads. It is built with Node.js, TypeScript, and Prisma ORM.

## Features
- **User Authentication:** JWT-based, with registration and login endpoints (`/api/auth/register`, `/api/auth/login`).
- **Form Management:** Authenticated users can create, update, delete, and fetch forms. Each form has a dynamic schema.
- **Submission Handling:** Users can submit data and upload files to forms. Submissions are linked to forms and users.
- **File Uploads:** Supports multiple file uploads per submission (up to 5 files), stored in `/uploads`.
- **Email Notifications:** Sends email to form owner on new submission using SMTP (see `emailService.ts`).
- **Export Submissions:** Download submissions as CSV or XLSX via `/api/submissions/:formId/export/csv` and `/api/submissions/:formId/export/xlsx`.
- **Security:** All form and submission routes require authentication via JWT.

## Project Structure
- `src/` - Application logic
  - `controllers/` - Route handlers
  - `middlewares/` - Express middlewares
  - `models/` - Data models
  - `routes/` - API route definitions
  - `services/` - Business logic
  - `utils/` - Utility functions
- `prisma/` - Database schema and migrations
- `config/` - Configuration files

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Set up environment variables in `.env` (see example in `config/`)
3. Run database migrations:
   ```bash
   npx prisma migrate deploy
   ```
4. Start the backend server:
   ```bash
   npm run start
   ```

## API Endpoints
- **Auth**
   - `POST /api/auth/register` — Register new user
   - `POST /api/auth/login` — Login and receive JWT
- **Forms**
   - `POST /api/forms` — Create form (auth required)
   - `GET /api/forms` — List user’s forms
   - `GET /api/forms/:id` — Get form by ID
   - `PUT /api/forms/:id` — Update form
   - `DELETE /api/forms/:id` — Delete form
- **Submissions**
   - `POST /api/submissions/:formId/upload` — Submit data and files
   - `GET /api/submissions/:formId` — List submissions for a form
   - `GET /api/submissions/:formId/export/csv` — Export submissions as CSV
   - `GET /api/submissions/:formId/export/xlsx` — Export submissions as XLSX
### Auth Middleware
- Checks for JWT in `Authorization` header.
- Attaches `userId` to request if valid.

### File Uploads
- Uses Multer for disk storage.
- Files saved in `/uploads` directory.

### Email Service
- Uses Nodemailer.
- SMTP config via environment variables.

### Database
- Prisma ORM with migrations.
- Models: User, Form, Submission, File.


## Development
- TypeScript for type safety
- Prisma for database access
- Docker support via `docker-compose.yml`

## Testing
- Add tests in `tests/` mirroring the `src/` structure
- Run tests:
   ```bash
   npm run test
   ```

## License
MIT
