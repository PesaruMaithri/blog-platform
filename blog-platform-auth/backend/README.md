# Backend (Express + SQLite)

## Setup
1. Open terminal and navigate to `backend/`
2. Run `npm install`
3. To start server: `npm start`

The server runs on port 5000 by default and exposes:
- POST /api/auth/signup  { name, email, password }
- POST /api/auth/login   { email, password }
- GET  /api/auth/me      (requires Authorization: Bearer <token>)
