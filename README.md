# Newton Joshua — Software Developer Portfolio

**Assignment 1: Personal Portfolio Website Deployment**
Module: Cloud Computing | Due: 2/06/2026

## About This Portfolio
A professional portfolio for **Newton Joshua**, a Software Developer specializing in apps and websites, with a growing tech content presence.

**Design Theme:** Dark charcoal + electric orange — bold engineering aesthetic with Space Grotesk/Space Mono typography and scanline overlay.

## Developer Profiles
- **YouTube:** youtube.com/@newtonjs_software_engineer-g8n
- **TikTok:** tiktok.com/@newtonjs.software.enginr
- **LinkedIn:** linkedin.com/in/newton-joshua-184747307
- **Instagram:** instagram.com/newtonjs.software.engineer
- **GitHub:** github.com/NewtonjoshuaS

## Project Structure
```
newton-portfolio/
├── frontend/         # React + Vite + Tailwind (deploy to Vercel)
│   ├── src/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── components/
│   │       ├── layout/   (Navbar, Footer)
│   │       └── sections/ (Hero, About, Projects, Contact)
│   ├── index.html
│   └── package.json
└── backend/          # Express API (deploy to Render)
    ├── server.js
    ├── data/messages.json
    └── package.json
```

## Getting Started

### Frontend
```bash
cd frontend
npm install
npm run dev
npm run build
```

### Backend
```bash
cd backend
npm install
npm start
```

## Deployment

### Frontend → Vercel
1. Push `frontend/` to GitHub
2. Import at vercel.com — select Vite framework
3. Auto-deploys on every push to main branch

### Backend → Render
1. Push `backend/` to GitHub
2. Create Web Service on render.com
3. Start Command: `npm start`
4. Copy the Render URL → update in `vite.config.js` proxy or use env var

## Features
- GitHub API integration: fetches live repos from `NewtonjoshuaS`
- All social media links (YouTube, TikTok, LinkedIn, Instagram, GitHub)
- Contact form with backend persistence
- Animated skill stack and project cards
