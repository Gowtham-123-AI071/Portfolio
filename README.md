# Gowtham R — Developer Portfolio

A hacker/terminal-themed developer portfolio built with React 18, Vite, Tailwind CSS 3, and Framer Motion. Designed for clarity, fast performance, and accessibility.

## Features

- **Unified Terminal Aesthetic**: Near-black (`#04070a` / `#0a0f0a`) surfaces, neon green (`#00ff41`) primary accents, cyan (`#00e5ff`) and magenta (`#ff2bd6`) highlights, subtle CSS grid/scanlines, and `JetBrains Mono` + `Inter` typography.
- **Single-Page Architecture + Scroll-Spy Navbar**: Smooth section navigation (`Hero`, `About`, `Skills`, `Projects`, `Experience`, `Education`, `Achievements & Activities`, `Contact`, `Footer`) with scroll progress bar, accessible mobile drawer, and a dedicated `/resume` viewer route.
- **Interactive & Data-Driven**:
  - Hero terminal card (`whoami`, `cat role.txt`) and animated role typing effect.
  - Grouped skills grid with vector icons across Languages, Backend, Databases, Frontend, AI, and Tools.
  - Filterable project cards (`All`, `Backend`, `AI`, `Full-stack`) driven from `src/data/projects.js`.
  - Vertical animated timelines for Experience and Education.
  - Certificates gallery with an accessible keyboard-navigable lightbox.
  - Contact form backed by Web3Forms `fetch()` submission with client-side validation and honeypot protection.
- **Performance & Accessibility**: WebP imagery with lazy loading and explicit dimensions, `prefers-reduced-motion` support, skip-to-content link, semantic landmarks, Open Graph / Twitter metadata, JSON-LD `Person` schema, `robots.txt`, and `sitemap.xml`.

## Tech Stack

- **Framework**: React 18, Vite 5, React Router DOM 7
- **Styling & Motion**: Tailwind CSS 3, Framer Motion 11, React Icons 5
- **Forms**: Web3Forms REST API

## Local Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables**:
   Copy `.env.example` to `.env.local` and set your Web3Forms access key:
   ```bash
   VITE_WEB3FORMS_KEY=your_web3forms_access_key_here
   ```
   > **Security note**: Restrict your `VITE_WEB3FORMS_KEY` to your production domain(s) in the [Web3Forms dashboard](https://web3forms.com/) and add `VITE_WEB3FORMS_KEY` to your Vercel Project Settings → Environment Variables.

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Build for production & preview**:
   ```bash
   npm run build
   npm run preview
   ```

## Deployment (Vercel)

1. Push the repository to GitHub (`Gowtham5611`).
2. Import the project into Vercel (Framework Preset: **Vite**, Build Command: `npm run build`, Output Directory: `dist`).
3. Add `VITE_WEB3FORMS_KEY` in Vercel Environment Variables.
4. Update the canonical / Open Graph URLs in `index.html`, `public/robots.txt`, and `public/sitemap.xml` if deploying to a custom domain.
