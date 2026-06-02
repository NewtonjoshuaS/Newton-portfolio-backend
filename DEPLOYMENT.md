# Portfolio Deployment & Architecture Guide

This guide details the system architecture, local setup instructions, and deployment workflows for the frontend (Vercel) and backend (Render) of the Newton Joshua Portfolio.

---

## 1. System Architecture & Flow

```
[ Frontend (Vercel) ] --(Proxy /api/* to Render)--> [ Backend (Render Express API) ]
        |                                                       |
  (React + Vite)                                       (Appends to data/messages.json)
```

- **Frontend**: Single Page Application built with React, Vite, and Tailwind CSS. Deployed on **Vercel**.
- **Backend**: Node.js & Express API deployed on **Render**. Stores contact form messages in a structured local JSON file database (`backend/data/messages.json`).

---

## 2. Local Development Setup

To start both servers locally:

### A. Backend Setup
1. Open a terminal and navigate to the `backend/` directory:
   ```bash
   cd backend
   npm install
   npm run dev
   ```
   *The backend will automatically check for and create the `backend/data/` folder if it doesn't exist, initializing `messages.json` with an empty array `[]`.*
   *The local server runs on `http://localhost:5000`.*

### B. Frontend Setup
1. Open another terminal and navigate to the `frontend/` directory:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   *The frontend Dev server runs on `http://localhost:5173`. Any calls to `/api/*` are proxied to `http://localhost:5000` via the Vite proxy configuration (`vite.config.js`).*

---

## 3. Deployment Instructions

### A. Backend Deployment (Render)
1. Log in to [Render](https://render.com/).
2. Click **New +** and select **Web Service**.
3. Connect the GitHub repository `https://github.com/NewtonjoshuaS/Newton-portfolio-backend.git`.
4. Configure the Web Service settings:
   - **Name**: `newton-portfolio-backend` (or matching custom name)
   - **Root Directory**: `backend`
   - **Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
   - **Instance Type**: `Free` (or higher)
5. Set Environment Variables:
   - `PORT`: `5000` (optional, defaults to port selection)
   - `NODE_ENV`: `production`

> [!NOTE]
> The backend has an automatic folder creation check for the `data/` directory. On Render, local file writes to `messages.json` will persist during the lifetime of the spin-up instance. (For long-term permanent storage, migrate to MongoDB or PostgreSQL).
>
> The root route (`GET /`) returns a status response `{ status: "online", ... }` instead of a blank page, validating that the service is running and avoiding `Cannot GET /` errors.

### B. Frontend Deployment (Vercel)
1. Log in to [Vercel](https://vercel.com/).
2. Click **Add New** and select **Project**.
3. Import the repository `https://github.com/NewtonjoshuaS/Newton-portfolio-backend.git`.
4. Configure Project settings:
   - **Framework Preset**: `Vite`
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Vercel utilizes the `frontend/vercel.json` rewrite file to proxy `/api/*` routes.
   *Ensure the destination URL in `frontend/vercel.json` matches your deployed Render backend web service URL.*

---

## 4. Verification and Troubleshooting

- **Root Page Load**: If you visit the Render link and see `{ "status": "online" }`, the API is running correctly.
- **Console Errors**: If the page is blank, ensure `Projects.jsx` is not importing hooks from `framer-motion` (should be imported from `react`).
- **Form Submission**: If contact form requests fail in production, check that `vercel.json` rewrites are correctly targeted to the current active Render URL.
- **Git Push issues**: Verify `.gitignore` has excluded `node_modules` and local database keys before pushing changes.
