# Ashcombe Grange — Vue 3 + TypeScript recreation

A pixel-faithful recreation of the original React/Tailwind "Ashcombe Grange" secondary
school marketing site, rebuilt from scratch with Vue 3, TypeScript and Vite.

## Stack

- Vue 3 (Composition API, `<script setup>`)
- TypeScript
- Vite
- Vue Router 4 (nested layout route, lazy-loaded pages, scroll-to-hash behaviour)
- Pinia (installed and wired up; the site currently has no cross-page shared state,
  so no stores are needed yet — add one under `src/stores` if that changes)
- Tailwind CSS 3 (same `forest` / `brass` / `clay` palette, `Fraunces` + `Inter` fonts)
- lucide-vue-next for icons

## Recreating the animations

The original used `framer-motion`. Vue doesn't have a drop-in equivalent, so the same
effects were rebuilt with native tools so nothing extra needs to load:

- **Scroll reveal** (`whileInView`) → `src/composables/useInView.ts`, a thin
  `IntersectionObserver` wrapper used by `Reveal.vue`, which applies a CSS
  `fade-in-up` keyframe once the element scrolls into the viewport.
- **Accordions / expanding panels** (`AnimatePresence` + `height: 'auto'`) →
  `src/composables/useAccordionTransition.ts`, JS transition hooks used with Vue's
  `<Transition>` that measure `scrollHeight` to animate height smoothly.
- **Nav overlay crossfade, page fades** → Vue's built-in `<Transition>` /
  `<TransitionGroup>` with small named CSS transitions in `src/style.css`.
- **Hero heading stagger / marquee** → CSS keyframes (`fade-in-up`, `marquee-x`)
  applied directly in `Hero.vue`.

## Project structure

```
src/
  components/       Shared UI (header, footer, nav overlay, cards, etc.)
  components/home/  Home-page-only sections
  composables/       useInView, useAccordionTransition
  data/             Static content (school info, nav, news, people, etc.)
  pages/            One component per route
  router/           Vue Router config
  types/            Shared TypeScript types
  utils/            Date formatting helpers
```

## Scripts

```bash
npm install
npm run dev       # start the dev server
npm run build     # type-check with vue-tsc, then build for production
npm run preview   # preview the production build
```
