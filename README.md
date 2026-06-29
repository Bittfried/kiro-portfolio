# Christian Adducul — Portfolio

A rebuilt version of [bittfried.github.io](https://github.com/Bittfried/bittfried.github.io)
using a modern stack while preserving the original structure, layout, and copy.

## Stack

- **Next.js 15** (App Router)
- **React 19**
- **TypeScript**
- **Tailwind CSS 4**

## Features

- Interactive neural-network canvas background with cursor glow and link-cutting sparks
- 3D tilt cards and scroll reveal animations
- Auto-advancing, expandable panel rails for Projects, Achievements, Stack, Training, and the About timeline
- Sticky navigation with active-section highlighting and a mobile menu
- Accessible email modal that composes a `mailto:` message
- Reduced-motion support and responsive layout

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm run start
```

## Project structure

```
src/
  app/
    layout.tsx        Root layout and metadata
    page.tsx          Page composition + email modal state
    globals.css       Design system (ported) + Tailwind
  components/         UI + interactive pieces
  lib/content.ts      All section content/text
public/assets/        Logos and profile image
```

Content lives in `src/lib/content.ts` so text and items can be edited in one place.
