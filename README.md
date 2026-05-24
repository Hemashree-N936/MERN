# SprintBoard

SprintBoard is a modern MERN Agile Project Management System designed for tracking projects, tasks, and team workflows. It offers a polished dark UI, JWT-based authentication, responsive dashboard layout, and task management features inspired by agile/Kanban boards.

## Features

- User authentication with JWT login
- Secure email/password sign-in
- Responsive dark-themed dashboard UI
- Agile task and project management
- Kanban-style board layout for task workflows
- Real-time task status updates and filtering
- Axios-based API integration from frontend to backend

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS
- **Backend:** Node.js, Express
- **Database:** MongoDB (Mongoose)
- **Authentication:** JWT (JSON Web Tokens)
- **HTTP Client:** Axios
- **Routing:** React Router DOM

## Project Structure

- `client/` — React frontend application
- `server/` — Express backend API

## Installation

### 1. Clone the repository

```bash
git clone <repo-url> sprintboard
cd sprintboard
```

### 2. Install backend dependencies

```bash
cd server
npm install
```

### 3. Install frontend dependencies

```bash
cd ../client
npm install
```

## Environment Variables

### Backend (`server/.env`)

Create a `.env` file inside `server/` with:

```env
MONGO_URI=<your-mongodb-connection-string>
JWT_SECRET=<your-jwt-secret>
PORT=5000
NODE_ENV=development
```

### Frontend (`client/.env`)

Create a `.env` file inside `client/` with:

```env
VITE_API_URL=http://localhost:5000/api
```

> Note: Tailwind and Vite use `VITE_` prefix for environment variables.

## Running the App Locally

### Start the backend

```bash
cd server
npm run dev
```

### Start the frontend

```bash
cd client
npm run dev
```

Then open the local Vite URL shown in the terminal (typically `http://localhost:5173`).

## API Overview

The backend exposes secure REST endpoints for authentication and task management.

### Authentication

- `POST /api/auth/register` — Register a new user
- `POST /api/auth/login` — Login and receive a JWT
- `GET /api/auth/me` — Get current authenticated user profile

### Tasks / Projects

- `POST /api/tasks` — Create a new task
- `GET /api/tasks` — Get tasks, optionally filtered by project/status
- `GET /api/tasks/:id` — Get task details
- `PUT /api/tasks/:id` — Update task details
- `PATCH /api/tasks/:id/status` — Update task status
- `DELETE /api/tasks/:id` — Delete a task

> Most task routes are protected and require a valid JWT token in the `Authorization: Bearer <token>` header.

## Deployment Instructions

### Backend Deployment

1. Set environment variables in your deployment provider for `MONGO_URI`, `JWT_SECRET`, `PORT`, and `NODE_ENV`.
2. Build or run the server with Node.js.
3. If deploying to a platform like Heroku, render, or Fly.io, make sure the API base path is set correctly.

### Frontend Deployment

1. Build the client app:

```bash
cd client
npm run build
```

2. Deploy the generated `dist/` folder to any static hosting service such as Vercel, Netlify, or Cloudflare Pages.
3. Ensure `VITE_API_URL` is set to your deployed backend API URL in the production environment.

### Full-Stack Deployment Tips

- Use HTTPS for backend and frontend.
- Keep `JWT_SECRET` secure and private.
- Enable CORS on the backend only for trusted origins.
- Configure frontend `VITE_API_URL` to point to the production API endpoint.

## Notes

- This project is built to support extending features like projects, teams, notifications, and advanced Kanban workflows.
- Customize the dashboard UI and task models as needed to match your agile process.
