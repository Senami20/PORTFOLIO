# DESIGN.md — Portfolio Design Guide (Pivoted Editorial System)

## 1. Visual Direction & Pivot Reference
- **Aesthetic**: Clean, light-first editorial portfolio inspired by the **Alex Rose** reference, paired with her portrait ([portrait.jpg](file:///c:/Users/Dell/MaestroDev007/kuton-portfolio/public/images/portrait.jpg)).
- **Theme Support**: Light mode default (`#FFFFFF` / `#F7F7F7`) with persistent Dark mode toggle (`#0D0D0F` / `#17171A`) stored in `localStorage`.

## 2. Locked Owner Rules (from `/skillset`)
- **Zero border colors**: No visible border classes on cards, pills, sections, or inputs.
- **8px border radiuses**: All cards, containers, images, modal, and inputs use `rounded-lg` (`8px`).
- **Fully rounded buttons with arrows**: Primary and secondary CTA buttons use `rounded-full` with `ArrowRight` icons.
- **Floating pill header**: Sticky navbar dropped down `8px` (`top-2`) inside a `rounded-full` pill container.
- **No motion tuning**: Animations/transitions are left untouched unless `/skillset-motion` is invoked.

## 3. Typography
- **Headings (`h1`–`h4`, Hero display)**: **Author** (Fontshare CDN)
- **Body & UI**: **Cabinet Grotesk** (Fontshare CDN)
- **Fallback**: `-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`

## 4. Color Tokens
### Light Mode (Default)
- `--bg-primary`: `#FFFFFF`
- `--bg-surface`: `#F7F7F7`
- `--text-primary`: `#111111`
- `--text-secondary`: `#555555`
- `--accent`: `#F05A28` (Burnt Orange-Red — harmonizes with her red glasses frames)
- `--accent-hover`: `#D94D1F`

### Dark Mode
- `--bg-primary`: `#0D0D0F`
- `--bg-surface`: `#17171A`
- `--text-primary`: `#F5F5F7`
- `--text-secondary`: `#A1A1AA`
- `--accent`: `#F05A28`

## 5. Section Architecture
1. **Navbar** — Floating pill (`top-2`), active scroll-spy highlight, theme toggle, `Book a Call` CTA.
2. **Hero** — 3-column editorial split (`Your / Design` left, centered portrait with soft bottom fade, `next-level` + arrow specialty list right).
3. **About & Impact** — `Numbers That Reflect Real Impact` (3 stat cards) + `Designing Experiences That Make an Impact` (stacked photo cards, bio, details, `Download CV` button).
4. **Skills** — 3-column categorized cards (`Frontend`, `Tools`, `Soft Skills`).
5. **Projects** — `Selected Projects That Deliver Impact` with category filter pills (`All`, `React`, `JavaScript`, `HTML/CSS`), live demo & GitHub links, and empty state.
6. **Testimonials** — `What Clients Say About My Work` interactive review slider with 5-star ratings.
7. **Experience Timeline** — Career & education milestones.
8. **FAQ** — 2-column `Frequently Asked Questions` accordion + discovery call card.
9. **Articles** — Blog cards with keyboard-accessible reader modal (`Escape` + focus restore).
10. **Contact & Footer** — Validated form (`aria-invalid`, `aria-describedby`, auto-focus first invalid field).
