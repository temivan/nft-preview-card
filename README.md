# Frontend Mentor - NFT preview card component solution

This is a solution to the [NFT preview card component challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/nft-preview-card-component-SbdUL_w0U). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [Notes](#notes)
  - [Running locally](#running-locally)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

## Overview

### The challenge

From the Frontend Mentor brief:

> Your challenge is to build out this preview card component and get it looking as close to the design as possible.
>
> Your users should be able to:
>
> - View the optimal layout depending on their device's screen size
> - See hover states for interactive elements

### Screenshot

![NFT preview card for Equilibrium #3429 on a dark navy background, showing a glass cube image, a 0.041 ETH price, 3 days left, and the creator Jules Wyvern](./screenshot.jpg)

### Links

- Solution URL: [frontendmentor.io/solutions/nft-preview-card-i1Ud5ZYU0Y](https://www.frontendmentor.io/solutions/nft-preview-card-i1Ud5ZYU0Y)
- Repository: [github.com/temivan/nft-preview-card](https://github.com/temivan/nft-preview-card)
- Live Site URL: [temivan.github.io/nft-preview-card](https://temivan.github.io/nft-preview-card/)

## My process

### Built with

- Semantic HTML5 markup
- CSS Grid and Flexbox
- Mobile-first workflow
- [React](https://react.dev/) with TypeScript
- [Vite](https://vite.dev/) - build tool
- [Tailwind CSS v4](https://tailwindcss.com/) - via the official Vite plugin, with design tokens in a `@theme` block
- Self-hosted Outfit variable font
- [Oxlint](https://oxc.rs/docs/guide/usage/linter) and [oxfmt](https://oxc.rs/docs/guide/usage/formatter) - linting and formatting
- [pnpm](https://pnpm.io/) - package manager
- GitHub Actions and GitHub Pages - deployment

### Notes

- **Design tokens.** The style guide's colours, the Outfit font stack, the Figma type presets, the card radius and the card shadow live in a Tailwind `@theme` block in `src/index.css`. The default palette and fonts are cleared, so components can only use the named tokens.
- **Responsive layout.** The card has the same layout in every Figma frame, so it doesn't need breakpoints. It is fluid up to 350px with a square image, centred on the page with a 12px gutter. That gives the full 350px card at the 375px mobile design size and still leaves room at 320px.
- **Font.** Outfit is subset to Latin and limited to the 300–600 weight range, which covers Light body text, Regular captions and SemiBold headings in a 32 kB woff2.
- **Interaction states.** The image, the title and the creator name are three separate links, each with its own hover state from the Figma component variants. The image fades in a 50% Cyan 400 overlay with the eye icon, and the two text links turn cyan. Keyboard focus (`:focus-visible`) shows the same state plus a cyan outline. Transitions are turned off under `prefers-reduced-motion`.
- **Accessibility.** The page has one `main` landmark, the card is an `article` and the NFT name is the `h1`. The NFT image has descriptive alt text. The image link is named "View Equilibrium #3429" with visually hidden text, and the decorative icons and avatar are hidden from assistive technology. The links point to placeholder fragments because the challenge has no real destinations.
- **Deployment.** Every push to `main` runs `.github/workflows/deploy.yml`, which lints, checks formatting, builds with pnpm and publishes `dist/` with the official Pages actions. Vite's `base` is `/nft-preview-card/` so assets resolve under the repo path.

### Running locally

```sh
pnpm install
pnpm dev            # start the dev server
pnpm build          # type-check and build to dist/
pnpm preview        # serve the build at http://localhost:4173/nft-preview-card/
pnpm lint           # Oxlint
pnpm format:check   # oxfmt check
```

### AI Collaboration

I used Claude Code to scaffold the tooling, build the card from the Figma frames, write the deploy workflow and draft this README. I reviewed the output against the design and the challenge requirements.

## Author

- GitHub - [@temivan](https://github.com/temivan)
