```mermaid
---
title: Folder Structure
---
flowchart TB
A["`***FORM-APP***`"]
B["`/backend`"]
C["`/frontend`"]
D["`/config`"]
E["`/docs`"]
F["`*docker-compose.yml*`"]
G["`*README.md*`"]
H["`*CHANGELOG.md*`"]
A --- B
A ---- C
A ----- D
A ------ E
A ------- F
A -------- G
A --------- H
```
```mermaid
flowchart LR
A["`***/backend***`"]
B["`/node_modules`"]
C["`/prisma`"]
D["`/migrations`"]
E["`*schema.prisma*`"]
F["`/src`"]
G["`/controllers`"]
H["`/middlewares`"]
I["`/models`"]
J["`/routes`"]
K["`/services`"]
L["`/utils`"]
M["`*index.ts*`"]
N["`*package.json*`"]
O["`*.env*`"]
P["`*CHANGELOG.md*`"]
R["`*README.md*`"]
S["`*docker-compose.yml*`"]
T["`*tsconfig.json*`"]
A ===> B
A ===> C
C ===> D --and--- E
A ===> F
F ===> G --and--- H --and--- I --and--- J --and--- K --and--- L --and--- M
A ===> N --and--- T
A ===> O
A ===> P --and--- R
A ===> S
```


***Form.io*** + ***FormAssembly*** hybrid from scratch, we’ll need to architect both backend and frontend so they can handle:
- Drag-and-drop form builder (like Form.io’s UI)
- Custom components & validations
- Conditional logic for fields & sections
- Submission handling (storing results, emailing, API integrations)
- User accounts & permissions
- Versioned form schemas
- Embeddable forms (like FormAssembly)
- Analytics & reporting

***Frontend***
- **React + TypeScript** → for a fast, component-based UI.
- **formio.js (as a base)** → but heavily customized to add FormAssembly-like features.
- **Vite** → faster dev builds.
- **TailwindCSS** → consistent styling, easy theming.
- **React Query** → data fetching & caching.
- **Zustand (or Redux Toolkit)** → state management for form building.

***Backend***
- **Node.js + Express (TypeScript)** → stable and scalable API backend.
- **PostgreSQL** → relational DB for forms, submissions, and permissions.
- **Prisma ORM** → easy schema management and migrations.
- **JWT Authentication** → secure login, sessionless scaling.
- **Multer / S3** → for file uploads.
- **Zod** → request validation.
- **Winston** → logging.

***Infrastructure***
- **Docker** → containerized dev/prod parity.
- **NGINX** → static serving + reverse proxy.
- **CI/CD** → GitHub Actions for deploys.
- **Environment Variables** → `.env` config.

### ***Backend Features***
- **Form Builder API:**
  - Create, update, delete forms.
  - Save form schema (JSON) to DB.
  - Version control for forms.
- **Submission API:**
  - Save responses to DB.
  - Handle file uploads.
  - Trigger email/webhook integrations.
- **Auth & Permissions:**
  - Admin, Editor, Viewer roles.
  - Restrict access to forms.
- **Integrations:**
  - Webhooks
  - Zapier-style endpoints
- **Analytics:**
  - Track submissions count, completion rate.
### ***Frontend Features***
- **Drag-and-drop form builder:**
  - Based on formio.js core, but with our own styling & logic.
  - Add custom components: signature pads, payment fields, etc.
- **Conditional Logic:**
  - Show/hide fields based on previous answers.
- **Form Rendering:**
  - Public embeddable form with custom themes.
- **Admin Dashboard:**
  - Manage forms, view submissions, analytics.
- **Theme Editor:**
  - Allow users to change colors, fonts, etc.

### ***Dev Roadmap***
#### Phase 1 — Foundation
- Initialize backend (Express + TS + Prisma + Postgres)
- Initialize frontend (React + Vite + Tailwind + TS)
- Auth system (JWT + password hashing)
- DB models: User, Form, Submission
#### Phase 2 — Form Builder
- Integrate formio.js in builder mode
- Create API for saving/loading form schema
- Add basic components (text, email, number, select)
- Render forms from schema
#### Phase 3 — Submissions
- Save form responses to DB
- File upload handling
- Submission viewer in admin dashboard
#### Phase 4 — Advanced Features
- Conditional logic builder
- Webhook integration
- Analytics dashboard
#### Phase 5 — Production
- Dockerize backend & frontend
- Set up NGINX reverse proxy
- Deploy to cloud (AWS, Render, Vercel)
