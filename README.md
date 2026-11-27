# Kevin Palencia · Portfolio

Personal portfolio built with React and Vite, with project data separated from the presentation components and deployed through Firebase Hosting.

[Visit the portfolio](https://portfolio-kevinpalencia.web.app) · [GitHub](https://github.com/KevinRPR)

## Featured work

[Sumeki](docs/sumeki.md) is my Laravel and PostgreSQL business management project. The case study explains the workflows and the decisions behind stock, payments and company isolation.

[Vecinus](https://github.com/KevinRPR/vecinus-showcase) is a commercial condominium management product with Flutter, PHP, PostgreSQL and WhatsApp workflows. Its public showcase includes product media and an engineering case study; application source remains private.

## What is in the repository

- Sections for projects, technical skills, services and contact.
- React components animated with Motion, plus Lenis for smooth scrolling.
- A single data module for profile information and project summaries.
- Firebase Hosting configuration with a fallback to `index.html`.

## Run locally

Use Node.js 22 and npm.

```bash
npm ci
npm run dev
```

Create and inspect the production build:

```bash
npm run build
npm run preview
```

## Project structure

| Path | Purpose |
| --- | --- |
| `src/data/portfolio.js` | Profile, projects, skills and services |
| `src/components` | Page sections |
| `src/effects/useLenis.js` | Smooth scrolling lifecycle |
| `src/styles.css` | Layout and visual styles |
| `firebase.json` | Hosting configuration |

## Deployment

The Firebase project is configured as `portfolio-kevinpalencia` in `.firebaserc`. With the Firebase CLI installed and access to that project:

```bash
npm run build
firebase deploy --only hosting
```

The GitHub workflow checks compilation; publishing the live site is a separate step.

## En español

Portafolio de Kevin Palencia. El contenido se edita en `src/data/portfolio.js`; las secciones y los efectos están separados para poder actualizar proyectos sin rehacer la interfaz.
