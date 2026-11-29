# 🌐 Tharushi Nimnadi – Developer Portfolio

🔗 **Live Site:** https://tharushi1019.github.io/My-Portfolio/

Personal developer portfolio built with React and Vite, showcasing projects, skills, research publications, internship experience, and certifications across full-stack web development, AI/ML, and educational technology.

---

## ✨ Overview

This portfolio presents me as an aspiring **Software Developer / Web Developer** with hands-on experience building web applications, AI-powered solutions, and educational technology projects.

**Academic status:** Completed academic requirements of BSc (Hons) in Information Technology (Software Development) at Horizon Campus, Malabe, Sri Lanka. Awaiting final results and Senate approval.

---

## 🧩 Sections

| Section | Description |
|---------|-------------|
| **Hero** | Introduction, animated role display, social links |
| **About** | Bio, academic highlights, services offered |
| **Work Experience** | IT internship at Muruththettuwa Kanishta Vidyalaya (Apr – Oct 2026) with internship projects |
| **Skills & Certifications** | Categorised skills (6 groups, 29 items) and 11 professional certifications |
| **Research & Publications** | Two papers published in HIRS 2025 Proceedings |
| **Projects** | 13 projects with category filters, screenshots, and conditional action buttons |
| **Contact** | Email, LinkedIn, GitHub links and footer |

---

## 🛠️ Tech Stack

**Runtime & Build**
- [React 18](https://react.dev/) – UI component library
- [Vite 5](https://vitejs.dev/) – build tool and dev server

**Styling**
- CSS Modules – scoped component styles
- CSS custom properties (`vars.css`) – global design tokens (dark navy/blue theme)

**Fonts**
- [@fontsource/outfit](https://fontsource.org/fonts/outfit)
- [@fontsource/roboto](https://fontsource.org/fonts/roboto)

**Deployment**
- [gh-pages](https://github.com/tschaub/gh-pages) – deploy `dist/` to GitHub Pages

> **Note:** Tailwind CSS and Framer Motion are **not** installed. All styling is plain CSS Modules. All animations are CSS keyframe animations.

---

## 📁 Project Structure

```
My-React-Portfolio/
├── public/
│   ├── 404.html                  # GitHub Pages SPA redirect
│   ├── Myfavicon.ico             # Site favicon
│   ├── Tharushi_Nimnadi_CV.pdf   # CV (not currently linked — pending update)
│   └── assets/
│       ├── about/                # About section images and service icons
│       ├── contact/              # Contact card icons
│       ├── hero/                 # Hero profile image
│       ├── history/              # Certification provider logos
│       ├── projects/             # Project screenshots (13 images)
│       └── skills/               # Technology/skill icons
├── src/
│   ├── components/
│   │   ├── Navbar/               # Fixed nav with scroll-spy and mobile menu
│   │   ├── Hero/                 # Hero section with animated role display
│   │   ├── About/                # Bio, stats, and service cards
│   │   ├── WorkExperience/       # Internship timeline and projects
│   │   ├── Experience/           # Skills (categorised) and certifications tabs
│   │   ├── Research/             # Published research paper cards
│   │   ├── Projects/             # Filterable project grid with ProjectCard
│   │   └── Contact/              # Contact links and footer
│   ├── data/
│   │   ├── projects.json         # 13 projects with liveUrl/videoUrl/sourceUrl/designUrl
│   │   ├── skills.json           # 6 skill categories with items
│   │   ├── history.json          # 11 certifications with credentialUrl
│   │   ├── services.json         # 3 service/offering cards
│   │   ├── workExperience.json   # Internship data with responsibilities and projects
│   │   └── publications.json     # 2 HIRS 2025 research papers
│   ├── App.jsx                   # Root component, section order
│   ├── App.module.css
│   ├── index.css                 # Global resets
│   ├── main.jsx                  # React DOM entry point
│   ├── utils.js                  # getImageUrl() helper (base: /My-Portfolio/assets/)
│   └── vars.css                  # CSS custom properties (colour tokens, typography)
├── index.html
├── vite.config.js                # base: '/My-Portfolio/', CSS modules camelCase
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or later
- npm v9 or later

### Installation

```bash
# Clone the repository
git clone https://github.com/tharushi1019/My-Portfolio.git
cd My-Portfolio

# Install dependencies
npm install
```

### Development

```bash
npm run dev
```

Opens a local dev server at `http://localhost:5173/My-Portfolio/`.

### Production Build

```bash
npm run build
```

Outputs optimised static files to `dist/`.

### Preview Build Locally

```bash
npm run preview
```

Serves the production build locally at `http://localhost:4173/My-Portfolio/`.

---

## 🌍 Deployment

The portfolio is deployed to **GitHub Pages** using the `gh-pages` package.

```bash
npm run deploy
```

This runs `npm run build` first (via the `predeploy` script), then publishes the `dist/` folder to the `gh-pages` branch of the repository.

**Live URL:** https://tharushi1019.github.io/My-Portfolio/

> The Vite `base` is set to `/My-Portfolio/` in `vite.config.js` to match the GitHub Pages subpath. All asset URLs in the app use `getImageUrl()` from `src/utils.js`, which prepends `/My-Portfolio/assets/`.
> A `public/404.html` file handles client-side routing redirects on GitHub Pages.

---

## 🗂️ Data Files

All portfolio content is managed via JSON files in `src/data/`. To update the portfolio content without touching components:

| File | What to edit |
|------|-------------|
| `projects.json` | Add/edit projects, screenshots, links, categories |
| `skills.json` | Add/edit skill categories and items |
| `history.json` | Add/edit certifications with `credentialUrl` |
| `services.json` | Edit the three service/offering cards |
| `workExperience.json` | Edit internship responsibilities and projects |
| `publications.json` | Add/edit research papers |

### Project card action buttons

Each project in `projects.json` supports these URL fields — buttons are shown only when the field is present:

| Field | Button shown |
|-------|-------------|
| `liveUrl` | Live Website |
| `videoUrl` | Watch Demo |
| `sourceUrl` | Source Code |
| `designUrl` | Figma Design |

---

## 📋 Dependencies

### Runtime

| Package | Purpose |
|---------|---------|
| `react` ^18.3.1 | UI framework |
| `react-dom` ^18.3.1 | DOM rendering |
| `@fontsource/outfit` ^5.1.0 | Outfit font (self-hosted) |
| `@fontsource/roboto` ^5.0.14 | Roboto font (self-hosted) |

### Dev

| Package | Purpose |
|---------|---------|
| `vite` ^5.4.11 | Build tool and dev server |
| `@vitejs/plugin-react` ^4.3.1 | React fast refresh |
| `gh-pages` ^6.2.0 | GitHub Pages deployment |
| `eslint` ^8.57.0 | Linting |
| `eslint-plugin-react` ^7.34.2 | React lint rules |

---

## 📌 Author

**Tharushi Nimnadi**  
BSc (Hons) IT – Software Development · Horizon Campus, Sri Lanka  
Aspiring Software Developer | Web · AI · EdTech

- 🌐 Portfolio: https://tharushi1019.github.io/My-Portfolio/
- 💻 GitHub: https://github.com/tharushi1019
- 🔗 LinkedIn: https://www.linkedin.com/in/tharushinimnadi19

---

## 📜 License

This project is for personal and academic portfolio use.  
Design and content are owned by the author.
