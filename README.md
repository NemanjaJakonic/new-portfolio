# Nemanja Jakonić | Portfolio

Personal portfolio rebuilt with **SvelteKit 3**, **Svelte 5** (runes), **Vite 8**, and **Tailwind CSS v4**. The site combines the original [new-portfolio](https://github.com/NemanjaJakonic/new-portfolio) design with the Japandi redesign and lets visitors switch between them.

## Designs

A floating **New / Old** switch at the bottom center toggles between:

- **New (default):** Japandi-inspired layout with the Indigo palette, Zen typography, sticky section navigation, experience timeline, and project list.
- **Old:** Classic portfolio design with particle canvas background, Orbitron typography, project cards, technology icons, and contact form.

The switch uses the browser View Transitions API for a smooth blur/scale transition, falls back cleanly when unsupported, respects `prefers-reduced-motion`, and remembers the selected design in `localStorage`.

Both designs share the same local content:

- Project data: [`src/lib/data/projects.json`](src/lib/data/projects.json)
- Experience data: [`src/lib/data/experiences.json`](src/lib/data/experiences.json)
- Images: `static/images/projects/` (SvelteKit's public directory, served at `/images/projects/...`)
- Site assets: `static/logo.gif`, `static/favicon.ico`, and the resume PDF

No CMS, database, or environment variables are required.

## Branches

- `master` / `new` - combined app with both designs and the New/Old switch
- `old` - old-design version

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

- `/` - portfolio home page with New/Old design switch
- `/resume` - resume download page (also available directly at `/Nemanja_Jakonic_resume.pdf`)
