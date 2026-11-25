# Bhavy Nayak — Portfolio Website (`bhavynayak.in`)

[![Live Website](https://img.shields.io/badge/Live-bhavynayak.in-3b82f6?style=for-the-badge&logo=google-chrome&logoColor=white)](https://bhavynayak.in)
[![Vite](https://img.shields.io/badge/Vite-8.3.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-v3-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-emerald?style=for-the-badge)](LICENSE)

> **Personal engineering brand and production portfolio for Bhavy Nayak — Python Full-Stack Engineer & AI Automation Developer.**

---

## 🎯 Overview

Personal portfolio of **Bhavy Nayak** (also searched as *Bhavya Nayak*): Python full-stack & AI engineer, Ahmedabad.

### Highlights
- ⚡ **Prerendered at build time.** React renders the whole page to static HTML (`scripts/prerender.mjs`), CSS is inlined and fonts are self-hosted and preloaded, so the first paint never waits for JavaScript. The client then hydrates.
- 🪙 **Traveling 3D coin.** A pure-CSS 3D coin (`src/components/coin`) glides between `[data-coin-anchor]` spots as you scroll, parks as a spinning mini-coin in long gaps, and becomes a drag-to-spin / tap-to-flip toy in the Playground.
- 🎞️ **Motion.** GSAP + ScrollTrigger (pinned horizontal work rail, stacked service cards, scroll-lit text, drawn timeline) with Lenis smooth scroll. Full `prefers-reduced-motion` support.
- 🔎 **SEO.** Person / WebSite / ProfilePage JSON-LD (with `alternateName`: Bhavya Nayak, Bhavy), OG image, sitemap, FAQ content.
- 📅 **Calendly** popup booking (lazy-loaded on first click) + Web3Forms contact form.
- 💻 Hidden developer terminal (`Ctrl+K` or the backtick key).

**Lighthouse (local production build):** mobile Performance 93–95 · Accessibility 100 · Best Practices 100 · SEO 100; desktop Performance 100.

## 🧱 Structure

```
src/
  App.jsx                      # page composition + global motion (reveals, split text, anchor links)
  main.jsx / entry-server.jsx  # hydrate in the browser / render to string at build time
  lib/                         # motion (GSAP + Lenis), calendly, site constants
  components/                  # sections: Hero, About, Work, Services, Experience, …
  components/coin/             # Coin visual + CoinStage scroll choreography
  components/ui/               # Split text, Magnetic, Cursor, ScrollProgress
  data/                        # projects, experience, skills, services, certifications
scripts/prerender.mjs          # injects rendered HTML, inlines CSS, preloads fonts
```

To move the coin, add or remove an element with `data-coin-anchor="name"` anywhere on the page — its size and position define where the coin lands. The anchor named `play` makes the coin interactive.

## 🚀 Getting Started Locally

### Prerequisites
- [Node.js](https://nodejs.org/) (v20.19+ or v22+)
- `npm` or `pnpm`

### Installation
```bash
# Clone the repository
git clone https://github.com/BhavyNayak/portfolio.git

# Navigate to project directory
cd portfolio

# Install dependencies
npm install

# Start local development server
npm run dev
```
Open `http://localhost:5173/` in your browser.

### Production Build
```bash
# Build + prerender into dist/
npm run build

# Preview production build locally
npm run preview
```

---

## 📄 License
This project is licensed under the [MIT License](LICENSE).

---

## 📬 Contact & Connect
- **Website**: [bhavynayak.in](https://bhavynayak.in)
- **Email**: [nayakbhavy132@gmail.com](mailto:nayakbhavy132@gmail.com) • [bhavynayak@outlook.com](mailto:bhavynayak@outlook.com)
- **LinkedIn**: [linkedin.com/in/bhavynayak](https://linkedin.com/in/bhavynayak)
- **GitHub**: [github.com/BhavyNayak](https://github.com/BhavyNayak)
- **Phone**: +91 88662 38365
