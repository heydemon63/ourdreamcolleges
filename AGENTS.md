# Project Guide

## Architecture

This is a build-free static marketing website deployed from the repository root on Netlify. The page uses CDN-hosted Bootstrap, AOS, GSAP, Swiper and Font Awesome libraries, with project-specific behavior kept in vanilla JavaScript.

## Key Files

- `index.html`: semantic page structure, SEO metadata, schema, form configuration and all editorial content.
- `style.css`: CSS variables, component styles, page layouts, motion, accessibility preferences and responsive breakpoints.
- `script.js`: course catalog data, UI initialization, form return handling, counters, typing effect and scroll interactions.
- `assets/logo/`: canonical supplied logo assets.
- `assets/icons/`: generated favicon assets.

## Conventions

- Reuse variables defined in `:root` for color, type, radius, shadow and animation timing.
- Keep visual components class-based and avoid inline styles except where dynamic animation delay is required.
- Preserve semantic headings, accessible labels and reduced-motion behavior.
- Keep contact email addresses out of visible page content.
- Keep all application form fields and FormSubmit hidden settings intact.
- Add courses inside the matching entry in `courseData`; the course panel renders them dynamically.
- Optimize new image assets before adding them and include meaningful alt text.

## Non-obvious Decisions

The hero artwork is constructed with CSS geometry and glass layers rather than a large photographic asset, improving distinctiveness and initial page weight. The supplied square logo is intentionally used in the navbar, hero, footer and favicon set. The application success state is displayed when FormSubmit returns with the `submitted=true` query parameter.
