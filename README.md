# Harish R — Developer Portfolio

A responsive, single-page React + Vite portfolio inspired by the supplied dark portfolio reference. Built with React, Framer Motion, Lucide React and custom CSS.

## Run locally

1. Install Node.js (LTS).
2. Open this folder in VS Code.
3. In the terminal run:

   ```bash
   npm install
   npm run dev
   ```

4. Open the local URL printed by Vite (normally `http://localhost:5173`).

To create a production build, run `npm run build`; preview it with `npm run preview`.

## Personalize before publishing

- Replace the HR monogram portrait in `src/components/Hero.jsx` with your own image when ready.
- Replace `your.email@example.com` in `Contact.jsx` and `Hero.jsx` with your real email.
- Replace the LinkedIn placeholder URL in `Contact.jsx`, `Hero.jsx` and `Footer.jsx` with your profile URL.
- Replace `public/Harish-R-Resume.pdf` with your real resume PDF.
- Add verified project repository URLs in `Projects.jsx`. The Omni-trix link currently points to the repository previously shared; other source links are intentionally not invented.
- Review project descriptions and timeline entries for accuracy before publishing.

## Project structure

```text
src/
  assets/
  components/
    Navbar.jsx
    Hero.jsx
    About.jsx
    Projects.jsx
    Skills.jsx
    Experience.jsx
    Contact.jsx
    Footer.jsx
  pages/
    Home.jsx
  styles/
    style.css
  App.jsx
  main.jsx
public/
  Harish-R-Resume.pdf
```

The contact form uses a `mailto:` action, so it opens the visitor's configured email application. It does not send data to a server. No backend or form service is configured.
