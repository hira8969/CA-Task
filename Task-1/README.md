# CYBER-X MERN Landing Page

Futuristic cyborg-themed landing page with React, Vite, Tailwind CSS, Framer Motion, Three.js, React Three Fiber, GSAP, and an Express MVC backend.

## Structure

```text
frontend/
  src/
    App.jsx
    data.js
    styles.css
backend/
  src/
    config/
    controllers/
    middleware/
    models/
    routes/
    utils/
    validators/
```

## Run Locally

```bash
cd frontend
npm install
npm run dev
```

```bash
cd backend
npm install
copy .env.example .env
npm run dev
```

Set `MONGO_URI` in `backend/.env` to enable MongoDB Atlas storage. Optional SMTP values enable email notifications.
