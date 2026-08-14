# Swastik Foods Machinery — Website

A React.js website for Swastik Foods Machinery (Ajmer, Rajasthan) covering 8 pages:
Home, Products, Why Swastik, About Us, Achievements, Blog, Career, Contact.

## Tech Stack
- React.js (Create React App)
- React Router DOM (routing)
- Framer Motion (page transitions, scroll reveals, hover effects)
- Lucide React (icons)
- Plain CSS with CSS variables + CSS Modules per component/page

## 1. Install

```bash
npm install
```

## 2. Run locally

```bash
npm start
```

Opens at http://localhost:3000

## 3. Add real images

Everything currently renders with clean icon-based placeholders, so nothing looks
broken out of the box. To swap in real photos, drop files into `public/images/`
following the guide in `public/images/README.txt`, e.g.:

- `public/images/logo/Swastik-logo.png` — shown in the navbar automatically once present
- `public/images/founder/manish-sharma.jpg`
- `public/images/team/manish.jpg`, `public/images/team/atul.jpg`

Product, client and certificate images are currently icon placeholders in the
`ProductCard`, `ProductModal`, `Home`, `Achievements`, and `WhySwastik` components —
swap the placeholder `<div>` for an `<img>` tag once you have real photos.

## 4. Set up form submissions (Formspree)

The Contact page and Career application form both POST to Formspree so submissions
land in your email — no backend needed.

1. Go to https://formspree.io and create a free account.
2. Create a new form, copy its endpoint (looks like `https://formspree.io/f/xxxxxxx`).
3. Paste it into:
   - `src/pages/Contact.jsx` → `FORMSPREE_ENDPOINT`
   - `src/pages/Career.jsx` → `FORMSPREE_ENDPOINT`
4. Formspree's free tier supports file uploads (used for the résumé field on Career).

## 5. Deploy to GitHub Pages

```bash
npm install --save-dev gh-pages   # already in devDependencies
```

1. In `package.json`, set `"homepage"` to your actual GitHub Pages URL, e.g.
   `https://<your-username>.github.io/swastik-website`.
2. Push this project to a GitHub repo.
3. Run:

```bash
npm run deploy
```

This builds the app and publishes the `build/` folder to the `gh-pages` branch.
Then enable GitHub Pages in your repo settings, pointing to the `gh-pages` branch.

## Project structure

```
src/
  components/     Navbar, Footer, StatsCounter, ProductCard, ProductModal,
                   CTABanner, PageHero, SectionReveal (shared scroll-reveal wrapper)
  pages/           One file + one CSS module per page (Home, Products, WhySwastik,
                   About, Achievements, Blog, Career, Contact, NotFound)
  data/
    siteData.js    Single source of truth for company info, products, clients,
                   certifications, blog posts and job listings — edit this file
                   to update site content without touching components.
  App.js           Routes + animated page transitions
  index.js         Entry point
  index.css        Design tokens (colors, gradients, type, buttons) + global resets
```

## Editing content

Almost all text content (company info, product list, client list, blog posts, job
openings) lives in `src/data/siteData.js`. Update it there and it propagates through
every page automatically.

## Notes on brief-specific requirements

- "Call Now", "Read More" and "Apply Now" button text render in **black** via the
  `.btn-black-text` utility class in `index.css`, applied wherever those specific
  buttons appear.
- The navbar becomes a glass/blur panel once you scroll past ~24px.
- Stats counters animate 0 → target with a brief motion-blur while counting, once
  they scroll into view (only plays once).
- The Products page category filter and Blog page category filter both animate
  cards in/out with Framer Motion's `layout` + `AnimatePresence`.
- Certificates on the "Why Swastik" and "Achievements" pages open in a modal/lightbox.
