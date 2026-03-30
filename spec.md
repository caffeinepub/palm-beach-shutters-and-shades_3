# Palm Beach Shutters and Shades

## Current State
New project — no existing application files. Building a complete visual redesign of palmbeachshuttersandshades.com as a React frontend.

## Requested Changes (Diff)

### Add
- Modern minimal single-page / multi-section site with smooth scroll navigation
- Sticky top navbar: logo left, nav links center, CTA button right; collapses to hamburger on mobile
- Full-width hero section with real lifestyle image, serif headline, subhead, and CTA button
- Product gallery section: 4 cards — Shades, Drapes, Blinds, Shutters
- Service commitment stats row (24-48 hr turnaround, 51 active projects, icons)
- About Us section (2-column: text + photo)
- Contact section with form (Name, Email, Phone, Message) + contact details
- Footer with logo, sitemap links, social icons, copyright
- Subtle fade/slide-in scroll animations

### Modify
- N/A (new project)

### Remove
- N/A (new project)

## Implementation Plan
1. Generate real images: hero lifestyle, product thumbnails (shades, drapes, blinds, shutters), about photo
2. Build App.tsx with sections: Nav, Hero, Products, Commitment, About, Contact, Footer
3. Apply design system: warm neutrals palette, serif headlines, clean sans body, navy CTA buttons
4. Implement responsive layout: desktop nav collapses to hamburger on mobile
5. Add scroll-triggered fade-in animations via Intersection Observer
6. Contact form with all original fields preserved exactly
7. Validate and build
