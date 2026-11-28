# Shivam Tripathi Portfolio

A single-page MERN portfolio with Home, About, Projects, and Contact sections stacked for scrolling and linked from the sticky navbar, plus an environment-credential-protected admin area. Profile, education, projects, contact messages, and resume metadata are stored in MongoDB. Resume PDFs are stored locally under `server/uploads`.

## Requirements

- Node.js 20 or newer
- MongoDB running locally or a MongoDB connection string

## Setup

1. Copy `server/.env.example` to `server/.env` and set `MONGO_URI`, `JWT_SECRET`, `ADMIN_USERNAME`, and `ADMIN_PASSWORD`.
2. Install and start the API:

   ```sh
   cd server
   npm install
   npm run dev
   ```

   The API listens on port 5000 by default and seeds the supplied profile and education record on its first database run. It does not create projects or admin users.

3. In another terminal, install and start the website:

   ```sh
   cd client
   npm install
   npm run dev
   ```

4. Open the URL printed by Vite (normally `http://localhost:5173`). Sign in at `/admin/login` with the username and password configured in `server/.env`.

The Vite development server proxies `/api` to `http://localhost:5000`. For a different deployment, set `VITE_API_URL` in `client/.env` and set `CLIENT_ORIGIN` in `server/.env` to the exact client origin. In production, serve the built client separately and use HTTPS so the authentication cookie is secure.

## Commands

- `npm run dev` — start the server with nodemon or the client with Vite.
- `npm start` — start the server without nodemon.
- `npm run build` — create the client production bundle.

## Data and security

All public portfolio text is loaded from the API. Admin credentials exist only in the server environment; there is no signup endpoint or user collection. The login cookie is HTTP-only, same-site, and valid for four hours. Resume uploads accept PDF files up to 5 MB. Add `server/uploads` to persistent storage in deployments where local disk is ephemeral.
