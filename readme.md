# Aoshi Website

Modern responsive product website for **Aoshi**, a Thai chili sauce brand.

The site is built as a static HTML/CSS/JavaScript project with shared component partials, reusable product data, and lightweight UI interactions for product browsing.

## Pages

- `index.html`
  - Homepage
  - Hero banner
  - Brand story
  - Featured products
  - Serving ideas
  - Full product collection
  - Trust section

- `pages/about.html`
  - Company story
  - Product background
  - Production philosophy
  - Awards and distribution info

- `pages/contact.html`
  - Company contact details
  - Click-to-call button
  - Copy LINE ID button
  - Sales channel links

- `pages/product-list.html`
  - Full product grid
  - Search result state
  - Category filter chips

- `pages/product-detail.html`
  - Product gallery
  - Variant/size selection
  - Dynamic price update
  - Related products
  - Full image modal

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript

No build tool is required.

## Project Structure

```text
Aoshi-2-/
├─ index.html
├─ readme.md
├─ components/
│  ├─ nav.html
│  ├─ footer.html
│  ├─ hero-banner.html
│  └─ modal.html
├─ pages/
│  ├─ about.html
│  ├─ contact.html
│  ├─ product-list.html
│  └─ product-detail.html
└─ assests/
   ├─ css/
   │  ├─ variables.css
   │  ├─ main.css
   │  ├─ layout.css
   │  ├─ components.css
   │  ├─ hero-banner.css
   │  └─ animation.css
   ├─ images/
   │  ├─ Banner/
   │  ├─ Certificate/
   │  ├─ Product-Images/
   │  ├─ Serve/
   │  └─ Social-Logo/
   └─ java/
      ├─ app.js
      ├─ product-data.js
      ├─ search.js
      ├─ filter.js
      └─ utils.js
```

## Important Files

### Shared UI

- `components/nav.html`
  - Shared navbar markup

- `components/footer.html`
  - Shared footer markup

- `components/hero-banner.html`
  - Homepage hero section

- `components/modal.html`
  - Full-image modal used on product detail page

### Styling

- `assests/css/variables.css`
  - Color system, spacing, typography scale, radius, shadows

- `assests/css/layout.css`
  - Navbar layout
  - Footer layout
  - Responsive structure
  - Mobile/tablet breakpoints

- `assests/css/main.css`
  - Global base styles
  - Brand story section
  - Serving ideas section
  - Trust section
  - Back-to-top button

- `assests/css/components.css`
  - Product cards
  - Product detail layout
  - Modal styling
  - Tag pills
  - Related product grid

### JavaScript

- `assests/java/product-data.js`
  - Main product source of truth
  - Product names
  - Images
  - Categories
  - Tags/badges
  - Variant prices

- `assests/java/app.js`
  - Main UI rendering
  - Navbar behavior
  - Search redirect
  - Homepage/product list rendering
  - Product detail rendering
  - Variant switching
  - Related products
  - Back-to-top
  - Contact copy action

- `assests/java/search.js`
  - Search/filter helpers

- `assests/java/filter.js`
  - Variant persistence helpers

- `assests/java/utils.js`
  - Shared utility helpers
  - Component loading
  - Path helpers

## Current Features

- Fixed responsive navbar
- Mobile hamburger menu
- Shared navbar and footer
- Enter-to-search from the navbar
- Product category filter chips
- Product tags/badges
- Fully clickable product cards
- Product image gallery on detail page
- Product variant buttons with dynamic price update
- Related products on detail page
- Scroll reveal animation
- Back-to-top button
- Contact call button
- Copy LINE ID action
- Red brand-themed footer and trust section

## Product Data Notes

Products are controlled from:

- `assests/java/product-data.js`

If you want to update:

- product name
- category
- tags/badges
- description
- images
- variant prices

start there first.

## How Components Work

The pages use placeholder containers such as:

- `#nav-placeholder`
- `#hero-placeholder`
- `#footer-placeholder`
- `#modal-placeholder`

These are populated by JavaScript from the files inside `components/`.

There is also a fallback mechanism in `utils.js` so the shared markup can still appear if component loading fails in some local-file situations.

## Notes

- The folder name is `assests`, not `assets`. Keep that spelling unless you plan to rename references across the project.
- Some older files may still contain text encoding inconsistencies. When editing, save files as UTF-8 to keep Thai text stable.
- This project is currently optimized as a static site and does not require PHP, a framework, or a bundler.

## Suggested Next Improvements

- Product usage and storage section on product detail pages
- Google Maps section on contact page
- About page timeline
- OEM / wholesale section
- Final CTA strip before footer
