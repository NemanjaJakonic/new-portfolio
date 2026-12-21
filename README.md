# Nemanja Jakonić — Portfolio

Personal portfolio rebuilt with **SvelteKit 3**, **Svelte 5** (runes), and **Vite 8**. The design is based on the original [new-portfolio](https://github.com/NemanjaJakonic/new-portfolio) Gatsby site: particle canvas background, Orbitron typography, project cards, technology icons, contact form, and resume download.

## Tech Stack

- **SvelteKit 3** with the **Netlify adapter**
- **Svelte 5** runes
- **Vite 8**
- Plain local CSS and assets (no CMS or database required)

## Content

- Project data lives in [`src/lib/data/projects.json`](src/lib/data/projects.json).
- Project images live in `static/images/projects/` (SvelteKit's public directory, served at `/images/projects/...`).
- Site assets such as `logo.gif`, `favicon.ico`, and the resume PDF live in `static/`.

## Local Development

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Build & Preview

```bash
npm run build
npm run preview
```

## Deploying to Netlify

This project is configured for seamless Netlify deployment:

- `@sveltejs/adapter-netlify` is configured in [`vite.config.js`](vite.config.js)
- [`netlify.toml`](netlify.toml) sets the build command, publish directory, Node version, and image caching headers

To deploy, connect the repository in Netlify and use the committed settings:

- **Build command:** `npm run build`
- **Publish directory:** `build`
- **Node version:** `22`

No environment variables are required.

## Routes

- `/` — portfolio home page
- `/resume` — resume download page (also available directly at `/Nemanja_Jakonic_resume.pdf`)
