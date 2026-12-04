# Radiance Clinic

Responsive multipage dermatology and cosmetology website. Buildless HTML, CSS and JavaScript.

## Run locally

Run `python3 -m http.server 4173` in this directory.

## Publish

GitHub Pages: deploy from main, root directory. Custom domain: skin.zedqhub.com. DNS CNAME: skin → anoopvalsan.github.io.

## Content

Contact details and clinician credentials are intentionally unpublished pending verified information. No patient testimonials or outcome claims. Illustrative Unsplash photography, Google Fonts. Appointment requests are not collected. Checklist uses browser localStorage only.

## Features

Sticky header, sliding pill navigation, responsive mobile menu, treatment filters, accessible accordions, persistent visit checklist, reduced-motion support, sitemap and per-page metadata.

## Design and routing

Copper, oxblood red and warm skin tones with Poppins. Custom SVG R monogram. Full-bleed portrait hero. All pages use directory index routes with clean trailing-slash URLs. Legacy .html routes redirect while preserving query strings and fragments. All new projects should use clean URLs by default.
