# Dental Clinic — Website

A premium, editorial-style dental clinic website built with React, TypeScript, Tailwind CSS v4, and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

Then open the URL Vite prints (typically `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview   # serve the production build locally
```

## Project structure

```
src/
  components/
    Navbar.tsx, Footer.tsx        — shared chrome
    sections/                     — one file per homepage section
    ui/                           — Reveal (scroll animation), BeforeAfterSlider, SocialIcons
  data/
    content.ts                    — all copy: clinic info, treatments, dentists, testimonials, stats
    images.ts                     — stock photography URLs (Unsplash)
  hooks/
    useScrolled.ts                — navbar scroll-state hook
```

## Before you launch

- **Photography**: `src/data/images.ts` uses curated Unsplash stock photography so the site looks finished out of the box. Replace these with real, licensed photography of your clinic, team, and patients before going live.
- **Before/After section**: `BeforeAfterSlider` currently desaturates one side of a single stock photo to *represent* a transformation, since no real patient photos were supplied. Replace `images.transformationAfter` usage with two real, consented before/after photographs of the same patient before publishing this section.
- **Clinic details**: update the name, phone, email, address and hours in `src/data/content.ts` (`clinic` object).
- **Booking**: the "Book Appointment" buttons currently link to `#contact`. Wire them up to your real booking flow/provider.
- **Fonts**: Inter (sans) and Fraunces (serif accent) are loaded from Google Fonts in `index.html`.

## Design system

Colors, fonts and a few shared utilities are defined as CSS custom properties in `src/index.css` (`@theme` block) — warm ivory background, deep charcoal-navy ink, and a muted teal accent used selectively throughout.
