# Frontend Mentor — Bookmark landing page

A responsive, accessible implementation of the [Frontend Mentor Bookmark landing page challenge](https://www.frontendmentor.io/challenges/bookmark-landing-page-5d0b588a9edda32581d29158).

![Bookmark landing page design preview](preview.jpg)

## Overview

The page recreates the supplied desktop and mobile designs while adding production-minded structure and accessibility. It includes:

- A responsive navigation overlay with focus management
- An accessible keyboard-operated tab interface
- A single-open FAQ accordion
- Client-side email validation with an announced error message
- Responsive extension cards and decorative illustration shapes
- Reduced-motion support and a skip link

The navigation links, download buttons and form are demonstration UI only; they are not connected to product pages or a backend service.

## Built with

- Semantic HTML5
- Sass and CSS custom properties
- BEM-style component classes
- Flexbox and CSS Grid
- Vanilla JavaScript ES modules
- ARIA patterns for the tabs, accordion and mobile navigation

## Project structure

```text
scss/
  abstracts/   Sass helpers and breakpoints
  base/        Design tokens, reset and global styles
  components/  Reusable UI components
  layout/      Shared page layout patterns
  sections/    Page-level header, content and footer sections
  utilities/   Small reusable utility classes
js/
  components/  One module per interactive component
  main.js      Application entry point
```

## Running locally

Install the Sass dependency:

```bash
npm install
```

Compile the development stylesheet once:

```bash
npm run sass
```

Or rebuild it automatically while editing:

```bash
npm run sass:watch
```

Then serve the project directory with a local web server and open `index.html`.

## What I practised

- Dividing Sass and JavaScript by responsibility without over-fragmenting the project
- Keeping UI state, ARIA attributes and keyboard behavior synchronized
- Building reusable tab, accordion and card components
- Managing focus and background interaction in a mobile navigation overlay
- Treating responsive behavior, contrast and reduced motion as core requirements

## Challenge specification

See [style-guide.md](style-guide.md) for the supplied colors, typography and design details.
