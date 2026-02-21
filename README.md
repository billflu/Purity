# Purity Linen Services

Marketing website for **Purity Linen Services**, a family-owned healthcare linen rental company in New Bedford, MA, serving Massachusetts and Rhode Island since 1959.

## Overview

Single-page, anchor-nav marketing site built with plain HTML, CSS, and vanilla JavaScript — no frameworks, no build tools, no external dependencies.

## Structure

```
purity/
├── index.html
├── css/
│   └── style.css
└── js/
    └── app.js
```

## Sections

| Anchor | Content |
|---|---|
| `#hero` | Full-viewport headline, tagline, two CTAs |
| `#about` | Company history, animated stat counters |
| `#services` | Customer types, three product cards |
| `#why-switch` | Eight numbered benefit cards |
| `#contact` | Contact info + validated inquiry form |

## Features

- Fixed header with scroll effect (transparent → white)
- Mobile hamburger nav with `clip-path` animation and keyboard/outside-click dismissal
- Active nav link tracking on scroll
- `IntersectionObserver` stat counters with ease-out cubic animation
- Client-side form validation with inline `aria-live` error messages
- `prefers-reduced-motion` support throughout
- Fully responsive — breakpoints at 1024px, 768px, 480px

## Running Locally

```bash
python3 -m http.server 3000 --directory .
```

Then open [http://localhost:3000](http://localhost:3000).

## Company Info

| Field | Value |
|---|---|
| Address | 405 Myrtle Street, New Bedford, MA 02746 |
| Phone | 508-993-0473 |
| Email | jon@purityservices.com |
| Service Area | Massachusetts & Rhode Island |
| Founded | 1946; healthcare since 1959 |
