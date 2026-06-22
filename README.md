# Product Browser Frontend

React + Vite + Tailwind UI for the CodeVector products API.

## Run locally

1. Start the backend (port 3000):

   ```bash
   npm start
   ```

2. Install and start the frontend:

   ```bash
   cd frontend
   npm install
   npm run dev
   ```

3. Open `http://localhost:5173`

The Vite dev server proxies `/api` → `http://localhost:3000`.

## Production

Set `VITE_API_URL` to your Render backend URL, then:

```bash
npm run build
npm run preview
```

## Features

- Light / dark theme (saved in `localStorage`)
- Category filter with cursor pagination
- Load more button using `nextCursor`
- Skeleton loaders, error and empty states
- Responsive grid: 1 → 2 → 3 → 4 columns
