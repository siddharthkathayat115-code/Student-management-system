# Student Management System – Frontend (React + Vite)

## Run
    npm install
    npm run dev        # http://localhost:5173

Set your backend URL in `.env` (VITE_API_URL).

## Backend routes this expects
- POST /auth/register  body: { name, email, password, role }
- POST /auth/login     body: { email, password }  -> { token, user }
- GET  /auth/me        (Bearer token)             -> { user } or user object

`user` should include: name, role ("admin" | "student"), createdAt (or created_at).
Backend must enable CORS for http://localhost:5173.
