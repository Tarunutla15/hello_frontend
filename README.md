# Hello World Frontend

Simple React app that displays the message from the FastAPI backend in `hello_world`.

## Local development

1. Start the backend (from `hello_world`):

   ```bash
   pip install -r requirements.txt
   uvicorn main:app --reload
   ```

2. Install and run the frontend:

   ```bash
   npm install
   npm run dev
   ```

   By default the app calls `/api`, which Vite proxies to Render (no CORS issues). To use a local backend, create `.env.local`:

   ```
   VITE_API_URL=http://localhost:8000
   ```

## Deploy to Netlify

1. Push this folder (`hello_frontend`) to GitHub.
2. In [Netlify](https://app.netlify.com): **Add new site** → **Import an existing project** → connect the repo.
3. Build settings (or use `netlify.toml` in this repo):
   - **Base directory:** `hello_frontend` (if the repo root is the parent `hello` folder)
   - **Build command:** `npm run build`
   - **Publish directory:** `hello_frontend/dist`
4. Do **not** set `VITE_API_URL` to the full Render URL in Netlify — that causes CORS errors. Leave it unset or use `/api` (already in `.env.production`).
5. Deploy.

Push the latest `hello_world` to Render so CORS is live (see issues below).
