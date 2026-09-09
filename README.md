# Worawit Srikaew — Developer Portfolio

A full-screen, scroll-snap interactive portfolio built with React + TypeScript + Vite.

## Stack
React · TypeScript · Vite · Tailwind CSS · Framer Motion · GSAP · Lenis (smooth scroll) · Three.js / React Three Fiber (installed, ready to use) · Lucide React icons.

## Run it
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
npm run preview  # preview the build
```

## Where to edit YOUR content
Everything about you lives in **`src/data/profile.ts`** — name, links, skills,
timeline, projects, certificates, GitHub stats. Change that one file and the
whole site updates. No need to touch component code.

## Structure
```
src/
  components/   reusable UI (Cursor, NavDots, Loader, Chatbot, ThemeToggle, ...)
  sections/     the 10 full-screen slides (Hero → Contact)
  hooks/        useTheme, useActiveSection, useKeyboardNav
  animations/   Reveal (scroll-in wrapper)
  utils/        assistant.ts (the AI chatbot's local knowledge base)
  data/         profile.ts  ← EDIT THIS
  styles/       index.css (theme tokens, scroll-snap, cursor, aurora bg)
```

## Features
- Full-screen CSS scroll-snap slides (each `100vh`) + Lenis smooth scroll
- Loading screen with progress %, custom glowing cursor, particle background
- Right-side nav dots, top progress bar, keyboard nav (↑ ↓ Home End), back-to-top
- Dark / light theme toggle
- Typing effect, text reveals, magnetic buttons, mouse parallax
- Projects: category filter + detailed modal (problem / solution / features / tech)
- Certificates lightbox, GitHub dashboard, video slide, validated contact form
- AI assistant chatbot that answers questions about you (local, no key needed)
- Easter egg: press ↑ ↑ ↓ ↓
- Responsive, respects `prefers-reduced-motion`, SEO meta + robots.txt

## To make it fully "real"
1. **Resume:** drop `resume.pdf` into `/public`.
2. **Video:** set `videoUrl` in `profile.ts` (YouTube embed or `/intro.mp4` in public).
3. **Project screenshots:** replace the gradient `image` keys with real image imports.
4. **Contact form (EmailJS):** `npm i @emailjs/browser`, then wire your
   SERVICE/TEMPLATE/PUBLIC keys where marked `// EmailJS goes here` in
   `src/sections/Contact.tsx`.
5. **Chatbot → real AI (optional):** replace `answerFor()` in
   `src/utils/assistant.ts` with a fetch to your backend/LLM.
6. **Three.js 3D:** R3F is installed — add an `<Canvas>` scene inside Hero for
   real 3D objects when you want to go further.

## Deploy
Push to GitHub, then import into **Vercel** or **Netlify** — it auto-detects Vite.
Build command `npm run build`, output `dist`.
