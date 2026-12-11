# Frontend Mentor - Space tourism website solution

This is a solution to the [Space tourism website challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/space-tourism-multipage-website-gRWj1URZ3). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [Running it locally](#running-it-locally)
  - [Four pages instead of eleven](#four-pages-instead-of-eleven)
  - [How the CSS is organised: CUBE CSS in Sass](#how-the-css-is-organised-cube-css-in-sass)
  - [The tabs](#the-tabs)
  - [The mobile menu](#the-mobile-menu)
  - [Performance](#performance)
  - [Where I changed the design, and why](#where-i-changed-the-design-and-why)
  - [What I learned](#what-i-learned)
  - [What tripped me up](#what-tripped-me-up)
  - [Checks](#checks)
  - [Continued development](#continued-development)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

## Overview

A four-page site for a space tourism company: a home page, then destination, crew and technology pages where tabs switch the content. Built for Frontend Mentor's Advanced CSS techniques path, in hand-written Sass organised with CUBE CSS, with a little TypeScript for the tabs and the mobile menu.

### The challenge

Users should be able to:

- View each page and be able to toggle between the tabs to see new information
- View the optimal layout for each of the website's pages depending on their device's screen size
- See hover states for all interactive elements on the page

### Screenshot

![The destination page at desktop width: the Moon on the left, the Moon/Mars/Europa/Titan tabs and the Moon's details on the right](./screenshot.jpg)

<img src="./screenshot-mobile.jpg" alt="The home page on a 375px phone" width="375">

### Links

- Solution URL: [Space tourism: Vite multi-page, Sass + CUBE CSS, APG tabs from JSON](https://www.frontendmentor.io/solutions/space-tourism-vite-multi-page-sass-cube-css-apg-tabs-from-json-k06rAfewPl)
- Repository URL: [github.com/Avi-E-Koenig/space-tourism-website](https://github.com/Avi-E-Koenig/space-tourism-website)
- Live Site URL: [avi-e-koenig.github.io/space-tourism-website](https://avi-e-koenig.github.io/space-tourism-website/)

## My process

Colours, the nine type presets and the spacing scale come from the Figma file's variables. It has mobile (375px), tablet (768px) and desktop (1440px) frames for every tab of every page, plus hover-state frames and a components page with each control's default, hover and active state; each layout was measured against its frame.

### Built with

- Semantic HTML5: one `<h1>` per page, `<nav>` with `aria-current="page"`, a `<dl>` for the destination statistics, `<picture>` for WebP/PNG and portrait/landscape images
- [Sass](https://sass-lang.com/) (modules with `@use`), organised with [CUBE CSS](https://cube.fyi/)
- [Vite](https://vite.dev/) as a multi-page app: four HTML entry points, one build
- TypeScript (strict) for the tabs and the menu: one shared tabs module plus one small script per page
- A native `<dialog>` for the mobile menu
- Bellefair, Barlow and Barlow Condensed, self-hosted from Fontsource
- Stylelint (`stylelint-config-standard-scss`), Prettier
- GitHub Actions to build and deploy `dist/` to GitHub Pages

### Running it locally

```bash
npm ci
npm run dev        # http://localhost:5173
npm run build      # type-check, then build to dist/
npm run lint:css
```

### Four pages instead of eleven

The starter ships one HTML file per tab (four destinations, four crew members, three technologies), plus `data.json` for "a JS-heavy approach". I built four pages, one per section, and made each section's switcher real tabs that read `data.json`:

- Switching a tab doesn't reload the page or move the scroll position, and keyboard users get the tabs pattern they expect.
- Each page's HTML still contains its first tab's content, so the page reads correctly before the script runs and without it.
- `data.json` paths point at the source images (`./assets/…`). Vite only fingerprints files it sees imported, so `src/images.ts` globs the content images with `import.meta.glob` and maps each data path to its built URL.

The header lives once, in `src/partials/header.html`. A small Vite plugin in `vite.config.ts` swaps each page's `<!-- header -->` marker for it and adds `aria-current="page"` to that page's link in both navs, so a nav change is one edit instead of eight hand edits that must agree. (My first version copied the header into all four files; a community review pointed out the cost.)

### How the CSS is organised: CUBE CSS in Sass

`src/scss/main.scss` loads the layers in cascade order:

1. **Global**: `_tokens.scss` turns the Figma variables into custom properties (colours, spacing, fonts) and holds the two breakpoints as Sass variables, because media queries can't read custom properties. `_type.scss` has the text presets as mixins, so each block includes the preset it needs and changes only the size per breakpoint. Then a reset and the body styles.
2. **Compositions**: `wrapper` (the 1110px column), `cluster` (a wrapping row) and `flow` (vertical rhythm). They only lay things out.
3. **Utilities**: `visually-hidden`.
4. **Blocks**: one partial per component (`site-header`, `primary-nav`, `mobile-menu`, `home-hero`, `page-title`, `destination`, `crew`, `tech`…), named BEM-style and checked by a Stylelint pattern.
5. **Exceptions** are attribute selectors in the blocks: `[aria-selected='true']` for the active tab, `[aria-current='page']` for the current nav link, `[data-page='crew']` for each page's background photo. State is styled off ARIA, so what a screen reader is told and what is shown can't drift apart. Behaviour hooks are `data-` attributes, never classes.

### The tabs

All three switchers follow the [WAI-ARIA tabs pattern](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/) with automatic activation, from one module (`src/tabs.ts`): arrow keys move and select (wrapping), Home and End jump to the ends, a roving `tabindex` keeps the tablist one Tab stop, and the panel is labelled by the selected tab. The module only manages tab state and calls back with the index; each page's script fills its panel from `data.json`.

Each tab also has a URL hash (`destination.html#titan`, `crew.html#victor-glover`): selecting a tab replaces the hash with `history.replaceState`, so switching doesn't fill the Back history, and a hash on load selects its tab, so a shared link opens on that record. The photos have `alt=""`: the panel heading already names the record, so an alt would make screen readers say it twice.

- **Destination**: text tabs.
- **Crew**: the dots have no visible text, so each holds visually hidden text with the role and name ("Commander Douglas Hurley").
- **Technology**: the numbers stack vertically on desktop, so the script sets `aria-orientation` from a media query and the module switches between Left/Right and Up/Down. Each tab's name is its visible number plus hidden text ("1 Launch vehicle"), so the visible label stays part of the accessible name (WCAG 2.5.3). A `<picture>` swaps the landscape photo for the portrait one at the desktop breakpoint.

### The mobile menu

Below 768px the menu button opens a `<dialog>` with `showModal()`, so the browser traps focus, closes it on Escape and returns focus to the button. The script adds the close button, closing on a click outside the panel, and closing the menu if the screen widens to tablet, where it moves focus to the current page's link instead of the now-hidden button.

### Performance

The path's performance article asks for lean CSS and a Lighthouse check:

- Vite minifies the CSS and JS: about 3.5 kB of CSS and under 4 kB of JS gzipped, most of the JS being `data.json`. GitHub Pages compresses them and serves them from its CDN.
- Specificity stays flat: single classes and attribute exceptions, no IDs, no descendant chains deeper than a block and its image.
- Content images are WebP with a PNG fallback; background photos load one size per breakpoint.
- Fonts are self-hosted and only the Latin subset is imported, which also keeps the other subsets' `@font-face` rules out of the CSS.
- The four font files are preloaded. Lighthouse first measured a layout shift of 0.10 on desktop, all of it text reflowing when the fonts swapped in; with the preloads it is 0. The `href`s point into `node_modules`, and Vite rewrites them to the same fingerprinted files the CSS uses.
- Lighthouse on the live site: 100 for performance, accessibility, best practices and SEO on all four pages, mobile and desktop.

### Where I changed the design, and why

Each change fixes a measured WCAG AA failure; everything else matches the Figma file.

| Element | Design | Ratio | Built with | Ratio |
| --- | --- | --- | --- | --- |
| Inactive crew dots (controls need 3:1) | white at 17% | 1.6–1.8:1 | white at 36% | 3.25–3.36:1 |
| EXPLORE hover text on mobile (18px) | navy at 50% on white | 3.64:1 | navy, unchanged | 19.4:1 |

The crew and technology photos are cropped differently in the Figma file than the starter images (the crew portraits are 514×700 against a 447×560 frame, and the launch vehicle landscape is a tighter shot), so those photos sit up to 20px off and the rocket looks closer on mobile and tablet. The boxes match the design.

From tablet up, EXPLORE's hover text keeps the design's 50% fade: at 32px it is large text, where 3:1 is enough. The faint "01"-style section numbers in the page titles stay at the design's 25%: they repeat the nav's numbering and are hidden from screen readers, so they're decorative.

### What I learned

**A Vite multi-page app is just more inputs.** Listing the four HTML files in `build.rollupOptions.input` gives each page its own entry, with the shared CSS and the tabs module bundled once.

**Data paths need a bridge to the bundler.** Images named only in JSON are invisible to Vite; `import.meta.glob` with `query: '?url'` builds a path-to-URL map without hand-importing each file.

**`aria-orientation` belongs to the layout.** The same tablist is horizontal on a phone and vertical on desktop, so its orientation, and the arrow keys, follow the media query.

### What tripped me up

- **The mobile menu's list sat 24px too high.** The close button's bottom margin and the list's top margin collapsed into one. Making the open dialog a flex column stops the collapse, but only `dialog[open]` may get `display: flex`; setting it on the closed dialog would show it.
- **At 200% text size every page scrolled sideways.** Boxes sized in `rem` (the gutters, the EXPLORE circle, the desktop nav's minimum width) doubled with the text. They're now `px`, the big titles are capped with `min(…, vw)`, and the one-column grids use `minmax(0, 1fr)` so a long word can't widen the page.
- **The crew design adds space that isn't there.** Its bio text box ends in one or two empty lines, which push the dots down; the dots' top margin reproduces that gap.
- **The home text wrapped one line later than the design.** The browser sets Barlow about 4% wider than Figma (the first line is 532px in Figma, 555px here), so at the design's 540px the paragraph took four lines and the bottom-aligned block rose 35px. The desktop text column is 560px; it's left-aligned, so the extra width doesn't show.
- **A `<source>` took up space.** Browsers render `<source>` as inline, so inside a grid `<picture>` it became an empty first row and pushed the tablet planet 21px off centre. It only chooses the file, so the reset hides it.
- **Pixel-diffing against Figma found what measuring boxes missed.** I exported each frame from the Figma file and overlaid a screenshot of the build at the same size: that showed the tablet nav numbers I had hidden, the tab labels sitting lower than the design, and the layouts that grow into the leftover height rather than using fixed margins.

### Checks

- Behaviour tests in Chromium, Firefox and WebKit: on all three tab pages the arrow keys (vertical on desktop for technology), Home/End, wrapping, roving `tabindex`, clicks and the panel's label; images load after each switch; the menu opens and closes with Escape (focus back on the button), the close button, a click outside and on widening to tablet; menu links and EXPLORE navigate.
- axe-core (WCAG 2.2 A/AA and best practices): no violations on all four pages at 375px, 768px and 1440px. axe can't measure text over photos, so I measured those from screenshots: against the brightest pixel behind it, the body text is 6:1 or more on the destination, crew and technology pages; on the home page a few stars behind the paragraph are brighter, but 95% of its background gives 13:1 or more.
- A sweep of the home page from 320px to 1920px in Chromium, Firefox and WebKit, with landscape phones, 200% and 400% zoom and 20px and 32px root fonts, plus every page from 320px to 1440px at a 32px root font: no sideways scroll and no covered links.
- Lighthouse (mobile and desktop) on the live site: 100 in every category on every page.
- html-validate, Stylelint, Prettier and `tsc`: no errors.

### Continued development

- Animate the tab content change with view transitions, respecting reduced motion.

### AI Collaboration

I used [Claude Code](https://claude.com/claude-code) as a pair programmer:

- I chose the stack (Vite multi-page, Sass with CUBE CSS, vanilla TypeScript) and each change from the design. Claude read the values from the Figma file and drafted the markup, the Sass, the scripts and this README.
- Scripted checks compared the build with the design, ran axe-core and html-validate, ran the behaviour tests, measured contrast over the photos and swept screen sizes, zoom and text size in three browser engines.

## Author

- Frontend Mentor - [@Avi-E-Koenig](https://www.frontendmentor.io/profile/Avi-E-Koenig)
- GitHub - [@Avi-E-Koenig](https://github.com/Avi-E-Koenig)
