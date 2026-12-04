# Zheng Chengchao — Portfolio Website

A personal portfolio website showcasing my academic projects, technical skills, design work and development experience.

Built with React and Vite, the website is designed to introduce my work to recruiters, lecturers and potential collaborators, particularly for software development and related technology opportunities.

## Features

- **Home:** Personal introduction, featured projects and technical skills supported by relevant project examples.
- **About:** Education, development journey, academic achievements, certifications, activities and downloadable resume.
- **Portfolio:** Project collection organised into development and design categories.
- **Project Details:** Individual case studies covering project objectives, personal contributions, technologies, development processes, challenges and outcomes.
- **Contact:** Direct links to email, LinkedIn and GitHub.
- **Responsive Design:** Layouts adapted for desktop, tablet and mobile devices.

Project case studies may include screenshots, image galleries, demonstration videos, GitHub repositories and live application links.

Unavailable resources are hidden using conditional rendering rather than displaying empty placeholders.

## Technologies Used

- React
- JavaScript
- Vite
- React Router
- HTML and CSS
- Git and GitHub
- Vercel

The website uses a custom responsive design with a black, white and grey colour palette, supported by orange accents.

## Run Locally

### 1. Install dependencies

```powershell
npm install
```

### 2. Start the development server

```powershell
npm run dev
```

Open the local URL displayed in the terminal, usually:

`http://localhost:5173/`

## Code Quality Checks

Run the available checks before committing or deploying changes:

```powershell
npm run lint
npm run build
```

The production build is generated in the `dist/` directory.

## Project Structure

```text
portfolio-website/
├── public/
│   ├── brand/
│   │   ├── zc-light.png
│   │   ├── zc-dark.png
│   │   └── zc-favicon.png
│   ├── images/
│   │   ├── projects/
│   │   └── profile.jpg
│   └── resume/
├── src/
│   ├── components/
│   ├── data/
│   │   ├── projects.js
│   │   └── skills.js
│   ├── pages/
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── index.html
├── package.json
├── vercel.json
└── vite.config.js
```

## Where to Edit Content

| File / Folder | Purpose |
|---|---|
| `src/data/projects.js` | Project information, descriptions, screenshots, technologies and external resources |
| `src/data/skills.js` | Technical skills and their associated project evidence |
| `src/components/ProjectCard.jsx` | Reusable project cards |
| `src/components/ProjectDetail.jsx` | Shared project case study layout |
| `src/components/Lightbox.jsx` | Enlarged screenshot viewing |
| `src/components/SiteSections.jsx` | Shared header, footer and other website sections |
| `src/components/DeveloperWorkspace.jsx` | Developer-themed visual component |
| `src/pages/` | Home, About, Portfolio, Contact and project pages |
| `src/App.jsx` | Application routes and shared layout |
| `src/styles.css` | Colours, typography, layouts and responsive styling |
| `public/images/projects/` | Project screenshots and visual evidence |
| `public/brand/` | ZC logo variants and favicon |
| `public/resume/` | Publicly downloadable resume |

Project data is managed separately from the shared presentation components to maintain consistent layouts across different case studies.

## Portfolio Projects

The portfolio includes six academic projects:

1. **CampusCycle** — Second-hand marketplace web application
2. **NourishLink** — AI-assisted food rescue platform
3. **ModuleGo** — Module discovery and comparison platform
4. **Pokémon Cards** — React Native mobile application
5. **Travel List App** — React packing checklist application
6. **Grow with the Flow** — Sustainability campaign and visual design

Each project documents its purpose, development process, challenges and results.

For team projects, personal contributions are distinguished from the work completed by teammates.

## Project Media and External Resources

Project screenshots are stored in `public/images/projects/`.

The shared Project Detail component supports:

- Screenshot galleries with image enlargement
- Different image proportions for software screenshots and visual design work
- YouTube demonstration videos
- GitHub repository links
- Live application links

Resources are displayed only when their corresponding project data is available.

Projects without a demonstration video or live website do not display empty resource cards.

Some projects are academic prototypes or learning exercises rather than production applications. Their limitations are described where relevant.

## Branding

The website uses a custom ZC monogram as its personal brand identity.

The logo is provided in three variants:

- `zc-light.png` — Original logo for light backgrounds
- `zc-dark.png` — Transparent white-and-orange logo for dark backgrounds
- `zc-favicon.png` — Browser tab icon

Brand assets are stored in `public/brand/` and referenced using root-relative paths such as `/brand/zc-dark.png`.

## Resume and Certifications

The About page includes a Download Resume link to a public PDF stored in `public/resume/`.

Academic awards and certifications may link to supporting evidence hosted on external platforms, including Credly, Accredify and Google Drive.

These external documents are maintained separately from the website repository.

## Routing and Deployment

React Router manages the following routes:

| Route | Page |
|---|---|
| `/` | Home |
| `/about` | About |
| `/portfolio` | Portfolio |
| `/portfolio/:projectId` | Individual Project Detail |
| `/contact` | Contact |

`Link` supports client-side navigation, while `NavLink` identifies the active navigation page.

The website is deployed using Vercel.

### Vercel Configuration

If deploying from a parent repository, set the Root Directory to:

`portfolio-website`

Build settings:

- Framework Preset: Vite
- Build Command: `npm run build`
- Output Directory: `dist`

The rewrite rules in `vercel.json` allow React Router pages to load correctly when opened directly or refreshed.

Static assets in `public/` remain accessible through their corresponding public URLs.

## Contact

- **Email:** zhengchengchao07@gmail.com
- **LinkedIn:** https://www.linkedin.com/in/zhengchengchao
- **GitHub:** https://github.com/ZhengChengchao

---

This portfolio is an ongoing personal project. Project descriptions and supporting materials are updated as additional verified work becomes available.