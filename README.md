# Mirien Agwu — Personal Portfolio

A six-page personal portfolio website built with **React + Vite + React Router**, created for COMP 229 (Web Application Development), Assignment 1.

**Live site:** _add your deployed URL here_
**Repository:** _add your GitHub URL here_

## Pages
Home · About Me · Projects · Services · References · Contact Me

## Tech stack
- React 18
- React Router 6 (client-side routing)
- Vite (build tool & dev server)
- Plain CSS with design tokens (no framework)

## Run it locally
You need [Node.js](https://nodejs.org) (v18 or newer) installed.

```bash
npm install      # install dependencies (first time only)
npm run dev      # start the dev server at http://localhost:5173
npm run build    # create a production build in /dist
npm run preview  # preview the production build locally
```

## Project structure
```
portfolio/
├── index.html              # HTML shell + Google Fonts
├── public/
│   ├── favicon.svg
│   ├── resume.pdf          # ← add your real resume here
│   └── images/             # ← replace the placeholder images
├── src/
│   ├── main.jsx            # app entry point
│   ├── App.jsx             # routes + layout
│   ├── index.css           # global styles / design system
│   ├── components/         # Navbar, Footer, Logo, ErrorBoundary
│   ├── data/               # projects, services, references content
│   └── pages/              # one file per page
├── vercel.json             # SPA routing for Vercel
└── public/_redirects       # SPA routing for Netlify
```

## Before you publish — replace these
1. **Photo:** `public/images/profile.svg` → your head-and-shoulders photo.
2. **Resume:** add `public/resume.pdf`.
3. **Project images:** `public/images/project-*.svg` → real screenshots.
4. **References:** edit `src/data/references.js` with real, approved testimonials.
5. **Contact details:** update the email/LinkedIn in `src/pages/Contact.jsx`.

## Deploy
Push to GitHub, then connect the repo to **Vercel** or **Netlify**:
- Build command: `npm run build`
- Output / publish directory: `dist`

The included `vercel.json` and `public/_redirects` make page refreshes work
correctly on those hosts.
