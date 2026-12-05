# Edzhel M. Teodoro — Portfolio

A responsive React and Vite portfolio for Edzhel M. Teodoro, with featured project details, technical skills, education, certification filters, and a mobile-friendly navigation menu.

## Get started

```bash
npm install
npm run dev
```

Create a production build with `npm run build`, or preview it locally with `npm run preview`.

## Make it yours

- Update the name, introduction, and profile details in `src/App.jsx`.
- Replace `public/images/profile-placeholder.svg` with a portrait image, then update the `profileImage` path and image alt text in `src/App.jsx` if you change the filename.
- Edit the featured projects, documented contributions, skill groups, and education entries in `src/App.jsx`.
- Project screenshots are stored in `public/projects`; replace them only with authentic captures of the systems.
- Update social profile URLs in the `socialProfiles` list in `src/App.jsx`; Instagram stays marked as coming soon until its URL is added.
- Edit the `certifications` list in `src/App.jsx` and add or replace certificate PDFs in `public/certificates`.
- Add the updated CV PDF under `public` and enable the Download CV action in `src/App.jsx` when the final file is available.
- Adjust colors, typography, and layout in `src/styles.css`.
- Update the page title and description in `index.html`.

The custom cursor appears only over interactive elements or during a click; elsewhere the native cursor remains visible. It is enabled only for mouse input, while touch users retain native behavior. The mobile menu and scroll-reveal effects are keyboard-friendly and respect reduced-motion preferences. The site uses a Content Security Policy to limit scripts and resources; review it in `index.html` before adding third-party embeds or services.

## Publish with GitHub Pages

The included GitHub Actions workflow builds and deploys the site on every push to `main`.

1. In your GitHub repository, open **Settings → Pages**.
2. Set **Build and deployment → Source** to **GitHub Actions**.
3. Push your changes to `main`. Once the workflow finishes, the site will be available at `https://teodoro123s.github.io/Portfolio-1/`.

The Vite base path is configured for this repository's GitHub Pages URL.
