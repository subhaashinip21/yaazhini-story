# The Beautiful Journey of Yaazhini 🌸

A premium, emotional, one-page storytelling website built as a personal tribute — from Subhi, for her sister Yaazhini.

Built with **React + Vite**, **Tailwind CSS**, and **Framer Motion**, with hand-crafted SVG illustrations (no external image files needed) instead of real photos.

---

## ✨ What's inside

- Cinematic hero with animated cartoon girl, particle background, floating flowers/butterflies/clouds/sparkles
- Beautiful loading screen with progress animation
- Dark / light theme toggle (persisted to local storage)
- Custom cursor, scroll progress bar, back-to-top button
- 18 story sections following Yaazhini's real journey:
  Home → Family → Childhood → School → Dream → College → Hard Work → Placement →
  Gold Medal → Chennai → NatWest → Mehendi Artist → My Sister → Life Lessons →
  Timeline → Gallery → Quotes → Ending → Messages (leave-a-wish wall) → Footer/Contact
- Glassmorphism cards, gradient text & backgrounds, pastel palette (lavender, soft pink, sky blue, peach, light purple)
- Scroll-reveal animations everywhere, hover/zoom micro-interactions, confetti & celebration effects
- Fully responsive: mobile, tablet, and desktop
- Optional background music toggle (bring your own royalty-free mp3)
- Deploy-ready static build (`npm run build`)

All illustrations are custom-built inline SVG React components (`src/illustrations/`), so the project runs immediately with **zero external image downloads** — and they're easy to swap for real artwork later if you want.

---

## 🛠 Tech Stack

- React 18 + Vite 5
- Tailwind CSS 3
- Framer Motion
- Lucide React icons
- Google Fonts: Playfair Display (headings), Nunito (body), Caveat (handwritten accents)

---

## 🚀 Getting started

You'll need [Node.js](https://nodejs.org) 18+ installed.

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Open the URL it prints (usually http://localhost:5173)
```

To build a production-ready static site:

```bash
npm run build
npm run preview   # preview the production build locally
```

The final static files land in `dist/` — upload that folder to any static host (Vercel, Netlify, GitHub Pages, Cloudflare Pages, etc.) and you're live.

---

## 📁 Project structure

```
yaazhini-story/
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
├── public/
│   ├── favicon.svg
│   └── audio/            # (optional) drop theme.mp3 here for background music
└── src/
    ├── main.jsx
    ├── App.jsx            # assembles every section in order
    ├── index.css          # global styles, glassmorphism, gradients, scrollbar
    ├── hooks/
    │   └── useTheme.jsx    # dark/light theme context
    ├── data/
    │   └── content.js      # all editable copy: family info, timeline, quotes, etc.
    ├── illustrations/
    │   ├── GirlCharacter.jsx  # the main cartoon-girl illustration, restyled per life stage
    │   ├── FamilyAvatar.jsx   # simple family member illustrations
    │   └── Decor.jsx          # flowers, butterflies, clouds, sparkles, confetti, rainbow
    └── components/
        ├── LoadingScreen.jsx
        ├── CustomCursor.jsx
        ├── ScrollProgress.jsx
        ├── BackToTop.jsx
        ├── FloatingAmbience.jsx
        ├── ParticleBackground.jsx
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── Reveal.jsx            # shared scroll-reveal + heading helpers
        ├── StorySection.jsx      # reusable illustration + narrative layout
        ├── FamilySection.jsx
        ├── ChildhoodSection.jsx
        ├── SchoolSection.jsx
        ├── DreamSection.jsx
        ├── NewBeginningSection.jsx
        ├── HardWorkSection.jsx
        ├── PlacementSection.jsx
        ├── GoldMedalSection.jsx
        ├── ChennaiSection.jsx
        ├── NatWestSection.jsx
        ├── MehendiSection.jsx
        ├── MySisterSection.jsx
        ├── LifeLessonsSection.jsx
        ├── TimelineSection.jsx
        ├── GallerySection.jsx
        ├── QuotesSection.jsx
        ├── EndingSection.jsx
        ├── MessagesSection.jsx   # "leave a wish" wall, saved to local storage
        └── Footer.jsx
```

---

## ✏️ Customizing

- **All copy** (names, story text, timeline steps, quotes, life lessons) lives in `src/data/content.js` — edit there first.
- **Colors** are defined as a full pastel palette in `tailwind.config.js` under `theme.extend.colors` (`lavender`, `blossom`, `sky`, `peach`, `ink`). Change the hex values to re-theme the entire site.
- **Illustrations** are plain SVG/React, so you can tweak colors, hairstyles, or props directly in `src/illustrations/GirlCharacter.jsx`, or swap in real artwork/photos by replacing the component with an `<img>`.
- **Background music**: drop an mp3 at `public/audio/theme.mp3` — the play/pause button in the footer is already wired up to it.
- **Sections order**: just reorder the components inside `src/App.jsx`.

---

## 💜 A note

This site was generated as a private, personal tribute. It's meant to be run locally or deployed somewhere only your family can see, not published as a public commercial product.

Made with endless love by **Subhi**, for her sister **Yaazhini**.
