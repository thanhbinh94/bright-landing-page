# Bright Smile — Landing Page Template

A single-page website for a small service business, built with plain HTML, CSS and JavaScript.
No frameworks, no build step, no dependencies. Open `index.html` by double-clicking it and it works.

The demo content is a fictional dental clinic. Every word, colour, price and image is meant to be swapped.

## Files

```
index.html        the whole page: nav, hero, services, stats, testimonials, process, FAQ, contact, footer
css/style.css     all styling; colours and type are CSS variables at the top
js/main.js        theme toggle, mobile menu, opening-hours line, service estimate, accordion, reveal, form
README.md         this file
LICENSE.txt       what you may and may not do with the template
```

## What is included

- Sticky navigation with a hamburger menu on phones
- Hero with a headline, one call to action and a live "open now / opens at" line
- Services grid (6 items) with a small "estimate your visit" widget
- "Why us" row with three figures and four points
- Three testimonials
- Process section (click-to-open stages)
- FAQ accordion (built on `<details>`, works without JavaScript)
- Contact form with client-side validation, honeypot, and a one-line Formspree hook-up
- Footer with a large block wordmark, links, contact and hours
- Light and dark theme toggle, remembered in `localStorage`
- Smooth scrolling and subtle scroll-reveal animation, both switched off for visitors who prefer reduced motion
- Responsive from 375px phones to 1440px+ desktops, 16px gutters on phones
- Semantic HTML, keyboard focus styles, AA colour contrast, skip link, labelled form fields

## Customising

### 1. Colours

Open `css/style.css`. The first block is the light theme; the two blocks after it are the dark theme.
Change the hex values and nothing else:

```css
:root {
  --bg: #ece4d3;          /* page background */
  --surface: #dfd4bb;     /* tiles one step up from the background */
  --surface-2: #cfc1a0;   /* two steps up */
  --ink: #0a2d8c;         /* text and drawings */
  --muted: #38529c;       /* secondary text */
  --accent: #0a2d8c;      /* buttons, the big hero shape, open FAQ tile */
  --accent-ink: #ece4d3;  /* text that sits on the accent */
  --tint-1 … --tint-4     /* the four process stages, dark to light */
}
```

Keep text colours at a contrast of at least 4.5:1 against their backgrounds (check at https://webaim.org/resources/contrastchecker/).
Also update the two colours in `js/main.js` under `meta[name="theme-color"]` if you want the mobile browser bar to match.

### 2. Fonts

The page loads two Google Fonts in the `<head>` of `index.html`: **Bricolage Grotesque** for headings and **Figtree** for text.
To change them, replace the `<link href="https://fonts.googleapis.com/...">` line with the one Google Fonts gives you,
then update `--font-display` and `--font-text` in `css/style.css`.

### 3. Text

All copy lives in `index.html`. Each section starts with a comment such as `<!-- ===== HERO ===== -->`.
Search for these and replace:

| What | Where |
| --- | --- |
| Business name | `<title>`, `.brand__name`, the footer `.footer__mark` blocks, the copyright line |
| Phone number | every `href="tel:..."` and the visible number next to it (hero, FAQ, contact, footer, `js/main.js` error message) |
| Email | every `href="mailto:..."` |
| Address | hero hours block, contact coupon, footer |
| Opening hours | hero hours block, footer, and the `HOURS` table at the top of section 3 in `js/main.js` (this drives the "Open today until…" line) |
| Services, prices, durations | the six `.tile` items in `index.html` and the `SERVICES` table in `js/main.js` (section 4) |
| Figures in "Why us" | the three `.stat` blocks |
| Testimonials | the three `.quote` figures (replace the `.portrait` monogram with an `<img>` if you have photos) |
| Process stages | the four `.stage` articles |
| FAQ | the `<details>` items; add or remove as many as you like |

The hero headline is designed for two short lines. Keep it under about 24 characters for the best result.

### 4. Images

The template ships with no photographs so that it stays a single, self-contained download.
The six service tiles use inline SVG drawings; replace any of them with a photo like this:

```html
<figure class="tile__art">
  <img src="images/cleaning.jpg" alt="A hygienist cleaning a patient's teeth" width="800" height="1000" loading="lazy">
</figure>
```

and add `.tile__art img { width: 100%; height: 100%; object-fit: cover; border-radius: inherit; }` to the CSS.
The testimonial portraits work the same way: swap the `<div class="portrait">` for an `<img>` with the same class.

### 5. Hooking up the contact form (Formspree)

1. Create a free form at https://formspree.io and copy its endpoint, which looks like `https://formspree.io/f/abcdwxyz`.
2. In `index.html`, find `<form class="coupon__form" id="contact-form" action="#" method="POST" novalidate>`
   and replace `action="#"` with `action="https://formspree.io/f/abcdwxyz"`.
3. Done. The JavaScript detects a real URL, submits the form with `fetch`, and shows the success or error message in place.

With `action="#"` the form runs in **demo mode**: it validates, then shows the success message without sending anything.
Any other form service that accepts a `POST` with `Accept: application/json` (Basin, Getform, Netlify Forms via a function, your own endpoint) works the same way.

### 6. The hero shape and the corner

The big blue disc in the hero and the single arched corner on every tile come from one idea: the arc of a smile.
If your business is not a dentist, keep the shape or change it:

- `.hero__disc` in `css/style.css` draws the disc. Change `border-radius: 50%` to `0` for a block, or delete the element.
- `--arch` controls the size of the arched corner on tiles. Set it to `0px` for square tiles.

### 7. Theme toggle

The toggle button in the navigation switches between light and dark and saves the choice.
If you only want one theme, delete the `#theme-toggle` button from `index.html`; the page will follow the visitor's system setting.
To force light only, also delete the two dark-theme blocks at the top of `css/style.css`.

## Browser support

Current versions of Chrome, Edge, Safari and Firefox. The page uses `color-mix()`, `aspect-ratio`, `svh` units and `<details name>`;
all are supported in every browser released since 2023. Older browsers still get a readable, working page.

## Checklist before launch

- [ ] Replace every piece of demo text, including prices and figures
- [ ] Replace or remove the testimonials (never publish invented reviews)
- [ ] Set your real phone, email, address and hours (two places plus `js/main.js`)
- [ ] Connect the form to Formspree or another endpoint
- [ ] Update `<title>` and `<meta name="description">`
- [ ] Replace the favicon (the `data:` SVG in the `<head>`)
- [ ] Test on a phone
