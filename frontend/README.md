# UdaipurCityBeyond — Frontend

React + Vite single-page site for a luxury Udaipur heritage travel brand.

## Run locally

```bash
npm install
npm run dev
```

Opens on http://localhost:5173. API calls to `/api/*` are proxied to
`http://localhost:8000` (the FastAPI backend) — see `vite.config.js`.

## Build

```bash
npm run build
npm run preview
```

## Structure

```
src/
  components/     # Navbar, Hero, Highlights, LikeNeverBefore, Journal, Contact, Footer
  App.jsx         # page composition
  index.css       # design tokens (colors, type) + shared classes
```

Images are placeholder Unsplash photos — swap the `img` URLs in
`Hero.jsx`, `Highlights.jsx`, `LikeNeverBefore.jsx`, and `Journal.jsx`
for your own property/location photography before launch.
