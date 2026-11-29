# Vue Portfolio

Personal portfolio of **Alloubane Abderrahmane** — a single-page portfolio with projects,
skills and contact details in English and French.

Built with **Vue 3 / Nuxt 4** on top of the [Canvas](https://github.com/HugoRCD/canvas)
template, using Nuxt UI, Nuxt Content and Nuxt i18n. It is generated as a static site and
hosted on GitHub Pages.

**Live site:** https://abderrahmane-alloubane.github.io/portfolio/

## Stack

- Vue 3 + Nuxt 4
- Nuxt UI, Tailwind CSS
- Nuxt Content for page copy and project data
- Nuxt i18n (English and French)
- GitHub Actions for static build and deployment

## Projects

- **MacroTrack** — a macro and calorie tracking app built with Flutter, Spring Boot and
  PostgreSQL, using the Open Food Facts API.
  [Source](https://github.com/abderrahmane-alloubane/MacroTrack-FrontEnd)
- **Atlas Barber (AtlasChair)** — a booking site for a fictional Casablanca barber shop,
  built as a design-to-code showcase with French, English and full RTL Arabic, plus a
  booking form that composes a WhatsApp message.
  [Live site](https://abderrahmane-alloubane.github.io/atlaschair/) ·
  [Source](https://github.com/abderrahmane-alloubane/atlaschair)

## Run locally

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000.

## Useful commands

```bash
pnpm dev        # development server
pnpm generate   # static build for GitHub Pages (.output/public)
pnpm build      # production server build
pnpm typecheck  # TypeScript check
pnpm lint       # ESLint
```

## Editing the site

| What | Where |
| --- | --- |
| Name, role, email, socials, SEO | `app/app.config.ts` |
| Home, about, works, contact copy | `content/en/` and `content/fr/` |
| Project cards | `content/en/projects/` and `content/fr/projects/` |
| Skills | `content/stack.json` |
| UI translations | `i18n/locales/` |

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which runs `pnpm generate` and
publishes `.output/public` to GitHub Pages. In the repository settings, select
**Settings → Pages → Build and deployment → Source: GitHub Actions** once; after that the
workflow handles everything automatically.
