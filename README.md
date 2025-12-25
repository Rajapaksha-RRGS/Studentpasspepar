# Past Paper Store — Starter

This workspace contains a starter scaffold for a Past Paper Store using:

- Backend: Node.js + Express + MongoDB (GridFS)
- Frontend: React (Vite) + Material UI

Work done:

- Auth (JWT) with `/api/auth/login` (admin credentials via `.env`)
- Upload endpoint `/api/papers` (admin only) with file size & type checks
- List & download endpoints
- Frontend pages: Browse & Upload (premium UI with Material UI)

Next steps:

- Polish UI, add a login UI, and connect upload flow with real token.
- Add tests and CI
- Add persistent admin users and password reset flow

What's new:

- Added a premium Material UI theme for improved visuals ✅
- Upload progress indicator and snackbars for upload success/error ✅
- Download links fixed to support dev server base URL ✅
- Added PDF preview modal (viewer) with file details — accessible from the Browse page ✅
- Added unit testing and CI: backend (Jest + supertest), frontend (Vitest + React Testing Library), and a GitHub Actions workflow to run lint & tests ✅

How to run tests locally:

Backend:

1. cd backend
2. npm install
3. npm test

Frontend:

1. cd frontend
2. npm install
3. npm test

Note: Install dependencies after package.json changes and ensure `ADMIN_USER` / `ADMIN_PASS` env vars are set for backend tests.

How to run backend:

1. cd backend
2. copy `.env.example` to `.env` and fill values (MONGO_URI, JWT_SECRET, ADMIN_USER, ADMIN_PASS)
3. npm install
4. npm run dev

How to run frontend:

1. cd frontend
2. npm install
3. (optional) set `VITE_API_BASE` in `.env` if your backend is not at http://localhost:4000
4. npm run dev

Notes:

- There is a login UI at `/login` for the admin; use the credentials in your backend `.env` (ADMIN_USER / ADMIN_PASS) and then upload papers.
- CORS is configured to allow `http://localhost:5173` by default; modify `CORS_ORIGIN` in backend `.env` if needed.

If you want, I can finish additional polish (progress bars, toasts, preview, and deployment).

DB connection instructions

1. Copy your connection string into `backend/.env` as `MONGO_URI` (do NOT commit this file):

MONGO_URI=mongodb+srv://admin:1234@cluster0.opfkihv.mongodb.net/?appName=Cluster0

2. Ensure `ADMIN_USER` and `ADMIN_PASS` are set in `backend/.env` if you want the setup script to create a default admin user.

3. Start the backend: `cd backend && npm install && npm run dev`

4. (optional) Run DB setup manually: `cd backend && npm run db:setup` (this ensures indexes, validators and default admin creation).
