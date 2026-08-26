# DeskHub, MongoDB Edition

Complete DeskHub project with:

- JWT authentication
- Customer / Agent role selection
- MongoDB persistence with Mongoose
- Customer-owned ticket access
- Agent all-ticket access and triage
- Exact Open -> In Progress -> Resolved workflow
- Server-side JWT and role authorization
- Glassmorphism UI
- Framer Motion animations

## 1. MongoDB

Create a MongoDB Atlas database and copy its connection string.

Then:

```bash
cd backend
copy .env.example .env
```

Put your real MongoDB URI in `.env`:

```env
PORT=5000
JWT_SECRET=your_long_random_secret
MONGO_URI=your_mongodb_connection_string
```

## 2. Backend

```bash
cd backend
npm install
npm start
```

Expected:

```text
MongoDB connected
DeskHub backend running on http://localhost:5000
```

## 3. Frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the Vite URL, normally:

```text
http://localhost:5173
```

## Data

Users and tickets now persist in MongoDB and survive backend restarts.
