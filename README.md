## QuickShow – Movie Ticket Booking (MERN)

Full‑stack movie ticket booking web app built with:
- React + Vite (frontend)
- Node.js + Express (backend)
- MongoDB (database)

This guide explains how to set up the project and run it locally.

---

## 1. Project Structure

- `client/` – React frontend (Vite)
- `server/` – Express API + MongoDB
- `.gitignore` – ignores `node_modules`, build artifacts and `.env` files

You always run **frontend** and **backend** separately.

---

## 2. Prerequisites

Install these before running the project:

- **Node.js** (v18+ recommended)
- **npm** (comes with Node)
- **MongoDB**
  - Either local MongoDB
  - Or a cloud instance (e.g. MongoDB Atlas) with a connection URI

You also need a **GitHub repository** if you want to host the code online (already configured for this project).

---

## 3. Environment Variables

Environment variables are stored in `.env` files and are **not committed** to Git.

### 3.1 Server `.env`

Location:
- `server/.env`

Minimum variables you should configure:

```env
MONGODB_URI=your-mongodb-connection-uri

CLERK_PUBLISHABLE_KEY=your-clerk-publishable-key
CLERK_SECRET_KEY=your-clerk-secret-key

INNGEST_EVENT_KEY=your-inngest-event-key
INNGEST_SIGNING_KEY=your-inngest-signing-key

TMDB_API_KEY=your-tmdb-api-key

STRIPE_PUBLISHABLE_KEY=your-stripe-publishable-key
STRIPE_SECRET_KEY=your-stripe-secret-key

JWT_SECRET=your-jwt-secret
ADMIN_EMAILS=admin@example.com
AUTO_SEED_SHOWS=true
DEFAULT_ADMIN_EMAIL=admin@example.com
DEFAULT_ADMIN_PASSWORD=admin123
```

> Do **not** commit real secrets to GitHub. Keep them only in your local `.env` or deployment environment.

### 3.2 Client `.env`

Location:
- `client/.env`

Example content:

```env
VITE_CURRENCY='$'
VITE_CLERK_PUBLISHABLE_KEY=your-clerk-publishable-key

# Backend base URL
VITE_BASE_URL=http://localhost:3000

VITE_TMDB_IMAGE_BASE_URL=https://image.tmdb.org/t/p/original
```

---

## 4. Install Dependencies

Run these commands **once** after cloning the repo.

### 4.1 Backend dependencies

```bash
cd server
npm install
```

### 4.2 Frontend dependencies

Open a new terminal:

```bash
cd client
npm install
```

---

## 5. Running the Project Locally

You need **two terminals**: one for the backend, one for the frontend.

### 5.1 Start the backend (server)

From the `server` folder:

```bash
cd server
npm run server
```

This will:
- Connect to MongoDB using `MONGODB_URI`
- Start Express on `http://localhost:3000`

### 5.2 Start the frontend (client)

From the `client` folder:

```bash
cd client
npm run dev
```

Vite will start the React dev server, usually at:

- `http://localhost:5173`

The client uses `VITE_BASE_URL` (from `client/.env`) to call the backend.

---

## 6. Default URLs

- Frontend: `http://localhost:5173`
- Backend API base: `http://localhost:3000`

Common routes (may evolve as you extend the project):

- Public pages: `/`, `/movies`, `/movies/:id`
- Auth pages: `/login`, `/register`
- User pages: `/my-bookings`, `/profile`, `/favorite`
- Admin area: `/admin`, `/admin/add-shows`, `/admin/list-shows`, `/admin/list-bookings`

---

## 7. Building for Production

### 7.1 Build frontend

From `client`:

```bash
cd client
npm run build
```

This produces an optimized build in `client/dist`.

### 7.2 Preview build locally

From `client`:

```bash
npm run preview
```

---

## 8. Git & GitHub Basics for This Project

To commit and push changes:

```bash
git status          # see changed files
git add .           # stage all changes
git commit -m "Describe your change"
git push            # push to origin/main
```

Make sure you never add `.env` files to your commits.

---

## 9. Troubleshooting

- **Server not starting**
  - Check `MONGODB_URI` in `server/.env`
  - Make sure MongoDB is reachable

- **Frontend cannot reach backend**
  - Check `VITE_BASE_URL` in `client/.env`
  - Ensure server is running on `http://localhost:3000`

- **Auth / payment features failing**
  - Verify Clerk, Stripe, TMDB keys in `server/.env` and `client/.env`

If you run into any specific error, copy the message and logs and debug from there.

