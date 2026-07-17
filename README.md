# ANG — Homepage Concept 2 (Arpa-inspired structure)

Same tech stack as concept 1 (Next.js 14 App Router, TypeScript, Tailwind,
Framer Motion), but a different visual system and section order, modelled
on the rhythm of arpaforinteriors.com/en — not its copy, images, or branding.

## What changed vs. concept 1

- **Order**: single full-bleed statement hero (no carousel) → intro line →
  three large "discover" tiles (Panels / Finishes / Technologies) → CTA
  band → product list → "Focus On" editorial spotlights → tabbed
  applications showcase (click a category, image + copy updates) →
  full-bleed manufacturing banner → resources → about → contact →
  newsletter band → footer.
- **Visual system**: white/paper background with near-black ink text and a
  single muted petrol-green accent, bold grotesk headlines (Space
  Grotesk) + Inter body — a cleaner, more industrial-editorial feel than
  concept 1's dark charcoal/serif direction.
- **Interaction**: the applications section is now a live tabbed showcase
  instead of a static grid, echoing Arpa's case-study tabs.

## Run locally

```bash
npm install
npm run dev
```

## Deploy

Same process as concept 1 — push to the `main` branch of your connected
GitHub repo and Vercel redeploys automatically. If you want this running
as a separate preview instead of overwriting concept 1, push it to a new
branch or a second Vercel project.

## Still to verify before publishing

Same list as concept 1: real contact details, licensed photography,
verified dimensions/thicknesses/certifications, and connecting the
contact form + newsletter signup to real backends (both currently just
log to the console).
