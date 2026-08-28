# DeskHub

A two-role helpdesk ticketing system built with the MERN stack. Customers raise tickets, Agents triage and resolve them — with every permission enforced on the server, not just hidden in the UI.

## Features

- **JWT Authentication** — signup with role selection (`Customer` or `Agent`), secure login, bcrypt-hashed passwords.
- **Role-based ticket access**
  - Customers can create tickets and see only their own.
  - Agents can view and triage all tickets across all customers.
- **Strict status workflow** — tickets move exactly `Open → In Progress → Resolved`. No skipping steps, no reversing, enforced server-side.
- **Server-side protected routes** — every ticket route requires a valid JWT, and role checks (`Customer`-only / `Agent`-only) happen in Express middleware, not just the frontend.
- **Glassmorphism UI** with Framer Motion animations.

## Tech Stack

**Backend:** Node.js, Express, MongoDB (Mongoose), JWT, bcryptjs
**Frontend:** React, Vite, Tailwind CSS, Framer Motion

## Project Structure

```
Deskhub-main/
├── backend/
│   ├── config/db.js              # MongoDB connection
│   ├── controllers/              # Auth & ticket logic
│   ├── middleware/auth.js        # JWT verification & role guard
│   ├── models/                   # User & Ticket schemas
│   ├── routes/                   # /api/auth, /api/tickets
│   └── server.js
└── frontend/
    ├── src/
    │   ├── components/           # AuthPanel, TicketCard, StatusWorkflow, etc.
    │   ├── pages/                # Login, Register, CustomerDashboard, AgentDashboard
    │   └── App.jsx
    └── vite.config.js
```

## Getting Started

### 1. MongoDB

Create a MongoDB Atlas database and copy its connection string.

### 2. Backend

```bash
cd backend
npm install
```

Create a `.env` file in `backend/`:

```env
PORT=5000
JWT_SECRET=your_long_random_secret
MONGO_URI=your_mongodb_connection_string
```

Then run:

```bash
npm start
```

Expected output:

```
MongoDB connected
DeskHub backend running on http://localhost:5000
```

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

The app will be available at the Vite dev server URL (default `http://localhost:5173`).

## API Overview

| Method | Endpoint                  | Access          | Description                          |
|--------|----------------------------|-----------------|---------------------------------------|
| POST   | `/api/auth/signup`         | Public          | Register with email, password, role   |
| POST   | `/api/auth/login`          | Public          | Login and receive JWT                 |
| GET    | `/api/tickets`             | Authenticated   | Customer: own tickets · Agent: all    |
| POST   | `/api/tickets`             | Customer only   | Create a new ticket                   |
| PATCH  | `/api/tickets/:id/status`  | Agent only      | Advance ticket status (one step only) |

## Status Workflow

```
Open → In Progress → Resolved
```

Any other transition (skipping a step, moving backward, or setting an arbitrary status) is rejected by the backend with a `400` response.

## License

This project is provided as-is for educational/demo purposes.
