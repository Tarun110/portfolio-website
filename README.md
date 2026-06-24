# Tarun Sai Reddy Kummetha — Portfolio

A premium, executive-level personal portfolio for **Tarun Sai Reddy Kummetha**, Data Scientist specializing in Machine Learning, Generative AI, Forecasting, and Analytics Engineering.

Built with **React + TypeScript + Tailwind CSS + Framer Motion + Lucide React**.

## Tech stack

- **React 18** + **TypeScript** (strict)
- **Vite** (build tooling / dev server)
- **Tailwind CSS** (premium dark design system)
- **Framer Motion** (subtle fade/stagger/hover animations)
- **Lucide React** (icons)

## Getting started

```bash
npm install
npm run dev      # start local dev server (http://localhost:5173)
npm run build    # type-check + production build to /dist
npm run preview  # preview the production build
```

> If `node`/`npm` aren't on your PATH, a portable Node is installed at
> `%LOCALAPPDATA%\node-portable\node-v20.18.1-win-x64`. Add that folder to PATH for the session.

## ⚠️ Add your two photos (required)

The two uploaded photos could not be saved automatically (they were chat
attachments). Drop them into the `public/` folder with these **exact** names:

| File                      | Used in        | Recommended                          |
| ------------------------- | -------------- | ------------------------------------ |
| `public/hero-headshot.jpg`| Hero section   | The navy-suit headshot (square crop) |
| `public/about-photo.jpg`  | About section  | The full portrait (4:5 portrait)     |

Until they're added, a tasteful **TK monogram** placeholder renders in their place — the layout never breaks.

The resume (`public/Kummetha_Tarun_Resume.pdf`) powers the "Download Resume" buttons.

## Project structure

```
src/
  data/
    content.ts            # SINGLE SOURCE OF TRUTH — all copy & data
  lib/
    motion.ts             # Framer Motion variants
    cn.ts                 # className helper
  components/
    ui/                   # Section, Reveal, ProfileImage
    layout/               # Navbar, Footer
    sections/             # Hero, About, Experience, Projects,
                          # Dashboards, Education, Toolkit, Profiles, Contact
  App.tsx
  main.tsx
  index.css               # design system / Tailwind layers
```

## Editing content

All text, projects, experience, dashboards, toolkit, and links live in
[`src/data/content.ts`](src/data/content.ts). Update there — no need to touch components.

## Deploy

Any static host works (Vercel, Netlify, GitHub Pages, Cloudflare Pages):

```bash
npm run build   # outputs /dist
```

Point the host at the `dist/` directory.
