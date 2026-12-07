# RAJAN.DEV — Rajan Maharjan Portfolio

A minimal, responsive, single-page portfolio for Rajan Maharjan, an entry-level
MERN Stack Developer. Built with React, Vite, and Tailwind CSS v4.

## Getting started

```bash
npm install
npm run dev       # start the dev server
npm run build     # production build (output in dist/)
npm run preview   # preview the production build
```

## Enabling the contact form

The contact form uses [EmailJS](https://www.emailjs.com/). Until it is configured,
the form shows a clear notice and offers a prefilled `mailto:` fallback — no
fake submissions.

1. Copy `.env.example` to `.env`.
2. Create a free EmailJS account, add an email service and a template.
3. Fill in `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and
   `VITE_EMAILJS_PUBLIC_KEY`.

## Replace before publishing

All placeholders are marked with `TODO` and kept in centralized places:

| What | Where |
|---|---|
| Email, GitHub, LinkedIn URLs | `src/data/site.js` |
| Project features, screenshots, URLs | `src/data/projects.js` |
| Resume PDF | `public/resume.pdf` (replace the file) |
| Project screenshots | `public/projects/*.svg` (replace with real screenshots) |
| Deployed domain (canonical, OG, sitemap, robots) | `index.html`, `public/robots.txt`, `public/sitemap.xml` |
| OG image | `public/og-image.png` (currently a generated placeholder) |

Only keep project features that are actually implemented, and only add live
demo / repository URLs once they exist — the UI shows disabled buttons for
`null` URLs instead of linking to invented addresses.

## Project structure

```
rajan-portfolio/
├── public/            # static assets, resume, placeholders, robots, sitemap
├── src/
│   ├── components/    # Navbar, Footer, Button, ProjectCard, SectionHeading,
│   │                  # Reveal, BrandIcons
│   ├── sections/      # Hero, About, Skills, Projects, Education, Contact
│   ├── data/          # site.js, projects.js, skills.js (all editable content)
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css      # Tailwind v4 theme tokens
└── index.html         # SEO metadata, fonts, JSON-LD
```
