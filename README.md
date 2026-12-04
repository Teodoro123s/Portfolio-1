# Edzhel M. Teodoro — Portfolio

A lightweight portfolio template built with React and Vite. It is responsive, uses CSS-made project artwork (no image setup required), and deploys to GitHub Pages when you push to `main`.

## Get started

```bash
npm install
npm run dev
```

Create a production build with `npm run build`, or preview it locally with `npm run preview`.

## Make it yours

- Update the name, introduction, location, and contact email in `src/App.jsx`.
- Change the project titles and descriptions in the `projects` list in `src/App.jsx`.
- Edit the `certifications` list in `src/App.jsx` and add or replace certificate PDFs in `public/certificates`.
- Adjust colors, typography, and layout in `src/styles.css`.
- Update the page title and description in `index.html`.

## Publish with GitHub Pages

The included GitHub Actions workflow builds and deploys the site on every push to `main`.

1. In your GitHub repository, open **Settings → Pages**.
2. Set **Build and deployment → Source** to **GitHub Actions**.
3. Push your changes to `main`. Once the workflow finishes, the site will be available at `https://teodoro123s.github.io/Portfolio-1/`.

The Vite base path is configured for this repository's GitHub Pages URL.
