# Zheng Chengchao Portfolio

This frontend portfolio is designed for internship and entry-level developer opportunities. It includes the shared site layout, Home page, reusable Portfolio cards and draft Project Detail views.

## Run the site

```powershell
npm install
npm run dev
```

Open the local URL printed by Vite. It is usually `http://localhost:5173/`.

## Check a change

```powershell
npm run lint
npm run build
```

## Where to edit content

- `src/data/projects.js` is the single source for project cards and Project Detail content. Pending fields are deliberately marked with `status: 'pending'`.
- `src/components/ProjectCard.jsx` renders each reusable Portfolio card.
- `src/components/ProjectDetail.jsx` renders the Project Detail sections and pending-content states.
- `src/App.jsx` defines the routes and shared layout using React Router.
- `src/pages/` contains Home, About, Portfolio, Contact and Project Detail page components.
- `src/components/SiteSections.jsx` contains the reused header, footer and content sections.
- `src/styles.css` contains the colour system, typography, component styling and responsive breakpoints.
- `public/brand/zc-light.png` is the unchanged original ZC monogram for light backgrounds.
- `public/brand/zc-dark.png` is the transparent variant used by the dark navbar and footer.
- `public/brand/zc-favicon.png` is the browser icon. Public brand assets use root-relative `/brand/` URLs.

Project details, screenshots, skills and contact links are deliberately labelled as placeholders until verified content is available.

## Page URLs and Vercel

React Router displays `/`, `/about`, `/portfolio`, `/contact` and `/portfolio/:projectId`.
`Link` changes pages without reloading; `NavLink` also highlights the active page.
Project IDs come from `src/data/projects.js`. Browser Back and Forward use normal history.

Set the Vercel project Root Directory to `portfolio-website` if deploying from the parent repository.
Use the Vite preset, `npm run build`, and output directory `dist`.
The route rewrites in `vercel.json` serve `index.html` when a project URL is opened or refreshed;
image paths continue to serve their original files. Verify nested refreshes after deployment.
