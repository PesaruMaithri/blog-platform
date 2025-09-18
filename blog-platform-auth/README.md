# Blog Platform - Auth Demo (Fullstack)

This repository contains a minimal fullstack example with:
- Backend: Node.js + Express + SQLite (JWT auth)
- Frontend: React (vanilla CSS)

## How to run (locally)
1. Open two terminals.

### Backend
```
cd backend
npm install
npm start
```
Server will run on http://localhost:5000

### Frontend
```
cd frontend
npm install
npm start
```
Frontend will open at http://localhost:3000 (proxy is configured to backend)

## Notes
- The backend creates `users.db` SQLite file automatically in the backend folder.
- JWT secret is `your_jwt_secret_change_this` by default. For production, set environment variable `JWT_SECRET`.
